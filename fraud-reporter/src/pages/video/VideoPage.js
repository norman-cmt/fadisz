import React, {useState, useEffect, useContext} from 'react';
import styled from 'styled-components';

import { Grid, IconButton } from "@mui/material";
import CameraPage from "../../common/CameraPage";
import FlipCameraIosIcon from '@mui/icons-material/FlipCameraIos';
import CircleButton from "../../common/CircleButton";

import { SetLastUpdateContext } from "../../context/SetLastUpdateContext";

import { saveVideo } from "../../storage/videos"

const TIME_SLICE = 500;

function FlipCameraButton({onClick}) {
    return (
        <CircleButton boxsx={{
            backgroundColor: "#9999CC"
        }}>
            <IconButton onClick={onClick}>
                <FlipCameraIosIcon sx={{width: "80%", height:"80%", padding:"10%"}}/>
            </IconButton>
        </CircleButton>
    );
}

function RecordButton({onClick, isRecording}) {
    return (
        <CircleButton onClick={onClick} boxsx={{
            transition: 'all 0.3s ease',
            borderRadius: isRecording ? 6 : '50%',
            height: isRecording ? '50%' : '60%',
            backgroundColor: isRecording ? '#0000CC' : '#AA0000',
        }}/>
    );
}

const TimerBox = styled('div')(({ isRecording }) => ({
    margin: '0px 6px',
    padding: '6px 6px',
    borderRadius: '12px',
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: isRecording ? 'red' : 'white',
    fontFamily: 'monospace',
    fontSize: '1rem',
    fontWeight: 500,
    minWidth: 60,
    textAlign: 'center',
    boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
}));

function TimeDisplay({seconds, isRecording}) {
    const formatTime = (seconds) => [
        Math.floor(seconds / 60).toString().padStart(2,'0'),
        (seconds % 60).toString().padStart(2,'0')
    ].join(":");
    return (
        <Grid item xs={4}>
            <TimerBox isRecording={isRecording}>
                {formatTime(seconds)}
            </TimerBox>
        </Grid>
    );
}

export default function VideoPage() {
    const setLastUpdate = useContext(SetLastUpdateContext);

    const webcamRef = React.useRef(null);
    const mediaRecorderRef = React.useRef(null);

    const [isRecording, setIsRecording] = useState(false);
    const [facing, setFacing] = useState("environment");
    const [chunks, setChunks] = React.useState([]);

    const [startTS, setStartTS] = useState(null);
    const [seconds, setSeconds] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (startTS === null) return;
        const seconds = Math.floor((Date.now()-startTS)/1000);
        setSeconds(seconds);
    }, [chunks.length, startTS]);

    const handleDataAvailable = React.useCallback(({ data }) => {
        console.log("ondataavailable", data);
        if (data.size > 0) {
            setChunks((prev) => prev.concat(data));
        }
    }, [setChunks]);

    const startRecording = React.useCallback(() => {
        setIsRecording(true);
        setStartTS(Date.now());
        setSeconds(0);

        mediaRecorderRef.current = new MediaRecorder(
            webcamRef.current.stream, {
                mimeType: "video/webm"
            }
        );
        mediaRecorderRef.current.addEventListener(
            "dataavailable", handleDataAvailable
        );
        mediaRecorderRef.current.start(TIME_SLICE);
    }, [mediaRecorderRef, webcamRef, setIsRecording, handleDataAvailable]);

    const saveRecording = React.useCallback(async () => {
        setSaving(true);
        if(TIME_SLICE > 1000) {
            console.warn("Too big TIME_SLICE! If you want to keep it this big, implement requestData()!");
        }
        await saveVideo(new Blob(chunks, {
            type: "video/webm"
        }));
        setSaving(false);
    }, [chunks]);

    const stopRecording = React.useCallback(async () => {
        setIsRecording(false);
        setStartTS(Date.now());
        setSeconds(0);

        mediaRecorderRef.current.stop();
        await saveRecording();
        setLastUpdate(Date.now());
    }, [mediaRecorderRef, setIsRecording, saveRecording, setLastUpdate]);

    const handleRecordButtonClick = React.useCallback(() => {
        if (saving) {
            return;
        }
        if (!isRecording) {
            startRecording();
            setIsRecording(true);
        } else {
            stopRecording();
            setIsRecording(false);
        }
    }, [isRecording, startRecording, stopRecording, saving]);

    const toggleSelfie = React.useCallback(() => {
        setFacing(facing === "environment" ? "user" : "environment");
    }, [facing]);

    return (
        <CameraPage webcamRef={webcamRef} facing={facing}>
            <TimeDisplay seconds={seconds} isRecording={isRecording}/>
            <RecordButton isRecording={isRecording} onClick={handleRecordButtonClick}/>
            <FlipCameraButton onClick={toggleSelfie}/>
        </CameraPage>
    );
}