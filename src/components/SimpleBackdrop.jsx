import { Backdrop, CircularProgress } from "@mui/material";

export default function SimpleBackdrop({ open, className = "" }) {
  return (
    <Backdrop
      className={className}
      open={open}
      sx={{ color: "fff", zIndex: 999 }}
    >
      <CircularProgress color="inherit" aria-label="Loading"/>
    </Backdrop>
  );
}

