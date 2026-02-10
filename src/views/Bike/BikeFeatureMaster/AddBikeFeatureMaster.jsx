
import React, {  useEffect, useState } from "react";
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
import { modelHeader } from "../../../common/styles/styles";
import { useDispatch ,useSelector } from "react-redux";
import { addBikeFeatureMasterApi, getAllBikeFeatureMasterApi } from "../../../slices/Bike/bikefeaturemasterSlice";
import {getAllBikeFeatureCategoryMasterActiveApi} from "../../../slices/Bike/bikefeaturecategorymasterSlice";
import {getAllBikeInputTypeActiveApi} from "../../../slices/Bike/bikeinputtypeSlice";
import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";


const AddBikeFeatureMaster = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);



  const handleClose = () => {
    setShowAddModel(!open);
    setOpen(!open);
  };


const {  BikeFeatureCategoryMasterDetails = [] } = useSelector((state) => state.bikefeaturecategorymasterSlice);
  useEffect(() => {
  console.log("BikeFeatureCategoryMasterDetails from Redux store:", BikeFeatureCategoryMasterDetails);
   }, [BikeFeatureCategoryMasterDetails]);
  useEffect(() => {
  dispatch(getAllBikeFeatureCategoryMasterActiveApi()).then((res) => {
    console.log("Feature Category API response:", res);
  });
  }, [dispatch]);


