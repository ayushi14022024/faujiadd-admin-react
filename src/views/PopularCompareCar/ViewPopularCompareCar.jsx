import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Grid,
} from "@mui/material";

const ViewPopularCompareCar = ({ showViewModel, setShowViewModel, selectedRow }) => {
  const [open, setOpen] = useState(showViewModel);

  useEffect(() => {
    setOpen(showViewModel);
  }, [showViewModel]);

  const handleClose = () => {
    setShowViewModel(false);
    setOpen(false);
  };

  const car1 = selectedRow?.car1_details || {};
  const car2 = selectedRow?.car2_details || {};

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
        View Popular Car Comparision
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Grid container spacing={2}>
          {/* Car 1 */}
          <Grid item xs={12} sm={6}>
            <Box mb={2}>
              <TextField
                label="Car 1 Brand"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={car1?.brand_id?.brand_name || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Car 1 Model"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={car1?.vehicle_id?.vehicle_name || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Car 1 Variant"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={car1?.variant_id?.variant_name || ""}
                InputProps={{ readOnly: true }}
              />
            </Box>
          </Grid>

          {/* Car 2 */}
          <Grid item xs={12} sm={6}>
            <Box mb={2}>
              <TextField
                label="Car 2 Brand"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={car2?.brand_id?.brand_name || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Car 2 Model"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={car2?.vehicle_id?.vehicle_name || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Car 2 Variant"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={car2?.variant_id?.variant_name || ""}
                InputProps={{ readOnly: true }}
              />
            </Box>
          </Grid>
        </Grid>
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

export default ViewPopularCompareCar;
