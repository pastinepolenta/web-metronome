<script lang="ts">
  import Playlist from './lib/Playlist.svelte'
  let selectedSong;
  let interval
  const audio = new Audio('/sounds/stick.mp3');

	const handleClick = ({ id, bpm}) => {
    audio.pause()
    clearInterval(interval)
		selectedSong = id
    audio.play();
    interval = setInterval(() => {
      audio.pause()
      audio.play()
    }, 60 * 1000 / bpm)
	}

  const stop = (event) => {
    audio.pause()
    selectedSong = undefined
    clearInterval(interval)
  }

  let songs: Song[] = [
    {
      id: 1,
      name: 'Celebrity skin',
      band: 'Hole',
      bpm: 134
    },
    {
      id: 2,
      name: 'Fat lip',
      band: 'Sam 41',
      bpm: 98
    },
    {
      id: 3,
      name: "What's my age again",
      band: 'Blink 182',
      bpm: 160,
    }
  ]
</script>

<main>
  <Playlist
    selectedSong={selectedSong}
    songs={songs}
    onClick={handleClick}
  />
  <button class='stop' on:click={stop}>STOP</button>
</main>

<style>
  main {
    padding: 1rem;
  }

  .stop {
    position: fixed;
    bottom: 1rem;
    left: 1rem;
    right: 1rem;
    border: 0 none;
    background: var(--main);
    color: white;
    padding: 0.5rem;
    border-radius: 2px;
    display: block;
  }
</style>