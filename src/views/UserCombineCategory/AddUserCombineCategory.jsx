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
  addUserCombineCategoryApi,
  getAllUserCombineCategoryApi,
} from "../../slices/usercombinecategorySlice";

import { getAllUserCategoryActiveApi } from "../../slices/usercategorySlice";
import { getAllUserServiceActiveApi } from "../../slices/userserviceSlice";
import { getAllUserPaylevelActiveApi } from "../../slices/userpaylevelSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { modelHeader } from "../../common/styles/styles";

const AddUserCombineCategory = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);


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
    setShowAddModel(false);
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
    initialValues: {
      user_category_id: "",
      user_service_id: "",
      user_paylevel_id: "",
       from_user_paylevel_id: "",
      user_combine_category_name: '',
      
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();

      formData.append("user_category_id", values.user_category_id);
      formData.append("user_service_id", values.user_service_id);
      formData.append("user_paylevel_id", values.user_paylevel_id);
       formData.append("from_user_paylevel_id", values.from_user_paylevel_id);
      formData.append("user_combine_category_name", values.user_combine_category_name);
      

      try {
        const res = await dispatch(addUserCombineCategoryApi(formData));
        if (res?.status === true) {
          dispatch(getAllUserCombineCategoryApi());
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
    Add User Combine Category
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
    
      {/* User Category Name */}
     <TextField
            select
            label="User Category Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("user_category_id")}
            error={
              formik.touched.user_category_id &&
              Boolean(formik.errors.user_category_id)
            }
            helperText={
              formik.touched.user_category_id &&
              formik.errors.user_category_id
            }
          >
            {UserCategoryDetails.map((usercategory) => (
              <MenuItem key={usercategory._id} value={usercategory._id}>
                {usercategory.user_category_name}
              </MenuItem>
            ))}
          </TextField>

          {/* User Service Name */}
     <TextField
            select
            label="User Service Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("user_service_id")}
            error={
              formik.touched.user_service_id &&
              Boolean(formik.errors.user_service_id)
            }
            helperText={
              formik.touched.user_service_id &&
              formik.errors.user_service_id
            }
          >
            {UserServiceDetails.map((userservice) => (
              <MenuItem key={userservice._id} value={userservice._id}>
                {userservice.user_service_name}
              </MenuItem>
            ))}
          </TextField>

            {/* User Paylevel Number*/}
     <TextField
            select
            label="To User Paylevel Number"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("user_paylevel_id")}
            error={
              formik.touched.user_paylevel_id &&
              Boolean(formik.errors.user_paylevel_id)
            }
            helperText={
              formik.touched.user_paylevel_id &&
              formik.errors.user_paylevel_id
            }
          >
            {UserPaylevelDetails.map((userpaylevel) => (
              <MenuItem key={userpaylevel._id} value={userpaylevel._id}>
                {userpaylevel.user_paylevel_number}
              </MenuItem>
            ))}
          </TextField>
    
     <TextField
            select
            label="From User Paylevel Number"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("from_user_paylevel_id")}
            error={
              formik.touched.from_user_paylevel_id &&
              Boolean(formik.errors.from_user_paylevel_id)
            }
            helperText={
              formik.touched.from_user_paylevel_id &&
              formik.errors.from_user_paylevel_id
            }
          >
            {UserPaylevelDetails.map((userpaylevel) => (
              <MenuItem key={userpaylevel._id} value={userpaylevel._id}>
                {userpaylevel.user_paylevel_number}
              </MenuItem>
            ))}
          </TextField>

      <TextField
        label="User Combine Category Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("user_combine_category_name")}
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
      {isLoading ? "Adding..." : "Add Combine Category"}
    </Button>
  </DialogActions>
</Dialog>



  );
};

export default AddUserCombineCategory;
