import React, { useEffect, useState } from "react";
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
import { useDispatch, useSelector } from "react-redux";
import { editBikeFeatureMasterApi, getAllBikeFeatureMasterApi } from "../../../slices/Bike/bikefeaturemasterSlice";
import { successNotification, errorNotification } from "../../../common/toast/toast";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import CloseIcon from "@mui/icons-material/Close";
import { getAllBikeFeatureCategoryMasterActiveApi } from "../../../slices/Bike/bikefeaturecategorymasterSlice";
import { getAllBikeInputTypeActiveApi } from "../../../slices/Bike/bikeinputtypeSlice";
const EditBikeFeatureMaster = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [BikeFeatureMasterId, setBikeFeatureMasterId] = useState();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [orderStatus, setOrderStatus] = useState('update');
 const [isImageUpdated, setIsImageUpdated] = useState(false);
  const { BikeFeatureCategoryMasterDetails = [] } = useSelector((state) => state.bikefeaturecategorymasterSlice);
  useEffect(() => {
    //   console.log("BikeFeatureCategoryMasterDetails from Redux store:", BikeFeatureCategoryMasterDetails);
  }, [BikeFeatureCategoryMasterDetails]);
  useEffect(() => {
    dispatch(getAllBikeFeatureCategoryMasterActiveApi()).then((res) => {
      // console.log("Feature Category API response:", res);
    });
  }, [dispatch]);


  const { BikeInputTypeDetails = [] } = useSelector((state) => state.bikeinputtypeSlice);
  useEffect(() => {
    console.log("BikeInputTypeDetails from Redux store:", BikeInputTypeDetails);
  }, [BikeInputTypeDetails]);
  useEffect(() => {
    dispatch(getAllBikeInputTypeActiveApi()).then((res) => {
      console.log("Bike Input Type API response:", res);
    });
  }, [dispatch]);


  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);




  useEffect(() => {
    setOpen(showEditModel);
  }, [showEditModel]);

  useEffect(() => {
    setBikeFeatureMasterId(selectedRow?._id);
    console.log(selectedRow);

  }, [selectedRow]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };



  const validationSchema = Yup.object().shape({
     order: Yup.string().required("Order is required"),
    feature_name: Yup.string().required("Feature Name is required"),
       add_to_comparision: Yup.string().required("Add Comparision is required"),
         add_to_specs: Yup.string().required("Add Specs is required"),
    // unit_type: Yup.string().required("Unit Type is required"),
    // unit_text: Yup.string().required("Unit Text is required"),
    assign_to: Yup.string().required("Assign To is required"),
    feature_category_id: Yup.string().required("Feature Category is required"),
    input_type_id: Yup.string().required("Input Type is required"),
    feature_description: Yup.string().required("Feature Description is required"),
  // icon: Yup.mixed()
  //     .required("Icon is required")
  //     .test("fileType", "Only image files are allowed", (value) => {
  //       if (!value) return false;
  //       if (typeof value === "string") return true;
  //       return ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type);
  //     }),

  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
            order: selectedRow?.order || "",
      feature_name: selectedRow?.feature_name || "",
       add_to_comparision: selectedRow?.add_to_comparision || "",
              add_to_specs: selectedRow?.add_to_specs || "",
      assign_to: selectedRow?.assign_to || "",
      unit_type: selectedRow?.unit_type || "",
      unit_text: selectedRow?.unit_text || "",
      feature_category_id: selectedRow?.feature_category_id?._id || "",
      input_type_id: selectedRow?.input_type_id?._id || "",
      feature_description: selectedRow?.feature_description || "",
  icon: selectedRow?.icon || "",
     image_alt_text: selectedRow?.image_alt_text || "",
      image_prefix: selectedRow?.image_prefix || "",
         image_size: selectedRow?.image_size || "",
      image_path: selectedRow?.image_path || "",
    },
    validationSchema,
    onSubmit: (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
        formData.append("order", values.order);
      formData.append("unit_type", values.unit_type);
      formData.append("unit_text", values.unit_text);
         formData.append("add_to_comparision", values.add_to_comparision);
               formData.append("add_to_specs", values.add_to_specs);
      formData.append("feature_name", values.feature_name);
      formData.append("assign_to", values.assign_to);
      formData.append("feature_category_id", values.feature_category_id);
      formData.append("input_type_id", values.input_type_id);
      formData.append("feature_description", values.feature_description);
     formData.append("image_alt_text", values.image_alt_text);
      formData.append("image_prefix", values.image_prefix);
      formData.append("icon", values.icon);

         const imageSizeInKB = isImageUpdated
        ? (parseInt(values.image_size, 10) / 1024).toFixed(2)
        : values.image_size;

      const imagePath = isImageUpdated
        ? values.icon.name
        : values.image_path;

      formData.append("image_size", imageSizeInKB);
      formData.append("image_path", imagePath);

for (let [key, value] of formData.entries()) {
  console.log(key, value);
}

      dispatch(editBikeFeatureMasterApi(formData))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllBikeFeatureMasterApi());
            successNotification(res?.message);
            handleClose();
          } else {
            errorNotification(res?.message);
          }
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    },
  });

   const getAccurateSize = (value) => {
    if (!value) return "N/A";
    if (typeof value === "object" && value.size) {
      return (value.size / 1024).toFixed(2) + " KB";
    }

    const size = parseFloat(value);
    return size < 100 ? `${size} KB` : (size / 1024).toFixed(2) + " KB";
  };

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
        Edit Feature
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* Feature Name (Read-only) */}
          <TextField
            label="Feature Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            value={formik.values.feature_name}
            InputProps={{ readOnly: true }}
            error={formik.touched.feature_name && Boolean(formik.errors.feature_name)}
            helperText={formik.touched.feature_name && formik.errors.feature_name}
          />

          {/* Feature Category */}
          <TextField
            select
            label="Feature Category"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="feature_category_id"
            value={formik.values.feature_category_id}
            onChange={(e) => formik.setFieldValue("feature_category_id", e.target.value)}
            error={formik.touched.feature_category_id && Boolean(formik.errors.feature_category_id)}
            helperText={formik.touched.feature_category_id && formik.errors.feature_category_id}
          >
            {BikeFeatureCategoryMasterDetails.map((Bikefeaturecategory) => (
              <MenuItem key={Bikefeaturecategory._id} value={Bikefeaturecategory._id}>
                {Bikefeaturecategory.feature_category_name}
              </MenuItem>
            ))}
          </TextField>

  {/* Upload Button */}
          <Button
            variant="outlined"
            component="label"
            sx={{ mt: 2, textTransform: "none" }}
            size="small"
          >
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
                  formik.setFieldValue("image_path", file.name);
                  setIsImageUpdated(true);
                }
              }}
            />
          </Button>

          {/* {formik.touched.icon && formik.errors.icon && (
            <FormHelperText error sx={{ mt: 1 }}>
              {formik.errors.icon}
            </FormHelperText>
          )} */}

          {/* Image Preview */}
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
                <strong>File Name:</strong>{" "}
                {typeof formik.values.icon === "string"
                  ? formik.values.icon.split("/").pop()
                  : formik.values.icon.name}
              </Typography>

              <Typography variant="body2">
                <strong>Size:</strong> {getAccurateSize(formik.values.image_size)}
              </Typography>

              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                <strong>Path:</strong>{" "}
                <a
                  href={
                    isImageUpdated
                      ? URL.createObjectURL(formik.values.icon)
                      : formik.values.icon
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#1976d2", textDecoration: "underline" }}
                >
                  {isImageUpdated
                    ? formik.values.icon.name
                    : formik.values.image_path}
                </a>
              </Typography>
            </Box>
          )}

          {/* Alt Text and Prefix */}
          <TextField
            label="Icon Alt Text"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="image_alt_text"
            value={formik.values.image_alt_text}
            onChange={formik.handleChange}
          />

          <TextField
            label="Icon Prefix Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="image_prefix"
            value={formik.values.image_prefix}
            onChange={formik.handleChange}
          />




          <TextField
            select
            label="Input Type Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="input_type_id"
            value={formik.values.input_type_id}
            onChange={(e) => formik.setFieldValue("input_type_id", e.target.value)}
            error={formik.touched.input_type_id && Boolean(formik.errors.input_type_id)}
            helperText={formik.touched.input_type_id && formik.errors.input_type_id}
          >
            {BikeInputTypeDetails.map((inputtype) => (
              <MenuItem key={inputtype._id} value={inputtype._id}>
                {inputtype.input_type_name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Unit Type"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            name="unit_type"
            value={formik.values.unit_type}
            onChange={(e) =>
              formik.setFieldValue("unit_type", e.target.value)
            }
            // error={
            //   formik.touched.unit_type && Boolean(formik.errors.unit_type)
            // }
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
            minRows={2}
            name="unit_text"
            value={formik.values.unit_text}
            onChange={formik.handleChange}
            // error={formik.touched.unit_text && Boolean(formik.errors.unit_text)}
            // helperText={formik.touched.unit_text && formik.errors.unit_text}
          />


          {/* Feature Description */}
          <TextField
            label="Feature Description"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            multiline
            minRows={2}
            name="feature_description"
            value={formik.values.feature_description}
            onChange={formik.handleChange}
            error={formik.touched.feature_description && Boolean(formik.errors.feature_description)}
            helperText={formik.touched.feature_description && formik.errors.feature_description}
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
            onChange={(e) => formik.setFieldValue("assign_to", e.target.value)}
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
            onChange={(e) => formik.setFieldValue("add_to_comparision", e.target.value)}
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
            onChange={(e) => formik.setFieldValue("add_to_specs", e.target.value)}
            error={formik.touched.add_to_specs && Boolean(formik.errors.add_to_specs)}
            helperText={formik.touched.add_to_specs && formik.errors.add_to_specs}
          >
         <MenuItem value="Yes">Yes</MenuItem>
         <MenuItem value="No">No</MenuItem>
          </TextField>    

              <TextField 
               name="order" 
               label="Order" 
               type="number" 
               fullWidth size="small" 
               margin="dense" 
               value={formik.values.order} 
               onChange={formik.handleChange}          
               error={formik.touched.order && Boolean(formik.errors.order)}
               helperText={formik.touched.order && formik.errors.order} />
               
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

export default EditBikeFeatureMaster;

// const EditBikeFeatureMaster = ({ showEditModel, setShowEditModel, selectedRow }) => {}
//  export default EditBikeFeatureMaster;