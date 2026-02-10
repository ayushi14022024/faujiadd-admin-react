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
import { useDispatch,useSelector } from "react-redux";
import {
  editVehicleColourApi,
  getAllVehicleColourApi,
} from "../../slices/vehiclecolourSlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {getAllVehicleMasterBrandIDApi} from "../../slices/vehiclemasterSlice";


const EditVehicleColour = ({ showEditModel, setShowEditModel, selectedRow }) => {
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
        brand_id: Yup.string().required("brand Name is required"),
  colour_name: Yup.string().required("Colour Name is required"),
  colour_type: Yup.string()
    .oneOf(["Single Tone", "Dual Tone"], "Invalid Colour Type")
    .required("Colour Type is required"),
  colour_code1: Yup.string().required("Primary Colour Code is required"),
  colour_code2: Yup.lazy((_, context) => {
    return context.parent.colour_type === "Dual Tone"
      ? Yup.string().required("Secondary Colour Code is required")
      : Yup.string().notRequired();
  }),
});

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
          vehicle_id: selectedRow?.vehicle_id._id || "",
      brand_id: selectedRow?.brand_id._id || "",
      colour_name: selectedRow.colour_name || "",
      colour_type: selectedRow.colour_type || "",
      colour_code1: selectedRow.colour_code?.[0] || "",
      colour_code2: selectedRow.colour_type === "Dual Tone" ? selectedRow.colour_code?.[1] || "" : "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
         formData.append("vehicle_id", values.vehicle_id);
      formData.append("brand_id", values.brand_id);
      formData.append("colour_name", values.colour_name);
      formData.append("colour_type", values.colour_type);

      const colourCodes =
        values.colour_type === "Dual Tone"
          ? [values.colour_code1, values.colour_code2]
          : [values.colour_code1];

      formData.append("colour_code", JSON.stringify(colourCodes));

      try {
        const res = await dispatch(editVehicleColourApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehicleColourApi());
          successNotification(res?.message);
          handleClose();
        } else {
          errorNotification(res?.message);
        }
      } catch (err) {
        errorNotification("Something went wrong.");
      } finally {
        setIsSubmitting(false);
      }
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
        Edit Vehicle Colour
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
                                   {VehicleBrandDetails.map((brand) => (
                                     <MenuItem key={brand._id} value={brand._id}>
                                       {brand.brand_name}
                                     </MenuItem>
                                   ))}
                                 </TextField>
                       
                                 {/*  Vehicle */}
                                
                                   <FormControl fullWidth size="small" margin="dense">
                                     <InputLabel> Model</InputLabel>
                                     <Select
                                       label="ub Model"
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
                                
                       

                       
          {/* Colour Name */}
          <TextField
            label="Colour Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
             name="colour_name"
           value={formik.values.colour_name}
           onChange={formik.handleChange}
            {...formik.getFieldProps("colour_name")}
            error={formik.touched.colour_name && Boolean(formik.errors.colour_name)}
            helperText={formik.touched.colour_name && formik.errors.colour_name}
          />

          {/* Colour Type */}
          <FormControl
            fullWidth
            size="small"
            margin="dense"
            error={formik.touched.colour_type && Boolean(formik.errors.colour_type)}
          >
            <InputLabel>Colour Type</InputLabel>
            <Select
              label="Colour Type"
              {...formik.getFieldProps("colour_type")}
              value={formik.values.colour_type}
              onChange={(e) => {
                formik.setFieldValue("colour_type", e.target.value);
                if (e.target.value === "Single Tone") {
                  formik.setFieldValue("colour_code2", "");
                }
              }}
            >
              <MenuItem value="Single Tone">Single Tone</MenuItem>
              <MenuItem value="Dual Tone">Dual Tone</MenuItem>
            </Select>
            <FormHelperText>
              {formik.touched.colour_type && formik.errors.colour_type}
            </FormHelperText>
          </FormControl>

          {/* Colour Code 1 */}
          <TextField
            label="Primary Colour Code"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("colour_code1")}
            error={formik.touched.colour_code1 && Boolean(formik.errors.colour_code1)}
            helperText={formik.touched.colour_code1 && formik.errors.colour_code1}
          />

          {/* Colour Code 2 (only if Dual Tone) */}
          {formik.values.colour_type === "Dual Tone" && (
            <TextField
              label="Secondary Colour Code"
              variant="outlined"
              fullWidth
              size="small"
              margin="dense"
              {...formik.getFieldProps("colour_code2")}
              error={formik.touched.colour_code2 && Boolean(formik.errors.colour_code2)}
              helperText={formik.touched.colour_code2 && formik.errors.colour_code2}
            />
          )}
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

export default EditVehicleColour;
