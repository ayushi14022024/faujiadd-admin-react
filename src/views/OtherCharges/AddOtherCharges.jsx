import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  addOtherChargesApi,
  getAllOtherChargesApi,
} from "../../slices/otherchargesSlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";
import { getAllCityByStateIDApi } from "../../slices/citySlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const AddOtherCharges = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(showAddModel);
  const [cityList, setCityList] = useState([]);

  const dispatch = useDispatch();
  const { StateDetails = [] } = useSelector((state) => state.stateSlice);

  useEffect(() => {
    dispatch(getAllStateActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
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
    initialValues: {
      cities_id: [],
      states_id: [],
      description: "",
      tax_name: "",
       bh_calculator: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("states_id", JSON.stringify(values.states_id));
        values.states_id.forEach((stateId) => {
        formData.append("states_id[]", stateId);
      });

      formData.append("description", values.description);
      formData.append("tax_name", values.tax_name);
       formData.append("bh_calculator", values.bh_calculator);
      formData.append("cities_id", JSON.stringify(values.cities_id));
      values.cities_id.forEach((cityId) => {
        formData.append("cities_id[]", cityId);
      });

      try {
        const res = await dispatch(addOtherChargesApi(formData));
        if (res?.status === true) {
          dispatch(getAllOtherChargesApi());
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

  // Fetch cities whenever states change
  useEffect(() => {
    const fetchCities = async () => {
      if (formik.values.states_id.length > 0) {
        let allCities = [];
        for (const stateId of formik.values.states_id) {
          const res = await dispatch(getAllCityByStateIDApi(stateId));
          if (Array.isArray(res)) {
            allCities = [...allCities, ...res];
          }
        }
        // remove duplicates
        const uniqueCities = allCities.filter(
          (c, index, self) => index === self.findIndex((t) => t._id === c._id)
        );
        setCityList(uniqueCities);
      } else {
        setCityList([]);
      }
    };
    fetchCities();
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
        Add Charges
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* Tax Name */}
          <TextField
            label="Tax Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("tax_name")}
            error={formik.touched.tax_name && Boolean(formik.errors.tax_name)}
            helperText={formik.touched.tax_name && formik.errors.tax_name}
          />

          {/* Multiple State Select with "Select All" */}
          <FormControl fullWidth size="small" margin="dense">
            <InputLabel>State Name</InputLabel>
            <Select
              multiple
              value={formik.values.states_id}
              onChange={(e) => {
                const value = e.target.value;
                if (value.includes("all")) {
                  if (formik.values.states_id.length === StateDetails.length) {
                    // unselect all
                    formik.setFieldValue("states_id", []);
                  } else {
                    // select all
                    formik.setFieldValue(
                      "states_id",
                      StateDetails.map((s) => s._id)
                    );
                  }
                } else {
                  formik.setFieldValue("states_id", value);
                }
              }}
              renderValue={(selected) =>
                StateDetails.filter((s) => selected.includes(s._id))
                  .map((s) => s.state_name)
                  .join(", ")
              }
            >
              {/* Select All option */}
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
                <ListItemText primary="Select All States" />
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
              <Typography variant="caption" color="error">
                {formik.errors.states_id}
              </Typography>
            )}
          </FormControl>

          {/* City Multiple Select */}
          <FormControl fullWidth size="small" margin="dense">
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
              {/* Select All option */}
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
                <ListItemText primary="Select All Cities" />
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
              <Typography variant="caption" color="error">
                {formik.errors.cities_id}
              </Typography>
            )}
          </FormControl>

          {/* Description */}
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("description")}
            error={
              formik.touched.description && Boolean(formik.errors.description)
            }
            helperText={formik.touched.description && formik.errors.description}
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
          {isLoading ? "Adding..." : "Add Charges"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddOtherCharges;
