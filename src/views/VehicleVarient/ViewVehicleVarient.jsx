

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

const ViewVehicleVarient = ({ showViewModel, setShowViewModel, selectedRow }) => {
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
    View Variant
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
        value={selectedRow?.brand_id?.brand_name || ""}
        InputProps={{ readOnly: true }}
      />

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


 {selectedRow?.sub_vehicle_id && (
  <TextField
    label="Sub Model Name"
    variant="outlined"
    fullWidth
    margin="dense"
    size="small"
    value={selectedRow.sub_vehicle_id.sub_vehicle_name || ""}
    InputProps={{ readOnly: true }}
  />
)}

    <TextField
        label="Index Number"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.index_number || ""}
        InputProps={{ readOnly: true }}
      />


      {/* Variant Name */}
      <TextField
        label="Variant Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.variant_name || ""}
        InputProps={{ readOnly: true }}
      />

         <TextField
        label="CSD"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.CSD_toggle || ""}
        InputProps={{ readOnly: true }}
      />

      
{selectedRow?.sitting_id && (
  <TextField
    label="Seat Number"
    variant="outlined"
    fullWidth
    margin="dense"
    size="small"
    value={selectedRow.sitting_id.seat_number || ""}
    InputProps={{ readOnly: true }}
  />
)}
 
   
       
   


      {/* Icon Image */}
      {/* {selectedRow?.icon && (
        <Box sx={{ position: "relative", mb: 2, width: 100, height: 100 }}>
          <Card sx={{ width: 100, height: 100, overflow: "hidden" }}>
            <CardMedia
              component="img"
              image={`${selectedRow.icon}`}
              alt="Variant Icon"
              sx={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </Card>
        </Box>
      )} */}

    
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

export default ViewVehicleVarient;

