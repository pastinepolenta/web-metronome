<script lang="ts">
  import Playlist from './lib/Playlist.svelte'
  import songs from './data/songs'
  let selectedSong: string
  let audioContext: AudioContext
  let oscillator: OscillatorNode

  const CLICK_FREQUENCY = 900

  const createAudioNodes = () => {
    audioContext = new AudioContext();
    oscillator = audioContext.createOscillator();
    oscillator.type = 'square'
    oscillator.frequency.setValueAtTime(CLICK_FREQUENCY, audioContext.currentTime); 
    oscillator.connect(audioContext.destination)
  }

  const loopSound = (bpm) => {
    createAudioNodes()
    const delta = 60 / bpm
    const noteLength = 0.025
    const maximumSongMinutes = 15
    const now = audioContext.currentTime
    oscillator.frequency.setValueAtTime(CLICK_FREQUENCY, now)
    oscillator.frequency.setValueAtTime(0, now + noteLength)
    for (var i = 1; i < bpm * maximumSongMinutes; i++) {
      const currentDelta = delta * i
      oscillator.frequency.setValueAtTime(CLICK_FREQUENCY, now + currentDelta)
      oscillator.frequency.setValueAtTime(0, now + currentDelta + noteLength)
    }
    oscillator.start()
  }

  const handlePlaylistSelection = ({ title, bpm }) => {
    if (oscillator) {
      oscillator.stop()
    }
    selectedSong = title
    loopSound(bpm)
  }

  const handleStop = () => {
    if (oscillator) {
      oscillator.stop()
    }
    selectedSong = undefined
  }
</script>

<main>
  <Playlist
    selectedSong={selectedSong}
    songs={songs}
    onClick={handlePlaylistSelection}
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
    border: 0 none;
    background: var(--main);
    color: white;
    padding: 0.5rem;
    border-radius: 2px;
    display: block;
    font-size: 1.5rem;
    width: calc(100% - 2rem);
    box-sizing: border-box;
  }
</style>