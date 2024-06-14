<script lang="ts">
  import Playlist from "./lib/Playlist.svelte";
  import { initData, saveData } from "./lib/services/persist";

  const byPosition = (a, b) => a.position - b.position;

  const CLICK_FREQUENCY = 500;
  // const real = new Float32Array([0, 1, 0, 1, 1, 0])
  // const imag = new Float32Array([1, -.1, -.1, -0.1, -.1, -1]);
  // const real = new Float32Array(2)
  // const imag = new Float32Array(2)

  const real = new Float32Array([
    0, // DC offset
    1, // 100
    // 0, // 200
    // .1, // 300
    // .1, // 400
    // 0, // 500
    // .1, // 600
    // .1, // 700
    // .3, // 800
    // .5, // 900
    // .5, // 1000
    // .5, // 1100
    // 1, // 1200
    // 1, // 1300
    // .5, // 1400
    // .5, // 1500
    // .5, // 1600
    // .4, // 1700
    // .4, // 1800
    // .4, // 1900
    // .4, // 2000
    // .4, // 2100
    // .4, // 2200
    // .4, // 2300
    // .4, // 2400
    // 0, // 2500
    // .4, // 2600
    // 0, // 2700
    // .8, // 2800
    // .5, // 2900
    // .8, // 3000
    // .4, // 3100
    // .4, // 3200
    // .4, // 3300
    // .4, // 3400
    // .4, // 3500
    // 0, // 3600
    // 0, // 3700
    // 0, // 3800
    // 0, // 3900
    // .4, // 4000
    // .4, // 4100
    // .4, // 4200
    // .4, // 4300
    // .4, // 4400
    // .4, // 4500
    // .4, // 4600
    // .4, // 4700
    // .4, // 4800
    // .4, // 4900
    // .4, // 5000
    // .4, // 5100
    // .4, // 5200
    // .4, // 5300
    // .4, // 5400
    // .4, // 5500
    // .4, // 5600
    // .4, // 5700
    // .4, // 5800
    // .4, // 5900
    // .4, // 6000
  ]);
  const imag = new Float32Array(real.length);

  const notHidden = song => !song.hidden

  const prepareSongs = (songs) => {
    return songs
    .filter(notHidden)
    .sort(byPosition).map((song: IndexedPlaylistItem, index) => ({
      ...song,
      index,
    }));
  };

  const SAMPLE_RATE = 48000
  let sortedSongs: IndexedPlaylistItem[] = prepareSongs(initData());
  let selectedItem: IndexedPlaylistItem | undefined = sortedSongs[0];
  let audioContext: AudioContext;
  let gainNode: GainNode
  let oscillator: OscillatorNode

  audioContext = new AudioContext({
    latencyHint: 'interactive',
    sampleRate: SAMPLE_RATE
  });

  const periodicWave = audioContext.createPeriodicWave(
    real,
    imag,
    { disableNormalization: true }
  );

  let isPaused: boolean = true;
  let isEditing: boolean = false;
  const noteLength = 0.2;
  const maximumSongMinutes = 30;
  const maximumSongSeconds = maximumSongMinutes * 60

  const loopSound = (bpm: number) => {
    const currentTime = audioContext.currentTime
    gainNode.gain.setValueAtTime(0, currentTime);
    oscillator.start()
    const beatFrequencyInSeconds = 60 / bpm

    for (
      let index = currentTime; index < maximumSongSeconds; index += beatFrequencyInSeconds
    ) {
      const muteTime = index + noteLength
      //gainNode.gain.setValueAtTime(0, muteTime)
      //gainNode.gain.setValueAtTime(1, index)
      gainNode.gain.setValueAtTime(1, index);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, muteTime);
    }
  };

  const playItem = (item: IndexedPlaylistItem) => {
    selectedItem = item;
    isPaused = false;
    oscillator = audioContext.createOscillator();
    gainNode = audioContext.createGain();
    //oscillator.type = 'custom'
    oscillator.frequency.value = CLICK_FREQUENCY
    oscillator.setPeriodicWave(periodicWave)
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    loopSound(item.bpm + (item.extra || 0));
  };

  const stopCurrent = () => {
    if (oscillator) {
      if (oscillator.context.state === 'running') {
        oscillator.stop()
      }
      oscillator = undefined
    }
  }

  const handlePause = () => {
    isPaused = true;
    stopCurrent()
  };

  const handlePlaylistSelection = (item) => {
    handlePause()
    selectedItem = item
  }

  const handleResume = () => {
    if (!selectedItem) {
      return;
    }
    playItem(selectedItem);
  };

  const handlePrevious = () => {
    stopCurrent()
    const currentIndex = selectedItem.index;
    const prevItem = sortedSongs[currentIndex - 1];
    selectedItem = prevItem;
    isPaused = true;
  };

  const handleNext = () => {
    stopCurrent()
    const currentIndex = selectedItem.index;
    const nextItem = sortedSongs[currentIndex + 1];
    selectedItem = nextItem;
    isPaused = true;
  };

  const handleEditMode = () => {
    isEditing = !isEditing;
  };

  const handleMoveUp = () => {
    const currentIndex = selectedItem.index;
    const prevItem = sortedSongs[currentIndex - 1];
    const currentPosition = selectedItem.position;
    selectedItem.position = prevItem.position;
    prevItem.position = currentPosition;
    sortedSongs = prepareSongs(sortedSongs);

    // re-select the item to update its "index"
    selectedItem = sortedSongs.find(
      (song) => song.title === selectedItem.title
    );

    // persist settings
    saveData(sortedSongs);
  };

  const handleMoveDown = () => {
    const currentIndex = selectedItem.index;
    const nextItem = sortedSongs[currentIndex + 1];
    const currentPosition = selectedItem.position;
    selectedItem.position = nextItem.position;
    nextItem.position = currentPosition;
    sortedSongs = prepareSongs(sortedSongs);

    // re-select the item to update its "index"
    selectedItem = sortedSongs.find(
      (song) => song.title === selectedItem.title
    );

    saveData(sortedSongs);
  };
