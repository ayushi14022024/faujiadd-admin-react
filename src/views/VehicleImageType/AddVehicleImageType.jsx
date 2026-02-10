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
  addVehicleImageTypeApi,
  getAllVehicleImageTypeApi,
} from "../../slices/vehicleimagetypeSlice";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { modelHeader } from "../../common/styles/styles";

const AddVehicleImageType = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);


  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    image_type_name: Yup.string().required("Image View is required"),
    order: Yup.string().required("Order is required"),
  });

  const formik = useFormik({
    initialValues: {
      image_type_name: "",
        order: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("image_type_name", values.image_type_name);
    formData.append("order", values.order);

 for (let [key, value] of formData.entries()) {
  console.log(`${key}:`, value);
}
    
      try {
        const res = await dispatch(addVehicleImageTypeApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehicleImageTypeApi());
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
    Add Image View
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
     

    

<TextField
        label="Image View"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("image_type_name")}
        error={formik.touched.image_type_name && Boolean(formik.errors.image_type_name)}
        helperText={formik.touched.image_type_name && formik.errors.image_type_name}
      />
  
    <TextField
              label="Order"
              variant="outlined"
              fullWidth
              size="small"
              margin="dense"
              type="number"
              {...formik.getFieldProps("order")}
              error={formik.touched.order && Boolean(formik.errors.order)}
              helperText={formik.touched.order && formik.errors.order}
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
      {isLoading ? "Adding..." : "Add Image View"}
    </Button>
  </DialogActions>
</Dialog>



  );
};

export default AddVehicleImageType;
