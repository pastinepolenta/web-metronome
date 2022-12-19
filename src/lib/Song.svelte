<script lang="ts">
    let wave = '/images/wave.gif'
    let play = '/images/play.svg'
    export let onClick
    export let name: Song['name']
    export let band: Song['band']
    export let bpm: Song['bpm']
    export let isPlaying: Song['isPlaying'] = false
</script>


<li class='song {isPlaying ? 'active' : ''}'>
    <span class='info'>
        {name},
        {band}
        ({bpm})
    </span>
    {#if isPlaying}
        <img height={50} src={wave} alt=''/>
    {:else}
        <button>
            <img height={50} src={play} alt='' on:click={onClick}/>
        </button>
    {/if}
</li>

<style>
    .song {
        padding: 0.5rem;
        background: black;
        margin: 0.1rem;
        display: flex;
        align-items: center;
        height: 2.5rem;
    }
    .song.active {
        background-color: var(--main);
    }
    .info {
        flex: 1;
    }
    button {
        background: none;
        border: 0 none;
        padding: 0.2rem;
        cursor: pointer;
        border-radius: 50%;
    }
    button:hover {
        background: var(--main);
    }
    img {
        vertical-align: middle;
    }
</style>