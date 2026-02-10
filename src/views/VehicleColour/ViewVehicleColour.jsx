import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

const ViewVehicleColour = ({ showViewModel, setShowViewModel, selectedRow }) => {
  const [open, setOpen] = useState(showViewModel);

  useEffect(() => {
    setOpen(showViewModel);
  }, [showViewModel]);

  const handleClose = () => {
    setShowViewModel(false);
    setOpen(false);
  };

  const colourCodeArray = Array.isArray(selectedRow.colour_code)
    ? selectedRow.colour_code
    : [];

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          fontSize: "1.2rem",
          fontWeight: 600,
          py: 1.5,
          backgroundColor: "#f5f5f5",
          borderBottom: "1px solid #ddd",
        }}
      >
        View Colour Master
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Box mb={2}>

              {/* brand Name */}
                <TextField
                  label="brand Name"
                  brand="outlined"
                  fullWidth
                  margin="dense"
                  size="small"
                  value={selectedRow?.brand_id?.brand_name || ""}
                  InputProps={{ readOnly: true }}
                />
                {/* Model Name */}
                <TextField
                  label="Model Name"
                  brand="outlined"
                  fullWidth
                  margin="dense"
                  size="small"
                  value={selectedRow?.vehicle_id?.vehicle_name || ""}
                  InputProps={{ readOnly: true }}
                />
          
          {/* Colour Name */}
          <TextField
            label="Colour Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow.colour_name || ""}
            InputProps={{ readOnly: true }}
          />

          {/* Colour Type */}
          <TextField
            label="Colour Type"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow.colour_type || ""}
            InputProps={{ readOnly: true }}
          />

          {/* Colour Code 1 */}
          {colourCodeArray.length > 0 && (
            <TextField
              label="Primary Colour Code"
              variant="outlined"
              fullWidth
              margin="dense"
              size="small"
              value={colourCodeArray[0] || ""}
              InputProps={{ readOnly: true }}
            />
          )}

          {/* Colour Code 2 (if exists) */}
          {colourCodeArray.length > 1 && (
            <TextField
              label="Secondary Colour Code"
              variant="outlined"
              fullWidth
              margin="dense"
              size="small"
              value={colourCodeArray[1] || ""}
              InputProps={{ readOnly: true }}
            />
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          size="small"
          sx={{ color: "#002F5F", borderColor: "#002F5F" }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ViewVehicleColour;
