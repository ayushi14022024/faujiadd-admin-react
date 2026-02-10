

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

const ViewVehicleAssignColour = ({ showViewModel, setShowViewModel, selectedRow }) => {
    const [open, setOpen] = useState(showViewModel);

    useEffect(() => {
      console.log(selectedRow);
      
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
    View Model Assign Colour
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>
      
  {/* Colour Name */}
      <TextField
        label="Colour Name"
        brand="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.colour_id?.colour_name || ""}
        InputProps={{ readOnly: true }}
      />

     
       {/* Image Preview */}
  {selectedRow?.vehicle_colour_image && (
  <Box sx={{ position: "relative", mb: 2, width: 500, height: 250 }}>
    {/* Color Overlay in Corner */}
    {selectedRow?.colour_id?.colour_code?.length > 0 && (
      <Box
        sx={{
          position: "absolute",
          top: 10,
          right: 10,
          display: "flex",
          gap: 1,
          p: 0.5,
          backgroundColor: "white",
          borderRadius: "4px",
          boxShadow: 1,
          zIndex: 2,
        }}
      >
        {selectedRow.colour_id.colour_code.map((code, index) => (
          <Box
            key={index}
            sx={{
              width: 20,
              height: 20,
              backgroundColor: code,
              border: "1px solid #ccc",
              borderRadius: "2px",
            }}
          />
        ))}
      </Box>
    )}

    {/* Main Image Card */}
    <Card sx={{ width: "100%", height: "100%", overflow: "hidden" }}>
      <CardMedia
        component="img"
        image={selectedRow.vehicle_colour_image}
        alt={selectedRow.image_alt_text || "Vehicle Image"}
        sx={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </Card>
  </Box>
)}


   {selectedRow?.vehicle_colour_image && (
                         <Box
                           sx={{
                             mt: 8,
                             p: 1.5,
                             backgroundColor: "#f9f9f9",
                             border: "1px solid #ccc",
                             borderRadius: "8px",
                           }}
                         >
                           <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                             Uploaded Image Details:
                           </Typography>
                           
                           <Typography variant="body2">
                             <strong>Size:</strong> {selectedRow?.image_size} bytes
                           </Typography>
                           {/* <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                             <strong>Path:</strong> {selectedRow?.image_path}
                           </Typography> */}
                           <Typography variant="body2">
                             <strong>Image Alt Text:</strong> {selectedRow?.image_alt_text} bytes
                           </Typography>
                           <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                             <strong>Image Prefix Name:</strong> {selectedRow?.image_prefix}
                           </Typography>
                         </Box>
                       )}

                       {/* Colour Name */}
      <TextField
        label="Remark"
        brand="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.remark|| ""}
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

export default ViewVehicleAssignColour;

