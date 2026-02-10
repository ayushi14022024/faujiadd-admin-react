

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

const ViewUserCombineCategory = ({ showViewModel, setShowViewModel, selectedRow }) => {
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
    View User Combine Category
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>
      

      <TextField
        label="User Category Name"
        brand="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.user_category_id?.user_category_name || ""}
        InputProps={{ readOnly: true }}
      />

   <TextField
        label="User Service Name"
        brand="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.user_service_id?.user_service_name|| ""}
        InputProps={{ readOnly: true }}
      />
         <TextField
        label="To User Paylevel Name"
        brand="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.user_paylevel_id?.user_paylevel_number || ""}
        InputProps={{ readOnly: true }}
      />
       <TextField
        label="From User Paylevel Name"
        brand="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.from_user_paylevel_id?.user_paylevel_number || ""}
        InputProps={{ readOnly: true }}
      />
     <TextField
           label="User Combine Category Name"
           variant="outlined"
           fullWidth
           margin="dense"
           size="small"
           value={selectedRow.user_combine_category_name || ""}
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

export default ViewUserCombineCategory;

