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
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  addSubVehicleApi,
  getAllSubVehicleApi,
} from "../../slices/subvehicleSlice";
import {
  getAllVehicleMasterBrandIDApi,
  getAllFeatureMasterByAssignToApi,
} from "../../slices/vehiclemasterSlice";
import { getAllFuelTypeActiveApi } from "../../slices/fueltypeSlice";
import { getAllTransmissionActiveApi } from "../../slices/transmissionSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const AddSubVehicle = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [featureList, setFeatureList] = useState([]);
  const [vehicleList, setVehicleList] = useState([]);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);

  const { FuelTypeDetails = [] } = useSelector((state) => state.fueltypeSlice);
  const { TransmissionDetails = [] } = useSelector((state) => state.transmissionSlice);
  const { VehicleBrandDetails = [] } = useSelector((state) => state.vehiclebrandSlice);

  useEffect(() => {
    dispatch(getAllVehicleBrandActiveApi());
    dispatch(getAllFuelTypeActiveApi());
    dispatch(getAllTransmissionActiveApi());
    const assignto = "Sub Model";
    dispatch(getAllFeatureMasterByAssignToApi(assignto)).then((res) => {
      if (Array.isArray(res)) setFeatureList(res);
    });
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    brand_id: Yup.string().required("Brand Name is required"),
    sub_vehicle_name: Yup.string().required("Sub Model Name is required"),
       engine_cc: Yup.string().required("Engine CC is required"),
    vehicle_id: Yup.string().required("Model Name is required"),
    fuel_type_id: Yup.string().required("Fuel Type is required"),
    transmission_id: Yup.string().required("Transmission is required"),
  });

  const formik = useFormik({
    initialValues: {
      sub_vehicle_name: "",
      engine_cc:"",
      brand_id: "",
      vehicle_id: "",
      fuel_type_id: "",
      transmission_id: "",
      features: [],
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("sub_vehicle_name", values.sub_vehicle_name);
          formData.append("engine_cc", values.engine_cc);
          formData.append("brand_id", values.brand_id);
      formData.append("vehicle_id", values.vehicle_id);
      formData.append("fuel_type_id", values.fuel_type_id);
      formData.append("transmission_id", values.transmission_id);

      values.features.forEach((f) => {
        formData.append("features[]", JSON.stringify(f));
      });

      try {
        const res = await dispatch(addSubVehicleApi(formData));
        if (res?.status === true) {
          dispatch(getAllSubVehicleApi());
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

  useEffect(() => {
    if (featureList.length > 0 && formik.values.features.length === 0) {
      const initialized = featureList.map((f) => ({
        feature_id: f._id,
        feature_value: "",
      }));
      formik.setFieldValue("features", initialized);
    }
  }, [featureList]);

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
        Add Sub Model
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
            error={formik.touched.brand_id && Boolean(formik.errors.brand_id)}
            helperText={formik.touched.brand_id && formik.errors.brand_id}
          >
            {VehicleBrandDetails.map((brand) => (
              <MenuItem key={brand._id} value={brand._id}>
                {brand.brand_name}
              </MenuItem>
            ))}
          </TextField>

          {/* Conditionally render Model based on selected brand */}
       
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
     
 <TextField
                        label="Engine CC"
                        type="number"
                        fullWidth
                        size="small"
                        margin="dense"
                        {...formik.getFieldProps("engine_cc")}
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
            {FuelTypeDetails.map((v) => (
              <MenuItem key={v._id} value={v._id}>
                {v.fuel_type_name}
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
            {TransmissionDetails.map((v) => (
              <MenuItem key={v._id} value={v._id}>
                {v.transmission_name}
              </MenuItem>
            ))}
          </TextField>

          {/* Features */}
          <Typography sx={{ mt: 3, mb: 1, fontWeight: 600 }}>Features</Typography>

          {formik.values.features.map((feature, index) => {
            const meta = featureList.find((f) => f._id === feature.feature_id);
            const inputType = meta?.input_type_id?.input_type_name?.toLowerCase();

            const handleValueChange = (e) => {
              const updated = [...formik.values.features];
              updated[index] = {
                ...updated[index],
                feature_value: e.target.value,
              };
              formik.setFieldValue("features", updated);
            };

            return (
              <Box key={feature.feature_id} display="flex" gap={2} alignItems="center" mt={1}>
                <TextField
                  label="Feature Name"
                  variant="outlined"
                  size="small"
                  value={meta?.feature_name || ""}
                  InputProps={{ readOnly: true }}
                  sx={{ flex: 1 }}
                />

                {inputType === "text" || inputType === "number" ? (
                  <TextField
                    label="Feature Value"
                    variant="outlined"
                    size="small"
                    type={inputType}
                    value={feature.feature_value}
                    onChange={handleValueChange}
                    sx={{ flex: 1 }}
                  />
                ) : inputType === "select" ? (
                  <FormControl fullWidth size="small" sx={{ flex: 1 }}>
                    <InputLabel>Select Value</InputLabel>
                    <Select
                      label="Select Value"
                      value={feature.feature_value}
                      onChange={handleValueChange}
                    >
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No">No</MenuItem>
                    </Select>
                  </FormControl>
                ) : (
                  <TextField
                    label="Feature Value"
                    variant="outlined"
                    size="small"
                    value={feature.feature_value}
                    onChange={handleValueChange}
                    sx={{ flex: 1 }}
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
          {isLoading ? "Adding..." : "Add Sub Model"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddSubVehicle;
