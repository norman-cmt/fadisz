import React, { useState } from 'react';
import styled from 'styled-components';

import { createGlobalStyle, StyleSheetManager } from 'styled-components';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";

import { LastUpdateContext } from "./context/LastUpdateContext";
import { SetLastUpdateContext } from "./context/SetLastUpdateContext";

import IndexPage from "./pages/index/IndexPage";
import RecordPage from "./pages/record/RecordPage";
import AudioPage from "./pages/audio/AudioPage";
import PhotoPage from './pages/photo/PhotoPage';
import VideoPage from './pages/video/VideoPage';
import InstallPage from './pages/install/InstallPage';
import UploadPage from './pages/upload/UploadPage';
import UploadPage2 from './pages/upload2/UploadPage2';

const commonTheme = {
    breakpoints: {
        values: {
            xs: 0,
            sm: 240,
            md: 400,
            lg: 1024,
            xl: 1440,
        },
    }
}

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#90caf9'
        },
        secondary: {
            main: '#f48fb1'
        },
    },
    ...commonTheme
});

const lightTheme = createTheme({
    ...commonTheme
})

const GlobalStyle = createGlobalStyle`
    html, body {
        transform: rotate(0deg);
        transform-origin: top left;
        width: 100%;
        height: 100%;
        overscroll-behavior-y: none;
    }
    body {
        margin: 0;
        font-family: sans-serif;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
        // overflow: hidden;
        // touch-action: none;
        background-color: #000000;
    }
    * {
        user-select: none;
    }
`;

const cssLoc = document.getElementsByTagName('head')[0];

function Router() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={
                    <IndexPage/>
                }/>
                <Route path="/record" element={
                    <ThemeProvider theme={darkTheme}>
                        <RecordPage/>
                    </ThemeProvider>
                }/>
                <Route path="/audio" element={
                    <ThemeProvider theme={darkTheme}>
                        <AudioPage/>
                    </ThemeProvider>
                }/>
                <Route path="/photo" element={
                    <ThemeProvider theme={darkTheme}>
                        <PhotoPage/>
                    </ThemeProvider>
                }/>
                <Route path="/video" element={
                    <ThemeProvider theme={darkTheme}>
                        <VideoPage/>
                    </ThemeProvider>
                }/>
                <Route path="/install" element={
                    <InstallPage/>
                }/>
                <Route path="/upload" element={
                    <ThemeProvider theme={darkTheme}>
                        <UploadPage/>
                    </ThemeProvider>
                }/>
                <Route path="/upload2" element={
                    <ThemeProvider theme={darkTheme}>
                        <UploadPage2/>
                    </ThemeProvider>
                }/>
                <Route path="*" element={
                    <Navigate to="/" replace/>
                }/>
            </Routes>
        </HashRouter>
    );
}

export default function App() {
    const [lastUpdate, setLastUpdate] = useState(Date.now());
    return (
        <ThemeProvider theme={lightTheme}>
            <StyleSheetManager disableCSSOMInjection target={cssLoc}>
                <LastUpdateContext.Provider value={lastUpdate}>
                    <SetLastUpdateContext.Provider value={setLastUpdate}>
                        <GlobalStyle/>
                        <Router/>
                    </SetLastUpdateContext.Provider>
                </LastUpdateContext.Provider>
            </StyleSheetManager>
        </ThemeProvider>
    );
}
