import React from "react";
import CameraPage from "../../common/CameraPage";
import {Button, Grid, Box} from "@mui/material";

import { Capacitor } from '@capacitor/core';
import { Camera, CameraSource, CameraResultType } from '@capacitor/camera';

import { saveImage } from "../../storage/images"
import AppPage from "../../common/AppPage";

const captureAudio = async () => {
    window.location.hash = "/audio";
}

const capturePhoto = async () => {
    let photo = null;
    if (Capacitor.isNativePlatform()) {
        try {
            photo = await Camera.getPhoto({
                quality: 80,
                resultType: CameraResultType.Base64,
                source: CameraSource.Camera,
            });
        } catch (e) {
            window.location.hash = "/photo";
        }
    } else {
        window.location.hash = "/photo";
    }
    if (photo) {
        await saveImage(photo.base64);
    }
};

const captureVideo = async () => {
    window.location.hash = "/video";
}

function RecordPageContents() {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="normal"
            gap={2}
            height="100%"
        >
            <Box sx={{height:"50px"}}/>
            <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={captureAudio}
                sx={{
                    maxWidth: "80%",
                    height: 100
                }}
            >
                Hang
            </Button>

            <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={capturePhoto}
                sx={{
                    maxWidth: "80%",
                    height: 100
                }}
            >
                Fotó
            </Button>

            <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={captureVideo}
                sx={{
                    maxWidth: "80%",
                    height: 100
                }}
            >
                Videó
            </Button>
        </Box>
    );
}

export default function RecordPage() {
    return (
        <AppPage>
            <RecordPageContents/>
        </AppPage>
    );
}