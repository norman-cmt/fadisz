import {Box, Grid} from "@mui/material";
import React from "react";

export default function CircleButton({children, boxsx, onClick}) {
    return (
        <Grid item onClick={onClick} sx={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <Box sx={{
                height: '60%',
                aspectRatio: '1 / 1',
                borderRadius: '50%',
                borderColor: "rgba(255,255,255,0.8)",
                borderWidth: '7px',
                borderStyle: 'solid',
                boxShadow: 3,
                cursor: 'pointer',
                '&:active': {
                    transform: 'scale(0.9)',
                },
                transition: 'transform 0.1s',
                ...(boxsx||{})
            }}>{children}</Box>
        </Grid>
    );
}