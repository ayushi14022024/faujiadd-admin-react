// ... all imports remain unchanged
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
  Typography,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  editSubVehicleApi,
  getAllSubVehicleApi,
} from "../../slices/subvehicleSlice";
import {
  getAllVehicleMasterBrandIDApi,
  getAllFeatureMasterByAssignToApi,
  getAllVehicleFeatureByVehicleISubvehicleVarientDApi,
} from "../../slices/vehiclemasterSlice";
import { getAllFuelTypeActiveApi } from "../../slices/fueltypeSlice";
import { getAllTransmissionActiveApi } from "../../slices/transmissionSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditSubVehicle = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [featureList, setFeatureList] = useState([]);
  const [mergedFeatures, setMergedFeatures] = useState([]);
  const [vehicleList, setVehicleList] = useState([]);

  const { FuelTypeDetails = [] } = useSelector((state) => state.fueltypeSlice);
  const { TransmissionDetails = [] } = useSelector((state) => state.transmissionSlice);
  const { VehicleBrandDetails = [] } = useSelector((state) => state.vehiclebrandSlice);

  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);

  useEffect(() => {
    dispatch(getAllFuelTypeActiveApi());
    dispatch(getAllTransmissionActiveApi());
    dispatch(getAllVehicleBrandActiveApi());

    dispatch(getAllFeatureMasterByAssignToApi("Sub Model")).then((res) => {
      if (res && Array.isArray(res)) {
        setFeatureList(res);
      }
    });
  }, [dispatch]);

  const [initialValues, setInitialValues] = useState({
    sub_vehicle_name: "",
     engine_cc: "",
    brand_id: "",
    vehicle_id: "",
    fuel_type_id: "",
    transmission_id: "",
    features: [],
  });

  // Load initial values from selectedRow
  useEffect(() => {
    if (selectedRow) {
      setInitialValues({
        sub_vehicle_name: selectedRow?.sub_vehicle_name || "",
         engine_cc: selectedRow?.engine_cc || "",
        brand_id: selectedRow?.brand_id?._id || "",
        vehicle_id: selectedRow?.vehicle_id?._id || "",
        fuel_type_id: selectedRow?.fuel_type_id?._id || "",
        transmission_id: selectedRow?.transmission_id?._id || "",
        features: [],
      });
    }
  }, [selectedRow]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema: Yup.object().shape({
      brand_id: Yup.string().required("Brand Name is required"),
      sub_vehicle_name: Yup.string().required("Sub Model Name is required"),
           engine_cc: Yup.string().required("Engine CC is required"),
      vehicle_id: Yup.string().required("Model Name is required"),
      fuel_type_id: Yup.string().required("Fuel Type is required"),
      transmission_id: Yup.string().required("Transmission is required"),
    }),
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("sub_vehicle_name", values.sub_vehicle_name);
        formData.append("engine_cc", values.engine_cc);
      formData.append("brand_id", values.brand_id);
      formData.append("vehicle_id", values.vehicle_id);
      formData.append("fuel_type_id", values.fuel_type_id);
      formData.append("transmission_id", values.transmission_id);

      values.features.forEach((f, i) => {
        formData.append(`features[${i}][feature_id]`, f.feature_id);
        formData.append(`features[${i}][feature_value]`, f.feature_value);
      });

      const res = await dispatch(editSubVehicleApi(formData));
      if (res?.status === true) {
        dispatch(getAllSubVehicleApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }

      setIsSubmitting(false);
    },
  });

  // Fetch model list when brand is selected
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

  // Fetch feature values by sub-vehicle ID
  useEffect(() => {
    if (selectedRow._id && formik.values.vehicle_id) {
      const query = new URLSearchParams({
        vehicle_id: formik.values.vehicle_id,
        sub_vehicle_id: selectedRow._id,
      }).toString();

      dispatch(getAllVehicleFeatureByVehicleISubvehicleVarientDApi(query)).then((res) => {
        const vehicleFeatures = res?.[0]?.features || [];
        const updated = featureList.map((feature) => {
          const existing = vehicleFeatures.find((vf) => vf.feature_id?._id === feature._id);
          return {
            feature_id: feature._id,
            feature_name: feature.feature_name,
            feature_value: existing?.feature_value || "",
          };
        });
        formik.setFieldValue("features", updated);
        setMergedFeatures(updated);
      });
    }
  }, [selectedRow._id, formik.values.vehicle_id, featureList]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontSize: "1.2rem", fontWeight: 600, py: 1.5, backgroundColor: "#f5f5f5", borderBottom: "1px solid #ddd" }}>
        Edit Sub Model
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* Sub Model Name */}
          <TextField
            label="Sub Model Name"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("sub_vehicle_name")}
            error={formik.touched.sub_vehicle_name && Boolean(formik.errors.sub_vehicle_name)}
            helperText={formik.touched.sub_vehicle_name && formik.errors.sub_vehicle_name}
          />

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

          {/* Conditionally render Model */}
          {formik.values.brand_id && (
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
          )}

   <TextField
                          label="Engine CC"
                          type="number"
                          inputProps={{ min: 0 }}
                          fullWidth
                          size="small"
                          margin="dense"
                          name="engine_cc"
                          value={formik.values.engine_cc}
                          onChange={formik.handleChange}
                          error={formik.touched.engine_cc && Boolean(formik.errors.engine_cc)}
                          helperText={formik.touched.engine_cc && formik.errors.engine_cc}
                        />

          {/* Fuel Type */}
          <TextField
            select
            label="Fuel Type"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("fuel_type_id")}
            error={formik.touched.fuel_type_id && Boolean(formik.errors.fuel_type_id)}
            helperText={formik.touched.fuel_type_id && formik.errors.fuel_type_id}
          >
            {FuelTypeDetails.map((fuel) => (
              <MenuItem key={fuel._id} value={fuel._id}>
                {fuel.fuel_type_name}
              </MenuItem>
            ))}
          </TextField>

          {/* Transmission */}
          <TextField
            select
            label="Transmission"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("transmission_id")}
            error={formik.touched.transmission_id && Boolean(formik.errors.transmission_id)}
            helperText={formik.touched.transmission_id && formik.errors.transmission_id}
          >
            {TransmissionDetails.map((trans) => (
              <MenuItem key={trans._id} value={trans._id}>
                {trans.transmission_name}
              </MenuItem>
            ))}
          </TextField>

          {/* Features */}
          <Typography sx={{ mt: 3, mb: 1, fontWeight: 600 }}>Features</Typography>
          {formik.values.features.map((feature, index) => {
            const meta = featureList.find(f => f._id === feature.feature_id);
            const inputType = meta?.input_type_id?.input_type_name?.toLowerCase();

            const handleChange = (e) => {
              const updated = [...formik.values.features];
              updated[index].feature_value = e.target.value;
              formik.setFieldValue("features", updated);
            };

            return (
              <Box key={feature.feature_id} display="flex" gap={2} mt={1}>
                <TextField
                  value={meta?.feature_name || ""}
                  size="small"
                  fullWidth
                  variant="outlined"
                  InputProps={{ readOnly: true }}
                />

                {inputType === "text" || inputType === "number" ? (
                  <TextField
                    type={inputType}
                    placeholder="Enter Value"
                    value={feature.feature_value}
                    onChange={handleChange}
                    size="small"
                    fullWidth
                  />
                ) : inputType === "select" ? (
                  <FormControl size="small" fullWidth>
                    <InputLabel>Select Value</InputLabel>
                    <Select value={feature.feature_value} onChange={handleChange}>
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No">No</MenuItem>
                    </Select>
                  </FormControl>
                ) : (
                  <TextField
                    placeholder="Enter Value"
                    value={feature.feature_value}
                    onChange={handleChange}
                    size="small"
                    fullWidth
                  />
                )}
              </Box>
            );
          })}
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

export default EditSubVehicle;
