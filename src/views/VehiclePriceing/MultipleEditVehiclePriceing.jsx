// import React, { useEffect } from "react";

// const MultipleEditVehiclePriceing = ({ showMultipleEditModel, setShowMultipleEditModel, selectedRows }) => {
//   useEffect(() => {
//     console.log("✅ Modal mounted. Selected Rows:", selectedRows);
//   }, [selectedRows]);

//   return (
//     <div>
//       {showMultipleEditModel ? (
//         <h2>Multiple Edit Modal is Open ✅</h2>
//       ) : (
//         <h2>Modal is Closed ❌</h2>
//       )}
//     </div>
//   );
// };

// export default MultipleEditVehiclePriceing;

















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
} from "@mui/material";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  editmultipleidsVehiclePriceingApi,
  getAllVehiclePriceingApi,
} from "../../slices/vehiclepriceingSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const MultipleEditVehiclePriceing = ({
  showMultipleEditModel,
  setShowMultipleEditModel,
  selectedRows = [],
}) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showMultipleEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setOpen(showMultipleEditModel);
  }, [showMultipleEditModel]);

  const handleClose = () => {
    setShowMultipleEditModel(false);
    setOpen(false);
  };

  const initialValues = selectedRows.reduce((acc, row) => {
    acc[row._id] = {
      csd_base_price: row.csd_base_price || "",
      CSD_ex_showroom_price: row.CSD_ex_showroom_price || "",
      exshowroom_civil_price: row.exshowroom_civil_price || "",
    };
    return acc;
  }, {});

  const validationSchema = Yup.object(
    selectedRows.reduce((schema, row) => {
      schema[row._id] = Yup.object({
        csd_base_price: Yup.string().required("Required"),
        CSD_ex_showroom_price: Yup.string().required("Required"),
        exshowroom_civil_price: Yup.string().required("Required"),
      });
      return schema;
    }, {})
  );

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const payload = Object.keys(values).map((id) => ({
        _id: id,
        ...values[id],
      }));
      const res = await dispatch(editmultipleidsVehiclePriceingApi(payload));
      if (res?.status === true) {
        dispatch(getAllVehiclePriceingApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }
      setIsSubmitting(false);
    },
  });

  return (
<Dialog open={open} onClose={handleClose} maxWidth="xl" fullWidth>
  <DialogTitle
    sx={{
      fontSize: "1.2rem",
      fontWeight: 600,
      py: 1.5,
      backgroundColor: "#f5f5f5",
      borderBottom: "1px solid #ddd",
    }}
  >
    Multiple Edit Pricing
  </DialogTitle>

  <DialogContent dividers>
    <form onSubmit={formik.handleSubmit}>
      {selectedRows.map((row) => (
        <Box
          key={row._id}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mb: 2,
            flexWrap: "wrap",
            borderBottom: "1px solid #eee",
            pb: 1.5,
          }}
        >
          {/* Each field has consistent width and small text */}
          <TextField
            label="Variant"
            value={row.variant_id?.variant_name}
            size="small"
            InputProps={{ readOnly: true }}
            sx={{ width: 140 }}
            inputProps={{ style: { fontSize: "13px" } }}
          />
          <TextField
            label="Brand"
            value={row.brand_id?.brand_name}
            size="small"
            InputProps={{ readOnly: true }}
            sx={{ width: 140 }}
            inputProps={{ style: { fontSize: "13px" } }}
          />
          <TextField
            label="Model"
            value={row.vehicle_id?.vehicle_name}
            size="small"
            InputProps={{ readOnly: true }}
            sx={{ width: 140 }}
            inputProps={{ style: { fontSize: "13px" } }}
          />
          <TextField
            label="State"
            value={row.state_id?.state_name}
            size="small"
            InputProps={{ readOnly: true }}
            sx={{ width: 140 }}
            inputProps={{ style: { fontSize: "13px" } }}
          />
          <TextField
            label="CSD Base"
            name={`${row._id}.csd_base_price`}
            value={formik.values[row._id]?.csd_base_price || ""}
            onChange={formik.handleChange}
            size="small"
            error={Boolean(formik.touched[row._id]?.csd_base_price && formik.errors[row._id]?.csd_base_price)}
            helperText={formik.touched[row._id]?.csd_base_price && formik.errors[row._id]?.csd_base_price}
            sx={{ width: 140 }}
            inputProps={{ style: { fontSize: "13px" } }}
          />
          <TextField
            label="CSD Ex Price"
            name={`${row._id}.CSD_ex_showroom_price`}
            value={formik.values[row._id]?.CSD_ex_showroom_price || ""}
            onChange={formik.handleChange}
            size="small"
            error={Boolean(formik.touched[row._id]?.CSD_ex_showroom_price && formik.errors[row._id]?.CSD_ex_showroom_price)}
            helperText={formik.touched[row._id]?.CSD_ex_showroom_price && formik.errors[row._id]?.CSD_ex_showroom_price}
            sx={{ width: 140 }}
            inputProps={{ style: { fontSize: "13px" } }}
          />
          <TextField
            label="Civil Price"
            name={`${row._id}.exshowroom_civil_price`}
            value={formik.values[row._id]?.exshowroom_civil_price || ""}
            onChange={formik.handleChange}
            size="small"
            error={Boolean(formik.touched[row._id]?.exshowroom_civil_price && formik.errors[row._id]?.exshowroom_civil_price)}
            helperText={formik.touched[row._id]?.exshowroom_civil_price && formik.errors[row._id]?.exshowroom_civil_price}
            sx={{ width: 140 }}
            inputProps={{ style: { fontSize: "13px" } }}
          />
        </Box>
      ))}
    </form>
  </DialogContent>

  <DialogActions>
    <Button onClick={handleClose} variant="outlined" disabled={isSubmitting}>
      Cancel
    </Button>
    <Button
      onClick={formik.handleSubmit}
      variant="contained"
      disabled={isSubmitting}
    >
      {isSubmitting ? "Saving..." : "Save All"}
    </Button>
  </DialogActions>
</Dialog>



  );
};

export default MultipleEditVehiclePriceing;
