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
  editBikeBrandFaqApi,
  getAllBikeBrandFaqApi,
} from "../../../slices/Bike/bikebrandfaqSlice";
import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";

const EditBikeBrandFaq = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);


  const { BikeBrandDetails = [] } = useSelector((state) => state.bikebrandSlice);

  useEffect(() => {
    dispatch(getAllBikeBrandActiveApi());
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
    question: Yup.string().required("Question is required"),
    answer: Yup.string().required("Answer is required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      brand_id: selectedRow?.brand_id?._id || "",
      question: selectedRow?.question || "",
      answer: selectedRow?.answer || "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("brand_id", values.brand_id);
      formData.append("question", values.question);
      formData.append("answer", values.answer);

      const res = await dispatch(editBikeBrandFaqApi(formData));
      if (res?.status === true) {
        dispatch(getAllBikeBrandFaqApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }

      setIsSubmitting(false);
    },
  });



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
        Edit Brand FAQ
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
            {BikeBrandDetails.map((brand) => (
              <MenuItem key={brand._id} value={brand._id}>
                {brand.brand_name}
              </MenuItem>
            ))}
          </TextField>

        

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

export default EditBikeBrandFaq;
