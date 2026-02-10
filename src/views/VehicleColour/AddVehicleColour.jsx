import React, { useEffect, useState } from "react";
import {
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
import { useDispatch ,useSelector} from "react-redux";
import {
  addVehicleColourApi,
  getAllVehicleColourApi,
} from "../../slices/vehiclecolourSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {getAllVehicleMasterBrandIDApi} from "../../slices/vehiclemasterSlice";
const AddVehicleColour = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);
const [vehicleList, setVehicleList] = useState([]);
 
 
   const { VehicleBrandDetails = [] } = useSelector(
      (state) => state.vehiclebrandSlice
    );
  useEffect(() => {
   dispatch(getAllVehicleBrandActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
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
    initialValues: {
      vehicle_id: "",
      brand_id: "",
      colour_name: "",
      colour_type: "",
      colour_code1: "",
      colour_code2: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
 formData.append("vehicle_id", values.vehicle_id);
      formData.append("brand_id", values.brand_id);
      formData.append("colour_name", values.colour_name);
      formData.append("colour_type", values.colour_type);

      // Submit colour_code as array
      const codes =
        values.colour_type === "Dual Tone"
          ? [values.colour_code1, values.colour_code2]
          : [values.colour_code1];

      formData.append("colour_code", JSON.stringify(codes));

      try {
        const res = await dispatch(addVehicleColourApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehicleColourApi());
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
        Add Vehicle Colour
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
                  
                         {formik.values.brand_id && (
            <FormControl fullWidth size="small" margin="dense">
              <InputLabel>Model</InputLabel>
              <Select
                label="Model"
                value={formik.values.vehicle_id}
                onChange={(e) => formik.setFieldValue("vehicle_id", e.target.value)}
              >
                {vehicleList.map((sub) => (
                  <MenuItem key={sub._id} value={sub._id}>
                    {sub.vehicle_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          {/* Colour Name */}
          <TextField
            label="Colour Name"
            fullWidth
            size="small"
            margin="dense"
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
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("colour_code1")}
            error={formik.touched.colour_code1 && Boolean(formik.errors.colour_code1)}
            helperText={formik.touched.colour_code1 && formik.errors.colour_code1}
          />

          {/* Colour Code 2 (Only if Dual Tone) */}
          {formik.values.colour_type === "Dual Tone" && (
            <TextField
              label="Secondary Colour Code"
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
          {isLoading ? "Adding..." : "Add Colour"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddVehicleColour;
