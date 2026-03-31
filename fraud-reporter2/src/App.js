import React, { useState } from 'react';
import styled from 'styled-components';

import { createGlobalStyle, StyleSheetManager } from 'styled-components';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";

import { SessionIDContext } from "./context/SessionIDContext";
import { UserHashContext } from "./context/UserHashContext";
import ReportPage from "./pages/report/ReportPage";

const theme = createTheme({
    typography: {
        h2: {
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
        }
    },
    palette: {
        mode: 'light',
        primary: {
            main: '#253ba3'
        },
        secondary: {
            main: '#88E8FF'
        },
    }
});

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
                    <ReportPage/>
                }/>
                <Route path="*" element={
                    <Navigate to="/" replace/>
                }/>
            </Routes>
        </HashRouter>
    );
}

const sessionID = window.crypto.randomUUID()

export default function App() {
    return (
        <ThemeProvider theme={theme}>
            <StyleSheetManager disableCSSOMInjection target={cssLoc}>
                <SessionIDContext.Provider value={sessionID}>
                    <UserHashContext.Provider value={1111}>
                        <GlobalStyle/>
                        <Router/>
                    </UserHashContext.Provider>
                </SessionIDContext.Provider>
            </StyleSheetManager>
        </ThemeProvider>
    );
}
