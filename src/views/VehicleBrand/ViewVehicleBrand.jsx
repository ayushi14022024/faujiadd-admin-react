

import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    Card,
    CardMedia,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    Typography,
} from "@mui/material";
import { modelHeader } from "../../common/styles/styles";

const ViewVehicleBrand = ({ showViewModel, setShowViewModel, selectedRow }) => {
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
    View Brand Master
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>
      {/* Brand Name */}
      <TextField
        label="Brand Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow.brand_name || ""}
        InputProps={{ readOnly: true }}
      />




      {/* Brand Logo */}
      {selectedRow?.brand_logo && (
        <Box
          sx={{
            position: "relative",
            mb: 2,
            width: 100,
            height: 100,
          }}
        >
          <Card sx={{ width: 100, height: 100, overflow: "hidden" }}>
            <CardMedia
              component="img"
              image={`${selectedRow.brand_logo}`}
              alt="Brand Logo"
              sx={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </Card>
        </Box>
      )}

     
      <TextField
        label="Order"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow.order || ""}
        InputProps={{ readOnly: true }}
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

export default ViewVehicleBrand;


// const ViewVehicleBrand = ({ showViewModel, setShowViewModel, selectedRow }) => {}
//  export default ViewVehicleBrand;
