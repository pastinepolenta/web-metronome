type Song = {
    title: string
    artist: string
    bpm: number
}

interface Sortable {
    position: number
}

interface Playable {
    isPlaying?: boolean
}

type PlaylistItem = Song & Sortable & Playable