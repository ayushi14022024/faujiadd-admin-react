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
import { addFuelTypeApi, getAllFuelTypeApi } from "../../slices/fueltypeSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";


const AddFuelType = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);



  const handleClose = () => {
    setShowAddModel(!open);
    setOpen(!open);
  };

  const validationSchema = Yup.object().shape({
    fuel_type_name: Yup.string().required("Fuel Type Name is required"),
    icon: Yup.mixed()
                .required("Icon is required")
                .test("fileType", "Only image files are allowed", (value) =>
                  value &&
                  ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type)
                ),

  });

 const formik = useFormik({
  initialValues: {
    fuel_type_name: "",
   icon: null,
            image_alt_text:"",
      image_prefix:'',
        image_size: "",
      image_path: "",
  },
  validationSchema,
  onSubmit: async (values) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("fuel_type_name", values.fuel_type_name);
    formData.append("icon", values.icon);
          formData.append("image_alt_text", values.image_alt_text);
        formData.append("image_prefix", values.image_prefix);
            const sizeInKB = (parseInt(values.image_size, 10) / 1024).toFixed(2);
        formData.append("image_size", sizeInKB);
    try {
      const res = await dispatch(addFuelTypeApi(formData));
      if (res?.status === true) {
        dispatch(getAllFuelTypeApi());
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
    Add Fuel Type
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      <TextField
        label="Fuel Type Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("fuel_type_name")}
        error={formik.touched.fuel_type_name && Boolean(formik.errors.fuel_type_name)}
        helperText={formik.touched.fuel_type_name && formik.errors.fuel_type_name}
      />

            {/* icon Upload */}
                            <Box mt={2}>
                                       <Button variant="outlined" component="label" fullWidth size="small">
                                         Upload Icon
                                         <input
                                           type="file"
                                           accept="image/*"
                                           hidden
                                           onChange={(event) => {
                                             const file = event.currentTarget.files[0];
                                             if (file) {
                                               formik.setFieldValue("icon", file);
                                               formik.setFieldValue("image_size", file.size.toString());
                                               formik.setFieldValue("image_path", file.name); // Simulated path
                                             }
                                           }}
                                         />
                                       </Button>
                                       {formik.touched.icon && formik.errors.icon && (
                                         <FormHelperText error>{formik.errors.icon}</FormHelperText>
                                       )}
                           
                                       {/* Preview */}
                                       {formik.values.icon && (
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
                                             Uploaded Icon Details:
                                           </Typography>
                                           <Typography variant="body2">
                                             <strong>File Name:</strong> {formik.values.icon.name}
                                           </Typography>
                                           <Typography variant="body2">
                                         <strong>Size:</strong> {formatFileSize(formik.values.image_size)}
                                       </Typography>
                                                     <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                                         <strong>Path:</strong>{" "}
                                         {formik.values.icon && typeof formik.values.icon === "object" ? (
                                           <a
                                             href={URL.createObjectURL(formik.values.icon)}
                                             target="_blank"
                                             rel="noopener noreferrer"
                                             style={{ color: "#1976d2", textDecoration: "underline" }}
                                           >
                                             {formik.values.icon.name}
                                           </a>
                                         ) : (
                                           <a
                                             href={formik.values.icon}
                                             target="_blank"
                                             rel="noopener noreferrer"
                                             style={{ color: "#1976d2", textDecoration: "underline" }}
                                           >
                                             {formik.values.icon?.split("/").pop()}
                                           </a>
                                         )}
                                       </Typography>
                                       
                                         </Box>
                                       )}
                                     </Box>
               
              <TextField
                    label="Icon Alt Text"
                    variant="outlined"
                    fullWidth
                    size="small"
                    margin="dense"
                    {...formik.getFieldProps("image_alt_text")}
                  />
            
                  <TextField
                    label="Icon Prefix Name"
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
      disabled={formik.isSubmitting}
    >
      {formik.isSubmitting ? "Adding..." : "Add Fuel Type"}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default AddFuelType;


// const AddFuelType = ({ showAddModel, setShowAddModel }) => {}
//  export default AddFuelType;