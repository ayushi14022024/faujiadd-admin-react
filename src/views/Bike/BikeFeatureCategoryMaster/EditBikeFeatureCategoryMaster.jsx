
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
import { editBikeFeatureCategoryMasterApi, getAllBikeFeatureCategoryMasterApi } from "../../../slices/Bike/bikefeaturecategorymasterSlice";
import { successNotification, errorNotification } from "../../../common/toast/toast";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import CloseIcon from "@mui/icons-material/Close";


const EditBikeFeatureCategoryMaster = ({ showEditModel, setShowEditModel, selectedRow }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(showEditModel);
    const [BikeFeatureCategoryMasterId, setBikeFeatureCategoryMasterId] = useState();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [orderStatus, setOrderStatus] = useState('update');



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
        setBikeFeatureCategoryMasterId(selectedRow?._id);
    }, [selectedRow]);

    const handleClose = () => {
        setShowEditModel(false);
        setOpen(false);
    };




    const validationSchema = Yup.object().shape({
        feature_category_name: Yup.string().required("Fature Name is required"),
       order: Yup.string().required("Order is required"),

    });

    const formik = useFormik({
        initialValues: {
            feature_category_name: selectedRow.feature_category_name || "",
             order: selectedRow?.order || "",

        },
        validationSchema,
        onSubmit: (values) => {

            setIsSubmitting(true);
            const formData = new FormData();
            formData.append("_id", selectedRow._id);
            formData.append("feature_category_name", values.feature_category_name);
             formData.append("order", values.order);

       
            dispatch(editBikeFeatureCategoryMasterApi(formData))
                .then((res) => {
                    if (res?.status == true) {
                        dispatch(getAllBikeFeatureCategoryMasterApi());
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
    Edit Feature Category
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      {/* Feature Category Name (Read-only) */}
      <TextField
        label="Feature Category Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        value={formik.values.feature_category_name}
        name="feature_category_name"
        onChange={formik.handleChange}
        error={
          formik.touched.feature_category_name &&
          Boolean(formik.errors.feature_category_name)
        }
        helperText={
          formik.touched.feature_category_name &&
          formik.errors.feature_category_name
        }
      />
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

export default EditBikeFeatureCategoryMaster;



// const EditBikeFeatureCategoryMaster = ({ showEditModel, setShowEditModel, selectedRow }) => {}
//  export default EditBikeFeatureCategoryMaster;