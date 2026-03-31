import React, {useContext, useEffect, useState, useCallback} from 'react';
import styled from 'styled-components';

import {Button, Box, Typography} from "@mui/material";
import LinearProgress from '@mui/material/LinearProgress';
import AppPage from "../../common/AppPage";

import { SetLastUpdateContext } from "../../context/SetLastUpdateContext";
import { LastUpdateContext } from "../../context/LastUpdateContext";

import upload from "../../util/upload";

import { getImageIDs, getImage, deleteImage } from "../../storage/images";
import { getVideoIDs, getVideo, deleteVideo } from "../../storage/videos";
import { getAudioIDs, getAudio, deleteAudio } from "../../storage/audios";

export default function UploadPage() {
    const lastUpdate = useContext(LastUpdateContext);
    const setLastUpdate = useContext(SetLastUpdateContext);

    const [imageIDs, setImageIDs] = useState(null);
    const [videoIDs, setVideoIDs] = useState(null);
    const [audioIDs, setAudioIDs] = useState(null);
    const [progress, setProgress] = useState(null);

    useEffect(() => {
        async function loadImageIDs() {
            const result = await getImageIDs();
            setImageIDs(result);
        }
        loadImageIDs();
    }, [lastUpdate]);

    useEffect(() => {
        async function loadVideoIDs() {
            const result = await getVideoIDs();
            setVideoIDs(result);
        }
        loadVideoIDs();
    }, [lastUpdate]);

    useEffect(() => {
        async function loadAudioIDs() {
            const result = await getAudioIDs();
            setAudioIDs(result);
        }
        loadAudioIDs();
    }, [lastUpdate]);

    // handle function for uploading all
    const handleUploadAll = useCallback(async () => {
        const sumItems = imageIDs.length + videoIDs.length + audioIDs.length;
        let doneItems = 0;
        setProgress(0);

        const updatePercent = () => {
            setProgress(Math.floor(doneItems / sumItems * 100));
        }

        console.log("Uploading audio files...", audioIDs);
        for(const audioID of audioIDs) {
            const audio = await getAudio(audioID);
            console.log(audioID, audio);
            await upload(audio.audio);
            doneItems++;
            updatePercent();
        }

        console.log("Uploading image files...", imageIDs);
        for(const imageID of imageIDs) {
            const image = await getImage(imageID);
            console.log(imageID, image);
            await upload(image.image);
            doneItems++;
            updatePercent();
        }

        console.log("Uploading video files...", videoIDs);
        for(const videoID of videoIDs) {
            const video = await getVideo(videoID);
            console.log(videoID, video);
            await upload(video.video);
            doneItems++;
            updatePercent();
        }

        console.log("Deleting everything");
        for(const audioID of audioIDs) {
            await deleteAudio(audioID);
        }
        for(const imageID of imageIDs) {
            await deleteImage(imageID);
        }
        for(const videoID of videoIDs) {
            await deleteVideo(videoID);
        }

        setLastUpdate(Date.now());
        setProgress(null);
    }, [imageIDs, videoIDs, audioIDs, setLastUpdate]);

    // handler function for deleting all
    const handleDeleteAll = useCallback(async () => {
        for(const audioID of audioIDs) {
            await deleteAudio(audioID);
        }
        for(const imageID of imageIDs) {
            await deleteImage(imageID);
        }
        for(const videoID of videoIDs) {
            await deleteVideo(videoID);
        }
        setLastUpdate(Date.now());
    }, [imageIDs, videoIDs, audioIDs, setLastUpdate]);

    const handleReview = () => {
       window.location.hash = "/upload2";
    };

    // do not display the page if the items are loading
    if (imageIDs === null || videoIDs === null || audioIDs === null) {
        return (
            <AppPage>
                <Box sx={{height:"50px"}}/>
                Betöltés...
            </AppPage>
        );
    }

    // display an "empty" text if the page is empty
    if (imageIDs.length === 0 && videoIDs.length === 0 && audioIDs.length === 0) {
        return (
            <AppPage>
                <Box sx={{height:"50px"}}/>
                <Typography variant={"h2"} color={"#444444"} textAlign={"center"}>
                    A tárhely üres
                </Typography>
            </AppPage>
        );
    }

    return (
        <AppPage>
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
                    onClick={handleUploadAll}
                    sx={{
                        maxWidth: "80%",
                        height: 100
                    }}
                >
                    {progress !== null && <LinearProgress
                        variant="determinate"
                        value={progress}
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            opacity: 0.7
                        }}
                    />}
                    {progress !== null && "Feltöltés folyamatban..."}
                    {progress === null && "Összes tartalom beküldése"}
                </Button>

                <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    onClick={handleReview}
                    sx={{
                        maxWidth: "80%",
                        height: 100
                    }}
                >
                    Tartalmak áttekintése
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    size="large"
                    fullWidth
                    onClick={handleDeleteAll}
                    sx={{
                        maxWidth: "80%",
                        height: 100
                    }}
                >
                    Tárhely kiürítése
                </Button>
            </Box>
        </AppPage>
    );
}
