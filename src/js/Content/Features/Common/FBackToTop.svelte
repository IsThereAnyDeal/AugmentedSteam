<script lang="ts">
    import {fade} from "svelte/transition";
    import {onMount} from "svelte";

    let target: Window|HTMLElement = $state(window);
    let scrollTop: number = $state(0);

    function onclick(): void {
        target.scroll({
            top: 0,
            left: 0,
            behavior: "smooth"
        });
    }

    function onscroll(target: HTMLElement|Window) {
        addEventListener("scroll", () => {
            scrollTop = target instanceof HTMLElement ? target.scrollTop : target.scrollY;
            console.log(scrollTop);
        })
    }

    onMount(() => {
        /*
         * Steam can scroll different elements and we don't know which where.
         * On legacy pages, they scroll window as one would expect,
         * but for example wishlist scrolls #StoreTemplate.
         * There's also #CommunityTemplate on community side of things, which I assume can scroll too.
         *
         * So I'm adding listeners to everything, assuming only one element will be scrollable, and hoping for the best.
         */

        window.addEventListener("scroll", () => {
            scrollTop = window.scrollY;
            target = window;
        });

        const storeTemplate = document.querySelector<HTMLElement>("#StoreTemplate");
        storeTemplate?.addEventListener("scroll", () => {
            scrollTop = storeTemplate.scrollTop;
            target = storeTemplate;
        });

        const communityTemplate = document.querySelector<HTMLElement>("#CommunityTemplate");
        communityTemplate?.addEventListener("scroll", () => {
            scrollTop = communityTemplate.scrollTop;
            target = communityTemplate;
        });
    });
</script>


{#if scrollTop > 400}
    <button type="button" {onclick} transition:fade={{duration: 200}}>▲</button>
{/if}


<style>
    button {
        position: fixed;
        right: 50px;
        bottom: 20px;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 50px;
        height: 50px;
        box-shadow: 0 0 10px 2px #000000;
        font-size: 22px;
        border: 0;
        border-radius: 50%;
        cursor: pointer;
        background: linear-gradient( to bottom, rgba(33,101,138,1) 5%, rgba(23,67,92,1) 95%);
        color: white;

        &:hover {
            background: linear-gradient( to bottom, rgba(47,137,188,1) 5%, rgba(23,67,92,1) 95%);
        }
    }
</style>