import {Box} from "@mui/material";
import React, {useContext, useEffect, useState} from "react";
import {SetLastUpdateContext} from "../../context/SetLastUpdateContext";
import Decisions from "./Decisions";
import {deleteImage} from "../../storage/images";
import upload from "../../util/upload";

export default function ImageBox({ id, blob }) {
    const setLastUpdate = useContext(SetLastUpdateContext);
    const [imageURL, setImageURL] = useState(null);
    const [inProgress, setInProgress] = useState(false);

    useEffect(() => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        setImageURL(url);
        return () => {
            URL.revokeObjectURL(url);
            setImageURL(null);
        };
    }, [blob]);

    const handleDelete = async () => {
        await deleteImage(id);
        setLastUpdate(Date.now());
    }

    const handleUpload = async () => {
        setInProgress(true);
        await upload(blob);
        await deleteImage(id);
        setInProgress(false);
        setLastUpdate(Date.now());
    }

    return (
        <Box>
            {imageURL && <img
                alt=""
                key={id}
                src={imageURL}
                style={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: 8,
                    display: 'block'
                }}
            />}
            <Box sx={{height: "20px"}}/>
            <Decisions onDelete={handleDelete} onUpload={handleUpload} inProgress={inProgress}/>
        </Box>
    )
}