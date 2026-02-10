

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
import { modelHeader } from "../../../common/styles/styles";

const ViewBikeFeatureMaster = ({ showViewModel, setShowViewModel, selectedRow }) => {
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
        View Feature Master
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Box mb={2}>
          {/* Feature Name */}
          <TextField
            label="Feature Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow.feature_name || ""}
            InputProps={{ readOnly: true }}
          />

          {/* Feature Category Name */}
          <TextField
            label="Feature Category Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={
              selectedRow.feature_category_id?.feature_category_name || ""
            }
            InputProps={{ readOnly: true }}
          />


  {/* Icon */}
      {selectedRow?.icon && (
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
              image={`${selectedRow.icon}`}
              alt="Brand Logo"
              sx={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </Card>
        </Box>
      )}
  {selectedRow?.icon && (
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
                             Uploaded Icon Details:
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


<TextField
            label="Input Type Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={
              selectedRow.input_type_id?.input_type_name || ""
            }
            InputProps={{ readOnly: true }}
          />

          {/* Feature Description */}
          <TextField
            label="Feature Description"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            multiline
            minRows={3}
            maxRows={10}
            value={selectedRow.feature_description || ""}
            InputProps={{ readOnly: true }}

          />
<TextField
            label="Assign To"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={
              selectedRow.assign_to || ""
            }
            InputProps={{ readOnly: true }}
          />

         <TextField
        label="Add To Comparison"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.add_to_comparision || ""}
        InputProps={{ readOnly: true }}
      />
      
          <TextField
        label="Add To Specs"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.add_to_specs || ""}
        InputProps={{ readOnly: true }}
      />
      

          <TextField
            label="Unit Type"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={
              selectedRow.unit_type || ""
            }
            InputProps={{ readOnly: true }}
          />

          <TextField
            label="Unit Text"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={
              selectedRow.unit_text || ""
            }
            InputProps={{ readOnly: true }}
          />
  <TextField label="Order" fullWidth margin="dense" size="small" value={selectedRow.order || ""} InputProps={{ readOnly: true }} />
     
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

export default ViewBikeFeatureMaster;


// const ViewBikeFeatureMaster = ({ showViewModel, setShowViewModel, selectedRow }) => {}
//  export default ViewBikeFeatureMaster;
