export const LOCAL_STORAGE_KEYS = {
    POLLS_VOTED: "pollsVoted"
}

export const setLocalStorageItem = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
}

export const getLocalStorageItem = (key) => JSON.parse(localStorage.getItem(key)) || {}