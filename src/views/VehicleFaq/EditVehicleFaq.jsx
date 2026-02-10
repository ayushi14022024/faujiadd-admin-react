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
  editVehicleFaqApi,
  getAllVehicleFaqApi,
} from "../../slices/vehiclefaqSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";

const EditVehicleFaq = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vehicleList, setVehicleList] = useState([]);

  const { VehicleBrandDetails = [] } = useSelector((state) => state.vehiclebrandSlice);

  useEffect(() => {
    dispatch(getAllVehicleBrandActiveApi());
  }, [dispatch]);

  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    vehicle_id: Yup.string().required("Model Name is required"),
    brand_id: Yup.string().required("Brand Name is required"),
    question: Yup.string().required("Question is required"),
    answer: Yup.string().required("Answer is required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      vehicle_id: selectedRow?.vehicle_id?._id || "",
      brand_id: selectedRow?.brand_id?._id || "",
      question: selectedRow?.question || "",
      answer: selectedRow?.answer || "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("vehicle_id", values.vehicle_id);
      formData.append("brand_id", values.brand_id);
      formData.append("question", values.question);
      formData.append("answer", values.answer);

      const res = await dispatch(editVehicleFaqApi(formData));
      if (res?.status === true) {
        dispatch(getAllVehicleFaqApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }

      setIsSubmitting(false);
    },
  });

  useEffect(() => {
    if (formik.values.brand_id) {
      dispatch(getAllVehicleMasterBrandIDApi(formik.values.brand_id)).then((res) => {
        if (Array.isArray(res)) {
          setVehicleList(res);
        } else {
          setVehicleList([]);
        }
      });
    } else {
      setVehicleList([]);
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
        Edit Car FAQ
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* Brand Name */}
          <TextField
            select
            label="Brand Name"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("brand_id")}
            onChange={(e) => {
              formik.setFieldValue("brand_id", e.target.value);
              formik.setFieldValue("vehicle_id", ""); // Reset vehicle_id when brand changes
            }}
            error={formik.touched.brand_id && Boolean(formik.errors.brand_id)}
            helperText={formik.touched.brand_id && formik.errors.brand_id}
          >
            {VehicleBrandDetails.map((brand) => (
              <MenuItem key={brand._id} value={brand._id}>
                {brand.brand_name}
              </MenuItem>
            ))}
          </TextField>

          {/* Vehicle Model */}
          <FormControl fullWidth size="small" margin="dense">
            <InputLabel>Model</InputLabel>
            <Select
              label="Model"
              value={formik.values.vehicle_id}
              onChange={(e) => formik.setFieldValue("vehicle_id", e.target.value)}
              error={formik.touched.vehicle_id && Boolean(formik.errors.vehicle_id)}
            >
              {vehicleList.map((sub) => (
                <MenuItem key={sub._id} value={sub._id}>
                  {sub.vehicle_name}
                </MenuItem>
              ))}
            </Select>
            {formik.touched.vehicle_id && formik.errors.vehicle_id && (
              <Typography variant="caption" color="error">
                {formik.errors.vehicle_id}
              </Typography>
            )}
          </FormControl>

          {/* Question */}
          <TextField
            label="Question"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="question"
            value={formik.values.question}
            onChange={formik.handleChange}
            error={formik.touched.question && Boolean(formik.errors.question)}
            helperText={formik.touched.question && formik.errors.question}
          />

          {/* Answer */}
          <TextField
            label="Answer"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            multiline
            minRows={3}
            maxRows={10}
            name="answer"
            value={formik.values.answer}
            onChange={formik.handleChange}
            error={formik.touched.answer && Boolean(formik.errors.answer)}
            helperText={formik.touched.answer && formik.errors.answer}
          />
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

export default EditVehicleFaq;
