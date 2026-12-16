import type {Attachment} from "svelte/attachments";

const listClass = "js-drag-list";
const itemClass = "js-drag-item";
const draggedClass = "is-dragged";

let dragData: Map<Element, any> = new Map();

let draggedElement: Element|null = null;
let itemNodes: Element[] = [];

export const draggableList: Attachment<HTMLElement> = (node: HTMLElement): () => void => {
    function dragOverHandler(e: DragEvent) {
        if (!draggedElement) {
            return;
        }

        e.preventDefault();
        if (e.dataTransfer != null) {
            e.dataTransfer.dropEffect = "move";
        }

        const draggedRect = draggedElement.getBoundingClientRect();
        for (const node of itemNodes) {
            const rect = node.getBoundingClientRect();

            if (e.clientY > rect.top && e.clientY < rect.bottom) {
                const placement = <InsertPosition>(draggedRect.top < rect.top ? "afterend" : "beforebegin");
                node.insertAdjacentElement(placement, draggedElement);
                break;
            }
        }
    }

    function dropHandler(e: DragEvent) {
        e.preventDefault();
    }

    node.classList.add(listClass);
    node.addEventListener("dragover", dragOverHandler);
    node.addEventListener("drop", dropHandler);

    return () => {
        node.removeEventListener("drop", dropHandler);
        node.removeEventListener("dragover", dragOverHandler);
        node.classList.remove(listClass);
    }
}

export function draggableItem<T>(data: T): Attachment<HTMLElement> {
    return (node: HTMLElement) => {
        dragData.set(node, data);
        node.classList.add(itemClass);
        node.draggable = true;

        return () => {
            dragData.delete(node);
            node.draggable = false;
            node.classList.remove(itemClass);
        }
    };
}

export function dragHandle<T>(params: {
    ondragend: (result: T[]) => void
}): Attachment<HTMLElement> {
    return (node: HTMLElement): () => void => {
        function dragStartHandler(e: DragEvent) {
            draggedElement = node.closest(`.${itemClass}`);
            if (!draggedElement) {
                return;
            }
            draggedElement.classList.add(draggedClass);

            const dragIcon = document.createElement("img");
            dragIcon.src = "";
            if (e.dataTransfer != null) {
                e.dataTransfer.setDragImage(dragIcon, -9999, -9999);
            }

            const items = node.closest(`.${listClass}`)?.querySelectorAll(`.${itemClass}`) ?? [];
            itemNodes = [];
            for (let item of items) {
                if (e.target == item) { continue; }
                itemNodes.push(item);
            }
        }

        function dragEndHandler(): void {
            draggedElement?.classList.remove(draggedClass);
            itemNodes = [];

            const result: T[] = [];
            const nodes = node.closest(`.${listClass}`)?.querySelectorAll<HTMLElement>(`.${itemClass}`) ?? [];
            for (const node of nodes) {
                result.push(dragData.get(node));
            }
            params.ondragend(result);
        }

        node.draggable = true;
        node.addEventListener("dragstart", dragStartHandler);
        node.addEventListener("dragend", dragEndHandler);

        return () => {
            node.removeEventListener("dragend", dragEndHandler);
            node.removeEventListener("dragstart", dragStartHandler);
            node.draggable = false;
        };
    }
}
