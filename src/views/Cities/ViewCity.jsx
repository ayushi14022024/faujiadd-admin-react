import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  FormControlLabel,
  Checkbox,
} from "@mui/material";

const ViewCity = ({ showViewModel, setShowViewModel, selectedRow }) => {
  const [open, setOpen] = useState(showViewModel);

  useEffect(() => {
    setOpen(showViewModel);
  }, [showViewModel]);

  const handleClose = () => {
    setShowViewModel(false);
    setOpen(false);
  };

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
        View City
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Box mb={2}>
          {/* City Name */}
          <TextField
            label="City Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow.city_name || ""}
            InputProps={{ readOnly: true }}
          />

          {/* State Name */}
          <TextField
            label="State Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow.state_id?.state_name || ""}
            InputProps={{ readOnly: true }}
          />

          {/* Popular Checkbox */}
          <FormControlLabel
            control={
              <Checkbox
                name="is_popular"
                color="primary"
                checked={!!selectedRow?.is_popular}
                readOnly
              />
            }
            label="Popular"
            sx={{ mt: 1 }}
          />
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

export default ViewCity;
