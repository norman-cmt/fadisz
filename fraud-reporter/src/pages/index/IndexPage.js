import React from 'react';
import styled from 'styled-components';

import {Box, Typography} from "@mui/material";
import AppPage from "../../common/AppPage"

function AppTitle() {
    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'top',
            backgroundColor: '#f5f5f5',
        }}>
            <Box sx={{
                padding: 4,
                borderRadius: 3,
                textAlign: 'center',
            }}>
                <br/>
                <img src="TISZA.svg" alt="logó"/>
                <Typography variant="h3" component="h1" sx={{
                    marginTop: "50px",
                    fontWeight: 'bold',
                    color: '#000000'
                }}>
                    Csalásbejelentő alkalmazás
                </Typography>
                <Typography variant="h5" component="h1" sx={{
                    marginTop: "50px",
                    fontWeight: 'bold',
                    color: '#000000'
                }}>
                    (koncepció demo)
                </Typography>
            </Box>
        </Box>
    );
}

export default function IndexPage() {
    return (
        <AppPage>
            <AppTitle/>
        </AppPage>
    );
}