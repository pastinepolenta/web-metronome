<script lang="ts">
  import Playlist from "./lib/Playlist.svelte";
  import { initData, saveData } from "./lib/services/persist";

  const byPosition = (a, b) => a.position - b.position;

  const prepareSongs = (songs) => {
    return songs.sort(byPosition).map((song: IndexedPlaylistItem, index) => ({
      ...song,
      index,
    }));
  };

  let sortedSongs: IndexedPlaylistItem[] = prepareSongs(initData());
  let selectedItem: IndexedPlaylistItem | undefined;
  let audioContext: AudioContext;
  let oscillator: OscillatorNode;
  let isPaused: boolean = false;
  let isEditing: boolean = false;

  const CLICK_FREQUENCY = 900;

  const createAudioNodes = () => {
    audioContext = new AudioContext();
    oscillator = audioContext.createOscillator();
    oscillator.type = "square";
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
    if (!selectedItem || !oscillator) {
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
          <i class="fa-solid fa-check" />
        </button>
        <button class="action action-small" on:click={handleMoveUp}>
          <i class="fa-solid fa-arrow-up" />
        </button>
        <button class="action action-small" on:click={handleMoveDown}>
          <i class="fa-solid fa-arrow-down" />
        </button>
      {:else}
        <button class="action action-small" on:click={handleEditMode}>
          <i class="fa-solid fa-pencil" />
        </button>
      {/if}
    </div>
    <div class="actions-right">
      {#if !isEditing}
        {#if selectedItem}
          <button class="action" on:click={handlePrevious}>
            <i class="fa-solid fa-backward-step" />
          </button>
          {#if isPaused}
            <button class="action" on:click={handleResume}>
              <i class="fa-regular fa-circle-play" />
            </button>
          {:else}
            <button class="action" on:click={handlePause}>
              <i class="fa-regular fa-circle-pause" />
            </button>
          {/if}
          <button class="action" on:click={handleNext}>
            <i class="fa-solid fa-forward-step" />
          </button>
        {/if}
      {/if}
    </div>
  </div>
</main>

<style>
  main {
    padding: 1rem;
  }

  .actions-bar {
    position: fixed;
    bottom: 0;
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
    padding: 0.3rem 1rem;
    border-radius: 2px;
    display: block;
    font-size: 6rem;
    box-sizing: border-box;
    border-left: 1px solid white;
  }

  .action-small {
    font-size: 2rem;
    padding: 0 1.5rem;
  }
</style>
