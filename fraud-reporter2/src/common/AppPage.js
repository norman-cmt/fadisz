import React from 'react';

import {Box, Container, Stack, Typography} from "@mui/material";
import TopNav from "./TopNav";

function Title({children}) {
  return (
    <Typography component="h2" sx={{
      fontFamily: "FAIRE Luma Sans Medium",
      fontSize: "24px",
      fontWeight: "400",
      lineHeight: "100px",
      textAlign: "center",
      textTransform: "uppercase"
    }}>{children}</Typography>
  );
}

export default function AppPage({ title, children }) {
  return (
    <Box
      sx={{
        width: "100%",
        background: "#fff"
      }}
    >
      <TopNav/>
      <Title>{title}</Title>
      <Container sx={{maxWidth:1280}}>
        <Stack spacing={4}>
          {children}
        </Stack>
      </Container>
    </Box>
  );
}