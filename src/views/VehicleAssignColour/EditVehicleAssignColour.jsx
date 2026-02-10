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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";

import {
  editVehicleAssignColourApi,
  getAllVehicleAssignColourApi,
} from "../../slices/vehicleassigncolourSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleColourActiveApi } from "../../slices/vehiclecolourSlice";

const EditVehicleAssignColour = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vehicleList, setVehicleList] = useState([]);
  const [colourList, setColourList] = useState([]);
  const [isImageUpdated, setIsImageUpdated] = useState(false);

  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);

  const { VehicleBrandDetails = [] } = useSelector((state) => state.vehiclebrandSlice);

  useEffect(() => {
    dispatch(getAllVehicleBrandActiveApi());
  }, [dispatch]);

  // Fetch dependent dropdowns on first mount
  useEffect(() => {
    if (selectedRow?.brand_id?._id) {
      dispatch(getAllVehicleMasterBrandIDApi(selectedRow.brand_id._id)).then((res) => {
        if (Array.isArray(res)) {
          setVehicleList(res);
        }
      });
    }

    if (selectedRow?.brand_id?._id && selectedRow?.vehicle_id?._id) {
      const obj = {
        brand_id: selectedRow.brand_id._id,
        vehicle_id: selectedRow.vehicle_id._id,
      };
      dispatch(getAllVehicleColourActiveApi(obj)).then((res) => {
        if (Array.isArray(res)) {
          setColourList(res);
        }
      });
    }
  }, [selectedRow, dispatch]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    vehicle_id: Yup.string().required("Model Name is required"),
    remark: Yup.string().required("Remark is required"),

    brand_id: Yup.string().required("Brand Name is required"),
    colour_id: Yup.string().required("Colour Name is required"),
    vehicle_colour_image: Yup.mixed()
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
      image_alt_text: selectedRow?.image_alt_text || "",
      image_prefix: selectedRow?.image_prefix || "",
      remark: selectedRow?.remark || "",
      image_size: selectedRow?.image_size || "",
      image_path: selectedRow?.image_path || "",
      vehicle_id: selectedRow?.vehicle_id?._id || "",
      brand_id: selectedRow?.brand_id?._id || "",
      colour_id: selectedRow?.colour_id?._id || "",
      vehicle_colour_image: selectedRow?.vehicle_colour_image || "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("image_alt_text", values.image_alt_text);
      formData.append("image_prefix", values.image_prefix);
      formData.append("vehicle_id", values.vehicle_id);
      formData.append("remark", values.remark);
      formData.append("brand_id", values.brand_id);
      formData.append("colour_id", values.colour_id);
      formData.append("vehicle_colour_image", values.vehicle_colour_image);

      const imageSizeInKB = isImageUpdated
        ? (parseInt(values.image_size, 10) / 1024).toFixed(2)
        : values.image_size;

      const imagePath = isImageUpdated
        ? values.vehicle_colour_image.name
        : values.image_path;

      formData.append("image_size", imageSizeInKB);
      formData.append("image_path", imagePath);

      const res = await dispatch(editVehicleAssignColourApi(formData));
      if (res?.status === true) {
        dispatch(getAllVehicleAssignColourApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }

      setIsSubmitting(false);
    },
  });


  useEffect(() => {
    if (formik.values.brand_id) {
      // Agar edit mode hai aur formik.values.vehicle_id already set hai to reset mat karo
      if (!selectedRow || formik.values.brand_id !== selectedRow?.brand_id?._id) {
        formik.setFieldValue("vehicle_id", "");
        formik.setFieldValue("colour_id", "");
        setColourList([]);
      }

      dispatch(getAllVehicleMasterBrandIDApi(formik.values.brand_id)).then((res) => {
        if (Array.isArray(res)) setVehicleList(res);
        else setVehicleList([]);
      });
    } else {
      setVehicleList([]);
      setColourList([]);
      formik.setFieldValue("vehicle_id", "");
      formik.setFieldValue("colour_id", "");
    }
  }, [formik.values.brand_id, dispatch]);

  useEffect(() => {
    if (formik.values.vehicle_id) {
      if (!selectedRow || formik.values.vehicle_id !== selectedRow?.vehicle_id?._id) {
        formik.setFieldValue("colour_id", "");
      }

      const obj = {
        brand_id: formik.values.brand_id,
        vehicle_id: formik.values.vehicle_id,
      };
      dispatch(getAllVehicleColourActiveApi(obj)).then((res) => {
        if (Array.isArray(res)) setColourList(res);
        else setColourList([]);
      });
    } else {
      setColourList([]);
      formik.setFieldValue("colour_id", "");
    }
  }, [formik.values.vehicle_id, formik.values.brand_id, dispatch]);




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
        Edit Assign Colour
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          <TextField
            select
            label="Brand Name"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("brand_id")}
            error={formik.touched.brand_id && Boolean(formik.errors.brand_id)}
            helperText={formik.touched.brand_id && formik.errors.brand_id}
          >
            {VehicleBrandDetails.map((brand) => (
              <MenuItem key={brand._id} value={brand._id}>
                {brand.brand_name}
              </MenuItem>
            ))}
          </TextField>

          <FormControl fullWidth size="small" margin="dense">
            <InputLabel>Model</InputLabel>
            <Select
              label="Model"
              value={formik.values.vehicle_id}
              onChange={(e) => formik.setFieldValue("vehicle_id", e.target.value)}
              error={formik.touched.vehicle_id && Boolean(formik.errors.vehicle_id)}
            >
              {vehicleList.map((sub) => (
                <MenuItem key={sub._id} value={sub._id}>
                  {sub.vehicle_name}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.vehicle_id && formik.errors.vehicle_id && (
              <Typography variant="caption" color="error">
                {formik.errors.vehicle_id}
              </Typography>
            )}
          </FormControl>

          <FormControl fullWidth size="small" margin="dense">
            <InputLabel>Colour Name</InputLabel>
            <Select
              label="Colour Name"
              value={formik.values.colour_id}
              onChange={(e) => formik.setFieldValue("colour_id", e.target.value)}
              error={formik.touched.colour_id && Boolean(formik.errors.colour_id)}
            >
              {colourList.map((sub) => (
                <MenuItem key={sub._id} value={sub._id}>
                  {sub.colour_name}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.colour_id && formik.errors.colour_id && (
              <Typography variant="caption" color="error">
                {formik.errors.colour_id}
              </Typography>
            )}
          </FormControl>

          {/* Upload Button */}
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
                  formik.setFieldValue("vehicle_colour_image", file);
                  formik.setFieldValue("image_size", file.size.toString());
                  formik.setFieldValue("image_path", file.name);
                  setIsImageUpdated(true);
                }
              }}
            />
          </Button>

          {formik.touched.vehicle_colour_image && formik.errors.vehicle_colour_image && (
            <FormHelperText error sx={{ mt: 1 }}>
              {formik.errors.vehicle_colour_image}
            </FormHelperText>
          )}

          {/* Image Preview */}
          {formik.values.vehicle_colour_image && (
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
                {typeof formik.values.vehicle_colour_image === "string"
                  ? formik.values.vehicle_colour_image.split("/").pop()
                  : formik.values.vehicle_colour_image.name}
              </Typography>

              <Typography variant="body2">
                <strong>Size:</strong> {getAccurateSize(formik.values.image_size)}
              </Typography>

              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                <strong>Path:</strong>{" "}
                <a
                  href={
                    isImageUpdated
                      ? URL.createObjectURL(formik.values.vehicle_colour_image)
                      : formik.values.vehicle_colour_image
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#1976d2", textDecoration: "underline" }}
                >
                  {isImageUpdated
                    ? formik.values.vehicle_colour_image.name
                    : formik.values.image_path}
                </a>
              </Typography>
            </Box>
          )}

          {/* Alt Text and Prefix */}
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

          <TextField
            label="Remark"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="remark"
            value={formik.values.remark}
            onChange={formik.handleChange}
            error={formik.touched.remark && Boolean(formik.errors.remark)}
            helperText={formik.touched.remark && formik.errors.remark}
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

export default EditVehicleAssignColour;
