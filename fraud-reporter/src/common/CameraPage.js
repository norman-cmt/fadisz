import styled from "styled-components";
import Webcam from "react-webcam";
import {Box, Grid} from "@mui/material";
import AppPage from "./AppPage";
import React from "react";

const StyledWebcam = styled(Webcam)`
    object-fit: fill;
    width: 100%;
    aspect-ratio: '4 / 3',
`;

const ControlsContainer = styled(Box)`
    position: absolute;
    bottom: 0;
    height: 20%;
    width: 100%;
    background-color: rgba(0,0,0,0.4);
`

const ControlsContainer2 = styled(Box)`
    height: 120px;
    width: 90%;
    margin-left: 5%;
    margin-right: 5%;
    background-color: rgba(0,0,0,0.4);
`

const FullSizeGrid = styled(Grid)`
    height: 100%;
    width: 100%
`;

export default function CameraPage({facing, children, webcamRef}) {
    return (
        <AppPage>
            <Box position="relative">
                <Box sx={{
                    width: '100%'
                }}>
                    <StyledWebcam ref={webcamRef} videoConstraints={{
                        facingMode: facing || "environment"
                    }}/>
                </Box>
                <ControlsContainer2>
                    <FullSizeGrid container spacing={2} alignItems="center" justifyContent="space-between">
                        {children}
                    </FullSizeGrid>
                </ControlsContainer2>
            </Box>
        </AppPage>
    )
}