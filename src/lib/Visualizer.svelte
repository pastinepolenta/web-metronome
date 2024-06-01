<script lang="ts">
    export let selectedItem: PlaylistItem;
    export let isPaused: boolean;
    
    const NOTE_DURATION = 500
    $: finalSpeed = selectedItem.bpm + (selectedItem.extra || 0)
    $: interval = (finalSpeed / 60) * 1000
    let showTracker = false
    setInterval(() => {
        showTracker = true
        setTimeout(() => {
            showTracker = false
        }, NOTE_DURATION)
    }, interval)

    $: console.log(finalSpeed)
    $: console.log(interval)
    // $: {
    //     while(!isPaused) {
    //         const currentTime = performance.now()
    //         if (currentTime - originTime < NOTE_DURATION) {
    //             showTracker = true
    //         }
    //     }
    // }
</script>

<div class="visualizer">
    I am the visualizer {isPaused}
    {selectedItem.title}
    {#if showTracker}
        TRACKER!
    {/if}
</div>

<style>
    .visualizer {
        background: tan;
    }
</style>
