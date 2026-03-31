import React, {useCallback, useContext, useEffect, useState} from "react";
import {useVoiceVisualizer, VoiceVisualizer} from "react-voice-visualizer";
import {Box} from "@mui/material";

import upload from "../../util/upload";
import { SessionIDContext } from "../../context/SessionIDContext";
import { UserHashContext } from "../../context/UserHashContext";

import PrimaryButton from "../../common/PrimaryButton";
import {getFolderName} from "../../util/getFolderName";

export default function Step2({onStepDone}) {
    const [disabled, setDisabled] = useState(false);
    const sessionID = useContext(SessionIDContext);
    const userHash = useContext(UserHashContext);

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
        console.log(sessionID, userHash);
        setDisabled(true);
        await upload(recordedBlob, getFolderName(sessionID, userHash), "narration");
        setDisabled(false);
        clearCanvas();
        onStepDone();
    }, [
        clearCanvas,
        recordedBlob,
        sessionID,
        userHash,
        onStepDone
    ]);

    return (
      <Box sx={{width:"100%"}}>
        <VoiceVisualizer
          height={200}
          width="80%"
          mainBarColor="#080C21"
          secondaryBarColor="#253ba3"
          defaultAudioWaveIconColor="#080C21"
          controls={recorderControls}
        />
        <Box sx={{ textAlign: "center" }}>
            {recordedBlob && <PrimaryButton disabled={disabled} handleClick={handleSave}>
                Felvétel tárolása
            </PrimaryButton>}
        </Box>
      </Box>
    );
}