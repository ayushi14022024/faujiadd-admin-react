import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
   FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,

} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { modelHeader } from "../../common/styles/styles";
import { useDispatch } from "react-redux";
import { addVehicleSittingApi, getAllVehicleSittingApi } from "../../slices/vehiclesittingSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";


const AddVehicleSitting = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);



  const handleClose = () => {
    setShowAddModel(!open);
    setOpen(!open);
  };

  const validationSchema = Yup.object().shape({
    seat_number: Yup.number()
              .typeError("Index Number must be a number")
              .required("Index Number is required"),
  

  });

 const formik = useFormik({
  initialValues: {
    seat_number: "",
   
  },
  validationSchema,
  onSubmit: async (values) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("seat_number", values.seat_number);
  
    try {
      const res = await dispatch(addVehicleSittingApi(formData));
      if (res?.status === true) {
        dispatch(getAllVehicleSittingApi());
        successNotification(res.message);
        handleClose();
      } else {
        errorNotification(res.message || "Error occurred");
      }
    } catch {
      errorNotification("An error occurred.");
    } finally {
      setIsLoading(false);
    }
  },
});

  return (
 <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
  <DialogTitle
    sx={{
      fontSize: "1.2rem",
      fontWeight: 600,
      paddingY: 1.5,
      backgroundColor: "#f5f5f5",
      borderBottom: "1px solid #ddd",
    }}
  >
    Add Vehicle Sitting Capacity
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
     <TextField
                        label="Seat"
                        type="number"
                        fullWidth
                        size="small"
                        margin="dense"
                        {...formik.getFieldProps("seat_number")}
                        error={formik.touched.seat_number && Boolean(formik.errors.seat_number)}
                        helperText={formik.touched.seat_number && formik.errors.seat_number}
                      />
    </form>
  </DialogContent>

  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button
      onClick={handleClose}
      variant="outlined"
      size="small"
      sx={{ color: "#002F5F", borderColor: "#002F5F" }}
    >
      Cancel
    </Button>
    <Button
      onClick={formik.handleSubmit}
      variant="contained"
      size="small"
      sx={{ backgroundColor: "#002F5F" }}
      disabled={formik.isSubmitting}
    >
      {formik.isSubmitting ? "Adding..." : "Add Seat"}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default AddVehicleSitting;


// const AddVehicleSitting = ({ showAddModel, setShowAddModel }) => {}
//  export default AddVehicleSitting;