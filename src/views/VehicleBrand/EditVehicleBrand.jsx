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
} from "@mui/material";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import {
  editVehicleBrandApi,
  getAllVehicleBrandApi,
} from "../../slices/vehiclebrandSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditVehicleBrand = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isImageUpdated, setIsImageUpdated] = useState(false);

  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    brand_name: Yup.string().required("Brand Name is required"),
    // image_alt_text: Yup.string().required("Image Alt Text is required"),
    // image_prefix: Yup.string().required("Image Prefix Name is required"),
    order: Yup.string().required("Order is required"),
    brand_logo: Yup.mixed()
      .required("Brand Logo is required")
      .test("fileType", "Only image files are allowed", (value) => {
        if (!value) return false;
        if (typeof value === "string") return true;
        return ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type);
      }),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      brand_name: selectedRow?.brand_name || "",
      image_alt_text: selectedRow?.image_alt_text || "",
      image_prefix: selectedRow?.image_prefix || "",
      image_size: selectedRow?.image_size || "",
      image_path: selectedRow?.image_path || "",
      order: selectedRow?.order || "",
      brand_logo: selectedRow?.brand_logo || "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const formData = new FormData();

      formData.append("_id", selectedRow._id);
      formData.append("brand_name", values.brand_name);
      formData.append("image_alt_text", values.image_alt_text);
      formData.append("image_prefix", values.image_prefix);
      formData.append("order", values.order);
      formData.append("brand_logo", values.brand_logo);

      const imageSizeInKB = isImageUpdated
        ? (parseInt(values.image_size, 10) / 1024).toFixed(2)
        : values.image_size;

      const imagePath = isImageUpdated
        ? values.brand_logo.name
        : values.image_path;

      formData.append("image_size", imageSizeInKB);
      formData.append("image_path", imagePath);

      try {
        const res = await dispatch(editVehicleBrandApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehicleBrandApi());
          successNotification(res?.message);
          handleClose();
        } else {
          errorNotification(res?.message || "Update failed");
        }
      } catch (err) {
        errorNotification("Something went wrong!");
      } finally {
        setIsSubmitting(false);
      }
    },
  });


const getAccurateSize = (value) => {
  if (!value) return "N/A";
  if (typeof value === "object" && value.size) {
    return (value.size / 1024).toFixed(2) + " KB";
  }

  const size = parseFloat(value);
  return size < 100 ? `${size} KB` : (size / 1024).toFixed(2) + " KB";
};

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
        Edit Vehicle Brand
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          <TextField
            label="Brand Name"
            fullWidth
            size="small"
            margin="dense"
            name="brand_name"
            value={formik.values.brand_name}
            onChange={formik.handleChange}
            error={formik.touched.brand_name && Boolean(formik.errors.brand_name)}
            helperText={formik.touched.brand_name && formik.errors.brand_name}
          />

          {/* Upload Brand Logo */}
          <Button
            variant="outlined"
            component="label"
            sx={{ mt: 2, textTransform: "none" }}
            size="small"
          >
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
                  formik.setFieldValue("image_path", file.name);
                  setIsImageUpdated(true);
                }
              }}
            />
          </Button>

          {formik.touched.brand_logo && formik.errors.brand_logo && (
            <FormHelperText error sx={{ mt: 1 }}>
              {formik.errors.brand_logo}
            </FormHelperText>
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
                <strong>File Name:</strong>{" "}
                {isImageUpdated
                  ? formik.values.brand_logo.name
                  : formik.values.brand_logo.split("/").pop()}
              </Typography>
              <Typography variant="body2">
  <strong>Size:</strong> {getAccurateSize(formik.values.image_size)}
</Typography>

              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                <strong>Path:</strong>{" "}
                <a
                  href={
                    isImageUpdated
                      ? URL.createObjectURL(formik.values.brand_logo)
                      : formik.values.brand_logo
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#1976d2", textDecoration: "underline" }}
                >
                  {isImageUpdated
                    ? formik.values.brand_logo.name
                    : formik.values.image_path}
                </a>
              </Typography>
            </Box>
          )}

          <TextField
            label="Image Alt Text"
            fullWidth
            size="small"
            margin="dense"
            name="image_alt_text"
            value={formik.values.image_alt_text}
            onChange={formik.handleChange}
          />

          <TextField
            label="Image Prefix Name"
            fullWidth
            size="small"
            margin="dense"
            name="image_prefix"
            value={formik.values.image_prefix}
            onChange={formik.handleChange}
           />

          <TextField
            label="Order"
            fullWidth
            size="small"
            margin="dense"
            type="number"
            name="order"
            value={formik.values.order}
            onChange={formik.handleChange}
            error={formik.touched.order && Boolean(formik.errors.order)}
            helperText={formik.touched.order && formik.errors.order}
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

export default EditVehicleBrand;
