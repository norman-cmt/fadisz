import { AppBar, Toolbar, Container, Box, Button, Typography } from "@mui/material";
import TiszaLogo from "./TiszaLogo";

const navItems = {
  "Program": "https://magyartisza.hu/program",
  "Jelöltek": "https://magyartisza.hu/jeloltek",
  "Országjárás": "https://magyartisza.hu/cselekedj/orszagjaras",
  "Hírek": "https://magyartisza.hu/hirek/ujsag"
};

const NavLink = ({ children, to }) => {
  return (
    <Box
      component="a"
      href={to}
      sx={{
        position: "relative",
        cursor: "pointer",
        fontSize: "0.95rem",
        fontWeight: 400,
        fontFamily: "FAIRE Luma Sans Regular",
        color: "#F4F5FA",
        textDecoration: "none",
        transition: "all 0.2s ease",

        "&:hover": {
          color: "rgba(255,255,255,1)",
        },

        // underline animation
        "&::after": {
          content: '""',
          position: "absolute",
          left: 0,
          bottom: -4,
          width: "0%",
          height: "1px",
          backgroundColor: "white",
          transition: "width 0.2s ease",
        },

        "&:hover::after": {
          width: "100%",
        },
      }}
    >
      {children}
    </Box>
  );
};

function DonateButton() {
  const link = "https://adomanyozas.magyartisza.hu/c/adomanyozas";
  return (
    <Button
      component="a"
      href={link}
      variant="contained"
      disableElevation
      sx={{
        borderRadius: "12px",
        paddingX: 2,
        paddingY: 1,
        fontSize: "0.95rem",
        fontFamily: "FAIRE Luma Sans Medium",
        textTransform: "none",

        backgroundColor: "#88E8FF",
        color: "#0A0A0A",

        transition: "all 0.2s ease",

        "&:hover": {
          backgroundColor: "#f2f2f2",
          transform: "translateY(-1px)",
        },

        "&:active": {
          transform: "translateY(0px)",
        },
      }}
    >
      Azonnali támogatás
    </Button>
  );
}

export default function TopNav() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "#080C21",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container sx={{maxWidth:1280}}>
        <Toolbar
          disableGutters
          sx={{
            height: 80,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          {/* LEFT: Logo */}
          <TiszaLogo/>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.05em",
              display: "none"
            }}
          >
            TISZA
          </Typography>

          {/* CENTER: Navigation */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 4,
            }}
          >
            {Object.keys(navItems).map((key) => (
              <NavLink key={key} to={navItems[key]}>{key}</NavLink>
            ))}
          </Box>

          {/* RIGHT: CTA */}
          <DonateButton/>
        </Toolbar>
      </Container>
    </AppBar>
  );
}