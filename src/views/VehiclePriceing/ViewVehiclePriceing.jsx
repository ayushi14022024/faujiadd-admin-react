import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";

const ViewVehiclePriceing = ({ showViewModel, setShowViewModel, selectedRow }) => {
  const [open, setOpen] = useState(showViewModel);

  useEffect(() => {
    setOpen(showViewModel);
  }, [showViewModel]);

  const handleClose = () => {
    setShowViewModel(false);
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          fontSize: "1.2rem",
          fontWeight: 600,
          py: 1.5,
          backgroundColor: "#f5f5f5",
          borderBottom: "1px solid #ddd",
        }}
      >
        View Price
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Box mb={2}>
          <TextField
            label="Brand Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.brand_id?.brand_name || ""}
            InputProps={{ readOnly: true }}
          />
          <TextField
            label="Model Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.vehicle_id?.vehicle_name || ""}
            InputProps={{ readOnly: true }}
          />
          <TextField
            label="Variant Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.variant_id?.variant_name || ""}
            InputProps={{ readOnly: true }}
          />
          <TextField
            label="Index Number"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.index_number || ""}
            InputProps={{ readOnly: true }}
          />
        </Box>

        <Typography sx={{ fontWeight: 600, mb: 1 }}>State-wise Pricing</Typography>
        {(selectedRow?.states || []).map((state, idx) => (
          <Box key={idx} display="flex" gap={2} mb={2}>
            <TextField
              label="State"
              fullWidth
              size="small"
              value={state?.state_id?.state_name || ""}
              InputProps={{
                readOnly: true,
                sx: {
                  color: "black",
                  "& .MuiInputBase-input.Mui-disabled": {
                    WebkitTextFillColor: "black"
                  }
                }
              }}
            />
            <TextField
              label="CSD Basic Price"
              fullWidth
              size="small"
              value={state?.csd_base_price || ""}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="CSD Ex Showroom Price"
              fullWidth
              size="small"
              value={state?.CSD_ex_showroom_price || ""}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Civil Ex Showroom Price"
              fullWidth
              size="small"
              value={state?.exshowroom_civil_price || ""}
              InputProps={{ readOnly: true }}
            />
          </Box>
        ))}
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

export default ViewVehiclePriceing;
