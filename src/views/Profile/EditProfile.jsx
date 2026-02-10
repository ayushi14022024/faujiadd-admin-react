import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Card,
  TextField
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { updateProfileApi } from "../../slices/authSlice";
import {
  errorNotification,
  successNotification,
} from "../../common/toast/toast";
import { useLocation, useNavigate } from "react-router-dom";

const EditProfile = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const profile = location.state?.profile;

  const initialValues = {
    admin_name: profile?.admin_name || "",
    admin_email: profile?.admin_email || "",
  };

  const validationSchema = Yup.object({
    admin_name: Yup.string().required("Name is required"),
    admin_email: Yup.string().required("Email is required"),
  });

  const onSubmit = async (values, { setSubmitting, resetForm }) => {
    setSubmitting(true);
    try {
      const adminDetails = JSON.parse(localStorage.getItem("admin_details"));
      const userId = adminDetails?.userId;

      const formData = new FormData();
      formData.append("_id", userId);
      formData.append("admin_name", values.admin_name);
      formData.append("admin_email", values.admin_email);

      const res = await dispatch(updateProfileApi(formData));

      if (res?.status === true) {
        successNotification(res?.message);
        navigate("/admin/profile");
        resetForm();
      } else {
        errorNotification(res?.message);
      }
    } catch (error) {
      errorNotification("Something Went Wrong!");
    } finally {
      setSubmitting(false);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  // ✅ Disable scroll
  React.useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "81vh", // 👈 Only changed height
        backgroundColor: "#f4f6f8",
        overflow: "hidden",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 450,
          borderRadius: 2,
          boxShadow: 2,
          p: 3,
        }}
      >
        <Box component="form" noValidate onSubmit={formik.handleSubmit}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              textAlign: "center",
              mb: 3,
            }}
          >
            Update Profile
          </Typography>

          <TextField
            label="Admin Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("admin_name")}
            error={formik.touched.admin_name && Boolean(formik.errors.admin_name)}
            helperText={formik.touched.admin_name && formik.errors.admin_name}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Admin Email"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("admin_email")}
            InputProps={{ readOnly: true }}
            error={formik.touched.admin_email && Boolean(formik.errors.admin_email)}
            helperText={formik.touched.admin_email && formik.errors.admin_email}
            sx={{ mb: 2 }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={formik.isSubmitting}
            sx={{
              textTransform: "none",
              fontWeight: 500,
              backgroundColor: "#333333",
              "&:hover": {
                backgroundColor: "#222222",
              },
            }}
          >
            {formik.isSubmitting ? "Changing ..." : "Save Changes"}
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default EditProfile;
