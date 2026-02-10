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
import { modelHeader } from "../../common/styles/styles";

const ViewVehicleFeature = ({ showViewModel, setShowViewModel, selectedRow }) => {
    const [open, setOpen] = useState(showViewModel);

    useEffect(() => {
        setOpen(showViewModel);
    }, [showViewModel]);

    const handleClose = () => {
        setShowViewModel(false);
        setOpen(false);
    };

    useEffect(() => {
        console.log("Selected Row Data:", selectedRow);
    }, [selectedRow]);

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
    View Variant Features
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>
      {/* Model Name */}
      <TextField
        label="Model Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.vehicle_id?.vehicle_name || ""}
        InputProps={{ readOnly: true }}
      />

   {/* Sub Vehicle Name */}
      <TextField
        label="Sub Vehicle Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.sub_vehicle_id?.sub_vehicle_name || ""}
        InputProps={{ readOnly: true }}
      />

      {/* Variant Name */}
      <TextField
        label="Variant Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.variant_id?.variant_name || ""}
        InputProps={{ readOnly: true }}
      />
    </Box>

    {/* Features */}
    {selectedRow?.features?.length > 0 &&
      selectedRow.features.map((feature, index) => (
        <Box
          key={feature._id || index}
          display="flex"
          flexDirection={{ xs: "column", sm: "row" }}
          gap={2}
          mb={2}
        >
          <TextField
            label="Feature Name"
            variant="outlined"
            fullWidth
            size="small"
            value={feature?.feature_id?.feature_name || ""}
            InputProps={{ readOnly: true }}
          />
          <TextField
            label="Feature Value"
            variant="outlined"
            fullWidth
            size="small"
            value={feature?.feature_value || ""}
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

export default ViewVehicleFeature;
