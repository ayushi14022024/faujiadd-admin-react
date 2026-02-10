import React, { useEffect, useState, useRef } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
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
  editBikeVarientApi,
  getAllBikeVarientApi,
} from "../../../slices/Bike/bikevarientSlice";
import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";
import {getAllBikeMasterBrandIDApi} from "../../../slices/Bike/bikemasterSlice";
const EditBikeVarient = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [BikeList, setBikeList] = useState([]);
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  const { BikeBrandDetails = [] } = useSelector((state) => state.bikebrandSlice);
  useEffect(() => {
    dispatch(getAllBikeBrandActiveApi()).then((res) => {
      console.log("Bike Brand API response:", res);
    });
  }, [dispatch]);




  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);



  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
       brand_id: Yup.string().required("Brand Name is required"),
    vehicle_id: Yup.string().required("Model Name is required"),
    variant_name: Yup.string().required("Variant Name is required"),
    index_number: Yup.string().required("Index Number is required"),
    CSD_toggle: Yup.string().required("CSD is required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
        brand_id: selectedRow?.brand_id?._id || "",
      vehicle_id: selectedRow?.vehicle_id?._id || "",
      variant_name: selectedRow?.variant_name || "",
      index_number: selectedRow?.index_number || 0,
      CSD_toggle: selectedRow?.CSD_toggle || "",
    },
    validationSchema,
    onSubmit: async (values, formikHelpers) => {
      const noChange =
        JSON.stringify(values) === JSON.stringify(formik.initialValues);

      if (noChange) {
        errorNotification("No changes made.");
        return;
      }

      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("_id", selectedRow._id);
            formData.append("brand_id", values.brand_id);
      formData.append("vehicle_id", values.vehicle_id);
      formData.append("variant_name", values.variant_name.split(",")[0].trim());
      formData.append("CSD_toggle", values.CSD_toggle);
      formData.append("index_number", values.index_number);

      const res = await dispatch(editBikeVarientApi(formData));
      if (res?.status === true) {
        dispatch(getAllBikeVarientApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }

      setIsSubmitting(false);
    }

    ,
  });

useEffect(() => {
  // Only fetch Bike list when brand_id is available
  if (formik.values.brand_id) {
    dispatch(getAllBikeMasterBrandIDApi(formik.values.brand_id)).then((res) => {
      console.log("Bike API response:", res);
      if (res && Array.isArray(res)) {
        setBikeList(res);

        // If form is initialized with existing vehicle_id, do not clear it
        const BikeExists = res.find(v => v._id === formik.values.vehicle_id);
        if (!BikeExists) {
          formik.setFieldValue("vehicle_id", "");
        }
      } else {
        setBikeList([]);
        formik.setFieldValue("vehicle_id", "");
      }
    });
  } else {
    setBikeList([]);
    formik.setFieldValue("vehicle_id", "");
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
        Edit Variant
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>


          {/* brand Name */}
          <TextField
            select
            label="Brand Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="brand_id"
            value={formik.values.brand_id}
            onChange={(e) => formik.setFieldValue("brand_id", e.target.value)}
            error={formik.touched.brand_id && Boolean(formik.errors.brand_id)}
            helperText={formik.touched.brand_id && formik.errors.brand_id}
          >
            {BikeBrandDetails.map((v) => (
              <MenuItem key={v._id} value={v._id}>
                {v.brand_name}
              </MenuItem>
            ))}
          </TextField>


          <FormControl fullWidth size="small" margin="dense">
            <InputLabel id="model-label"> Model</InputLabel>
            <Select
              labelId="model-label"
              label="Model"
              value={formik.values.vehicle_id}
              onChange={(e) => formik.setFieldValue("vehicle_id", e.target.value)}
              error={
                formik.touched.vehicle_id &&
                Boolean(formik.errors.vehicle_id)
              }
            >
              {BikeList.map((m) => (
                <MenuItem key={m._id} value={m._id}>
                  {m.vehicle_name}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.vehicle_id && formik.errors.vehicle_id && (
                <FormHelperText error>{formik.errors.vehicle_id}</FormHelperText>
              )}
          </FormControl>



          <TextField
            label="Index Number"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="index_number"
            value={formik.values.index_number}
            onChange={formik.handleChange}
            error={formik.touched.index_number && Boolean(formik.errors.index_number)}
            helperText={formik.touched.index_number && formik.errors.index_number}
          />
          {/* Variant Name */}
          <TextField
            label="Variant Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="variant_name"
            value={formik.values.variant_name}
            onChange={formik.handleChange}
            error={formik.touched.variant_name && Boolean(formik.errors.variant_name)}
            helperText={formik.touched.variant_name && formik.errors.variant_name}
          />

          <TextField
            select
            label="CSD"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="CSD_toggle"
            value={formik.values.CSD_toggle}
            onChange={(e) => formik.setFieldValue("CSD_toggle", e.target.value)}
            error={formik.touched.CSD_toggle && Boolean(formik.errors.CSD_toggle)}
            helperText={formik.touched.CSD_toggle && formik.errors.CSD_toggle}
          >
            <MenuItem value="Yes">Yes</MenuItem>
            <MenuItem value="No">No</MenuItem>
          </TextField>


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

export default EditBikeVarient;
