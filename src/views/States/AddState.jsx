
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
import { addStateApi, getAllStateApi } from "../../slices/stateSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";


const AddState = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);
const indianStates = [
  { name: "Andaman and Nicobar Islands", code: "AN" },
  { name: "Andhra Pradesh", code: "AP" },
  { name: "Arunachal Pradesh", code: "AR" },
  { name: "Assam", code: "AS" },
  { name: "Bihar", code: "BR" },
  { name: "Chandigarh", code: "CH" },
  { name: "Chhattisgarh", code: "CG" },
  { name: "Dadra and Nagar Haveli and Daman and Diu", code: "DN" },
  { name: "Delhi", code: "DL" },
  { name: "Goa", code: "GA" },
  { name: "Gujarat", code: "GJ" },
  { name: "Haryana", code: "HR" },
  { name: "Himachal Pradesh", code: "HP" },
  { name: "Jammu and Kashmir", code: "JK" },
  { name: "Jharkhand", code: "JH" },
  { name: "Karnataka", code: "KA" },
  { name: "Kerala", code: "KL" },
  { name: "Ladakh", code: "LA" },
  { name: "Lakshadweep", code: "LD" },
  { name: "Madhya Pradesh", code: "MP" },
  { name: "Maharashtra", code: "MH" },
  { name: "Manipur", code: "MN" },
  { name: "Meghalaya", code: "ML" },
  { name: "Mizoram", code: "MZ" },
  { name: "Nagaland", code: "NL" },
  { name: "Odisha", code: "OD" },
  { name: "Puducherry", code: "PY" },
  { name: "Punjab", code: "PB" },
  { name: "Rajasthan", code: "RJ" },
  { name: "Sikkim", code: "SK" },
  { name: "Tamil Nadu", code: "TN" },
  { name: "Telangana", code: "TS" },
  { name: "Tripura", code: "TR" },
  { name: "Uttar Pradesh", code: "UP" },
  { name: "Uttarakhand", code: "UK" },
  { name: "West Bengal", code: "WB" },
];




  const handleClose = () => {
    setShowAddModel(!open);
    setOpen(!open);
  };

  const validationSchema = Yup.object().shape({
    state_name: Yup.string().required("State Name is required"),
    state_code: Yup.string().required("State Code is required")
  
  });

 const formik = useFormik({
  initialValues: {
    state_name: "",
    state_code: "",
  },
  validationSchema,
  onSubmit: async (values) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("state_name", values.state_name);
    formData.append("state_code", values.state_code);

    try {
      const res = await dispatch(addStateApi(formData));
      if (res?.status === true) {
        dispatch(getAllStateApi());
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
    Add State
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      {/* State Name */}
      <FormControl
        fullWidth
        size="small"
        margin="dense"
        error={formik.touched.state_name && Boolean(formik.errors.state_name)}
        sx={{
          "& .MuiOutlinedInput-root": {
            "&.Mui-focused fieldset": {
              border: "1px solid #ccc",
            },
          },
        }}
      >
        <InputLabel id="state-label">State Name</InputLabel>
        <Select
          labelId="state-label"
          id="state_name"
          name="state_name"
          value={formik.values.state_name}
          onChange={(e) => {
            const selectedState = indianStates.find(
              (state) => state.name === e.target.value
            );
            if (selectedState) {
              formik.setFieldValue("state_name", selectedState.name);
              formik.setFieldValue("state_code", selectedState.code);
            }
          }}
          onBlur={formik.handleBlur}
          label="State Name"
        >
          {indianStates.map((state) => (
            <MenuItem key={state.code} value={state.name}>
              {state.name}
            </MenuItem>
          ))}
        </Select>
        {formik.touched.state_name && formik.errors.state_name && (
          <FormHelperText>{formik.errors.state_name}</FormHelperText>
        )}
      </FormControl>

      {/* State Code */}
      <TextField
        label="State Code"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        InputProps={{ readOnly: true }}
        {...formik.getFieldProps("state_code")}
        error={formik.touched.state_code && Boolean(formik.errors.state_code)}
        helperText={formik.touched.state_code && formik.errors.state_code}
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
      disabled={formik.isSubmitting}
    >
      {formik.isSubmitting ? "Adding..." : "Add State"}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default AddState;

