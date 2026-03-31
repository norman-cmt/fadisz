import styled from 'styled-components';
import React, {useState, useEffect, useContext} from "react";
import {Box, Grid} from "@mui/material";

import {SetLastUpdateContext} from "../../context/SetLastUpdateContext";
import Decisions from "./Decisions";

import { deleteAudio } from "../../storage/audios";
import upload from "../../util/upload";

const StyledAudio = styled.audio`
    width: 100%;
    margin: auto;
    height: 40px;
    padding-top: 30px;
    padding-bottom: 30px;
    vertical-align: middle;
    background-color: #F2F3F4;
`;

export default function AudioBox({ id, blob }) {
    const setLastUpdate = useContext(SetLastUpdateContext);
    const [audioURL, setAudioURL] = useState(null);
    const [inProgress, setInProgress] = useState(false);

    useEffect(() => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        return () => {
            URL.revokeObjectURL(url);
            setAudioURL(null);
        };
    }, [blob, setAudioURL]);

    const handleDelete = async () => {
        await deleteAudio(id);
        setLastUpdate(Date.now());
    }

    const handleUpload = async () => {
        setInProgress(true);
        await upload(blob);
        await deleteAudio(id);
        setInProgress(false);
        setLastUpdate(Date.now());
    }

    return (
        <Box sx={{width:"100%"}}>
            <Box sx={{height: "30px"}}/>
            <StyledAudio controls src={audioURL}/>
            <Box sx={{height: "30px"}}/>
            <Decisions onDelete={handleDelete} onUpload={handleUpload} inProgress={inProgress}/>
        </Box>
    );
};