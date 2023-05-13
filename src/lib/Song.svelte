<script lang="ts">
    let wave = "/images/wave.gif";
    export let onClick;
    export let title: PlaylistItem["title"];
    export let artist: PlaylistItem["artist"];
    export let bpm: PlaylistItem["bpm"];
    export let isPlaying: PlaylistItem["isPlaying"] = false;
    export let isPaused: PlaylistItem["isPaused"] = false;
</script>

<li class="song {isPlaying ? 'active' : ''}">
    <button class="song-button" on:click={onClick} disabled={isPlaying}>
        <!-- <i class="fa-regular fa-circle-play" /> -->
        <span class="info">
            {title.slice(0, 18)}{title.length > 18 ? "..." : ""},
            {artist}
            ({bpm})
        </span>
        {#if isPlaying}
            {#if isPaused}
                <i class="fa-solid fa-pause" />
            {:else}
                <img height={40} src={wave} alt="" />
            {/if}
        {/if}
    </button>
</li>

<style>
    .song {
        background: black;
        padding: 0.5rem;
        padding-right: 0.1rem;
        margin: 0.1rem;
    }
    .song.active {
        background-color: var(--main);
    }
    .song-button {
        position: relative;
        width: 100%;
        text-align: left;
        background: none;
        border: 0 none;
        padding: 0.3rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        font-size: 1.2rem;
        line-height: 1.3;
    }
    .song-button:hover {
        background: var(--main);
    }
    .song-button:disabled {
        cursor: not-allowed;
    }
    .info {
        flex: 1;
    }
    img {
        vertical-align: middle;
        position: absolute;
        right: 0;
    }
</style>
