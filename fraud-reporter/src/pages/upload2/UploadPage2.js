import ImageBox from "./ImageBox";
import VideoBox from "./VideoBox";
import AudioBox from "./AudioBox";
import AppPage from "../../common/AppPage";
import {Box, Button, Typography} from "@mui/material";
import React, {useContext, useEffect, useState} from "react";
import {LastUpdateContext} from "../../context/LastUpdateContext";
import {SetLastUpdateContext} from "../../context/SetLastUpdateContext";
import {getImageIDs, getImage} from "../../storage/images";
import {getVideoIDs, getVideo} from "../../storage/videos";
import {getAudioIDs, getAudio} from "../../storage/audios";

export default function UploadPage2() {
    const lastUpdate = useContext(LastUpdateContext);
    const setLastUpdate = useContext(SetLastUpdateContext);

    const [imageIDs, setImageIDs] = useState(null);
    const [videoIDs, setVideoIDs] = useState(null);
    const [audioIDs, setAudioIDs] = useState(null);

    const [firstAudio, setFirstAudio] = useState(null);
    const [firstVideo, setFirstVideo] = useState(null);
    const [firstImage, setFirstImage] = useState(null);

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

    useEffect(() => {
        async function loadFirstAudio() {
            if (!audioIDs) return null;
            if (audioIDs.length === 0) {
                setFirstAudio(null);
                return null;
            }
            const firstAudio = await getAudio(audioIDs[0]);
            setFirstAudio(firstAudio);
        }
        loadFirstAudio();
    }, [audioIDs]);

    useEffect(() => {
        async function loadFirstImage() {
            if (!imageIDs) return null;
            if (imageIDs.length === 0) {
                setFirstImage(null);
                return null;
            }
            const firstImage = await getImage(imageIDs[0]);
            setFirstImage(firstImage);
        }
        loadFirstImage();
    }, [imageIDs]);

    useEffect(() => {
        async function loadFirstVideo() {
            if (!videoIDs) return null;
            if (videoIDs.length === 0) {
                setFirstVideo(null);
                return null;
            }
            const firstVideo = await getVideo(videoIDs[0]);
            setFirstVideo(firstVideo);
        }
        loadFirstVideo();
    }, [videoIDs]);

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
                {firstAudio && <AudioBox id={audioIDs[0]} blob={firstAudio.audio}/>}
                {!firstAudio && firstImage && <ImageBox id={imageIDs[0]} blob={firstImage.image}/>}
                {!firstAudio && !firstImage && firstVideo && <VideoBox id={videoIDs[0]} blob={firstVideo.video}/>}

                {!firstAudio && !firstImage && !firstVideo && <React.Fragment>
                    <Box sx={{height:"50px"}}/>
                    <Typography variant={"h2"} color={"#444444"} textAlign={"center"}>
                        A tárhely üres
                    </Typography>
                </React.Fragment>}
            </Box>
        </AppPage>
    );
}