import {Button} from "@mui/material";
import React from "react";

export default function PrimaryButton({handleClick, disabled, children}) {
  return (
    <Button
      variant="contained"
      size="large"
      color="primary"
      fullWidth
      disabled={disabled}
      onClick={handleClick}
      sx={{
          maxWidth: "80%",
          height: 100
      }}
    >
      {children}
    </Button>
  )
}
