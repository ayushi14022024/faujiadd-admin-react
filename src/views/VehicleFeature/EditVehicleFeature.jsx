import React, { useEffect, useState, useRef } from "react";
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
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  editVehicleFeatureApi,
  getAllVehicleFeatureApi,
} from "../../slices/vehiclefeatureSlice";
import {
  getAllFeatureMasterByAssignToApi,
  getAllVehicleMasterBrandIDApi
} from "../../slices/vehiclemasterSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {
  getAllVehicleVarientByVehicleSubvehicleIdApi,
  getAllSubVehicleByVehicleIdApi,
} from "../../slices/vehiclevarientSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditVehicleFeature = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
   const [VehicleList, setVehicleList] = useState([]);
    const [subVehicleList, setSubVehicleList] = useState([]);
    const [subVarientList, setSubVarientList] = useState([]);
    const [featureList, setFeatureList] = useState([]);

 
const { VehicleBrandDetails = [] } = useSelector((state) => state.vehiclebrandSlice);
  useEffect(() => {

    dispatch(getAllVehicleBrandActiveApi());

    const assignto = "Variant";
    dispatch(getAllFeatureMasterByAssignToApi(assignto)).then((res) => {
      if (Array.isArray(res)) setFeatureList(res);
    });
  }, [dispatch]);

  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);

  useEffect(() => {
    if (selectedRow?.brand_id?._id) {
      dispatch(getAllVehicleMasterBrandIDApi(selectedRow.brand_id._id)).then((res) => {
        if (Array.isArray(res)) setVehicleList(res);
      });
    }
  }, [selectedRow?.brand_id?._id, dispatch]);

  const validationSchema = Yup.object().shape({
        brand_id: Yup.string().required("Model Name is required"),
    vehicle_id: Yup.string().required("Model Name is required"),
    sub_vehicle_id: Yup.string().required("Sub Model Name is required"),
    variant_id: Yup.string().required("Variant Name is required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
        brand_id: selectedRow?.brand_id?._id || "",
      vehicle_id: selectedRow?.vehicle_id?._id || "",
      sub_vehicle_id: selectedRow?.sub_vehicle_id?._id || "",
      variant_id: selectedRow?.variant_id?._id || "",
      features: [],
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      try {
        const payload = { _id: selectedRow._id, ...values };
        const res = await dispatch(editVehicleFeatureApi(payload));
        if (res?.status === true) {
          dispatch(getAllVehicleFeatureApi());
          successNotification(res.message);
          handleClose();
        } else {
          errorNotification(res.message || "Update failed");
        }
      } catch {
        errorNotification("Something went wrong.");
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  // Reinitialize feature values based on master list
  useEffect(() => {
    if (featureList.length > 0) {
      const selectedFeatureValues = selectedRow?.features || [];
      const initialized = featureList.map((f) => {
        const existing = selectedFeatureValues.find(
          (s) => s.feature_id?._id === f._id || s.feature_id === f._id
        );
        return {
          feature_id: f._id,
          feature_value: existing?.feature_value || "",
        };
      });
      formik.setFieldValue("features", initialized);
    }
  }, [featureList, selectedRow]);

// When  Brand changes
useEffect(() => {
  if (formik.values.brand_id) {
    dispatch(getAllVehicleMasterBrandIDApi(formik.values.brand_id)).then((res) => {
      if (Array.isArray(res)) {
        setVehicleList(res);

        // Reset vehicle_id & variant_id if current vehicle is not in list
        const validVehicle = res.find(v => v._id === formik.values.vehicle_id);
        if (!validVehicle) {
           formik.setFieldValue("vehicle_id", "");
          formik.setFieldValue("sub_vehicle_id", "");
          formik.setFieldValue("variant_id", "");
          setSubVehicleList([]);
        }
      }
    });
  }
}, [formik.values.brand_id]);



// When  vehicle changes
useEffect(() => {
  if (formik.values.vehicle_id) {
    dispatch(getAllSubVehicleByVehicleIdApi(formik.values.vehicle_id)).then((res) => {
      if (Array.isArray(res)) {
        setSubVehicleList(res);

        // Reset vehicle_id & variant_id if current vehicle is not in list
        const validSubVehicle = res.find(v => v._id === formik.values.sub_vehicle_id);
        if (!validSubVehicle) {
          formik.setFieldValue("sub_vehicle_id", "");
          formik.setFieldValue("variant_id", "");
          setSubVarientList([]);
        }
      }
    });
  }
}, [formik.values.vehicle_id]);

// When Sub vehicle changes
useEffect(() => {
  if (formik.values.sub_vehicle_id) {
    const query = new URLSearchParams({ sub_vehicle_id: formik.values.sub_vehicle_id }).toString();
    dispatch(getAllVehicleVarientByVehicleSubvehicleIdApi(query)).then((res) => {
      if (Array.isArray(res)) {
        setSubVarientList(res);

        // Reset variant_id if not present in new list
        const validVariant = res.find(v => v._id === formik.values.variant_id);
        if (!validVariant) {
          formik.setFieldValue("variant_id", "");
        }
      }
    });
  }
}, [formik.values.sub_vehicle_id]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontSize: "1.2rem", fontWeight: 600, py: 1.5, backgroundColor: "#f5f5f5", borderBottom: "1px solid #ddd" }}>
        Edit Variant Feature
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* Brand */}
          <TextField
            select
            label="Brand"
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

           {/* Vehicle */}
       
            <FormControl fullWidth size="small" margin="dense">
              <InputLabel>Model</InputLabel>
              <Select
                label="Model"
                value={formik.values.vehicle_id}
                onChange={(e) => formik.setFieldValue("vehicle_id", e.target.value)}
                error={formik.touched.vehicle_id && Boolean(formik.errors.vehicle_id)}
              >
                {VehicleList.map((vehicle) => (
                  <MenuItem key={vehicle._id} value={vehicle._id}>
                    {vehicle.vehicle_name}
                  </MenuItem>
                ))}
              </Select>
                {formik.touched.vehicle_id && formik.errors.vehicle_id && (
                <Typography variant="caption" color="error">
                  {formik.errors.vehicle_id}
                </Typography>
              )}
            </FormControl>

          {/* Sub Vehicle */}
       
            <FormControl fullWidth size="small" margin="dense">
              <InputLabel>Sub Model</InputLabel>
              <Select
                label="Sub Model"
                value={formik.values.sub_vehicle_id}
                onChange={(e) => formik.setFieldValue("sub_vehicle_id", e.target.value)}
                error={formik.touched.sub_vehicle_id && Boolean(formik.errors.sub_vehicle_id)}
              >
                {subVehicleList.map((sub) => (
                  <MenuItem key={sub._id} value={sub._id}>
                    {sub.sub_vehicle_name}
                  </MenuItem>
                ))}
              </Select>
                {formik.touched.sub_vehicle_id && formik.errors.sub_vehicle_id && (
                <Typography variant="caption" color="error">
                  {formik.errors.sub_vehicle_id}
                </Typography>
              )}
            </FormControl>
       

          {/* Variant (fetched based on vehicle + sub vehicle) */}
         
            <FormControl fullWidth size="small" margin="dense">
              <InputLabel>Variant Name</InputLabel>
              <Select
                label="Variant Name"
                value={formik.values.variant_id}
                onChange={(e) => formik.setFieldValue("variant_id", e.target.value)}
                error={formik.touched.variant_id && Boolean(formik.errors.variant_id)}
              >
                {subVarientList.map((variant) => (
                  <MenuItem key={variant._id} value={variant._id}>
                    {variant.variant_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.variant_id && formik.errors.variant_id && (
                <Typography variant="caption" color="error">
                  {formik.errors.variant_id}
                </Typography>
              )}
            </FormControl>
          

          {/* Features Section */}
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

export default EditVehicleFeature;
