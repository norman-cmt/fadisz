import {addRecord, getAllRecords, base64ToBlob, getRecordKeys, getRecord, deleteRecord} from "./common";
import { Capacitor } from '@capacitor/core';

const STORE_NAME = 'images';

export async function saveImage(base64Image) {
    return (!Capacitor.isNativePlatform())
        ? await addRecord(STORE_NAME, {
            image: base64ToBlob(base64Image),
            createdAt: new Date()
        })
        : (console.log("Native image storage is not implemented yet") || null);
}

export async function getImageIDs() {
    return (!Capacitor.isNativePlatform())
        ? await getRecordKeys(STORE_NAME)
        : (console.log("Native image storage is not implemented yet") || null);
}

export async function getImage(id) {
    return (!Capacitor.isNativePlatform())
        ? await getRecord(STORE_NAME, id)
        : (console.log("Native image storage is not implemented yet") || null);
}

export async function deleteImage(id) {
    return (!Capacitor.isNativePlatform())
        ? await deleteRecord(STORE_NAME, id)
        : (console.log("Native image storage is not implemented yet") || null);
}

export async function getAllImages() {
    return (!Capacitor.isNativePlatform())
        ? await getAllRecords(STORE_NAME)
        : (console.log("Native image storage is not implemented yet") || null);
}
