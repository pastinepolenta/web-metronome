<script lang="ts">
  import Playlist from './lib/Playlist.svelte'
  let selectedSong: string
  let audioContext
  let oscillator: OscillatorNode
  let interval

  const playSound = () => {
    if (oscillator) {
      oscillator.stop()
      oscillator.disconnect()
    }
    oscillator = audioContext.createOscillator();
    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(1000, audioContext.currentTime); 
    oscillator.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.005);
  }

  const loopSound = (bpm) => {
    playSound()
    clearInterval(interval)
    interval = setInterval(playSound, 60 * 1000 / bpm)
  }

  const handleClick = ({ id, bpm }) => {
    if (!audioContext) {
      audioContext = new AudioContext();
    }
    selectedSong = id
    loopSound(bpm)
  }

  const handleStop = () => {
    oscillator.stop()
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
  <button class='stop' on:click={handleStop}>STOP</button>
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