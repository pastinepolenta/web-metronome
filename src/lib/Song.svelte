<script lang="ts">
    import Playlist from "./Playlist.svelte";


    let wave = '/images/wave.gif'
    let play = '/images/play.svg'
    export let onClick
    export let title: PlaylistItem['title']
    export let artist: PlaylistItem['artist']
    export let bpm: PlaylistItem['bpm']
    export let isPlaying: PlaylistItem['isPlaying'] = false
</script>


<li class='song {isPlaying ? 'active' : ''}'>
    <span class='info'>
        {title.slice(0, 18)}{title.length > 18 ? '...' : ''},
        {artist}
        ({bpm})
    </span>
    {#if isPlaying}
        <img height={30} src={wave} alt=''/>
    {/if}
    
    <button on:click={onClick} disabled={isPlaying}>
        <img height={30} src={play} alt=''/>
    </button>
</li>

<style>
    .song {
        padding: 0.1rem 0.5rem;
        background: black;
        margin: 0.1rem;
        display: flex;
        align-items: center;
        font-size: 1rem;
        line-height: 1.3;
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