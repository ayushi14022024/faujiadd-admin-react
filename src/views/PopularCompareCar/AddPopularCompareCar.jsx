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
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";

import {
  addPopularCompareCarApi,
  getAllPopularCompareCarApi,
} from "../../slices/popularcomparecarSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleVarientByVehicleSubvehicleIdApi } from "../../slices/vehiclevarientSlice";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const AddPopularCompareCar = ({ showAddModel, setShowAddModel }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);

  const [vehicleList1, setVehicleList1] = useState([]);
  const [variantList1, setVariantList1] = useState([]);

  const [vehicleList2, setVehicleList2] = useState([]);
  const [variantList2, setVariantList2] = useState([]);

  const { VehicleBrandDetails = [] } = useSelector(
    (state) => state.vehiclebrandSlice
  );

  useEffect(() => {
    dispatch(getAllVehicleBrandActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    car1_details: Yup.object().shape({
      brand_id: Yup.string().required("Brand is required"),
      vehicle_id: Yup.string().required("Vehicle is required"),
      variant_id: Yup.string().required("Variant is required"),
    }),
    car2_details: Yup.object().shape({
      brand_id: Yup.string().required("Brand is required"),
      vehicle_id: Yup.string().required("Vehicle is required"),
      variant_id: Yup.string().required("Variant is required"),
    }),
  });

  const formik = useFormik({
    initialValues: {
      car1_details: { brand_id: "", vehicle_id: "", variant_id: "" },
      car2_details: { brand_id: "", vehicle_id: "", variant_id: "" },
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const res = await dispatch(addPopularCompareCarApi(values));
        if (res?.status === true) {
          dispatch(getAllPopularCompareCarApi());
          successNotification(res.message);
          handleClose();
        } else {
          errorNotification(res.message || "Error occurred");
        }
      } catch (error) {
        errorNotification("An error occurred.");
      }
    },
  });

  const fetchVehicles = async (brandId, setter) => {
    const res = await dispatch(getAllVehicleMasterBrandIDApi(brandId));
    if (Array.isArray(res)) setter(res);
  };

  const fetchVariants = async (vehicleId, setter) => {
    const query = new URLSearchParams({ vehicle_id: vehicleId }).toString();
    const res = await dispatch(getAllVehicleVarientByVehicleSubvehicleIdApi(query));
    if (Array.isArray(res)) setter(res);
  };

  useEffect(() => {
    if (formik.values.car1_details.brand_id) {
      formik.setFieldValue("car1_details.vehicle_id", "");
      formik.setFieldValue("car1_details.variant_id", "");
      setVariantList1([]);
      fetchVehicles(formik.values.car1_details.brand_id, setVehicleList1);
    }
  }, [formik.values.car1_details.brand_id]);

  useEffect(() => {
    if (formik.values.car1_details.vehicle_id) {
      formik.setFieldValue("car1_details.variant_id", "");
      fetchVariants(formik.values.car1_details.vehicle_id, setVariantList1);
    }
  }, [formik.values.car1_details.vehicle_id]);

  useEffect(() => {
    if (formik.values.car2_details.brand_id) {
      formik.setFieldValue("car2_details.vehicle_id", "");
      formik.setFieldValue("car2_details.variant_id", "");
      setVariantList2([]);
      fetchVehicles(formik.values.car2_details.brand_id, setVehicleList2);
    }
  }, [formik.values.car2_details.brand_id]);

  useEffect(() => {
    if (formik.values.car2_details.vehicle_id) {
      formik.setFieldValue("car2_details.variant_id", "");
      fetchVariants(formik.values.car2_details.vehicle_id, setVariantList2);
    }
  }, [formik.values.car2_details.vehicle_id]);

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
        Add Popular Car Comparision
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {[1, 2].map((carNum) => {
            const key = `car${carNum}_details`;
            const vehicleList = carNum === 1 ? vehicleList1 : vehicleList2;
            const variantList = carNum === 1 ? variantList1 : variantList2;

            return (
              <Box key={carNum} sx={{ mb: 3 }}>
                <Typography sx={{ mb: 1, fontWeight: 600 }}>
                  Car {carNum} Details
                </Typography>

                <TextField
                  select
                  label="Brand"
                  fullWidth
                  size="small"
                  margin="dense"
                  value={formik.values[key].brand_id}
                  onChange={(e) => formik.setFieldValue(`${key}.brand_id`, e.target.value)}
                  error={formik.touched[key]?.brand_id && Boolean(formik.errors[key]?.brand_id)}
                  helperText={formik.touched[key]?.brand_id && formik.errors[key]?.brand_id}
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
                    value={formik.values[key].vehicle_id}
                    onChange={(e) => formik.setFieldValue(`${key}.vehicle_id`, e.target.value)}
                    error={formik.touched[key]?.vehicle_id && Boolean(formik.errors[key]?.vehicle_id)}
                  >
                    {vehicleList.map((vehicle) => (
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
                    value={formik.values[key].variant_id}
                    onChange={(e) => formik.setFieldValue(`${key}.variant_id`, e.target.value)}
                    error={formik.touched[key]?.variant_id && Boolean(formik.errors[key]?.variant_id)}
                  >
                    {variantList.map((variant) => (
                      <MenuItem key={variant._id} value={variant._id}>
                        {variant.variant_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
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
        >
          Add Compare Entry
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddPopularCompareCar;
