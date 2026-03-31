const DB_NAME = 'fraud-reporter';
const VERSION = 2;
const STORE_NAMES = [
    "images",
    "audios",
    "videos"
];

export function base64ToBlob(base64) {
    const [meta, data] = base64.split(',');
    const mime = meta.match(/:(.*?);/)[1];
    const binary = atob(data);
    const array = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        array[i] = binary.charCodeAt(i);
    }
    return new Blob([array], { type: mime });
}

async function openDB(db_name) {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(db_name, VERSION);
        request.onupgradeneeded = () => {
            const db = request.result;
            for (let store_name of STORE_NAMES) {
                if (!db.objectStoreNames.contains(store_name)) {
                    db.createObjectStore(store_name, {
                        keyPath: 'id',
                        autoIncrement: true
                    });
                }
            }
        }
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function addRecord(storeName, record) {
    const db = await openDB(DB_NAME);
    if (!STORE_NAMES.includes(storeName)) {
        console.warn("Referencing to undefined table in database");
    }
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const request = store.add(record);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function getRecordKeys(storeName) {
    const db = await openDB(DB_NAME);
    if (!STORE_NAMES.includes(storeName)) {
        console.warn("Referencing to undefined table in database");
    }
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const request = store.getAllKeys();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function getRecord(storeName, key) {
    const db = await openDB(DB_NAME);
    if (!STORE_NAMES.includes(storeName)) {
        console.warn("Referencing to undefined table in database");
    }
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const request = store.get(key);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function deleteRecord(storeName, key) {
    const db = await openDB(DB_NAME);
    if (!STORE_NAMES.includes(storeName)) {
        console.warn("Referencing to undefined table in database");
    }
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const request = store.delete(key);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function getAllRecords(storeName) {
    const db = await openDB(DB_NAME);
    if (!STORE_NAMES.includes(storeName)) {
        console.warn("Referencing to undefined table in database");
    }
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

