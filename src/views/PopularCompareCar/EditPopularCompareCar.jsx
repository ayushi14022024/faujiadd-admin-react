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
  MenuItem,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  editPopularCompareCarApi,
  getAllPopularCompareCarApi,
} from "../../slices/popularcomparecarSlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleVarientByVehicleSubvehicleIdApi } from "../../slices/vehiclevarientSlice";

const EditPopularCompareCar = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vehicleOptions1, setVehicleOptions1] = useState([]);
  const [vehicleOptions2, setVehicleOptions2] = useState([]);
  const [variantOptions1, setVariantOptions1] = useState([]);
  const [variantOptions2, setVariantOptions2] = useState([]);

  const brandOptions = useSelector(s => s.vehiclebrandSlice.VehicleBrandDetails || []);

  useEffect(() => {
    dispatch(getAllVehicleBrandActiveApi());
    setOpen(showEditModel);
  }, [dispatch, showEditModel]);

  const handleClose = () => {
    setOpen(false);
    setShowEditModel(false);
  };

  const validationSchema = Yup.object({
    car1_details: Yup.object({
      brand_id: Yup.string().required("Required"),
      vehicle_id: Yup.string().required("Required"),
      variant_id: Yup.string().required("Required")
    }),
    car2_details: Yup.object({
      brand_id: Yup.string().required("Required"),
      vehicle_id: Yup.string().required("Required"),
      variant_id: Yup.string().required("Required")
    })
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      _id: selectedRow?._id || "",
      car1_details: {
        brand_id: selectedRow?.car1_details?.brand_id?._id || "",
        vehicle_id: selectedRow?.car1_details?.vehicle_id?._id || "",
        variant_id: selectedRow?.car1_details?.variant_id?._id || "",
      },
      car2_details: {
        brand_id: selectedRow?.car2_details?.brand_id?._id || "",
        vehicle_id: selectedRow?.car2_details?.vehicle_id?._id || "",
        variant_id: selectedRow?.car2_details?.variant_id?._id || "",
      },
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const res = await dispatch(editPopularCompareCarApi(values));
      if (res?.status) {
        dispatch(getAllPopularCompareCarApi());
        successNotification(res.message);
        handleClose();
      } else {
        errorNotification(res.message || "Update failed");
      }
      setIsSubmitting(false);
    }
  });

  const loadVehicles = (brandId, setter) => {
    dispatch(getAllVehicleMasterBrandIDApi(brandId)).then(res => {
      if (Array.isArray(res)) setter(res);
    });
  };

  const loadVariants = (vehicleId, setter) => {
    const q = new URLSearchParams({ vehicle_id: vehicleId }).toString();
    dispatch(getAllVehicleVarientByVehicleSubvehicleIdApi(q)).then(res => {
      if (Array.isArray(res)) setter(res);
    });
  };

  useEffect(() => {
    if (formik.values.car1_details.brand_id) {
      loadVehicles(formik.values.car1_details.brand_id, setVehicleOptions1);
    }
  }, [formik.values.car1_details.brand_id]);

  useEffect(() => {
    if (formik.values.car1_details.vehicle_id) {
      loadVariants(formik.values.car1_details.vehicle_id, setVariantOptions1);
    }
  }, [formik.values.car1_details.vehicle_id]);

  useEffect(() => {
    if (formik.values.car2_details.brand_id) {
      loadVehicles(formik.values.car2_details.brand_id, setVehicleOptions2);
    }
  }, [formik.values.car2_details.brand_id]);

  useEffect(() => {
    if (formik.values.car2_details.vehicle_id) {
      loadVariants(formik.values.car2_details.vehicle_id, setVariantOptions2);
    }
  }, [formik.values.car2_details.vehicle_id]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontSize: "1.2rem", fontWeight: 600, py: 1.5, backgroundColor: "#f5f5f5", borderBottom: "1px solid #ddd" }}>
        Edit Popular Car Comparision
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {["car1_details", "car2_details"].map((section, idx) => (
            <Box key={section} sx={{ mb: 3 }}>
              <Typography sx={{ mb: 1, fontWeight: 600 }}>Car {idx + 1} Details</Typography>

              <TextField
                select
                fullWidth
                size="small"
                margin="dense"
                label="Brand"
                name={`${section}.brand_id`}
                value={formik.values[section].brand_id}
                onChange={(e) => {
                  const value = e.target.value;
                  formik.setFieldValue(`${section}.brand_id`, value);
                  formik.setFieldValue(`${section}.vehicle_id`, "");
                  formik.setFieldValue(`${section}.variant_id`, "");
                }}
                error={Boolean(formik.touched[section]?.brand_id && formik.errors[section]?.brand_id)}
                helperText={formik.touched[section]?.brand_id && formik.errors[section]?.brand_id}
              >
                {brandOptions.map((b) => (
                  <MenuItem key={b._id} value={b._id}>{b.brand_name}</MenuItem>
                ))}
              </TextField>

              <TextField
                select
                fullWidth
                size="small"
                margin="dense"
                label="Vehicle"
                name={`${section}.vehicle_id`}
                value={formik.values[section].vehicle_id}
                onChange={(e) => {
                  const value = e.target.value;
                  formik.setFieldValue(`${section}.vehicle_id`, value);
                  formik.setFieldValue(`${section}.variant_id`, "");
                }}
                error={Boolean(formik.touched[section]?.vehicle_id && formik.errors[section]?.vehicle_id)}
                helperText={formik.touched[section]?.vehicle_id && formik.errors[section]?.vehicle_id}
              >
                {(section === "car1_details" ? vehicleOptions1 : vehicleOptions2).map((v) => (
                  <MenuItem key={v._id} value={v._id}>{v.vehicle_name}</MenuItem>
                ))}
              </TextField>

              <TextField
                select
                fullWidth
                size="small"
                margin="dense"
                label="Variant"
                name={`${section}.variant_id`}
                value={formik.values[section].variant_id}
                onChange={formik.handleChange}
                error={Boolean(formik.touched[section]?.variant_id && formik.errors[section]?.variant_id)}
                helperText={formik.touched[section]?.variant_id && formik.errors[section]?.variant_id}
              >
                {(section === "car1_details" ? variantOptions1 : variantOptions2).map((v) => (
                  <MenuItem key={v._id} value={v._id}>{v.variant_name}</MenuItem>
                ))}
              </TextField>
            </Box>
          ))}
        </form>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          size="small"
          sx={{ color: "#002F5F", borderColor: "#002F5F" }}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          onClick={formik.handleSubmit}
          variant="contained"
          size="small"
          sx={{ backgroundColor: "#002F5F" }}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditPopularCompareCar;
