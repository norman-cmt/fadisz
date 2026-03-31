import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import {Grid, Box, Paper, Typography} from "@mui/material";
import AndroidIcon from '@mui/icons-material/Android';
import AppleIcon from '@mui/icons-material/Apple';

import AppPage from "../../common/AppPage";

function InstallButton() {
    const [deferredPrompt, setDeferredPrompt] = useState(null);

    useEffect(() => {
        const handler = (e) => {
            e.preventDefault(); // Prevent the default mini-banner
            setDeferredPrompt(e); // Save the event for later
        };
        window.addEventListener('beforeinstallprompt', handler);
        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt(); // show install prompt
        const choiceResult = await deferredPrompt.userChoice;
        console.log('User choice:', choiceResult.outcome);
        setDeferredPrompt(null);
    };

    if (!deferredPrompt) return null;

    return (
        <button onClick={handleInstallClick}>
            Install App
        </button>
    );
}

function Instructions() {
    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'top',
            backgroundColor: '#f5f5f5',
            padding: 1
        }}>
            <Box sx={{
                maxWidth: 500,
                width: '100%',
                padding: 4,
                borderRadius: 3,
            }}>
                <Typography variant="h4" component="h1" gutterBottom sx={{
                    fontWeight: 'bold',
                    textAlign: 'center'
                }}>
                    Telepítés offline használathoz
                </Typography>
                <Grid container spacing={3} size={12}>
                    <Grid item xs={12}>
                        <Box sx={{
                            width: "100%",
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                        }}>
                            <AndroidIcon sx={{
                                fontSize: 50,
                                color: '#3DDC84',
                                mb: 1
                            }}/>
                            <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
                                Android
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                1. Nyisd meg a weboldalt Chrome böngészőben<br />
                                2. Nyisd meg a menüt (⋮)<br/>
                                3. Válaszd a hozzáadást a főképernyőhöz<br/>
                                4. Nyisd meg az új alkalmazást a főképernyőn keresztül
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid item xs={12}>
                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                        }}>
                            <AppleIcon sx={{ fontSize: 50, color: '#000', mb: 1 }} />
                            <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
                                iOS
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                1. Nyisd meg a weboldalt Safari böngészőben<br/>
                                2. Kattints a ... gombra a jobb alsó sarokban<br/>
                                3. Válaszd a megosztás lehetőséget<br/>
                                4. Nyisd meg a további lehetőségeket<br/>
                                5. Válaszd a hozzáadást főképernyőhöz<br/>
                                6. Nyisd meg az új alkalmazást a főképernyőn keresztül
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
}

export default function InstallPage() {
    return (
        <AppPage>
            <Instructions/>
        </AppPage>
    );
}