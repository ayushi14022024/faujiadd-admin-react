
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
import { useDispatch } from "react-redux";
import { editFuelTypeApi, getAllFuelTypeApi } from "../../slices/fueltypeSlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import CloseIcon from "@mui/icons-material/Close";


const EditFuelType = ({ showEditModel, setShowEditModel, selectedRow }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(showEditModel);
    const [FuelTypeId, setFuelTypeId] = useState();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [orderStatus, setOrderStatus] = useState('update');
 const [isImageUpdated, setIsImageUpdated] = useState(false);


    useEffect(() => {
        setOpen(showEditModel);
    }, [showEditModel]);




    const handleDragEnd = (result) => {
        if (!result.destination) return; // If dropped outside the list, do nothing

        setOrderStatus("reorder");


    };


    useEffect(() => {
        setOpen(showEditModel);
    }, [showEditModel]);

    useEffect(() => {
        setFuelTypeId(selectedRow?._id);
    }, [selectedRow]);

    const handleClose = () => {
        setShowEditModel(false);
        setOpen(false);
    };




    const validationSchema = Yup.object().shape({
        fuel_type_name: Yup.string().required("Fuel Type Name is required"),
   icon: Yup.mixed()
         .required("Icon is required")
         .test("fileType", "Only image files are allowed", (value) => {
           if (!value) return false;
           if (typeof value === "string") return true;
           return ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type);
         }),

    });

    const formik = useFormik({
        initialValues: {
            fuel_type_name: selectedRow.fuel_type_name || "",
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
            formData.append("fuel_type_name", values.fuel_type_name);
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

       
            dispatch(editFuelTypeApi(formData))
                .then((res) => {
                    if (res?.status == true) {
                        dispatch(getAllFuelTypeApi());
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
    Edit Fuel Type
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      {/*Fuel Type Name (Read-only) */}
      <TextField
        label="Fuel Type Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
         name="fuel_type_name"
        value={formik.values.fuel_type_name}
         onChange={formik.handleChange}
        error={formik.touched.fuel_type_name && Boolean(formik.errors.fuel_type_name)}
        helperText={formik.touched.fuel_type_name && formik.errors.fuel_type_name}
      />

 {/* Upload icon */}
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

          {formik.touched.icon && formik.errors.icon && (
            <FormHelperText error sx={{ mt: 1 }}>
              {formik.errors.icon}
            </FormHelperText>
          )}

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

export default EditFuelType;



// const EditFuelType = ({ showEditModel, setShowEditModel, selectedRow }) => {}
//  export default EditFuelType;