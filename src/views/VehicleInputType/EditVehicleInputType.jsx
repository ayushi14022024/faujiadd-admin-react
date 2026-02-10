import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
  FormHelperText,
  Typography
} from "@mui/material";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  editVehicleInputTypeApi,
  getAllVehicleInputTypeApi,
} from "../../slices/vehicleinputtypeSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditVehicleInputType = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);



  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
  input_type_name: Yup.string().required("Input Type Name is required"),
    
 
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      input_type_name: selectedRow?.input_type_name || "",
      
     
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("input_type_name", values.input_type_name);

      const res = await dispatch(editVehicleInputTypeApi(formData));
      if (res?.status === true) {
        dispatch(getAllVehicleInputTypeApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }

      setIsSubmitting(false);
    },
  });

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
    Edit Input Type
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
    

  
      <TextField
        label="Input Type Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        name="input_type_name"
        value={formik.values.input_type_name}
        onChange={formik.handleChange}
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
      disabled={isSubmitting}
      sx={{ color: "#002F5F", borderColor: "#002F5F" }}
    >
      Cancel
    </Button>
    <Button
      onClick={formik.handleSubmit}
      variant="contained"
      size="small"
      disabled={isSubmitting}
      sx={{ backgroundColor: "#002F5F" }}
    >
      {isSubmitting ? "Saving..." : "Save Changes"}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default EditVehicleInputType;
