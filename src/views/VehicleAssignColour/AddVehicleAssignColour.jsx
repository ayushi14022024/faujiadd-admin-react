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
  addVehicleAssignColourApi,
  getAllVehicleAssignColourApi,
} from "../../slices/vehicleassigncolourSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {getAllVehicleMasterBrandIDApi} from "../../slices/vehiclemasterSlice";
import { getAllVehicleColourActiveApi } from "../../slices/vehiclecolourSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { modelHeader } from "../../common/styles/styles";

const AddVehicleAssignColour = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);
 const [vehicleList, setVehicleList] = useState([]);
  const [colourList, setColourList] = useState([]);
 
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
           remark: Yup.string().required("Remark is required"),
    brand_id: Yup.string().required("brand Name is required"),
    colour_id: Yup.string().required("Colour Name is required"),
    vehicle_colour_image: Yup.mixed()
          .required("Image is required")
          .test("fileType", "Only image files are allowed", (value) =>
            value &&
            ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type)
          ),  
  });

  const formik = useFormik({
    initialValues: {
      vehicle_id: "",
        remark: "",
        image_alt_text:"",
      image_prefix:'',
        image_size: "",
      image_path: "",
      brand_id: "",
      colour_id: "",
      vehicle_colour_image: null,
      
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
        formData.append("image_alt_text", values.image_alt_text);
        formData.append("image_prefix", values.image_prefix);
      formData.append("vehicle_id", values.vehicle_id);
            formData.append("remark", values.remark);
      formData.append("brand_id", values.brand_id);
      formData.append("colour_id", values.colour_id);
      formData.append("vehicle_colour_image", values.vehicle_colour_image);
         const sizeInKB = (parseInt(values.image_size, 10) / 1024).toFixed(2);
formData.append("image_size", sizeInKB);
 for (let [key, value] of formData.entries()) {
  console.log(key, value);
}
      try {
        const res = await dispatch(addVehicleAssignColourApi(formData));
        if (res?.status === true) {
          dispatch(getAllVehicleAssignColourApi());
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
    // Reset dependent fields
    formik.setFieldValue("vehicle_id", "");
    formik.setFieldValue("colour_id", "");
    setColourList([]);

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

  
  useEffect(() => {
    if (formik.values.vehicle_id) {
      let obj ={
 brand_id:formik.values.brand_id  || null    , 
vehicle_id:formik.values.vehicle_id || null
      }
      dispatch(getAllVehicleColourActiveApi(obj)).then((res) => {
        if (Array.isArray(res)) {
          setColourList(res);
        } else {
          setColourList([]);
        }
      });
    } else {
      setColourList([]);
    }
  }, [formik.values.vehicle_id, dispatch]);


    const formatFileSize = (bytes) => {
  if (!bytes) return "N/A";
  const size = typeof bytes === "string" ? parseInt(bytes, 10) : bytes;
  return (size / 1024).toFixed(2) + " KB";
};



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
    Assign Colour
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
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

  <FormControl fullWidth size="small" margin="dense">
    <InputLabel>Colour</InputLabel>
    <Select
      label="Model"
      value={formik.values.colour_id}
      onChange={(e) => formik.setFieldValue("colour_id", e.target.value)}
       error={formik.touched.colour_id && Boolean(formik.errors.colour_id)}
    >
      {colourList.map((sub) => (
        <MenuItem key={sub._id} value={sub._id}>
          {sub.colour_name}
        </MenuItem>
      ))}
    </Select>
         {formik.touched.colour_id && formik.errors.colour_id && (
                    <Typography variant="caption" color="error">
                      {formik.errors.colour_id}
                    </Typography>
                  )}
  </FormControl>

    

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
                                   formik.setFieldValue("vehicle_colour_image", file);
                                   formik.setFieldValue("image_size", file.size.toString());
                                   formik.setFieldValue("image_path", file.name); // Simulated path
                                 }
                               }}
                             />
                           </Button>
                           {formik.touched.vehicle_colour_image && formik.errors.vehicle_colour_image && (
                             <FormHelperText error>{formik.errors.vehicle_colour_image}</FormHelperText>
                           )}
               
                           {/* Preview */}
                           {formik.values.vehicle_colour_image && (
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
                                 <strong>File Name:</strong> {formik.values.vehicle_colour_image.name}
                               </Typography>
                               <Typography variant="body2">
                             <strong>Size:</strong> {formatFileSize(formik.values.image_size)}
                           </Typography>
                                         <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                             <strong>Path:</strong>{" "}
                             {formik.values.vehicle_colour_image && typeof formik.values.vehicle_colour_image === "object" ? (
                               <a
                                 href={URL.createObjectURL(formik.values.vehicle_colour_image)}
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 style={{ color: "#1976d2", textDecoration: "underline" }}
                               >
                                 {formik.values.vehicle_colour_image.name}
                               </a>
                             ) : (
                               <a
                                 href={formik.values.vehicle_colour_image}
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 style={{ color: "#1976d2", textDecoration: "underline" }}
                               >
                                 {formik.values.vehicle_colour_image?.split("/").pop()}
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
       <TextField
        label="Remark"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("remark")}
        error={formik.touched.remark && Boolean(formik.errors.remark)}
        helperText={formik.touched.remark && formik.errors.remark}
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
      {isLoading ? "Adding..." : "Assign Colour"}
    </Button>
  </DialogActions>
</Dialog>



  );
};

export default AddVehicleAssignColour;
