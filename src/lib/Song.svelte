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
    {/if}
    
    <button on:click={onClick} disabled={isPlaying}>
        <img height={50} src={play} alt=''/>
    </button>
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
    button:disabled {
        opacity: 0.2;
        cursor: not-allowed;
    }
    img {
        vertical-align: middle;
    }
</style>