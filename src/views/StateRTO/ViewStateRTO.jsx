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

const ViewStateRTO = ({ showViewModel, setShowViewModel, selectedRow }) => {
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
        View Charges
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Box mb={2}>
          <TextField
            label="State Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.state_id?.state_name || ""}
            InputProps={{ readOnly: true }}
          />

          <TextField
            label="Fuel Type Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.fuel_type_id?.fuel_type_name || ""}
            InputProps={{ readOnly: true }}
          />

 <Box display="flex" gap={2}>
          <TextField
            label="RTO Tax Calculated On"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.rto_tax_calculated_on || ""}
            InputProps={{ readOnly: true }}
          />

      {selectedRow?.rto_tax_calculated_on === "Price" && (
          
              <TextField
                label="Price Type"
                variant="outlined"
                fullWidth
                margin="dense"
                size="small"
                value={selectedRow?.price_type || ""}
                InputProps={{ readOnly: true }}
              />
           
          )}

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
            label="Extra Surcharge"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.extra_surcharge || ""}
            InputProps={{ readOnly: true }}
          />
   {selectedRow?.extra_surcharge === "Yes" && (
    <>
          <TextField
            label="Extra Surcharge Type"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.extra_surcharge_type || ""}
            InputProps={{ readOnly: true }}
          />

          <TextField
            label="Extra Surcharge Amount"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.extra_surcharge_amount || ""}
            InputProps={{ readOnly: true }}
          />
          </> 
 )}

     <TextField
            label="Rebate"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.rebate || ""}
            InputProps={{ readOnly: true }}
          />

 {selectedRow?.rebate === "Yes" && ( 
  <>
          <TextField
            label="Rebate Type"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.rebate_type || ""}
            InputProps={{ readOnly: true }}
          />

          <TextField
            label="Rebate Amount"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.rebate_amount || ""}
            InputProps={{ readOnly: true }}
          />

</>
 )}
 
{Array.isArray(selectedRow?.other_charges) && selectedRow.other_charges.length > 0 ? (
  selectedRow.other_charges.map((charge, index) => (
    <Box key={index} display="flex" gap={2} mb={1}>
      <TextField
        label="Tax Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={
          typeof charge?.tax_id === "object"
            ? charge?.tax_id?.tax_name || ""
            : charge?.tax_name || "" // fallback
        }
        InputProps={{ readOnly: true }}
      />
      <TextField
        label="Tax Amount"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={charge?.tax_amount ?? ""}
        InputProps={{ readOnly: true }}
      />
    </Box>
  ))
) : (
  <Typography variant="body2" color="textSecondary">
    No Other Charges
  </Typography>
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

export default ViewStateRTO;
