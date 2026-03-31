import React, { useEffect, useCallback, useContext } from 'react';
import styled from 'styled-components';

import {Box, Button} from "@mui/material";
import AppPage from "../../common/AppPage";

import { SetLastUpdateContext } from "../../context/SetLastUpdateContext";

import { useVoiceVisualizer, VoiceVisualizer } from "react-voice-visualizer";

import { saveAudio } from "../../storage/audios"

export default function AudioPage() {
    const setLastUpdate = useContext(SetLastUpdateContext);

    const recorderControls = useVoiceVisualizer();
    const { recordedBlob, clearCanvas, error } = recorderControls;

    useEffect(() => {
        if (!recordedBlob) return;
        console.log("recorded blob", recordedBlob);
    }, [recordedBlob]);

    useEffect(() => {
        if (!error) return;
        console.error(error);
    }, [error]);

    const handleSave = useCallback(async () => {
        await saveAudio(recordedBlob);
        setLastUpdate(Date.now());
        clearCanvas();
    }, [clearCanvas, recordedBlob, setLastUpdate]);

    return (
        <AppPage>
            <Box sx={{height:"50px"}}/>
            <VoiceVisualizer controls={recorderControls} height={400}/>
            <Box sx={{ textAlign: "center" }}>
                {recordedBlob && <Button onClick={handleSave} variant="contained">
                    Felvétel tárolása
                </Button>}
            </Box>
        </AppPage>
    );
}