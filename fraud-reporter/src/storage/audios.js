import {addRecord, getAllRecords, getRecordKeys, getRecord, deleteRecord} from "./common";
import { Capacitor } from '@capacitor/core';

const STORE_NAME = 'audios';

export async function saveAudio(audioBlob) {
    return (!Capacitor.isNativePlatform())
        ? await addRecord(STORE_NAME, {
            audio: audioBlob,
            createdAt: new Date()
        })
        : (console.log("Native audio storage is not implemented yet") || null);
}

export async function getAudioIDs() {
    return (!Capacitor.isNativePlatform())
        ? await getRecordKeys(STORE_NAME)
        : (console.log("Native audio storage is not implemented yet") || null);
}

export async function getAudio(id) {
    return (!Capacitor.isNativePlatform())
        ? await getRecord(STORE_NAME, id)
        : (console.log("Native audio storage is not implemented yet") || null);
}

export async function deleteAudio(id) {
    return (!Capacitor.isNativePlatform())
        ? await deleteRecord(STORE_NAME, id)
        : (console.log("Native audio storage is not implemented yet") || null);
}

export async function getAllAudios() {
    return (!Capacitor.isNativePlatform())
        ? await getAllRecords(STORE_NAME)
        : (console.log("Native audio storage is not implemented yet") || null);
}