const {  BikeInputTypeDetails = [] } = useSelector((state) => state.bikeinputtypeSlice);
  useEffect(() => {
  console.log("BikeInputTypeDetails from Redux store:", BikeInputTypeDetails);
   }, [BikeInputTypeDetails]);
  useEffect(() => {
  dispatch(getAllBikeInputTypeActiveApi()).then((res) => {
    console.log("Bike Input Type API response:", res);
  });
  }, [dispatch]);




  const validationSchema = Yup.object().shape({
    feature_name: Yup.string().required("Feature Name is required"),
     add_to_comparision: Yup.string().required("Add Comparision is required"),
     add_to_specs: Yup.string().required("Add Specs is required"),
    // unit_type: Yup.string().required("Unit Type is required"),
    // unit_text: Yup.string().required("Unit Text is required"),
       assign_to: Yup.string().required("Assign To is required"),
    feature_category_id: Yup.string().required("Feature Category Name is required"),
    input_type_id: Yup.string().required("Input Type Name is required"),
   feature_description: Yup.string().required("Feature Description is required"),
    order: Yup.string().required("Order is required"),
      // icon: Yup.mixed()
      //         .required("Icon is required")
      //         .test("fileType", "Only image files are allowed", (value) =>
      //           value &&
      //           ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type)
      //         ), 

  });

 const formik = useFormik({
  initialValues: {
       order: "",
    feature_name: "",
    add_to_comparision:"",
      add_to_specs:"",
    unit_type: "",
    unit_text: "",
      assign_to: "",
           icon: null,
            image_alt_text:"",
      image_prefix:'',
        image_size: "",
      image_path: "",
    feature_category_id: "",
    input_type_id: "",
    feature_description: "",
  },
  validationSchema,
  onSubmit: async (values) => {
    setIsLoading(true);
    const formData = new FormData();
         formData.append("order", values.order);
    formData.append("feature_name", values.feature_name);
    formData.append("add_to_comparision", values.add_to_comparision);
      formData.append("add_to_specs", values.add_to_specs);
       formData.append("icon", values.icon);
          formData.append("image_alt_text", values.image_alt_text);
        formData.append("image_prefix", values.image_prefix);
            const sizeInKB = (parseInt(values.image_size, 10) / 1024).toFixed(2);
        formData.append("image_size", sizeInKB);
    formData.append("unit_type", values.unit_type);
    formData.append("unit_text", values.unit_text);
       formData.append("assign_to", values.assign_to);
    formData.append("feature_category_id", values.feature_category_id);
     formData.append("input_type_id", values.input_type_id);
  formData.append("feature_description", values.feature_description);
    try {
      const res = await dispatch(addBikeFeatureMasterApi(formData));
      if (res?.status === true) {
        dispatch(getAllBikeFeatureMasterApi());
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
    Add Feature
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      {/* Feature Name */}
      <TextField
        label="Feature Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("feature_name")}
        error={
          formik.touched.feature_name &&
          Boolean(formik.errors.feature_name)
        }
        helperText={
          formik.touched.feature_name &&
          formik.errors.feature_name
        }
      />

      {/* Feature Category */}
      <TextField
        select
        label="Feature Category Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("feature_category_id")}
        error={
          formik.touched.feature_category_id &&
          Boolean(formik.errors.feature_category_id)
        }
        helperText={
          formik.touched.feature_category_id &&
          formik.errors.feature_category_id
        }
      >
        {BikeFeatureCategoryMasterDetails.map((Bikefeaturecategory) => (
          <MenuItem key={Bikefeaturecategory._id} value={Bikefeaturecategory._id}>
            {Bikefeaturecategory.feature_category_name}
          </MenuItem>
        ))}
      </TextField>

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
                           {/* {formik.touched.icon && formik.errors.icon && (
                             <FormHelperText error>{formik.errors.icon}</FormHelperText>
                           )}
                */}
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




  <TextField
            select
            label="Unit Type"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="unit_type"
            value={formik.values.unit_type}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            // error={formik.touched.unit_type && Boolean(formik.errors.unit_type)}
            // helperText={formik.touched.unit_type && formik.errors.unit_type}
          >
            <MenuItem value="Prefix">Prefix</MenuItem>
            <MenuItem value="Suffix">Suffix</MenuItem>
          </TextField>

 <TextField
        label="Unit Text"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        multiline
        {...formik.getFieldProps("unit_text")}
        // error={
        //   formik.touched.unit_text &&
        //   Boolean(formik.errors.unit_text)
        // }
        // helperText={
        //   formik.touched.unit_text &&
        //   formik.errors.unit_text
        // }
      /> 

  <TextField
        select
        label="Input Type Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        {...formik.getFieldProps("input_type_id")}
        error={
          formik.touched.input_type_id &&
          Boolean(formik.errors.input_type_id)
        }
        helperText={
          formik.touched.input_type_id &&
          formik.errors.input_type_id
        }
      >
        {BikeInputTypeDetails.map((inputtype) => (
          <MenuItem key={inputtype._id} value={inputtype._id}>
            {inputtype.input_type_name}
          </MenuItem>
        ))}
      </TextField>


      {/* Feature Description */}
      <TextField
        label="Feature Description"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        multiline
  minRows={3}
  maxRows={10}
        {...formik.getFieldProps("feature_description")}
        error={
          formik.touched.feature_description &&
          Boolean(formik.errors.feature_description)
        }
        helperText={
          formik.touched.feature_description &&
          formik.errors.feature_description
        }
      />


      <TextField
  select
  label="Assign To"
  variant="outlined"
  fullWidth
  size="small"
  margin="dense"
  name="assign_to"
  value={formik.values.assign_to}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  error={formik.touched.assign_to && Boolean(formik.errors.assign_to)}
  helperText={formik.touched.assign_to && formik.errors.assign_to}
>
  <MenuItem value="Model">Model</MenuItem>
   <MenuItem value="Variant">Variant</MenuItem>
</TextField>

<TextField
  select
  label="Add To Comparison"
  variant="outlined"
  fullWidth
  size="small"
  margin="dense"
  name="add_to_comparision"
  value={formik.values.add_to_comparision}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  error={formik.touched.add_to_comparision && Boolean(formik.errors.add_to_comparision)}
  helperText={formik.touched.add_to_comparision && formik.errors.add_to_comparision}
>
  <MenuItem value="Yes">Yes</MenuItem>
  <MenuItem value="No">No</MenuItem>
</TextField> 

<TextField
  select
  label="Add To Specs"
  variant="outlined"
  fullWidth
  size="small"
  margin="dense"
  name="add_to_specs"
  value={formik.values.add_to_specs}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  error={formik.touched.add_to_specs && Boolean(formik.errors.add_to_specs)}
  helperText={formik.touched.add_to_specs && formik.errors.add_to_specs}
>
  <MenuItem value="Yes">Yes</MenuItem>
  <MenuItem value="No">No</MenuItem>
</TextField> 

           <TextField
                                  label="Order"
                                  variant="outlined"
                                  fullWidth
                                  size="small"
                                  margin="dense"
                                  type="number"
                                  {...formik.getFieldProps("order")}
                                  error={formik.touched.order && Boolean(formik.errors.order)}
                                  helperText={formik.touched.order && formik.errors.order}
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
      {formik.isSubmitting ? "Adding..." : "Add Feature "}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default AddBikeFeatureMaster;



// const AddBikeFeatureMaster = ({ showAddModel, setShowAddModel }) => {}
//  export default AddBikeFeatureMaster;