import songs from '../../data/songs'
import setlist from '../../data/setlists/2025-04-16'

const setlistSongs: PlaylistItem[] = setlist.map((id, index) => {
    const song = songs.find(song => song.id === id)
    if (!song) {
        throw new Error(`Missing song for id ${id}`)
    }
    return {
        ...song,
        position: index
    }
})

export const initData = (): PlaylistItem[] => {
    const existingData = loadData()
    if (!existingData) {
        saveData(setlistSongs)
        return setlistSongs
    }
    return existingData
}

export const loadData = (key = 'DATA') => {
    return JSON.parse(localStorage.getItem(key))
}

export const saveData = (data, key = 'DATA') => {
    localStorage.setItem(key, JSON.stringify(data))
}