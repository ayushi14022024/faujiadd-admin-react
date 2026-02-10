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
  Select,
  InputLabel,
  FormControl,
  Grid,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  addVehiclePriceingApi,
  getAllVehiclePriceingApi,
} from "../../slices/vehiclepriceingSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleVarientByVehicleSubvehicleIdApi } from "../../slices/vehiclevarientSlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const AddVehiclePriceing = ({ showAddModel, setShowAddModel }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);
  const [VehicleList, setVehicleList] = useState([]);
  const [subVarientList, setSubVarientList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [stateInputs, setStateInputs] = useState([]);

  const { VehicleBrandDetails = [] } = useSelector((state) => state.vehiclebrandSlice);
  const { StateDetails = [] } = useSelector((state) => state.stateSlice);

  useEffect(() => {
    dispatch(getAllVehicleBrandActiveApi());
    dispatch(getAllStateActiveApi());
  }, [dispatch]);

  useEffect(() => {
    if (StateDetails.length > 0) {
      // Initialize form inputs for each state
      const formatted = StateDetails.map((state) => ({
        state_id: state._id,
        csd_base_price: "",
        CSD_ex_showroom_price: "",
        exshowroom_civil_price: "",
      }));
      setStateInputs(formatted);
    }
  }, [StateDetails]);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    brand_id: Yup.string().required("Brand is required"),
    vehicle_id: Yup.string().required("Model is required"),
    variant_id: Yup.string().required("Variant is required"),
  });

  const formik = useFormik({
    initialValues: {
      brand_id: "",
      vehicle_id: "",
      variant_id: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      // Validation for state prices
      const invalidStates = stateInputs
        .map((row, idx) => {
          const filledCount = [
            row.csd_base_price,
            row.CSD_ex_showroom_price,
            row.exshowroom_civil_price
          ].filter(val => val !== "" && val !== null && val !== undefined).length;

          if (filledCount > 0 && filledCount < 3) {
            // return state name for error message
            const stateName = StateDetails.find(s => s._id === row.state_id)?.state_name || `State ${idx + 1}`;
            return stateName;
          }
          return null;
        })
        .filter(Boolean);

      if (invalidStates.length > 0) {
        errorNotification(
          `Please fill all three prices for: ${invalidStates.join(", ")}`
        );
        return; // stop submission
      }

      const selectedVariant = subVarientList.find(
        (v) => v._id === values.variant_id
      );
      let index_number = "";
      if (selectedVariant?.variant_name.includes(",")) {
        index_number = selectedVariant.variant_name.split(",")[1].trim();
      }

      const payload = {
        ...values,
        index_number,
        states: stateInputs.map((row) => ({ ...row })),
      };

      try {
        const formData = new FormData();
        formData.append("brand_id", payload.brand_id);
        formData.append("vehicle_id", payload.vehicle_id);
        formData.append("variant_id", payload.variant_id);
        formData.append("index_number", payload.index_number);

        payload.states.forEach((stateObj, index) => {
          formData.append(`states[${index}][state_id]`, stateObj.state_id);
          formData.append(`states[${index}][csd_base_price]`, stateObj.csd_base_price);
          formData.append(`states[${index}][CSD_ex_showroom_price]`, stateObj.CSD_ex_showroom_price);
          formData.append(`states[${index}][exshowroom_civil_price]`, stateObj.exshowroom_civil_price);
        });

        const res = await dispatch(addVehiclePriceingApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehiclePriceingApi());
          successNotification(res.message);
          handleClose();
        } else {
          errorNotification(res.message || "Error occurred");
        }
      } catch (error) {
        errorNotification("An error occurred.");
      } finally {
        setIsLoading(false);
      }
    }

  });

  useEffect(() => {
    if (formik.values.brand_id) {
      formik.setFieldValue("vehicle_id", "");
      formik.setFieldValue("variant_id", "");
      setSubVarientList([]);
      dispatch(getAllVehicleMasterBrandIDApi(formik.values.brand_id)).then((res) => {
        if (Array.isArray(res)) {
          setVehicleList(res);
        }
      });
    }
  }, [formik.values.brand_id]);

  useEffect(() => {
    if (formik.values.brand_id && formik.values.vehicle_id) {
      formik.setFieldValue("variant_id", "");
      const id = new URLSearchParams({
        vehicle_id: formik.values.vehicle_id,
      }).toString();
      dispatch(getAllVehicleVarientByVehicleSubvehicleIdApi(id)).then((res) => {
        if (Array.isArray(res)) {
          setSubVarientList(res);
        }
      });
    }
  }, [formik.values.vehicle_id]);

  const handleStateInputChange = (index, field, value) => {
    const updated = [...stateInputs];
    updated[index][field] = value;
    setStateInputs(updated);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontSize: "1.2rem", fontWeight: 600 }}>Add Pricing</DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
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
          </FormControl>

          <FormControl fullWidth size="small" margin="dense">
            <InputLabel>Variant</InputLabel>
            <Select
              label="Variant"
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
          </FormControl>

          <Box mt={3}>
            <Typography variant="subtitle1" gutterBottom>
              Enter Prices for All States
            </Typography>

            {stateInputs.map((stateRow, index) => {
              const stateName = StateDetails.find((s) => s._id === stateRow.state_id)?.state_name || "State";
              return (
                <Grid container spacing={2} key={stateRow.state_id} alignItems="center" sx={{ mb: 1 }}>
                  <Grid item xs={3}>
                    <Typography>{stateName}</Typography>
                  </Grid>
                  <Grid item xs={3}>
                    <TextField
                      label="CSD Basic Price"
                      type="number"
                      size="small"
                      fullWidth
                      value={stateRow.csd_base_price}
                      onChange={(e) =>
                        handleStateInputChange(index, "csd_base_price", e.target.value)
                      }
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <TextField
                      label="CSD Ex Showroom Price"
                      type="number"
                      size="small"
                      fullWidth
                      value={stateRow.CSD_ex_showroom_price}
                      onChange={(e) =>
                        handleStateInputChange(index, "CSD_ex_showroom_price", e.target.value)
                      }
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <TextField
                      label="Civil Ex Showroom Price"
                      type="number"
                      size="small"
                      fullWidth
                      value={stateRow.exshowroom_civil_price}
                      onChange={(e) =>
                        handleStateInputChange(index, "exshowroom_civil_price", e.target.value)
                      }
                    />
                  </Grid>
                </Grid>
              );
            })}
          </Box>
        </form>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} variant="outlined" size="small">
          Cancel
        </Button>
        <Button
          onClick={formik.handleSubmit}
          variant="contained"
          size="small"
          disabled={isLoading}
          sx={{ backgroundColor: "#002F5F" }}
        >
          {isLoading ? "Saving..." : "Add Price"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddVehiclePriceing;
