import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Button,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  editCityApi,
  getAllCityApi,
} from "../../slices/citySlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EditCity = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const { StateDetails = [] } = useSelector((state) => state.stateSlice);
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);

  useEffect(() => {
    dispatch(getAllStateActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    city_name: Yup.string().required("City Name is required"),
    state_id: Yup.string().required("State Name is required"),
  });

  const formik = useFormik({
    initialValues: {
      city_name: selectedRow?.city_name || "",
      state_id: selectedRow?.state_id._id || "",
      is_popular: selectedRow?.is_popular || false,
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("city_name", values.city_name);
      formData.append("state_id", values.state_id);
      formData.append("is_popular", values.is_popular ? "true" : "false");

      dispatch(editCityApi(formData))
        .then((res) => {
          if (res?.status) {
            dispatch(getAllCityApi());
            successNotification(res?.message);
            handleClose();
          } else {
            errorNotification(res?.message);
          }
        })
        .finally(() => setIsSubmitting(false));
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
        Edit City
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* State Dropdown */}
          <TextField
            select
            label="State Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="state_id"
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
            name="city_name"
            value={formik.values.city_name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.city_name && Boolean(formik.errors.city_name)}
            helperText={formik.touched.city_name && formik.errors.city_name}
          />

          {/* Popular Checkbox */}
          <FormControlLabel
            control={
              <Checkbox
                name="is_popular"
                color="primary"
                checked={formik.values.is_popular}
                onChange={(e) =>
                  formik.setFieldValue("is_popular", e.target.checked)
                }
              />
            }
            label="Popular"
            sx={{ mt: 1 }}
          />
        </form>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          size="small"
          disabled={formik.isSubmitting}
          sx={{ color: "#002F5F", borderColor: "#002F5F" }}
        >
          Cancel
        </Button>
        <Button
          onClick={formik.handleSubmit}
          variant="contained"
          size="small"
          sx={{ backgroundColor: "#002F5F" }}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditCity;
