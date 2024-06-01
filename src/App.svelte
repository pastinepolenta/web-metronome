<script lang="ts">
  import Playlist from "./lib/Playlist.svelte";
  import Visualizer from './lib/Visualizer.svelte'
  import { initData, saveData } from "./lib/services/persist";

  const byPosition = (a, b) => a.position - b.position;

  const CLICK_FREQUENCY = 500;
  const real = new Float32Array([
    0, // DC offset
    1,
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
  const maximumSongMinutes = 15;
  const maximumSongSeconds = maximumSongMinutes * 60

  const loopSound = (bpm: number) => {
    oscillator.start()
    const beatFrequencyInSeconds = 60 / bpm

    for (
      let index = audioContext.currentTime; index < maximumSongSeconds; index += beatFrequencyInSeconds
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
    oscillator.stop()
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
  <div class="content">
  {#if selectedItem}
    <Visualizer {selectedItem} {isPaused} />
  {/if}
  <Playlist
    {selectedItem}
    {isPaused}
    songs={sortedSongs}
    onClick={handlePlaylistSelection}
  />
  </div>
</main>

<style>
  main {
    padding: 0;
  }

  .content {
    margin-top: 5rem;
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
