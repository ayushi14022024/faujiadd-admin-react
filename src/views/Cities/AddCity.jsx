import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { addCityApi, getAllCityApi } from "../../slices/citySlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const AddCity = ({ showAddModel, setShowAddModel }) => {
  const dispatch = useDispatch();
  const { StateDetails = [] } = useSelector((state) => state.stateSlice);

  const [open, setOpen] = useState(showAddModel);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    dispatch(getAllStateActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    city_name: Yup.string().required("City Name is required"),
    state_id: Yup.string().required("State Name is required"),
   
  });

  const formik = useFormik({
    initialValues: {
      city_name: "",
      state_id: "",
      is_popular: false,
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("city_name", values.city_name);
      formData.append("state_id", values.state_id);
      formData.append("is_popular", values.is_popular);

      try {
        const res = await dispatch(addCityApi(formData));
        if (res?.status === true) {
          dispatch(getAllCityApi());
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

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          fontSize: "1.2rem",
          fontWeight: 600,
          paddingY: 1.5,
          backgroundColor: "#f5f5f5",
          borderBottom: "1px solid #ddd",
        }}
      >
        Add City
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* State Name */}
          <TextField
            select
            label="State Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("state_id")}
            error={formik.touched.state_id && Boolean(formik.errors.state_id)}
            helperText={formik.touched.state_id && formik.errors.state_id}
          >
            {StateDetails.map((state) => (
              <MenuItem key={state._id} value={state._id}>
                {state.state_name}
              </MenuItem>
            ))}
          </TextField>

          {/* City Name */}
          <TextField
            label="City Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("city_name")}
            error={
              formik.touched.city_name && Boolean(formik.errors.city_name)
            }
            helperText={formik.touched.city_name && formik.errors.city_name}
          />

          {/* Popular Checkbox */}
          <FormControlLabel
            control={
              <Checkbox
                checked={formik.values.is_popular}
                onChange={(e) =>
                  formik.setFieldValue("is_popular", e.target.checked)
                }
                color="primary"
              />
            }
            label="Mark as Popular City"
          />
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
          disabled={formik.isSubmitting || isLoading}
        >
          {formik.isSubmitting || isLoading ? "Adding..." : "Add City"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddCity;
