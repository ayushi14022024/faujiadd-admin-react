import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  FormHelperText,
  MenuItem,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  addVehicleInputTypeApi,
  getAllVehicleInputTypeApi,
} from "../../slices/vehicleinputtypeSlice";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { modelHeader } from "../../common/styles/styles";

const AddVehicleInputType = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);


  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    input_type_name: Yup.string().required("Input Type Name is required"),
   
  });

  const formik = useFormik({
    initialValues: {
      input_type_name: "",
     
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("input_type_name", values.input_type_name);


 for (let [key, value] of formData.entries()) {
  console.log(`${key}:`, value);
}
    
      try {
        const res = await dispatch(addVehicleInputTypeApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehicleInputTypeApi());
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
    Add Input Type
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
     

    

<TextField
        label="Input Type Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("input_type_name")}
        error={formik.touched.input_type_name && Boolean(formik.errors.input_type_name)}
        helperText={formik.touched.input_type_name && formik.errors.input_type_name}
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
      disabled={isLoading}
    >
      {isLoading ? "Adding..." : "Add Input Type"}
    </Button>
  </DialogActions>
</Dialog>



  );
};

export default AddVehicleInputType;
