import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
// import Link from '@mui/material/Link';
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";

import {
  errorNotification,
  successNotification,
} from "../../common/toast/toast";
import { Card, Link } from "@mui/material";
import { useEffect, useState } from "react";

import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { InputAdornment } from "@mui/material";

import banner from '../../../src/assets/faujiaddbanner.jpg'
import { loginApi } from "../../slices/authSlice";

// TODO remove, this demo shouldn't need to reset the theme.
const defaultTheme = createTheme();

export default function Login() {
  const dispatch = useDispatch()
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const initialValues = {
    admin_email: "",
    admin_password: "",
  };

  const validationSchema = Yup.object({
    admin_email: Yup.string()
      .email("Invalid email address")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Enter Valid E-mail"
      )
      .required("Email ID is required"),
    admin_password: Yup.string().required(),
  });

  const onSubmit = async (values) => {
    try {
     await dispatch(loginApi(values)).then((res) => {
        if(res.status==true){
            console.log(res,"res..........");
            
            successNotification(res?.message)
            localStorage.setItem("admin_details",JSON.stringify(res?.result))
             localStorage.setItem("token",JSON.stringify(res?.result.authToken))
            navigate("/admin")
        }else{
          errorNotification(res?.message)
        }
      }).catch((err) => {
        errorNotification(err?.message || "Some Thing Went Wrong !")
      })
    } catch (error) {
        errorNotification("Internal Server Error !")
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



  useEffect(() => {
    let data = localStorage?.getItem("admin_details");
    if (JSON.parse(data)?.token) {
      navigate("/users");
    }
  }, [navigate]);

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
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Avatar sx={{ m: 1, bgcolor: "secondary.main" ,backgroundColor: "black"}}>
                  <LockOutlinedIcon />
                </Avatar>
              </div>
              <Typography
                component="h1"
                variant="h5"
                sx={{ textAlign: "center" }}
              >
                Sign In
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
                  id="email"
                  label="Email Address"
                  name="admin_email"
                  autoComplete="email"
                  autoFocus
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.admin_email && formik.errors.admin_email && (
                  <label style={labelStyles}>* {formik.errors.admin_email}</label>
                )}
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="admin_password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  id="password"
                  autoComplete="current-password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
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
                {formik.touched.admin_password && formik.errors.admin_password && (
                  <label style={labelStyles}>*Password is Required</label>
                )}
                <Grid container>
                  <Grid item xs sx={{ textAlign: "right" }}>
                    <Link href="/admin/send-otp" variant="body2">
                      Forgot password?
                    </Link>
                  </Grid>
                </Grid>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled = {formik.isSubmitting}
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
                  {formik.isSubmitting ? "Signing In..." : "Sign In"}
                </Button>
              </Box>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
}
