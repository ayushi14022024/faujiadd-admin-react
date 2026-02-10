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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";

import {
  editUserCombineCategoryApi,
  getAllUserCombineCategoryApi,
} from "../../slices/usercombinecategorySlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { getAllUserCategoryActiveApi } from "../../slices/usercategorySlice";
import { getAllUserServiceActiveApi } from "../../slices/userserviceSlice";
import { getAllUserPaylevelActiveApi } from "../../slices/userpaylevelSlice";

const EditUserCombineCategory = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);


  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);

  const { UserCategoryDetails = [] } = useSelector(
    (state) => state.usercategorySlice
  );
   const { UserServiceDetails = [] } = useSelector(
    (state) => state.userserviceSlice
  );
   const { UserPaylevelDetails = [] } = useSelector(
    (state) => state.userpaylevelSlice
  );

  useEffect(() => {
     dispatch(getAllUserCategoryActiveApi());
        dispatch(getAllUserServiceActiveApi());
           dispatch(getAllUserPaylevelActiveApi());
   }, [dispatch]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
       user_category_id: Yup.string().required("User Category Name is required"),
       user_service_id: Yup.string().required("User Service Name is required"),
       user_paylevel_id: Yup.string().required("User Paylevel Numberis required"),
       from_user_paylevel_id: Yup.string().required("User Paylevel Numberis required"),
        user_combine_category_name: Yup.string().required("User combine category Name is required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      user_category_id: selectedRow?.user_category_id._id || "",
      user_service_id: selectedRow?.user_service_id._id || "",
      user_paylevel_id: selectedRow?.user_paylevel_id._id || "",
           from_user_paylevel_id: selectedRow?.from_user_paylevel_id._id || "",
      user_combine_category_name: selectedRow?.user_combine_category_name || "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("_id", selectedRow._id);
         formData.append("user_category_id", values.user_category_id);
      formData.append("user_service_id", values.user_service_id);
      formData.append("user_paylevel_id", values.user_paylevel_id);
       formData.append("from_user_paylevel_id", values.from_user_paylevel_id);
      formData.append("user_combine_category_name", values.user_combine_category_name);

      const res = await dispatch(editUserCombineCategoryApi(formData));
      if (res?.status === true) {
        dispatch(getAllUserCombineCategoryApi());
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
        Edit User Combine Category
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
         
       
          <TextField
            select
           label="User Category Name"
            fullWidth
            size="small"
            margin="dense"
            name="user_category_id"
            value={formik.values.user_category_id}
            onChange={(e) => formik.setFieldValue("user_category_id", e.target.value)}
            error={formik.touched.user_category_id && Boolean(formik.errors.user_category_id)}
            helperText={formik.touched.user_category_id && formik.errors.user_category_id}
          >
            {UserCategoryDetails.map((c) => (
              <MenuItem key={c._id} value={c._id}>
                {c.user_category_name}
              </MenuItem>
            ))}
          </TextField>

         <TextField
            select
           label="User Service Name"
            fullWidth
            size="small"
            margin="dense"
            name="user_service_id"
            value={formik.values.user_service_id}
            onChange={(e) => formik.setFieldValue("user_service_id", e.target.value)}
            error={formik.touched.user_service_id && Boolean(formik.errors.user_service_id)}
            helperText={formik.touched.user_service_id && formik.errors.user_service_id}
          >
            {UserServiceDetails.map((c) => (
              <MenuItem key={c._id} value={c._id}>
                {c.user_service_name}
              </MenuItem>
            ))}
          </TextField>

             <TextField
            select
               label="To User Paylevel Name"
            fullWidth
            size="small"
            margin="dense"
            name="user_paylevel_id"
            value={formik.values.user_paylevel_id}
            onChange={(e) => formik.setFieldValue("user_paylevel_id", e.target.value)}
            error={formik.touched.user_paylevel_id && Boolean(formik.errors.user_paylevel_id)}
            helperText={formik.touched.user_paylevel_id && formik.errors.user_paylevel_id}
          >
            {UserPaylevelDetails.map((c) => (
              <MenuItem key={c._id} value={c._id}>
                {c.user_paylevel_number}
              </MenuItem>
            ))}
          </TextField>


   <TextField
            select
               label="From User Paylevel Name"
            fullWidth
            size="small"
            margin="dense"
            name="from_user_paylevel_id"
            value={formik.values.from_user_paylevel_id}
            onChange={(e) => formik.setFieldValue("from_user_paylevel_id", e.target.value)}
            error={formik.touched.from_user_paylevel_id && Boolean(formik.errors.from_user_paylevel_id)}
            helperText={formik.touched.from_user_paylevel_id && formik.errors.from_user_paylevel_id}
          >
            {UserPaylevelDetails.map((c) => (
              <MenuItem key={c._id} value={c._id}>
                {c.user_paylevel_number}
              </MenuItem>
            ))}
          </TextField>

            <TextField
                label="User Combine Category Name"
                  variant="outlined"
                  fullWidth
                  size="small"
                  margin="dense"
                  name="user_combine_category_name"
                  value={formik.values.user_combine_category_name}
                  onChange={formik.handleChange}
                  error={formik.touched.user_combine_category_name && Boolean(formik.errors.user_combine_category_name)}
                  helperText={formik.touched.user_combine_category_name && formik.errors.user_combine_category_name}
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

export default EditUserCombineCategory;
