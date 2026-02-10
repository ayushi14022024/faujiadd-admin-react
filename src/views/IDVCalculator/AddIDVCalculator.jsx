import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
   FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,

} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { modelHeader } from "../../common/styles/styles";
import { useDispatch } from "react-redux";
import { addIDVCalculatorApi, getAllIDVCalculatorApi } from "../../slices/IDVCalculatorSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";


const AddIDVCalculator = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);



  const handleClose = () => {
    setShowAddModel(!open);
    setOpen(!open);
  };

  const validationSchema = Yup.object().shape({
    premium_calculated_on: Yup.string().required("Premium Calculated On is required"),
     depreciation: Yup.string().required("Depreciation is required"),

  });

 const formik = useFormik({
  initialValues: {
    premium_calculated_on: "",
          depreciation: "",
  },
  validationSchema,
  onSubmit: async (values) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("premium_calculated_on", values.premium_calculated_on);
     formData.append("depreciation", values.depreciation);
    try {
      const res = await dispatch(addIDVCalculatorApi(formData));
      if (res?.status === true) {
        dispatch(getAllIDVCalculatorApi());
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
      bdepreciationBottom: "1px solid #ddd",
    }}
  >
    Add Premium Calculated On
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      {/* Premium Calculated On Name */}
 
                   <TextField
                     select
                     label="Premium Calculated On"
                     fullWidth
                     size="small"
                      sx={{ mt:1 }}
                     {...formik.getFieldProps("premium_calculated_on")}
                     error={formik.touched.premium_calculated_on && Boolean(formik.errors.premium_calculated_on)}
                     helperText={formik.touched.premium_calculated_on && formik.errors.premium_calculated_on}
                   >
                     <MenuItem value="exshowroom_civil_price">Civil Ex Showroom Price</MenuItem>
                     {/* <MenuItem value="csd_base_price">CSD Basic Price</MenuItem> */}
                   </TextField>
     

           <TextField
                                  label="Depreciation"
                                  variant="outlined"
                                  fullWidth
                                  size="small"
                                  margin="dense"
                                  type="number"
                                  {...formik.getFieldProps("depreciation")}
                                  error={formik.touched.depreciation && Boolean(formik.errors.depreciation)}
                                  helperText={formik.touched.depreciation && formik.errors.depreciation}
                                />
    </form>
  </DialogContent>

  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button
      onClick={handleClose}
      variant="outlined"
      size="small"
      sx={{ color: "#002F5F", bdepreciationColor: "#002F5F" }}
    >
      Cancel
    </Button>
    <Button
      onClick={formik.handleSubmit}
      variant="contained"
      size="small"
      sx={{ backgroundColor: "#002F5F" }}
      disabled={formik.isSubmitting}
    >
      {formik.isSubmitting ? "Adding..." : "Add IDV"}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default AddIDVCalculator;


// const AddIDVCalculator = ({ showAddModel, setShowAddModel }) => {}
//  export default AddIDVCalculator;