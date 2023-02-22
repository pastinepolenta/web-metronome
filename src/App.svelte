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
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(900, audioContext.currentTime); 
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination);
    gainNode.gain.setValueAtTime(0, audioContext.currentTime)
  }

  const loopSound = (bpm) => {
    createAudioNodes()
    const delta = 60 / bpm
    const noteLength = 0.025
    const maximumSongMinutes = 15
    const now = audioContext.currentTime
    gainNode.gain.setValueAtTime(1, now)
    gainNode.gain.setValueAtTime(0, now + noteLength)
    for (var i = 1; i < bpm * maximumSongMinutes; i++) {
      const currentDelta = delta * i
      gainNode.gain.setValueAtTime(1, now + currentDelta)
      gainNode.gain.setValueAtTime(0, now + currentDelta + noteLength)
    }
    oscillator.start()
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