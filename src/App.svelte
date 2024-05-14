<script lang="ts">
  import Playlist from "./lib/Playlist.svelte";
  import { initData, saveData } from "./lib/services/persist";

  const byPosition = (a, b) => a.position - b.position;

  const CLICK_FREQUENCY = 1000;
  const real = new Float32Array(2);
  const imag = new Float32Array(2);
  real[0] = 0;
  real[1] = 1;
  real[2] = .3;
  real[3] = 1;
  real[4] = 1;
  imag[0] = 0;
  imag[1] = -1;
  imag[2] = .3;
  imag[3] = -1;
  imag[4] = -1;

  const notHidden = song => !song.hidden

  const prepareSongs = (songs) => {
    return songs
    .filter(notHidden)
    .sort(byPosition).map((song: IndexedPlaylistItem, index) => ({
      ...song,
      index,
    }));
  };

  let sortedSongs: IndexedPlaylistItem[] = prepareSongs(initData());
  let selectedItem: IndexedPlaylistItem | undefined = sortedSongs[0];
  let audioContext: AudioContext;
  let oscillator: OscillatorNode;
  let isPaused: boolean = true;
  let isEditing: boolean = false;
  
  const createAudioNodes = () => {
    audioContext = new AudioContext();
    oscillator = audioContext.createOscillator();
    const periodicWave = audioContext.createPeriodicWave(real, imag, { disableNormalization: true });
    oscillator.setPeriodicWave(periodicWave)
    oscillator.frequency.setValueAtTime(
      CLICK_FREQUENCY,
      audioContext.currentTime
    );
    oscillator.connect(audioContext.destination);
  };

  const loopSound = (bpm) => {
    createAudioNodes();
    const delta = 60 / bpm;
    const noteLength = 0.025;
    const maximumSongMinutes = 15;
    const now = audioContext.currentTime;
    oscillator.frequency.setValueAtTime(CLICK_FREQUENCY, now);
    oscillator.frequency.setValueAtTime(0, now + noteLength);
    for (var i = 1; i < bpm * maximumSongMinutes; i++) {
      const currentDelta = delta * i;
      oscillator.frequency.setValueAtTime(CLICK_FREQUENCY, now + currentDelta);
      oscillator.frequency.setValueAtTime(0, now + currentDelta + noteLength);
    }
    oscillator.start();
  };

  const handlePlaylistSelection = (item: IndexedPlaylistItem) => {
    if (oscillator) {
      oscillator.stop();
    }
    selectedItem = item;
    loopSound(item.bpm);
    isPaused = false;
  };

  const handlePause = () => {
    if (oscillator) {
      oscillator.stop();
      isPaused = true;
    }
  };

  const handleResume = () => {
    if (!selectedItem) {
      return;
    }
    handlePlaylistSelection(selectedItem);
  };

  const handlePrevious = () => {
    const currentIndex = selectedItem.index;
    const prevItem = sortedSongs[currentIndex - 1];
    if (oscillator) {
      oscillator.stop();
    }
    selectedItem = prevItem;
    isPaused = true;
  };

  const handleNext = () => {
    const currentIndex = selectedItem.index;
    const nextItem = sortedSongs[currentIndex + 1];
    if (oscillator) {
      oscillator.stop();
    }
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
