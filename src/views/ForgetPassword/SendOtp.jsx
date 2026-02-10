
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
import { useNavigate } from "react-router-dom";
import banner from '../../../src/assets/faujiaddbanner.jpg'
import {
  errorNotification,
  successNotification,
} from "../../common/toast/toast";
import { Card } from "@mui/material";

import { sendOtpApi } from "../../slices/authSlice";

const defaultTheme = createTheme();

export default function SendOtp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      admin_email: "",
    },
    validationSchema: Yup.object({
      admin_email: Yup.string()
      .email("Invalid email address")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Enter Valid E-mail"
      )
      .required("Email ID is required")
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response = await dispatch(sendOtpApi({ admin_email: values.admin_email }));
        console.log(response);
        
        console.log(response?.result?.token,"token...............");
console.log(response?.result?.admin_email,"admin_email...............");

        if (response.status==true) {
          successNotification(response?.message);
          navigate("/admin/submit-otp", { state: {
    token: response?.result?.token,
    admin_email: response?.result?.admin_email
  }});
        } else {
          errorNotification(response?.message);
        }
      } catch (error) {
        errorNotification("Failed to send OTP");
      } finally {
        setSubmitting(false);
      }
    },
  });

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
                variant="h5"
                sx={{ textAlign: "center",mb:5,fontSize:"24px",fontWeight:600 }}
              >
                Forgot Password
              </Typography>
              <Typography
                component="h3"
                variant="h5"
                sx={{ textAlign: "center",mb:5,fontSize:"18px" }}
              >
                Enter your registered Email Address, We’ll send you OTP for change password.
              </Typography>
              <Box
                component="form"
                noValidate
                sx={{ mt: 1 }}
                onSubmit={formik.handleSubmit}
              >
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="admin_email"
                  label="Email Address"
                  name="admin_email"
                  autoComplete="admin_email"
                  autoFocus
                  value={formik.values.admin_email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.admin_email && Boolean(formik.errors.admin_email)}
                  helperText={formik.touched.admin_email && formik.errors.admin_email}
                />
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
                  disabled={formik.isSubmitting}
                >
                  Send OTP
                </Button>
              </Box>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
}
