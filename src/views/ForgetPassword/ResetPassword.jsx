import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";

import Typography from "@mui/material/Typography";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLocation, useNavigate } from "react-router-dom";
import banner from '../../../src/assets/faujiaddbanner.jpg'
import {
  errorNotification,
  successNotification,
} from "../../common/toast/toast";
import { Card } from "@mui/material";
import { useState } from "react";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { InputAdornment } from "@mui/material";
import { resetPasswordApi } from "../../slices/authSlice";


const defaultTheme = createTheme();

export default function ForgetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const initialValues = {
    new_password: "",
    confirm_password: "",
  };

  const validationSchema = Yup.object({
    new_password: Yup.string()
      .required("New Password is required")
      .min(8, "Password should be of minimum 8 characters length"),
    confirm_password: Yup.string()
      .oneOf(
        [Yup.ref("new_password") ],
        "Passwords must match"
      )
      .required("Confirm Password is required"),
  });

  const onSubmit = async (values) => {
    try {
      const respobj = {
        ...values,
        admin_email: location.state,
      };
      const response = await dispatch(resetPasswordApi(respobj));
      if (response.status==true) {
        successNotification(response?.message);
        navigate("/login");
      } else {
        errorNotification(response.message);
      }
    } catch (error) {
      errorNotification("Internal Server Errror");
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  const labelStyles = {
    color: "red",
    fontSize: "13px",
    fontWeight: 500,
  };

  const handleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Grid container component="main" sx={{ height: "100vh" }}>
        <CssBaseline />
        <Grid
          item
          xs={false}
          sm={4}
          md={6}
          sx={{
            backgroundImage: `url(${banner})`,
            backgroundRepeat: "no-repeat",
            backgroundColor: (t) =>
              t.palette.mode === "light"
                ? t.palette.grey[50]
                : t.palette.grey[900],
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <Grid item xs={12} sm={8} md={6} component={Paper} elevation={6} square>
          <Box
            sx={{
              my: 12,
              mx: 4,
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              height: "80vh",
            }}
          >
            <Card sx={{ width: "80%", padding: "20px" }}>
              <Typography
                component="h1"
                variant="h4"
                sx={{ textAlign: "center" }}
              >
                Enter New Password
              </Typography>
              <Box
                component="form"
                noValidate
                onSubmit={formik.handleSubmit}
                sx={{ mt: 1 }}
              >
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="new_password"
                  label="New Password"
                  type={showPassword ? "text" : "password"}
                  id="newPassword"
                  autoComplete="new-password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.new_password}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        {showPassword ? (
                          <VisibilityOffIcon onClick={handleShowPassword} />
                        ) : (
                          <VisibilityIcon onClick={handleShowPassword} />
                        )}
                      </InputAdornment>
                    ),
                  }}
                />
                {formik.touched.new_password && formik.errors.new_password && (
                  <label style={labelStyles}>
                    {formik.errors.new_password}
                  </label>
                )}
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="confirm_password"
                  label="Confirm Password"
                  type={showPassword ? "text" : "password"}
                  id="confirmPassword"
                  autoComplete="confirm-password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.confirm_password}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        {showPassword ? (
                          <VisibilityOffIcon onClick={handleShowPassword} />
                        ) : (
                          <VisibilityIcon onClick={handleShowPassword} />
                        )}
                      </InputAdornment>
                    ),
                  }}
                />
                {formik.touched.confirm_password &&
                  formik.errors.confirm_password && (
                    <label style={labelStyles}>
                      {formik.errors.confirm_password}
                    </label>
                  )}

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 3,
                    mb: 2,
                    textTransform: "none !important",
                    backgroundColor: "#333333",
                    "&:hover": {
                      backgroundColor: "#333333",
                    },
                  }}
                >
                  {formik.isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </Box>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
}
