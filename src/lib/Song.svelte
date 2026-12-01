<script lang="ts">
    export let onClick;
    export let title: PlaylistItem["title"];
    export let artist: PlaylistItem["artist"];
    export let bpm: PlaylistItem["bpm"];
    export let extra: PlaylistItem["extra"];
    export let isPlaying: PlaylistItem["isPlaying"] = false;
    export let isPaused: PlaylistItem["isPaused"] = false;
</script>

<li class="song {isPlaying ? 'active' : ''}">
    <button class="song-button" on:click={onClick} disabled={isPlaying}>
        <span class="info">
            <span class="symbol">
            {#if isPlaying}
                {#if isPaused}
                    <i class="fa-solid fa-pause" />
                {:else}
                    <!-- <img height={30} src={wave} alt="" /> -->
                    <div class="scale-up-center"></div>
                {/if}
            {/if}
            </span>
            <span class="title">
                {title.slice(0, 15).trim()}{title.length > 15 ? "..." : ""}
            </span>
            <span class="artist">
                {artist}
            </span>
            <span class="bpm">
            {bpm}
            {#if !!extra}
                <span class="extra">
                    ({extra > 0 ? '+' : '' }{extra})
                </span>
            {/if}
            </span>
        </span>
    </button>
</li>

<style>
    @keyframes scale-up-center {
        0% {
            transform: scale(0.5);
        }
        100% {
            transform: scale(1);
        }
    }

    .scale-up-center {
        animation: scale-up-center 0.4s cubic-bezier(0.390, 0.575, 0.565, 1.000) infinite alternate-reverse both;
        border-radius: 50%;
        height: 20px;
        width:  20px;
        background: var(--darker);
    }

    .song {
        background: black;
        padding: 0.2rem;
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
        font-size: 1rem;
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
        flex: 0 0 5rem;
    }
    .extra {
        font-size: 0.8rem;
    }
    .symbol {
        flex: 0 0 1.2rem;
    }
    img {
        vertical-align: middle;
        position: absolute;
        left: 0;
    }

    @media print {
        .song {
            border-bottom: 1px solid #ccc;
            padding: 0.2rem 0;
            background: transparent;
        }

        .song button { 
            color: black;
            width: 100%;
        }

        .artist {
            display: none;
        }

        .bpm {
            display: none;
        }
    }
</style>
