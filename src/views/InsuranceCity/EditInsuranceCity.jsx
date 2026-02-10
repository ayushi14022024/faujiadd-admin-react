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
  editInsuranceCityApi,
  getAllInsuranceCityApi,
} from "../../slices/InsuranceCitySlice";
import { getAllCityActiveApi } from "../../slices/citySlice";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditInsuranceCity = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
 const [search, setSearch] = React.useState("");
  const { CityDetails = [] } = useSelector((city) => city.citySlice);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
     cities_id: Yup.array()
         .min(1, "At least one city is required")
         .required("City Name is required"),
       city_group_name: Yup.string().required("City Group Name is required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
     
      city_group_name: selectedRow?.city_group_name || "",
      cities_id: Array.isArray(selectedRow?.cities_id)
        ? selectedRow.cities_id.map((city) => city._id)
        : [],
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
    
      formData.append("city_group_name", values.city_group_name);

      values.cities_id
  .filter((id) => id) // remove undefined/null
  .forEach((id) => {
    formData.append("cities_id[]", id);
  });

      const res = await dispatch(editInsuranceCityApi(formData));
      if (res?.status === true) {
        dispatch(getAllInsuranceCityApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }
      setIsSubmitting(false);
    },
  });

  // Fetch cities
  useEffect(() => {
    dispatch(getAllCityActiveApi());
  }, [dispatch]);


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
        Edit City Classification
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>



            
          {/* Tax Name */}
          <TextField
            label="City Group Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="city_group_name"
            value={formik.values.city_group_name}
            onChange={formik.handleChange}
            error={formik.touched.city_group_name && Boolean(formik.errors.city_group_name)}
            helperText={formik.touched.city_group_name && formik.errors.city_group_name}
          />

          
          {/* City Multi-select with Select All */}
          <FormControl fullWidth size="small" margin="dense">
            <InputLabel>City Name</InputLabel>
            <Select
              multiple
              value={formik.values.cities_id}
              onChange={(e) => {
                const value = e.target.value;
                if (value.includes("all")) {
                  if (formik.values.cities_id.length === CityDetails.length) {
                    formik.setFieldValue("cities_id", []);
                  } else {
                    formik.setFieldValue(
                      "cities_id",
                      CityDetails.map((s) => s._id)
                    );
                  }
                } else {
                  formik.setFieldValue("cities_id", value);
                }
              }}
              renderValue={(selected) =>
                CityDetails.filter((s) => selected.includes(s._id))
                  .map((s) => s.city_name)
                  .join(", ")
              }
            >
              {/* Search bar inside dropdown */}
              <MenuItem>
                <TextField
                  placeholder="Search city..."
                  size="small"
                  fullWidth
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </MenuItem>
          
              {/* Select All option */}
              <MenuItem value="all">
                <Checkbox
                  indeterminate={
                    formik.values.cities_id.length > 0 &&
                    formik.values.cities_id.length < CityDetails.length
                  }
                  checked={
                    CityDetails.length > 0 &&
                    formik.values.cities_id.length === CityDetails.length
                  }
                />
                <ListItemText primary="Select All Cities" />
              </MenuItem>
          
              {CityDetails.filter((city) =>
                city.city_name.toLowerCase().includes(search.toLowerCase())
              ).map((city) => (
                <MenuItem key={city._id} value={city._id}>
                  <Checkbox
                    checked={formik.values.cities_id.includes(city._id)}
                  />
                  <ListItemText primary={city.city_name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>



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

export default EditInsuranceCity;
