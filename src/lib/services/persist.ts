import songs from '../../data/songs'

export const initData = () => {
    const existingData = loadData()
    if (!existingData) {
        saveData(songs)
        return loadData()
    }
    return existingData
}

export const loadData = (key = 'DATA') => {
    return JSON.parse(localStorage.getItem(key))
}

export const saveData = (data, key = 'DATA') => {
    localStorage.setItem(key, JSON.stringify(data))
}