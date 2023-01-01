<script lang="ts">
  import Playlist from './lib/Playlist.svelte'
  import songs from './data/songs'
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

  const handleClick = ({ title, bpm }) => {
    if (!audioContext) {
      audioContext = new AudioContext();
    }
    selectedSong = title
    loopSound(bpm)
  }

  const handleStop = () => {
    oscillator.stop()
    selectedSong = undefined
    clearInterval(interval)
  }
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
    font-size: 1.5rem;
  }
</style>