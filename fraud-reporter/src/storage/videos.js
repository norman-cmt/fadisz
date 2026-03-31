import {addRecord, deleteRecord, getAllRecords, getRecord, getRecordKeys} from "./common";
import { Capacitor } from '@capacitor/core';

const STORE_NAME = 'videos';

export async function saveVideo(videoBlob) {
    return (!Capacitor.isNativePlatform())
        ? await addRecord(STORE_NAME, {
            video: videoBlob,
            createdAt: new Date()
        })
        : (console.log("Native video storage is not implemented yet") || null);
}

export async function getVideoIDs() {
    return (!Capacitor.isNativePlatform())
        ? await getRecordKeys(STORE_NAME)
        : (console.log("Native video storage is not implemented yet") || null);
}

export async function getVideo(id) {
    return (!Capacitor.isNativePlatform())
        ? await getRecord(STORE_NAME, id)
        : (console.log("Native video storage is not implemented yet") || null);
}

export async function deleteVideo(id) {
    return (!Capacitor.isNativePlatform())
        ? await deleteRecord(STORE_NAME, id)
        : (console.log("Native video storage is not implemented yet") || null);
}

export async function getAllVideos() {
    return (!Capacitor.isNativePlatform())
        ? await getAllRecords(STORE_NAME)
        : (console.log("Native video storage is not implemented yet") || null);
}
