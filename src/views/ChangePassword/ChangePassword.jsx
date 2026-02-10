import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Typography,
  Card,
  TextField,
  InputAdornment
} from "@mui/material";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { changePasswordApi } from "../../slices/authSlice";
import {
  errorNotification,
  successNotification
} from "../../common/toast/toast";

const ChangePassword = () => {
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const dispatch = useDispatch();

  // 🔒 Prevent scroll like Profile page
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const initialValues = {
    oldPassword: "",
    new_password: "",
    confirm_password: "",
  };

  const validationSchema = Yup.object({
    oldPassword: Yup.string().required("Old password is required"),
    new_password: Yup.string()
      .required("New password is required")
      .min(8, "Password must be at least 8 characters long")
      .matches(/[A-Z]/, "Must contain at least one uppercase letter (A-Z)")
      .matches(/[a-z]/, "Must contain at least one lowercase letter (a-z)")
      .matches(/[0-9]/, "Must contain at least one number (0-9)")
      .matches(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Must contain at least one special character (!@#$%^&*)"
      ),
    confirm_password: Yup.string()
      .required("Confirm password is required")
      .oneOf([Yup.ref("new_password")], "Passwords must match"),
  });

  const onSubmit = async (values, { setSubmitting, resetForm }) => {
    setSubmitting(true);
    try {
      const { confirm_password, ...dataToSubmit } = values;
      const admin_email = JSON.parse(localStorage.getItem("admin_details"))?.admin_email;
      dataToSubmit.admin_email = admin_email;
      dataToSubmit.confirm_password = confirm_password;

      const res = await dispatch(changePasswordApi(dataToSubmit));

      if (res?.status === true) {
        successNotification(res?.message);
        localStorage.removeItem("admin_details");
        localStorage.removeItem("token");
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

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "81vh", // 👈 updated height
        backgroundColor: "#f4f6f8",
        p: 2,
        overflow: "hidden", // just for safety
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
            sx={{ fontWeight: 600, textAlign: "center", mb: 2 }}
          >
            Change Password
          </Typography>

          {/* Old Password */}
          <TextField
            label="Old Password"
            id="oldPassword"
            size="small"
            type={showOldPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.oldPassword}
            error={formik.touched.oldPassword && Boolean(formik.errors.oldPassword)}
            helperText={formik.touched.oldPassword && formik.errors.oldPassword}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {showOldPassword ? (
                    <VisibilityIcon onClick={() => setShowOldPassword(!showOldPassword)} sx={{ cursor: "pointer" }} />
                  ) : (
                    <VisibilityOffIcon onClick={() => setShowOldPassword(!showOldPassword)} sx={{ cursor: "pointer" }} />
                  )}
                </InputAdornment>
              ),
            }}
          />

          {/* New Password */}
          <TextField
            label="New Password"
            id="new_password"
            size="small"
            type={showNewPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.new_password}
            error={formik.touched.new_password && Boolean(formik.errors.new_password)}
            helperText={formik.touched.new_password && formik.errors.new_password}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {showNewPassword ? (
                    <VisibilityIcon onClick={() => setShowNewPassword(!showNewPassword)} sx={{ cursor: "pointer" }} />
                  ) : (
                    <VisibilityOffIcon onClick={() => setShowNewPassword(!showNewPassword)} sx={{ cursor: "pointer" }} />
                  )}
                </InputAdornment>
              ),
            }}
          />

          {/* Confirm Password */}
          <TextField
            label="Confirm Password"
            id="confirm_password"
            size="small"
            type={showConfirmPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.confirm_password}
            error={formik.touched.confirm_password && Boolean(formik.errors.confirm_password)}
            helperText={formik.touched.confirm_password && formik.errors.confirm_password}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {showConfirmPassword ? (
                    <VisibilityIcon onClick={() => setShowConfirmPassword(!showConfirmPassword)} sx={{ cursor: "pointer" }} />
                  ) : (
                    <VisibilityOffIcon onClick={() => setShowConfirmPassword(!showConfirmPassword)} sx={{ cursor: "pointer" }} />
                  )}
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={formik.isSubmitting}
            sx={{
              mt: 2,
              backgroundColor: "#333333",
              textTransform: "none",
              fontSize: "14px",
              py: 1,
              "&:hover": {
                backgroundColor: "#222222",
              },
            }}
          >
            {formik.isSubmitting ? "Changing..." : "Change Password"}
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default ChangePassword;
