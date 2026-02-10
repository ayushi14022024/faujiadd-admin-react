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
  addVehicleGalleryApi,
  getAllVehicleGalleryApi
} from "../../slices/vehiclegallerySlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {getAllVehicleMasterBrandIDApi} from "../../slices/vehiclemasterSlice";
import { getAllVehicleImageTypeActiveApi } from "../../slices/vehicleimagetypeSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const AddVehicleGallery = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(showAddModel);
 const [vehicleList, setVehicleList] = useState([]);

  const dispatch = useDispatch();

  const { VehicleBrandDetails = [] } = useSelector(
    (state) => state.vehiclebrandSlice
  );
  const { VehicleImageTypeDetails = [] } = useSelector(
    (state) => state.vehicleimagetypeSlice
  );

  useEffect(() => {
     dispatch(getAllVehicleBrandActiveApi());
    dispatch(getAllVehicleImageTypeActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    vehicle_id: Yup.string().required("Model Name is required"),
    //  image_alt_text: Yup.string().required("Image Alt Text is required"),
    //     image_prefix: Yup.string().required("Image Prefix Name is required"),
    brand_id: Yup.string().required("Brand Name is required"),
    image_type_id: Yup.string().required("View is required"),
    image_url: Yup.mixed()
      .required("Image is required")
      .test("fileType", "Only image files are allowed", (value) => {
        if (!value) return false;
        if (typeof value === "string") return true;
        return ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type);
      }),
  });

  const formik = useFormik({
    initialValues: {
      vehicle_id: "",
        image_alt_text:"",
      image_prefix:'',
       image_size: "",
      image_path: "",
      brand_id: "",
      image_type_id: "",
      image_url: null,
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
        formData.append("image_alt_text", values.image_alt_text);
        formData.append("image_prefix", values.image_prefix);
      formData.append("vehicle_id", values.vehicle_id);
      formData.append("brand_id", values.brand_id);
      formData.append("image_type_id", values.image_type_id);
      formData.append("image_url", values.image_url);
  const sizeInKB = (parseInt(values.image_size, 10) / 1024).toFixed(2);
formData.append("image_size", sizeInKB);
      try {
        const res = await dispatch(addVehicleGalleryApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehicleGalleryApi());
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

  const formatFileSize = (bytes) => {
  if (!bytes) return "N/A";
  const size = typeof bytes === "string" ? parseInt(bytes, 10) : bytes;
  return (size / 1024).toFixed(2) + " KB";
};

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontSize: "1.2rem", fontWeight: 600, py: 1.5, backgroundColor: "#f5f5f5", borderBottom: "1px solid #ddd" }}>
        Add Image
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



          {/* Image Type */}
          <TextField
            select
            label="View"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("image_type_id")}
            error={formik.touched.image_type_id && Boolean(formik.errors.image_type_id)}
            helperText={formik.touched.image_type_id && formik.errors.image_type_id}
          >
            {VehicleImageTypeDetails.map((type) => (
              <MenuItem key={type._id} value={type._id}>
                {type.image_type_name}
              </MenuItem>
            ))}
          </TextField>

       

          {/* File Upload */}
          <Box mt={2}>
                     <Button variant="outlined" component="label" fullWidth size="small">
                       Upload Image
                       <input
                         type="file"
                         accept="image/*"
                         hidden
                         onChange={(event) => {
                           const file = event.currentTarget.files[0];
                           if (file) {
                             formik.setFieldValue("image_url", file);
                             formik.setFieldValue("image_size", file.size.toString());
                             formik.setFieldValue("image_path", file.name); // Simulated path
                           }
                         }}
                       />
                     </Button>
                     {formik.touched.image_url && formik.errors.image_url && (
                       <FormHelperText error>{formik.errors.image_url}</FormHelperText>
                     )}
         
                     {/* Preview */}
                     {formik.values.image_url && (
                       <Box
                         sx={{
                           mt: 2,
                           p: 1.5,
                           backgroundColor: "#f9f9f9",
                           border: "1px solid #ccc",
                           borderRadius: "8px",
                         }}
                       >
                         <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                           Uploaded Image Details:
                         </Typography>
                         <Typography variant="body2">
                           <strong>File Name:</strong> {formik.values.image_url.name}
                         </Typography>
                                     <Typography variant="body2">
                           <strong>Size:</strong> {formatFileSize(formik.values.image_size)}
                         </Typography>
                                       <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                           <strong>Path:</strong>{" "}
                           {formik.values.image_url && typeof formik.values.image_url === "object" ? (
                             <a
                               href={URL.createObjectURL(formik.values.image_url)}
                               target="_blank"
                               rel="noopener noreferrer"
                               style={{ color: "#1976d2", textDecoration: "underline" }}
                             >
                               {formik.values.image_url.name}
                             </a>
                           ) : (
                             <a
                               href={formik.values.image_url}
                               target="_blank"
                               rel="noopener noreferrer"
                               style={{ color: "#1976d2", textDecoration: "underline" }}
                             >
                               {formik.values.image_url?.split("/").pop()}
                             </a>
                           )}
                         </Typography>
                         
                       </Box>
                     )}
                   </Box>

            <TextField
                  label="Image Alt Text"
                  variant="outlined"
                  fullWidth
                  size="small"
                  margin="dense"
                  {...formik.getFieldProps("image_alt_text")}
               />
          
                <TextField
                  label="Image Prefix Name"
                  variant="outlined"
                  fullWidth
                  size="small"
                  margin="dense"
                  {...formik.getFieldProps("image_prefix")}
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
          {isLoading ? "Adding..." : "Add Image"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddVehicleGallery;
