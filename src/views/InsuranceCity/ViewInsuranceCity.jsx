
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

const ViewInsuranceCity = ({ showViewModel, setShowViewModel, selectedRow }) => {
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
    View Charges
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>




    
      <TextField
        label="Tax Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.tax_name || ""}
        InputProps={{ readOnly: true }}
      />
  <TextField
        label="Description"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.description || ""}
        InputProps={{ readOnly: true }}
      />
         <TextField
  label="State Name"
  variant="outlined"
  fullWidth
  margin="dense"
  size="small"
  value={
    Array.isArray(selectedRow?.states_id)
      ? selectedRow.states_id.map(state => state?.state_name).join(", ")
      : ""
  }
  InputProps={{ readOnly: true }}
/>
     <TextField
  label="City Name"
  variant="outlined"
  fullWidth
  margin="dense"
  size="small"
  value={
    Array.isArray(selectedRow?.cities_id)
      ? selectedRow.cities_id.map(city => city?.city_name).join(", ")
      : ""
  }
  InputProps={{ readOnly: true }}
/>

      <TextField
        label="BH Calculator"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.bh_calculator || ""}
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

export default ViewInsuranceCity;



