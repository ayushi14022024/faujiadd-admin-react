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
  addPopularCompareBikeApi,
  getAllPopularCompareBikeApi,
} from "../../../slices/Bike/popularcomparebikeSlice";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";
import { getAllBikeMasterBrandIDApi } from "../../../slices/Bike/bikemasterSlice";
import { getAllBikeVarientByBikeIdApi } from "../../../slices/Bike/bikevarientSlice";

import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";

const AddPopularCompareBike = ({ showAddModel, setShowAddModel }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);

  const [BikeList1, setBikeList1] = useState([]);
  const [variantList1, setVariantList1] = useState([]);

  const [BikeList2, setBikeList2] = useState([]);
  const [variantList2, setVariantList2] = useState([]);

  const { BikeBrandDetails = [] } = useSelector(
    (state) => state.bikebrandSlice
  );

  useEffect(() => {
    dispatch(getAllBikeBrandActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    Bike1_details: Yup.object().shape({
      brand_id: Yup.string().required("Brand is required"),
      vehicle_id: Yup.string().required("Bike is required"),
      variant_id: Yup.string().required("Variant is required"),
    }),
    Bike2_details: Yup.object().shape({
      brand_id: Yup.string().required("Brand is required"),
      vehicle_id: Yup.string().required("Bike is required"),
      variant_id: Yup.string().required("Variant is required"),
    }),
  });

  const formik = useFormik({
    initialValues: {
      Bike1_details: { brand_id: "", vehicle_id: "", variant_id: "" },
      Bike2_details: { brand_id: "", vehicle_id: "", variant_id: "" },
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const res = await dispatch(addPopularCompareBikeApi(values));
        if (res?.status === true) {
          dispatch(getAllPopularCompareBikeApi());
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

  const fetchBikes = async (brandId, setter) => {
    const res = await dispatch(getAllBikeMasterBrandIDApi(brandId));
    if (Array.isArray(res)) setter(res);
  };

  const fetchVariants = async (BikeId, setter) => {
    const query = new URLSearchParams({ vehicle_id: BikeId }).toString();
    const res = await dispatch(getAllBikeVarientByBikeIdApi(query));
    if (Array.isArray(res)) setter(res);
  };

  useEffect(() => {
    if (formik.values.Bike1_details.brand_id) {
      formik.setFieldValue("Bike1_details.vehicle_id", "");
      formik.setFieldValue("Bike1_details.variant_id", "");
      setVariantList1([]);
      fetchBikes(formik.values.Bike1_details.brand_id, setBikeList1);
    }
  }, [formik.values.Bike1_details.brand_id]);

  useEffect(() => {
    if (formik.values.Bike1_details.vehicle_id) {
      formik.setFieldValue("Bike1_details.variant_id", "");
      fetchVariants(formik.values.Bike1_details.vehicle_id, setVariantList1);
    }
  }, [formik.values.Bike1_details.vehicle_id]);

  useEffect(() => {
    if (formik.values.Bike2_details.brand_id) {
      formik.setFieldValue("Bike2_details.vehicle_id", "");
      formik.setFieldValue("Bike2_details.variant_id", "");
      setVariantList2([]);
      fetchBikes(formik.values.Bike2_details.brand_id, setBikeList2);
    }
  }, [formik.values.Bike2_details.brand_id]);

  useEffect(() => {
    if (formik.values.Bike2_details.vehicle_id) {
      formik.setFieldValue("Bike2_details.variant_id", "");
      fetchVariants(formik.values.Bike2_details.vehicle_id, setVariantList2);
    }
  }, [formik.values.Bike2_details.vehicle_id]);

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
        Add Popular Bike Comparision
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {[1, 2].map((BikeNum) => {
            const key = `Bike${BikeNum}_details`;
            const BikeList = BikeNum === 1 ? BikeList1 : BikeList2;
            const variantList = BikeNum === 1 ? variantList1 : variantList2;

            return (
              <Box key={BikeNum} sx={{ mb: 3 }}>
                <Typography sx={{ mb: 1, fontWeight: 600 }}>
                  Bike {BikeNum} Details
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
                  {BikeBrandDetails.map((brand) => (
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
                    {BikeList.map((Bike) => (
                      <MenuItem key={Bike._id} value={Bike._id}>
                        {Bike.vehicle_name}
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

export default AddPopularCompareBike;
