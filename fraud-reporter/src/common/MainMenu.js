import React, {useEffect, useState, useContext} from 'react';
import styled from "styled-components";

import AppBar from '@mui/material/AppBar';
import MenuIcon from '@mui/icons-material/Menu';
import {Toolbar, IconButton, Container, Menu, MenuItem, Avatar, Badge} from "@mui/material";
import {Typography, Tooltip, Box, Button} from "@mui/material";

import MailIcon from '@mui/icons-material/Mail';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import VideocamIcon from '@mui/icons-material/Videocam';
import TiszaIcon from "./TiszaIcon";

import { LastUpdateContext } from "../context/LastUpdateContext";

import {getImageIDs} from "../storage/images";
import {getVideoIDs} from "../storage/videos";
import {getAudioIDs} from "../storage/audios";

const StyledBox = styled(Box)`
    padding-left: 10px;
    padding-right: 10px;
    padding-top: 6px;
    vertical-align: middle;
`;

// Pages menu for screens that are at least MD size
// Renders the options in a row
function PagesMD(props) {
    const lastUpdate = useContext(LastUpdateContext);
    console.log("Last update:", lastUpdate);

    const [imageIDs, setImageIDs] = useState(null);
    const [videoIDs, setVideoIDs] = useState(null);
    const [audioIDs, setAudioIDs] = useState(null);

    useEffect(() => {
        async function loadImageIDs() {
            const result = await getImageIDs();
            setImageIDs(result);
        }
        loadImageIDs();
    }, [lastUpdate]);

    useEffect(() => {
        async function loadVideoIDs() {
            const result = await getVideoIDs();
            setVideoIDs(result);
        }
        loadVideoIDs();
    }, [lastUpdate]);

    useEffect(() => {
        async function loadAudioIDs() {
            const result = await getAudioIDs();
            setAudioIDs(result);
        }
        loadAudioIDs();
    }, [lastUpdate]);

    const buttonStyles = {
        color: 'white',
        display: 'block'
    }

    return (
        // xs: 'none', md: 'flex'
        <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'flex' } }}>
            {Object.keys(props.pages).map((url) => (
                <Button component="a" href={"#"+url} key={url} sx={buttonStyles}>
                    {props.pages[url]}
                </Button>
            ))}
            <StyledBox>
                <Badge badgeContent={audioIDs ? audioIDs.length : ""} color="primary">
                    <GraphicEqIcon color="action" />
                </Badge>
            </StyledBox>
            <StyledBox>
                <Badge badgeContent={imageIDs ? imageIDs.length : ""} color="primary">
                    <CameraAltIcon color="action" />
                </Badge>
            </StyledBox>
            <StyledBox>
                <Badge badgeContent={videoIDs ? videoIDs.length : ""} color="primary">
                    <VideocamIcon color="action" />
                </Badge>
            </StyledBox>
        </Box>
    );
}

// Pages menu for screens that are smaller than MD size
// Renders a menu button, and the menu points in a pop-up menu
function PagesXS(props) {
    const [
        anchorElNav,
        setAnchorElNav
    ] = React.useState(null);

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    return (
        // xs: 'flex', md: 'none'
        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'none' } }}>
            <IconButton
                size="large"
                aria-label="Főmenü"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
            >
                <MenuIcon />
            </IconButton>
            <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
                keepMounted
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{
                    display: {
                        xs: 'block',
                        md: 'none'
                    }
                }}
            >
                {Object.keys(props.pages).map((url) => (
                    <MenuItem component="a" key={url} href={"#"+url} onClick={handleCloseNavMenu}>
                        <Typography sx={{ textAlign: 'center' }}>
                            {props.pages[url]}
                        </Typography>
                    </MenuItem>
                ))}
                <Badge badgeContent={4} color="primary">
                  <MailIcon color="action" />
                </Badge>
            </Menu>
        </Box>
    );
}

function Pages(props) {
    return (
        <React.Fragment>
            <PagesMD pages={props.pages}/>
            <PagesXS pages={props.pages}/>
        </React.Fragment>
    )
}

function LogoAndText() {
    return (
        <React.Fragment>
            <TiszaIcon sx={{ mr: 1 }} />
        </React.Fragment>
    );
}

function SettingsMenu({settings}) {
    const [
        anchorElUser,
        setAnchorElUser
    ] = React.useState(null);

    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    return (
        <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Egyéb lehetőségek">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar alt="⋮" src="/missing.jpg" />
                </IconButton>
            </Tooltip>
            <Menu
                sx={{ mt: '45px' }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
            >
                {Object.keys(settings).map((url) => (
                    <MenuItem component="a" key={url} href={"#"+url} onClick={handleCloseUserMenu}>
                        <Typography sx={{ textAlign: 'center' }}>{settings[url]}</Typography>
                    </MenuItem>
                ))}
            </Menu>
        </Box>
    );
}

export default function MainMenu() {
    const pages = {
        "/record": "Rögzítés",
        "/upload": 'Küldés'
    };

    const settings = {
        "/profile": 'Profil',
        "/install": 'Telepítés',
        "/logout": 'Kijelentkezés'
    };

    return (
        <AppBar position="sticky">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <LogoAndText/>
                    <Pages pages={pages}/>
                    <SettingsMenu settings={settings}/>
                </Toolbar>
            </Container>
        </AppBar>
    );
}
