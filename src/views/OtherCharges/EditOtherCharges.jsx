import React, { useEffect, useState } from "react";
import {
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
  Checkbox,
  ListItemText,
  FormHelperText,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";

import {
  editOtherChargesApi,
  getAllOtherChargesApi,
} from "../../slices/otherchargesSlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";
import { getAllCityByStateIDApi } from "../../slices/citySlice";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditOtherCharges = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cityList, setcityList] = useState([]);

  const { StateDetails = [] } = useSelector((state) => state.stateSlice);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    cities_id: Yup.array()
      .min(1, "At least one city is required")
      .required("City Name is required"),
    states_id: Yup.array()
      .min(1, "At least one state is required")
      .required("State Name is required"),
    description: Yup.string().required("Description is required"),
    tax_name: Yup.string().required("Tax Name is required"),
      bh_calculator: Yup.string().required("BH Calculator Permission is required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      states_id: selectedRow?.states_id
        ? Array.isArray(selectedRow.states_id)
          ? selectedRow.states_id.map((s) => s._id)
          : [selectedRow.states_id._id] // in case old data is single state
        : [],
      description: selectedRow?.description || "",
      tax_name: selectedRow?.tax_name || "",
        bh_calculator: selectedRow?.bh_calculator || "",
      cities_id: Array.isArray(selectedRow?.cities_id)
        ? selectedRow.cities_id.map((city) => city._id)
        : [],
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("description", values.description);
      formData.append("tax_name", values.tax_name);
  formData.append("bh_calculator", values.bh_calculator);
      values.states_id.forEach((id) => {
        formData.append("states_id[]", id);
      });

      values.cities_id.forEach((id) => {
        formData.append("cities_id[]", id);
      });

      const res = await dispatch(editOtherChargesApi(formData));
      if (res?.status === true) {
        dispatch(getAllOtherChargesApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }
      setIsSubmitting(false);
    },
  });

  // Fetch states
  useEffect(() => {
    dispatch(getAllStateActiveApi());
  }, [dispatch]);

  // Fetch cities when state changes
  useEffect(() => {
    if (formik.values.states_id.length > 0) {
      Promise.all(
        formik.values.states_id.map((id) => dispatch(getAllCityByStateIDApi(id)))
      ).then((results) => {
        const mergedCities = results.flat().filter((c) => c && c._id);
        setcityList(mergedCities);
      });
    } else {
      setcityList([]);
      formik.setFieldValue("cities_id", []);
    }
  }, [formik.values.states_id, dispatch]);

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
        Edit Charges
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* State Multi-select with Select All */}
          <FormControl
            fullWidth
            size="small"
            margin="dense"
            error={formik.touched.states_id && Boolean(formik.errors.states_id)}
          >
            <InputLabel>State Name</InputLabel>
            <Select
              multiple
              value={formik.values.states_id}
              onChange={(e) => {
                const value = e.target.value;
                if (value.includes("all")) {
                  if (formik.values.states_id.length === StateDetails.length) {
                    formik.setFieldValue("states_id", []);
                  } else {
                    formik.setFieldValue(
                      "states_id",
                      StateDetails.map((s) => s._id)
                    );
                  }
                } else {
                  formik.setFieldValue("states_id", value);
                }
                formik.setFieldValue("cities_id", []); // reset cities on state change
              }}
              renderValue={(selected) =>
                StateDetails.filter((s) => selected.includes(s._id))
                  .map((s) => s.state_name)
                  .join(", ")
              }
            >
              {/* Select All Option */}
              <MenuItem value="all">
                <Checkbox
                  indeterminate={
                    formik.values.states_id.length > 0 &&
                    formik.values.states_id.length < StateDetails.length
                  }
                  checked={
                    StateDetails.length > 0 &&
                    formik.values.states_id.length === StateDetails.length
                  }
                />
                <ListItemText primary="Select All" />
              </MenuItem>

              {StateDetails.map((state) => (
                <MenuItem key={state._id} value={state._id}>
                  <Checkbox
                    checked={formik.values.states_id.includes(state._id)}
                  />
                  <ListItemText primary={state.state_name} />
                </MenuItem>
              ))}
            </Select>
            {formik.touched.states_id && formik.errors.states_id && (
              <FormHelperText>{formik.errors.states_id}</FormHelperText>
            )}
          </FormControl>

          {/* Cities Multi-select with Select All */}
          <FormControl
            fullWidth
            size="small"
            margin="dense"
            error={formik.touched.cities_id && Boolean(formik.errors.cities_id)}
          >
            <InputLabel>City</InputLabel>
            <Select
              multiple
              value={formik.values.cities_id}
              onChange={(e) => {
                const value = e.target.value;
                if (value.includes("all")) {
                  if (formik.values.cities_id.length === cityList.length) {
                    formik.setFieldValue("cities_id", []);
                  } else {
                    formik.setFieldValue(
                      "cities_id",
                      cityList.map((c) => c._id)
                    );
                  }
                } else {
                  formik.setFieldValue("cities_id", value);
                }
              }}
              renderValue={(selected) =>
                cityList
                  .filter((c) => selected.includes(c._id))
                  .map((c) => c.city_name)
                  .join(", ")
              }
            >
              {/* Select All Option */}
              <MenuItem value="all">
                <Checkbox
                  indeterminate={
                    formik.values.cities_id.length > 0 &&
                    formik.values.cities_id.length < cityList.length
                  }
                  checked={
                    cityList.length > 0 &&
                    formik.values.cities_id.length === cityList.length
                  }
                />
                <ListItemText primary="Select All" />
              </MenuItem>

              {cityList.map((city) => (
                <MenuItem key={city._id} value={city._id}>
                  <Checkbox
                    checked={formik.values.cities_id.includes(city._id)}
                  />
                  <ListItemText primary={city.city_name} />
                </MenuItem>
              ))}
            </Select>
            {formik.touched.cities_id && formik.errors.cities_id && (
              <FormHelperText>{formik.errors.cities_id}</FormHelperText>
            )}
          </FormControl>

          {/* Description */}
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            error={
              formik.touched.description && Boolean(formik.errors.description)
            }
            helperText={formik.touched.description && formik.errors.description}
          />

          {/* Tax Name */}
          <TextField
            label="Tax Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="tax_name"
            value={formik.values.tax_name}
            onChange={formik.handleChange}
            error={formik.touched.tax_name && Boolean(formik.errors.tax_name)}
            helperText={formik.touched.tax_name && formik.errors.tax_name}
          />

            <TextField
                           select
                           label="BH Calculator"
                           fullWidth
                           size="small"
                           {...formik.getFieldProps("bh_calculator")}
                           error={formik.touched.bh_calculator && Boolean(formik.errors.bh_calculator)}
                           helperText={formik.touched.bh_calculator && formik.errors.bh_calculator}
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

export default EditOtherCharges;
