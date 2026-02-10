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
import { addUserServiceApi, getAllUserServiceApi } from "../../slices/userserviceSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";


const AddUserService = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);



  const handleClose = () => {
    setShowAddModel(!open);
    setOpen(!open);
  };

  const validationSchema = Yup.object().shape({
    user_service_name: Yup.string().required("User Service Name is required"),
  

  });

 const formik = useFormik({
  initialValues: {
    user_service_name: "",
   
  },
  validationSchema,
  onSubmit: async (values) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("user_service_name", values.user_service_name);
  
    try {
      const res = await dispatch(addUserServiceApi(formData));
      if (res?.status === true) {
        dispatch(getAllUserServiceApi());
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
    Add User Service
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      <TextField
        label="User Service Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("user_service_name")}
        error={formik.touched.user_service_name && Boolean(formik.errors.user_service_name)}
        helperText={formik.touched.user_service_name && formik.errors.user_service_name}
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
      {formik.isSubmitting ? "Adding..." : "Add User Service"}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default AddUserService;


// const AddUserService = ({ showAddModel, setShowAddModel }) => {}
//  export default AddUserService;