import React, {useState, useRef, useEffect, useContext} from 'react';
import { IconButton, Box } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import {SetLastUpdateContext} from "../../context/SetLastUpdateContext";
import Decisions from "./Decisions";
import {deleteVideo} from "../../storage/videos";
import upload from "../../util/upload";

export default function VideoBox({ id, blob }) {
    const setLastUpdate = useContext(SetLastUpdateContext);
    const [isPlaying, setIsPlaying] = useState(false);
    const [videoURL, setVideoURL] = useState(null);
    const [inProgress, setInProgress] = useState(false);
    const videoRef = useRef(null);

    const handleEnded = React.useCallback(() => {
        setIsPlaying(false);
    }, [setIsPlaying]);

    useEffect(() => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        setVideoURL(url);
        return () => {
            URL.revokeObjectURL(url);
            setVideoURL(null);
        };
    }, [blob, setVideoURL]);

    const togglePlay = () => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused) {
            video.play();
            setIsPlaying(true);
        } else {
            video.pause();
            setIsPlaying(false);
        }
    }

    const handleDelete = async () => {
        await deleteVideo(id);
        setLastUpdate(Date.now());
    }

    const handleUpload = async () => {
        setInProgress(true);
        await upload(blob);
        await deleteVideo(id);
        setInProgress(false);
        setLastUpdate(Date.now());
    }

    return (
        <Box sx={{width:"100%"}}>
            <Box sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/9',
                borderRadius: 2,
                overflow: 'hidden',
                backgroundColor: '#000'
            }}>
                {videoURL && <video
                    ref={videoRef}
                    src={videoURL}
                    onEnded={handleEnded}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />}
                <Box sx={{
                    top: '50%',
                    left: '50%',
                    width: '0px',
                    height: '0px',
                    overflow: 'visible',
                    position: 'absolute'
                }}>
                    <IconButton onClick={togglePlay} sx={{
                        position: 'relative',
                        top: '-30px',
                        left: '-30px',
                        width: '60px',
                        height: '60px',
                        color: 'white',
                        bgcolor: 'rgba(0,0,0,0.4)',
                        '&:hover': { bgcolor: 'rgba(0,0,0,0.6)' }
                    }}>
                        {isPlaying && <PauseIcon fontSize="large"/>}
                        {!isPlaying && <PlayArrowIcon fontSize="large"/>}
                    </IconButton>
                </Box>
                <Box sx={{height: "20px"}}/>
            </Box>
            <Box sx={{height: "20px"}}/>
            <Decisions onDelete={handleDelete} onUpload={handleUpload} inProgress={inProgress}/>
        </Box>
    );
}