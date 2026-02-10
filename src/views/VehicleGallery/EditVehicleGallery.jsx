import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";

import {
  editVehicleGalleryApi,
  getAllVehicleGalleryApi,
} from "../../slices/vehiclegallerySlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleImageTypeActiveApi } from "../../slices/vehicleimagetypeSlice";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditVehicleGallery = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vehicleList, setVehicleList] = useState([]);

  const { VehicleBrandDetails = [] } = useSelector((state) => state.vehiclebrandSlice);
  const { VehicleImageTypeDetails = [] } = useSelector((state) => state.vehicleimagetypeSlice);

   const [isImageUpdated, setIsImageUpdated] = useState(false);
  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    brand_id: Yup.string().required("Brand Name is required"),
    //  image_alt_text: Yup.string().required("Image Alt Text is required"),
    //     image_prefix: Yup.string().required("Image Prefix Name is required"),
    vehicle_id: Yup.string().required("Model Name is required"),
    image_type_id: Yup.string().required("View is required"),
    image_url: Yup.mixed()
      .required("Image is required")
      .test("fileType", "Only image files are allowed", (value) => {
        if (!value) return false;
        if (typeof value === "string") return true;
        return ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type);
      }),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      brand_id: selectedRow?.brand_id?._id || "",
        image_alt_text: selectedRow?.image_alt_text || "",
              image_prefix: selectedRow?.image_prefix || "",
                 image_size: selectedRow?.image_size || "",
      image_path: selectedRow?.image_path || "",
      vehicle_id: selectedRow?.vehicle_id?._id || "",
      image_type_id: selectedRow?.image_type_id?._id || "",
      image_url: selectedRow?.image_url || "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
            formData.append("image_alt_text", values.image_alt_text);
        formData.append("image_prefix", values.image_prefix);
      formData.append("brand_id", values.brand_id);
      formData.append("vehicle_id", values.vehicle_id);
      formData.append("image_type_id", values.image_type_id);
      formData.append("image_url", values.image_url);
  const imageSizeInKB = isImageUpdated
        ? (parseInt(values.image_size, 10) / 1024).toFixed(2)
        : values.image_size;

      const imagePath = isImageUpdated
        ? values.image_url.name
        : values.image_path;

      formData.append("image_size", imageSizeInKB);
      formData.append("image_path", imagePath);
      const res = await dispatch(editVehicleGalleryApi(formData));
      if (res?.status === true) {
        dispatch(getAllVehicleGalleryApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }
      setIsSubmitting(false);
    },
  });

  // Fetch initial brand and image type list
  useEffect(() => {
    dispatch(getAllVehicleBrandActiveApi());
    dispatch(getAllVehicleImageTypeActiveApi());
  }, [dispatch]);

  // Fetch models on brand change
  useEffect(() => {
    if (formik.values.brand_id) {
      dispatch(getAllVehicleMasterBrandIDApi(formik.values.brand_id)).then((res) => {
        if (Array.isArray(res)) {
          setVehicleList(res);
        } else {
          setVehicleList([]);
        }
      });
    } else {
      setVehicleList([]);
    }
  }, [formik.values.brand_id, dispatch]);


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
        Edit Image
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>

          {/* Brand */}
          <TextField
            select
            label="Brand Name"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("brand_id")}
            onChange={(e) => {
              formik.setFieldValue("brand_id", e.target.value);
              formik.setFieldValue("vehicle_id", ""); // Reset model on brand change
            }}
            error={formik.touched.brand_id && Boolean(formik.errors.brand_id)}
            helperText={formik.touched.brand_id && formik.errors.brand_id}
          >
            {VehicleBrandDetails.map((brand) => (
              <MenuItem key={brand._id} value={brand._id}>
                {brand.brand_name}
              </MenuItem>
            ))}
          </TextField>

          {/* Vehicle */}
          <FormControl fullWidth size="small" margin="dense" error={formik.touched.vehicle_id && Boolean(formik.errors.vehicle_id)}>
            <InputLabel>Model</InputLabel>
            <Select
              label="Model"
              value={formik.values.vehicle_id}
              onChange={(e) => formik.setFieldValue("vehicle_id", e.target.value)}
            >
              {vehicleList.map((vehicle) => (
                <MenuItem key={vehicle._id} value={vehicle._id}>
                  {vehicle.vehicle_name}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.vehicle_id && formik.errors.vehicle_id && (
              <FormHelperText>{formik.errors.vehicle_id}</FormHelperText>
            )}
          </FormControl>

          {/* Image Type */}
          <TextField
            select
            label="View"
            fullWidth
            size="small"
            margin="dense"
            name="image_type_id"
            value={formik.values.image_type_id}
            onChange={(e) => formik.setFieldValue("image_type_id", e.target.value)}
            error={formik.touched.image_type_id && Boolean(formik.errors.image_type_id)}
            helperText={formik.touched.image_type_id && formik.errors.image_type_id}
          >
            {VehicleImageTypeDetails.map((type) => (
              <MenuItem key={type._id} value={type._id}>
                {type.image_type_name}
              </MenuItem>
            ))}
          </TextField>

         {/* Upload */}
          <Button
            variant="outlined"
            component="label"
            sx={{ mt: 2, textTransform: "none" }}
            size="small"
          >
            Upload Image
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => {
                const file = event.currentTarget.files[0];
                if (file) {
                  formik.setFieldValue("image_url", file);
                  formik.setFieldValue("image_size", file.size.toString());
                  formik.setFieldValue("image_path", file.name); // simulate path
                }
              }}
            />
          </Button>

          {formik.touched.image_url && formik.errors.image_url && (
            <FormHelperText error sx={{ mt: 1 }}>
              {formik.errors.image_url}
            </FormHelperText>
          )}

          {/* Preview Section */}
          {formik.values.image_url && (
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
                {typeof formik.values.image_url === "string"
                  ? formik.values.image_url.split("/").pop()
                  : formik.values.image_url.name}
              </Typography>

            <Typography variant="body2">
          <strong>Size:</strong> {getAccurateSize(formik.values.image_size)}
        </Typography>
        
                      <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                        <strong>Path:</strong>{" "}
                        <a
                          href={
                            isImageUpdated
                              ? URL.createObjectURL(formik.values.image_url)
                              : formik.values.image_url
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#1976d2", textDecoration: "underline" }}
                        >
                          {isImageUpdated
                            ? formik.values.image_url.name
                            : formik.values.image_path}
                        </a>
                      </Typography>
            </Box>
          )}


  <TextField
        label="Image Alt Text"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        name="image_alt_text"
        value={formik.values.image_alt_text}
        onChange={formik.handleChange}
      />

         <TextField
        label="Image Prefix Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        name="image_prefix"
        value={formik.values.image_prefix}
        onChange={formik.handleChange}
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

export default EditVehicleGallery;
