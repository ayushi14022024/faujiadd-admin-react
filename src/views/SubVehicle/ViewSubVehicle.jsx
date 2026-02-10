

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
  Grid
} from "@mui/material";
import { modelHeader } from "../../common/styles/styles";
import { useDispatch } from "react-redux";
import {
getAllVehicleFeatureByVehicleISubvehicleVarientDApi,
} from "../../slices/vehiclemasterSlice";
const ViewSubVehicle = ({ showViewModel, setShowViewModel, selectedRow }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(showViewModel);
 const [featureList, setFeatureList] = useState([]);
    useEffect(() => {
        setOpen(showViewModel);
    }, [showViewModel]);


    useEffect(() => {
      if (selectedRow._id) {
         const sub_vehicle_id = new URLSearchParams({
            sub_vehicle_id: selectedRow._id,
              }).toString();
        dispatch(getAllVehicleFeatureByVehicleISubvehicleVarientDApi(sub_vehicle_id)).then((res) => {
          const vehicleFeatures = res?.[0]?.features || [];
          console.log(vehicleFeatures, "vehicleFeatures...............");
          setFeatureList(vehicleFeatures); // ✅ Set full features as-is
        });
      }
    }, [selectedRow._id]);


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
    View Price
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <Box mb={2}>

   
      <TextField
        label="Sub Model Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.sub_vehicle_name || ""}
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

      <TextField
        label="Engine CC"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.engine_cc || ""}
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

   
      <TextField
        label="Transmission Name"
        variant="outlined"
        fullWidth
        margin="dense"
        size="small"
        value={selectedRow?.transmission_id?.transmission_name || ""}
        InputProps={{ readOnly: true }}
      />

{/* Vehicle Features */}
{featureList.filter(f => f.feature_value).length > 0 && (
  <Box mt={3}>
    <Typography variant="h6" gutterBottom>
      Model Features
    </Typography>
    <Grid container spacing={2}>
      {featureList
        .filter((feature) => feature.feature_value) // ✅ only show if value exists
        .map((feature, index) => (
          <Grid item xs={12} key={index}>
            <Box display="flex" gap={2}>
              <TextField
                label="Feature Name"
                fullWidth
                size="small"
                variant="outlined"
                value={feature?.feature_id?.feature_name || ""}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Feature Value"
                fullWidth
                size="small"
                variant="outlined"
                value={feature?.feature_value || ""}
                InputProps={{ readOnly: true }}
              />
            </Box>
          </Grid>
        ))}
    </Grid>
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

export default ViewSubVehicle;

