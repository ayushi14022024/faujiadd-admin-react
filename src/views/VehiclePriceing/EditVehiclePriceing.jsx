import React, { useEffect, useState } from "react";
import {
  Box, Button, Dialog, DialogActions, DialogContent,
  DialogTitle, TextField, Typography ,MenuItem 
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  editVehiclePriceingApi,
  getAllVehiclePriceingApi,
} from "../../slices/vehiclepriceingSlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleVarientByVehicleSubvehicleIdApi } from "../../slices/vehiclevarientSlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";

const EditVehiclePriceing = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [brands, setBrands] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [variants, setVariants] = useState([]);
  const [stateList, setStateList] = useState([]);

  const brandOptions = useSelector(s => s.vehiclebrandSlice.VehicleBrandDetails || []);
  const stateOptions = useSelector(s => s.stateSlice.StateDetails || []);

  useEffect(() => {
    setOpen(showEditModel);
    dispatch(getAllVehicleBrandActiveApi());
    dispatch(getAllStateActiveApi());
  }, [dispatch, showEditModel]);

  // Initialize formik
  const formik = useFormik({
    enableReinitialize: true,
  initialValues: {
    brand_id: selectedRow?.brand_id?._id || "",
    vehicle_id: selectedRow?.vehicle_id?._id || "",
    variant_id: selectedRow?.variant_id?._id || "",
    index_number: selectedRow?.index_number || "",
    states: stateOptions.map((state) => {
      const matched = (selectedRow.states || []).find(
        (s) => s.state_id?._id === state._id
      );
      return {
        state_id: state._id,
        csd_base_price: matched?.csd_base_price || "",
        CSD_ex_showroom_price: matched?.CSD_ex_showroom_price || "",
        exshowroom_civil_price: matched?.exshowroom_civil_price || ""
      };
    })
  },
    validationSchema: Yup.object({
      brand_id: Yup.string().required(),
      vehicle_id: Yup.string().required(),
      variant_id: Yup.string().required(),
      // states: Yup.array().of(
      //   Yup.object({
      //     state_id: Yup.string().required("State is required"),
      //     csd_base_price: Yup.string().required("Required"),
      //     CSD_ex_showroom_price: Yup.string().required("Required"),
      //     exshowroom_civil_price: Yup.string().required("Required"),
      //   })
      // )
    }),
 onSubmit: async values => {
  // ✅ Validation for state prices
  const invalidStates = values.states
    .map((row, idx) => {
      const filledCount = [
        row.csd_base_price,
        row.CSD_ex_showroom_price,
        row.exshowroom_civil_price
      ].filter(val => val !== "" && val !== null && val !== undefined).length;

      if (filledCount > 0 && filledCount < 3) {
        const stateName = stateList.find(s => s._id === row.state_id)?.state_name || `State ${idx + 1}`;
        return stateName;
      }
      return null;
    })
    .filter(Boolean);

  if (invalidStates.length > 0) {
    errorNotification(`Please fill all three prices for: ${invalidStates.join(", ")}`);
    return; // ⛔ Stop form submission
  }

  // ✅ If validation passes, continue
  setIsSubmitting(true);
  const data = { _id: selectedRow._id, ...values };
  const res = await dispatch(editVehiclePriceingApi(data));
  if (res?.status) {
    dispatch(getAllVehiclePriceingApi());
    successNotification(res.message);
    handleClose();
  } else {
    errorNotification(res.message || "Update failed");
  }
  setIsSubmitting(false);
}

  });

  const handleClose = () => { setOpen(false); setShowEditModel(false); };

  // Populate vehicles/variants lists
  useEffect(() => {
    setBrands(brandOptions);
  }, [brandOptions]);

  useEffect(() => {
    if (formik.values.brand_id) {
      dispatch(getAllVehicleMasterBrandIDApi(formik.values.brand_id))
        .then(res => setVehicles(res || []));
    }
  }, [formik.values.brand_id, dispatch]);

  useEffect(() => {
    if (formik.values.vehicle_id) {
      const q = new URLSearchParams({vehicle_id: formik.values.vehicle_id}).toString();
      dispatch(getAllVehicleVarientByVehicleSubvehicleIdApi(q))
        .then(res => setVariants(res || []));
    }
  }, [formik.values.vehicle_id, dispatch]);

  useEffect(() => {
    setStateList(stateOptions);
  }, [stateOptions]);

  const fieldLabels = {
  csd_base_price: "CSD Basic Price",
  CSD_ex_showroom_price: "CSD Ex Showroom Price",
  exshowroom_civil_price: "Civil Ex Showroom Price"
};
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Edit Vehicle Pricing</DialogTitle>
      <DialogContent dividers>
        <form onSubmit={formik.handleSubmit}>
          {/* Basic fields */}
          {["brand", "vehicle", "variant"].map(name => (
            <TextField
              key={name}
              select
              label={name.charAt(0).toUpperCase() + name.slice(1)}
              fullWidth margin="dense" size="small"
              value={formik.values[`${name}_id`]}
              onChange={e => formik.setFieldValue(`${name}_id`, e.target.value)}
              error={formik.touched[`${name}_id`] && Boolean(formik.errors[`${name}_id`])}
              helperText={formik.touched[`${name}_id`] && formik.errors[`${name}_id`]}
            >
              {(name === "brand" ? brands : name === "vehicle" ? vehicles : variants)
                .map(opt => <MenuItem key={opt._id} value={opt._id}>{opt[`${name}_name`]}</MenuItem>)}
            </TextField>
          ))}

          <Typography sx={{ mt: 2, fontWeight: 600 }}>States Pricing</Typography>
         {formik.values.states.map((s, idx) => (
  <Box key={idx} display="flex" gap={2}>
   <TextField
  label="State"
  fullWidth
  size="small"
  margin="dense"
  value={
    stateList.find((st) => st._id === s.state_id)?.state_name || "Unknown"
  }
  InputProps={{
    readOnly: true,                // 🔒 make it non-editable
    sx: {
      color: "black",              // 🖤 text color
      "& .MuiInputBase-input.Mui-disabled": {
        WebkitTextFillColor: "black", // ✅ fix for Safari & some browsers
      },
    },
  }}
/>

   {Object.keys(fieldLabels).map((field) => (
  <TextField
    key={field}
    label={fieldLabels[field]} // 👈 custom label here
    fullWidth
    type="number"
    size="small"
    margin="dense"
    name={`states[${idx}].${field}`}
    value={s[field]}
    onChange={formik.handleChange}
  />
))}

  </Box>
))}

        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant="outlined" disabled={isSubmitting}>Cancel</Button>
        <Button onClick={formik.handleSubmit} variant="contained" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditVehiclePriceing;
