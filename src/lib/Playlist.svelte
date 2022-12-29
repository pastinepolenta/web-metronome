<script lang="ts">
  import SongComponent from './Song.svelte'
  export let songs: PlaylistItem[]
  export let onClick
  export let selectedSong
</script>

<ul>
	{#each songs as song}
		<SongComponent
      title={song.title}
      artist={song.artist}
      bpm={song.bpm}
      isPlaying={selectedSong === song.title}
      onClick={() => {
        onClick(song)
      }}
    />
	{/each}
</ul>

<style>
  ul {
    margin-bottom: 4rem;
  }
</style>