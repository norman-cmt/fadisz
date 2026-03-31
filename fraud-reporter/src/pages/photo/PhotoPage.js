import React, {useRef, useContext} from 'react';
import styled from 'styled-components';

import CameraPage from "../../common/CameraPage"
import CircleButton from "../../common/CircleButton";
import { Grid } from "@mui/material";

import { SetLastUpdateContext } from "../../context/SetLastUpdateContext";

import { saveImage } from "../../storage/images"

function ShutterButton({onClick}) {
    return (
        <CircleButton onClick={onClick} boxsx={{
            backgroundColor: "#999999"
        }}/>
    )
}

export default function PhotoPage() {
    const setLastUpdate = useContext(SetLastUpdateContext);
    const webcamRef = useRef(null);

    const capture = React.useCallback(async () => {
        const imageSrc = webcamRef.current.getScreenshot();
        try {
            await saveImage(imageSrc);
        } catch(e) {
            console.log("Failed to save", imageSrc);
        }
        setLastUpdate(Date.now());
    }, [webcamRef, setLastUpdate]);

    return (
        <CameraPage webcamRef={webcamRef}>
            <Grid item xs={4}></Grid>
            <ShutterButton onClick={capture}/>
            <Grid item xs={4}></Grid>
        </CameraPage>
    );
}