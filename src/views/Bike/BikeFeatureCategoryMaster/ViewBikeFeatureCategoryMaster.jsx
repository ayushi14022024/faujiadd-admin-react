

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

const ViewBikeFeatureCategoryMaster = ({ showViewModel, setShowViewModel, selectedRow }) => {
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

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>
      {/* Feature Category Name */}
      <TextField
        label="Feature Category Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow.feature_category_name || ""}
        InputProps={{
          readOnly: true,
        }}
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

export default ViewBikeFeatureCategoryMaster;


// const ViewBikeFeatureCategoryMaster = ({ showViewModel, setShowViewModel, selectedRow }) => {}
//  export default ViewBikeFeatureCategoryMaster;