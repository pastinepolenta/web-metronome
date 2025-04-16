interface Song extends Hideable {
    id: string
    title: string
    artist: string
    bpm: number
    extra?: number
    length: number
}

interface Sortable {
    position: number
}

interface Playable {
    isPlaying?: boolean
    isPaused?: boolean
}

interface Indexable {
    index: number
}

interface Hideable {
    hidden?: boolean
}

type PlaylistItem = Song & Sortable & Playable & Hideable

type SetlistItem = Song[id]

type IndexedPlaylistItem = PlaylistItem & Indexable