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
  addBikeBrandFaqApi,
  getAllBikeBrandFaqApi,
} from "../../../slices/Bike/bikebrandfaqSlice";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";
import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";

const AddBikeBrandFaq = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);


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
      brand_id: Yup.string().required("brand Name is required"),
    question: Yup.string().required("Question is required"),
    answer: Yup.string().required("Answer is required"),
  });

  const formik = useFormik({
    initialValues: {
      brand_id: "",
      question: "",
      answer: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
      formData.append("brand_id", values.brand_id);
      formData.append("question", values.question);
      formData.append("answer", values.answer);

      try {
        const res = await dispatch(addBikeBrandFaqApi(formData));
        if (res?.status === true) {
          dispatch(getAllBikeBrandFaqApi());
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
        Add Brand FAQ
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
           {/* Brand */}
                          <TextField
                            select
                            label="Brand Name"
                            fullWidth
                            size="small"
                            margin="dense"
                            {...formik.getFieldProps("brand_id")}
                            error={formik.touched.brand_id && Boolean(formik.errors.brand_id)}
                            helperText={formik.touched.brand_id && formik.errors.brand_id}
                          >
                            {BikeBrandDetails.map((brand) => (
                              <MenuItem key={brand._id} value={brand._id}>
                                {brand.brand_name}
                              </MenuItem>
                            ))}
                          </TextField>
                
                 
         
   

          <TextField
            label="Question"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("question")}
            error={formik.touched.question && Boolean(formik.errors.question)}
            helperText={formik.touched.question && formik.errors.question}
          />

          <TextField
            label="Answer"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            multiline
            minRows={3}
            maxRows={10}
            {...formik.getFieldProps("answer")}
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
          {isLoading ? "Adding..." : "Add Brand FAQ"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddBikeBrandFaq;
