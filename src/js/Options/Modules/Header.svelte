<script lang="ts">
    import Logo from "@Assets/logo/logo.svg";
</script>


<div>
    <a href="https://store.steampowered.com/">
        <img src={Logo} alt="Augmented Steam Logo" />
    </a>
</div>


<style>
    div {
        width: var(--page-width);
        height: 80px;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        margin: 0 auto var(--spacing-2) auto;
    }

    img {
        height: 60px;
    }
</style>
