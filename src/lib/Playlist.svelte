<script lang="ts">
  import SongComponent from "./Song.svelte";
  export let songs: PlaylistItem[];
  export let onClick;
  export let selectedItem: PlaylistItem | undefined = songs[0]
  export let isPaused: boolean;
</script>

<ul>
  {#each songs as song}
    <SongComponent
      title={song.title}
      artist={song.artist}
      bpm={song.bpm}
      extra={song.extra}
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
    margin-top: 6rem;
  }

  @media print {
    ul {
      margin-top: 1rem;
      columns: 2;
      column-rule: solid 2px;
    }
  }
</style>
