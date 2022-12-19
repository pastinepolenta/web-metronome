<script lang="ts">
  import SongComponent from './Song.svelte'
  export let songs: Song[]
  export let onClick
  export let selectedSong
</script>

<ul>
	{#each songs as song}
		<SongComponent
      name={song.name}
      band={song.band}
      bpm={song.bpm}
      isPlaying={selectedSong === song.id}
      onClick={() => {
        onClick(song)
      }}
    />
	{/each}
</ul>

<style>
  ul {
    margin-bottom: 1rem;
  }
</style>