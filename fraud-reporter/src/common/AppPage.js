import React from 'react';

import {Box, Toolbar} from "@mui/material";
import MainMenu from "./MainMenu";

export default function AppPage({ children }) {
    return (
        <Box sx={{ width:"100%", maxWidth:"1024px", height:"100%", margin:"auto"}}>
            <MainMenu/>
            {children}
        </Box>
    );
}