</script>

<main>
  <Playlist
    {selectedItem}
    {isPaused}
    songs={sortedSongs}
    onClick={handlePlaylistSelection}
  />
  <div class="actions-bar">
    <div class="actions-left">
      {#if isEditing}
        <button class="action action-small" on:click={handleEditMode}>
          <span class="material-symbols-rounded">check</span>
        </button>
        <button class="action action-small" on:click={handleMoveUp}>
          <span class="material-symbols-rounded">arrow_upward</span>
        </button>
        <button class="action action-small" on:click={handleMoveDown}>
          <span class="material-symbols-rounded">arrow_downward</span>
        </button>
      {:else}
        <button class="action action-small" on:click={handleEditMode}>
          <span class="material-symbols-rounded">edit</span>
        </button>
      {/if}
    </div>
    <div class="actions-right">
      {#if !isEditing}
        {#if selectedItem}
          <button disabled={selectedItem.index === 0} class="action" on:click={handlePrevious}>
            <span class="material-symbols-rounded">skip_previous</span>
          </button>
          {#if isPaused}
            <button class="action" on:click={handleResume}>
              <span class="material-symbols-rounded">play_arrow</span>
            </button>
          {:else}
            <button class="action" on:click={handlePause}>
              <span class="material-symbols-rounded">pause</span>
            </button>
          {/if}
          <button disabled={selectedItem.index === sortedSongs.length - 1} class="action" on:click={handleNext}>
            <span class="material-symbols-rounded">skip_next</span>
          </button>
        {/if}
      {/if}
    </div>
  </div>
</main>

<style>
  main {
    padding: 0;
  }

  .actions-bar {
    position: fixed;
    top: 0;
    left: 0;
    background: var(--main);
    width: 100%;
    display: flex;
    min-height: 4.5rem;
    align-items: center;
    justify-content: center;
  }

  .actions-left {
    display: flex;
    flex: 1;
  }

  .actions-right {
    display: flex;
  }

  .action {
    background: transparent;
    color: white;
    border: 0 none;
    border-radius: 2px;
    display: block;
    box-sizing: border-box;
    font-size: 4rem;
    line-height: 1;
    padding: 0;

    &:disabled {
      color: rgb(167, 118, 148);
    }
  }

  .action-small {
    padding: 0;
    font-size: 2rem;
  }
  
  .material-symbols-rounded {
    font-size: inherit;
    padding: 0;
    line-height: 1;
    display: block;
  }
</style>
