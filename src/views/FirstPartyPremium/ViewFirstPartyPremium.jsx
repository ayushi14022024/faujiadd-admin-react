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

const ViewFirstPartyPremium = ({ showViewModel, setShowViewModel, selectedRow }) => {
  const [open, setOpen] = useState(showViewModel);

  useEffect(() => {
    setOpen(showViewModel);
  }, [showViewModel]);

  const handleClose = () => {
    setShowViewModel(false);
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          fontSize: "1.2rem",
          fontWeight: 600,
          py: 1.5,
          backgroundColor: "#f5f5f5",
          borderBottom: "1px solid #ddd",
        }}
      >
        View First Party Premium
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Box mb={2}>
      

     

 <Box display="flex" gap={2}>

    <TextField
        label="Group City Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.insurancecity_id?.city_group_name || ""}
        InputProps={{ readOnly: true }}
      />


          <TextField
            label="First Party Calculated On"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.first_party_calculated_on || ""}
            InputProps={{ readOnly: true }}
          />


</Box>
 <TextField
                label="Calculation Type"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={selectedRow?.calculation_type || ""}
                InputProps={{ readOnly: true }}
              />
          {selectedRow?.amountGroups?.map((grp, idx) => (
            <Box key={idx} display="flex" gap={2} mt={1}>
              <TextField
                label="Sign 1"
                variant="outlined"
                size="small"
                fullWidth
                value={grp.sign1 || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Amount 1"
                variant="outlined"
                size="small"
                fullWidth
                value={grp.amount1 || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Sign 2"
                variant="outlined"
                size="small"
                fullWidth
                value={grp.sign2 || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Amount 2"
                variant="outlined"
                size="small"
                fullWidth
                value={grp.amount2 || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Tax Amount"
                variant="outlined"
                size="small"
                fullWidth
                value={grp.amount || ""}
                InputProps={{ readOnly: true }}
              />
            </Box>
          ))}

 <TextField
                label="Compulsory PAI Amount"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={selectedRow?.compulsory_pai_amount || ""}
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

export default ViewFirstPartyPremium;
