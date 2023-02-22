<script lang="ts">
  import SongComponent from './Song.svelte'
  export let songs: PlaylistItem[]
  export let onClick
  export let selectedSong
  const byPosition = (a, b) => a.position - b.position
  let sortedSongs = songs.sort(byPosition)
</script>

<ul>
	{#each sortedSongs as song}
    {#if song.position === 100}
      <li>BREAK</li>
    {/if}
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