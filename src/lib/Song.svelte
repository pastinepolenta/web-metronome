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
        {#if isPlaying}
            {#if isPaused}
                <i class="fa-solid fa-pause" />
            {:else}
                <img height={30} src={wave} alt="" />
            {/if}
        {/if}
        <span class="info">
            <span class="padding"/>
            <span class="title">
                {title.slice(0, 18)}{title.length > 18 ? "..." : ""}
            </span>
            <span class="artist">
                {artist}
            </span>
            <span class="bpm">
            {bpm}
            </span>
        </span>
    </button>
</li>

<style>
    .song {
        background: black;
        padding: 0.3rem;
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
        display: flex;
        align-items: center;
    }
    .title {
        flex: 2;
    }
    .artist {
        font-size: 0.9rem;
        flex: 1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .bpm {
        font-family: 'Courier New', Courier, monospace;
        flex: 0 0 3rem;
    }
    .padding {
        flex: 0 0 2rem;
    }
    img {
        vertical-align: middle;
        position: absolute;
        left: 0;
    }
</style>
