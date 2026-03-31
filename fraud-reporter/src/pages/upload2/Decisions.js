import {Button, Grid} from "@mui/material";
import React from "react";
import styled from 'styled-components';

const StyledButton = styled(Button)`
    width: 80%;
`;

export default function Decisions({onDelete, onUpload, inProgress}) {
    return (
        <Grid container size={12}>
            <Grid item size={6} textAlign={"center"} >
                <StyledButton onClick={onDelete} variant="contained" disabled={inProgress}>
                    Törlés
                </StyledButton>
            </Grid>
            <Grid item size={6} textAlign={"center"}>
                <StyledButton onClick={onUpload} variant="contained" disabled={inProgress}>
                    {!inProgress && "Feltöltés"}
                    {inProgress && "Feltöltés folyamatban..."}
                </StyledButton>
            </Grid>
        </Grid>
    )
}