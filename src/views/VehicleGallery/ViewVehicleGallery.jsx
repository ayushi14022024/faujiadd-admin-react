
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

const ViewVehicleGallery = ({ showViewModel, setShowViewModel, selectedRow }) => {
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
    View Image
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>




    
      <TextField
        label="View"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.image_type_id?.image_type_name || ""}
        InputProps={{ readOnly: true }}
      />

      {/* Image Preview */}
     {selectedRow?.image_url && (
  <Box sx={{ position: "relative", mb: 2, width: 200, height: 200 }}>
    <Card sx={{ width: 500, height: 250, overflow: "hidden" }}>
      <CardMedia
        component="img"
        image={`${selectedRow.image_url}`}
        alt="Gallery Image"
        sx={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </Card>
  </Box>
)}
 {selectedRow?.image_url && (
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

export default ViewVehicleGallery;



