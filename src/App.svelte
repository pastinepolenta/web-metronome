<script lang="ts">
  import Playlist from './lib/Playlist.svelte'
  import songs from './data/songs'
  let interval
  let selectedSong: string
  let audioContext
  let oscillator: OscillatorNode
  let gainNode: GainNode

  const createAudioNodes = () => {
    audioContext = new AudioContext();
    oscillator = audioContext.createOscillator();
    gainNode = audioContext.createGain();
    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime); 
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination);
    gainNode.gain.setValueAtTime(0, audioContext.currentTime)
    oscillator.start()
  }

  const loopSound = (bpm) => {
    createAudioNodes()
    let delta = 60 / bpm
    let noteLength = 0.05
    gainNode.gain.setValueAtTime(1, audioContext.currentTime)
    gainNode.gain.setValueAtTime(0, audioContext.currentTime + noteLength)
    for (var i = 1; i < bpm * 10; i++) {
      const currentDelta = delta * i
      gainNode.gain.setValueAtTime(1, audioContext.currentTime + currentDelta)
      gainNode.gain.setValueAtTime(0, audioContext.currentTime + currentDelta + noteLength)
    }
  }

  const handleClick = ({ title, bpm }) => {
    if (oscillator) {
      oscillator.stop()
      oscillator.disconnect()
      gainNode.disconnect()
    }
    selectedSong = title
    loopSound(bpm)
  }

  const handleStop = () => {
    oscillator.stop()
    oscillator.disconnect()
    gainNode.disconnect()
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