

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

const ViewIDVCalculator = ({ showViewModel, setShowViewModel, selectedRow }) => {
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
      bdepreciationBottom: "1px solid #ddd",
    }}
  >
    View Feature Master
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>
      {/* Premium Calculated On Name */}
      <TextField
        label="Premium Calculated On Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow.premium_calculated_on || ""}
        InputProps={{
          readOnly: true,
        }}
      />
      <TextField label="Depreciation" fullWidth margin="dense" size="small" value={selectedRow.depreciation || ""} InputProps={{ readOnly: true }} />
     
    </Box>
  </DialogContent>

  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button
      onClick={handleClose}
      variant="outlined"
      size="small"
      sx={{ color: "#002F5F", bdepreciationColor: "#002F5F" }}
    >
      Close
    </Button>
  </DialogActions>
</Dialog>

    );
};

export default ViewIDVCalculator;


// const ViewIDVCalculator = ({ showViewModel, setShowViewModel, selectedRow }) => {}
//  export default ViewIDVCalculator;