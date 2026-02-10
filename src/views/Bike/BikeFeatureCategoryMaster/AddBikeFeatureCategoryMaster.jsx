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
import { modelHeader } from "../../../common/styles/styles";
import { useDispatch } from "react-redux";
import { addBikeFeatureCategoryMasterApi, getAllBikeFeatureCategoryMasterApi } from "../../../slices/Bike/bikefeaturecategorymasterSlice";
import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";


const AddBikeFeatureCategoryMaster = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);



  const handleClose = () => {
    setShowAddModel(!open);
    setOpen(!open);
  };

  const validationSchema = Yup.object().shape({
    feature_category_name: Yup.string().required("Feature Category Name is required"),
     order: Yup.string().required("Order is required"),

  });

 const formik = useFormik({
  initialValues: {
    feature_category_name: "",
          order: "",
  },
  validationSchema,
  onSubmit: async (values) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("feature_category_name", values.feature_category_name);
     formData.append("order", values.order);
    try {
      const res = await dispatch(addBikeFeatureCategoryMasterApi(formData));
      if (res?.status === true) {
        dispatch(getAllBikeFeatureCategoryMasterApi());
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
    Add Feature Category
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      {/* Feature Category Name */}
      <TextField
        label="Feature Category Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("feature_category_name")}
        error={
          formik.touched.feature_category_name &&
          Boolean(formik.errors.feature_category_name)
        }
        helperText={
          formik.touched.feature_category_name &&
          formik.errors.feature_category_name
        }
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
      disabled={formik.isSubmitting}
    >
      {formik.isSubmitting ? "Adding..." : "Add Category"}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default AddBikeFeatureCategoryMaster;


// const AddBikeFeatureCategoryMaster = ({ showAddModel, setShowAddModel }) => {}
//  export default AddBikeFeatureCategoryMaster;