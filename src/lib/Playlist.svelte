<script lang="ts">
  import SongComponent from "./Song.svelte";
  export let songs: PlaylistItem[];
  export let onClick;
  export let selectedItem: PlaylistItem | undefined;
  export let isPaused: boolean;
</script>

<ul>
  {#each songs as song}
    <!-- {#if song.position === 100}
      <li>BREAK</li>
    {/if} -->
    <SongComponent
      title={song.title}
      artist={song.artist}
      bpm={song.bpm}
      isPlaying={selectedItem?.title === song.title}
      {isPaused}
      onClick={() => {
        onClick(song);
      }}
    />
  {/each}
</ul>

<style>
  ul {
    margin-bottom: 10rem;
  }
</style>
