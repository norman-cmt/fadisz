import React, {useContext, useState} from "react";
import styled from 'styled-components';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import {
  Grid,
  Typography,
  TextField,
  FormControlLabel,
  Button,
  Checkbox, Box,
} from "@mui/material";

import InputAdornment from '@mui/material/InputAdornment';

import {
  PersonSVGIcon,
  PlaceSVGIcon,
  MapSVGIcon,
  EmailSVGIcon,
  PhoneSVGIcon
} from "./FormIcons";

import upload from "../../util/upload";
import {getFolderName} from "../../util/getFolderName";
import {SessionIDContext} from "../../context/SessionIDContext";
import {UserHashContext} from "../../context/UserHashContext";


const StyledTextField = styled(TextField)`
  height: 40px;
  & label {
      color: #000000;
      font-size: 16px;
  }
  & .MuiOutlinedInput-root {
      border-width: 1px;
      border-radius: 10px;
      & fieldset {
          border-color: #6674bd;
      }
  }
`;

function Inputs() {
  return (
    <React.Fragment>
      <Grid item size={12}>
        <Typography>
          Ha szeretnéd, add meg az adataidat, hogy kapcsolatba léphessünk veled!
        </Typography>
      </Grid>
      <Grid item size={{xs: 12, lg: 6}}>
        <StyledTextField
          fullWidth
          label="Vezetéknév"
          margin="normal"
          required
          name="surname"
          variant="outlined"
          placeholder="Tóth"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonSVGIcon />
              </InputAdornment>
            )
          }}
        />
      </Grid>
      <Grid item size={{xs: 12, lg: 6}}>
        <StyledTextField
          label="Keresztnév"
          fullWidth
          margin="normal"
          required
          name="first_name"
          placeholder="Ferenc"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonSVGIcon />
              </InputAdornment>
            )
          }}
        />
      </Grid>
      <Grid item size={{xs: 12, lg: 6}}>
        <StyledTextField
          fullWidth
          label="Email cím"
          type="email"
          margin="normal"
          required
          name="email"
          placeholder="pelda@magyartisza.hu"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailSVGIcon />
              </InputAdornment>
            )
          }}
        />
      </Grid>
      <Grid item size={{xs: 12, lg: 6}}>
        <StyledTextField
          fullWidth
          label="Telefonszám"
          type="phone"
          margin="normal"
          required
          name="phone"
          placeholder="+36 30 123 4567"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PhoneSVGIcon />
              </InputAdornment>
            )
          }}
        />
      </Grid>
      <Grid item size={{xs: 12, lg: 6}}>
        <StyledTextField
          fullWidth
          label="Irányítószám"
          type="number"
          margin="normal"
          required
          name="postcode"
          placeholder="1234"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PlaceSVGIcon />
              </InputAdornment>
            )
          }}
        />
      </Grid>
      <Grid item size={{xs: 12, lg: 6}}>
        <StyledTextField
          fullWidth
          label="Város"
          type="text"
          margin="normal"
          required
          name="city"
          placeholder="Budapest"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PlaceSVGIcon />
              </InputAdornment>
            )
          }}
        />
      </Grid>
      <Grid item size={12}>
        <StyledTextField
          fullWidth
          label="Cím"
          type="text"
          margin="normal"
          required
          name="address"
          placeholder="Kossuth Lajos utca 1."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MapSVGIcon />
              </InputAdornment>
            )
          }}
        />
      </Grid>

      <FormControlLabel
        control={<Checkbox required color="primary" />}
        label="Elolvastam és elfogadom az adatvédelmi szabályzatot"
      />

      <Button
        variant="contained"
        color="primary"
        component="button"
        type="submit"
        fullWidth
        size="large"
        sx={{ mt: 2 }}
      >
        Megadom az adataimat
      </Button>
    </React.Fragment>
  )
}

function ThankYou() {
  return (
    <Grid item size={12}>
      <Box sx={{textAlign:"center", lineHeight:"70px", fontSize:"24px", verticalAlign:"middle"}}>
        <CheckCircleIcon sx={{color:"green", fontSize: "70px", verticalAlign:"middle", paddingRight:"20px" }}/>
        Köszönjük!
      </Box>
    </Grid>
  );
}

export default function Step3() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const sessionID = useContext(SessionIDContext);
  const userHash = useContext(UserHashContext);

  const handleSubmit = async e =>  {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const dataObj = Object.fromEntries(data.entries());
    const dataTxt = JSON.stringify(dataObj, null, 2);
    const dataBlob = new Blob([dataTxt], { type: "application/json" });

    await upload(dataBlob, getFolderName(sessionID, userHash), "user-data");
    setIsSubmitted(true);
  }

  const handleRestartClick = () => {
    window.location.href = "/index.html?"+Date.now();
  }

  return (
    <Grid container
      size={12}
      spacing={2}
      component="form"
      name="dataForm"
      onSubmit={handleSubmit}
      sx={{
        width: "90%",
        mx: "auto",
        paddingTop: "30px",
        paddingBottom: "20px",
        paddingLeft: "20px",
        paddingRight: "20px",
        backgroundColor: "#fff",
        borderRadius: 2,
        boxShadow: 3,
        marginBottom: "20px"
      }}
    >
      {!isSubmitted && <Inputs/>}
      {isSubmitted && <ThankYou/>}
      <Button
        variant="contained"
        color="primary"
        fullWidth
        size="large"
        sx={{ mt: 2 }}
        onClick={handleRestartClick}
      >
        Újrakezdés
      </Button>
    </Grid>
  );
}