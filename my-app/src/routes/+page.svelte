<script>
    import Header from "../components/header.svelte"
    import Main from "../components/main.svelte"
    import Top10Visualisatie from "../components/top10Visualisatie.svelte"
    import WieIsLanger from "../components/wieIsLanger.svelte"
    import TotaalGrafiek from "../components/totaalgrafiek.svelte"
    export let data
    data = data.props.data
</script>

<!-- lettertypes inladen in de header -->
<svelte:head>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Expletus+Sans:wght@400;700&display=swap" rel="stylesheet">
    <title>Filmverse</title>
    <link rel="icon" href="./logo.png" />
</svelte:head>

<Header />

<main>

    <TotaalGrafiek {data}/>

    <Top10Visualisatie {data}/>

</main>


<style>
    /* algemene variabelen */
    :root {
        /* kleuren */
        --primary-color: #BF2A37;
        --secondary-color: #590202;
        --third-color: #D98B48;

        --background-color: #F2D0A7;

        /* letters */
        --header-font: 'Expletus Sans', sans-serif;
    }

    /* algemene stijl voor de hele pagina */
    :global(body) {
        margin: 0;
        background-color: var(--background-color);
        font-family: sans-serif;
    }

    main {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
</style>