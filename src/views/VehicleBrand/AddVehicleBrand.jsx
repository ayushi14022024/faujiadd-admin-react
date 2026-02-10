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
  MenuItem,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import {
  addVehicleBrandApi,
  getAllVehicleBrandApi,
} from "../../slices/vehiclebrandSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const AddVehicleBrand = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    brand_name: Yup.string().required("Brand Name is required"),
    // image_alt_text: Yup.string().required("Image Alt Text is required"),
    // image_prefix: Yup.string().required("Image Prefix Name is required"),
    order: Yup.string().required("Order is required"),
    brand_logo: Yup.mixed()
      .required("Brand Image is required")
      .test("fileType", "Only image files are allowed", (value) =>
        value &&
        ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(
          value.type
        )
      ),
  });

  const formik = useFormik({
    initialValues: {
      brand_name: "",
      image_alt_text: "",
      image_prefix: "",
      order: "",
      brand_logo: null,
      image_size: "",
      image_path: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("brand_name", values.brand_name);
      formData.append("image_alt_text", values.image_alt_text);
      formData.append("image_prefix", values.image_prefix);
      formData.append("order", values.order);
      formData.append("brand_logo", values.brand_logo);
     const sizeInKB = (parseInt(values.image_size, 10) / 1024).toFixed(2);
formData.append("image_size", sizeInKB);
   
      try {
        const res = await dispatch(addVehicleBrandApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehicleBrandApi());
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


  const formatFileSize = (bytes) => {
  if (!bytes) return "N/A";
  const size = typeof bytes === "string" ? parseInt(bytes, 10) : bytes;
  return (size / 1024).toFixed(2) + " KB";
};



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
        Add Vehicle Brand
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          <TextField
            label="Brand Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("brand_name")}
            error={formik.touched.brand_name && Boolean(formik.errors.brand_name)}
            helperText={formik.touched.brand_name && formik.errors.brand_name}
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

          {/* Brand Logo Upload */}
          <Box mt={2}>
            <Button variant="outlined" component="label" fullWidth size="small">
              Upload Brand Logo
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(event) => {
                  const file = event.currentTarget.files[0];
                  if (file) {
                    formik.setFieldValue("brand_logo", file);
                    formik.setFieldValue("image_size", file.size.toString());
                    formik.setFieldValue("image_path", file.name); // Simulated path
                  }
                }}
              />
            </Button>
            {formik.touched.brand_logo && formik.errors.brand_logo && (
              <FormHelperText error>{formik.errors.brand_logo}</FormHelperText>
            )}

            {/* Preview */}
            {formik.values.brand_logo && (
              <Box
                sx={{
                  mt: 2,
                  p: 1.5,
                  backgroundColor: "#f9f9f9",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                }}
              >
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Uploaded Image Details:
                </Typography>
                <Typography variant="body2">
                  <strong>File Name:</strong> {formik.values.brand_logo.name}
                </Typography>
                      <Typography variant="body2">
  <strong>Size:</strong> {formatFileSize(formik.values.image_size)}
</Typography>
              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
  <strong>Path:</strong>{" "}
  {formik.values.brand_logo && typeof formik.values.brand_logo === "object" ? (
    <a
      href={URL.createObjectURL(formik.values.brand_logo)}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#1976d2", textDecoration: "underline" }}
    >
      {formik.values.brand_logo.name}
    </a>
  ) : (
    <a
      href={formik.values.brand_logo}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#1976d2", textDecoration: "underline" }}
    >
      {formik.values.brand_logo?.split("/").pop()}
    </a>
  )}
</Typography>

              </Box>
            )}
          </Box>

          <TextField
            label="Image Alt Text"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("image_alt_text")}
          />

          <TextField
            label="Image Prefix Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("image_prefix")}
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
          {isLoading ? "Adding..." : "Add Brand"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddVehicleBrand;
