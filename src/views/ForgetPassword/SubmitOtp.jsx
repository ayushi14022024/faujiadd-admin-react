import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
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
import { Card, Link } from "@mui/material";
import OtpInput from "react-otp-input";
import { sendOtpApi, submitOtpApi } from "../../slices/authSlice";

import { useLocation } from "react-router-dom";
import { useState } from "react";

const defaultTheme = createTheme();

export default function SubmitOtp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const token = location.state?.token;
  const admin_email = location.state?.admin_email;
  const formik = useFormik({
    initialValues: {
      otp: "",
    },
    validationSchema: Yup.object({
      otp: Yup.string()
        .required("OTP is required")
        .length(4, "OTP must be 4 digits"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const data = {
          otp: values.otp,
          token: token,
          admin_email:admin_email
        };
        console.log(data,"data component..............");
        
        const response = await dispatch(submitOtpApi(data));
        console.log(response,"response............");
        
        if (response.status==true) {
          successNotification(response?.message);
          navigate("/admin/forget-password", { state: response.result.admin_email });
        } else {
          errorNotification(response?.message);
        }
      } catch (error) {
        errorNotification("Failed to verify OTP");
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleChange = (otp) => {
    formik.setFieldValue("otp", otp);
  };

  // const handleResendOtp = async () => {
  //   try {
  //     formik.setFieldValue("otp", "");
  //     const response = await dispatch(
  //       sendOtpApi({ admin_email: "live_like_iron_men@yopmail.com" })
  //     );

  //     if (response.success) {
  //       successNotification(response?.message);
  //       setToken(response?.data?.token);
  //     } else {
  //       errorNotification(response?.message);
  //     }
  //   } catch (error) {
  //     errorNotification("Failed to send OTP");
  //   }
  // };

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
                sx={{
                  textAlign: "center",
                  mb: 5,
                  fontSize: "24px",
                  fontWeight: 600,
                }}
              >
                Enter OTP
              </Typography>
              <Typography
                component="h1"
                variant="h4"
                sx={{ textAlign: "center", mb: 5, fontSize: "18px" }}
              >
                Please Enter Your 4 digit Otp
              </Typography>
              <Box
                component="form"
                noValidate
                sx={{
                  mt: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
                onSubmit={formik.handleSubmit}
              >
                <OtpInput
                  value={formik.values.otp}
                  onChange={handleChange}
                  numInputs={4}
                  renderSeparator={<span style={{ width: "8px" }}></span>}
                  shouldAutoFocus={true}
                  inputStyle={{
                    border: "1px solid #000",
                    borderRadius: "8px",
                    width: "54px",
                    height: "54px",
                    fontSize: "12px",
                    color: "#000",
                    fontWeight: "400",
                    caretColor: "blue",
                  }}
                  renderInput={(props) => <input {...props} />}
                />
                {/* <Box sx={{ my: 3, textAlign: "right" }}>
                  <Link onClick={handleResendOtp}>Resend Otp</Link>
                </Box> */}
                {formik.errors.otp && formik.touched.otp && (
                  <Typography color="error" variant="body2">
                    {formik.errors.otp}
                  </Typography>
                )}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 4,
                    mb: 4,
                    p: 1,
                    textTransform: "none !important",
                    backgroundColor: "#333333",
                    "&:hover": {
                      backgroundColor: "#333333",
                    },
                  }}
                  disabled={formik.isSubmitting}
                >
                  Submit
                </Button>
              </Box>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
}
