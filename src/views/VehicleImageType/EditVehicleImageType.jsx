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
  editVehicleImageTypeApi,
  getAllVehicleImageTypeApi,
} from "../../slices/vehicleimagetypeSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditVehicleImageType = ({ showEditModel, setShowEditModel, selectedRow }) => {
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
  image_type_name: Yup.string().required("Image View is required"),
     order: Yup.string().required("Order is required"),
 
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      image_type_name: selectedRow?.image_type_name || "",
       order: selectedRow?.order || "",
     
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("image_type_name", values.image_type_name);
    formData.append("order", values.order);
      const res = await dispatch(editVehicleImageTypeApi(formData));
      if (res?.status === true) {
        dispatch(getAllVehicleImageTypeApi());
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
    Edit Image View
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
    

  
      <TextField
        label="Image View"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        name="image_type_name"
        value={formik.values.image_type_name}
        onChange={formik.handleChange}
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
            name="order"
            value={formik.values.order}
            onChange={formik.handleChange}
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

export default EditVehicleImageType;
