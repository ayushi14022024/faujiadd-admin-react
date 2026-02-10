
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
import { editUserCategoryApi, getAllUserCategoryApi } from "../../slices/usercategorySlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import CloseIcon from "@mui/icons-material/Close";


const EditUserCategory = ({ showEditModel, setShowEditModel, selectedRow }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(showEditModel);
    const [UserCategoryId, setUserCategoryId] = useState();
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
        setUserCategoryId(selectedRow?._id);
    }, [selectedRow]);

    const handleClose = () => {
        setShowEditModel(false);
        setOpen(false);
    };




    const validationSchema = Yup.object().shape({
        user_category_name: Yup.string().required("User Category Name is required"),
   

    });

    const formik = useFormik({
        initialValues: {
            user_category_name: selectedRow.user_category_name || "",
           

        },
        validationSchema,
        onSubmit: (values) => {

            setIsSubmitting(true);
            const formData = new FormData();
            formData.append("_id", selectedRow._id);
            formData.append("user_category_name", values.user_category_name);
          
       
            dispatch(editUserCategoryApi(formData))
                .then((res) => {
                    if (res?.status == true) {
                        dispatch(getAllUserCategoryApi());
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
    Edit User Category 
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
     
      <TextField
        label="User Category Name"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
          name="user_category_name"
        value={formik.values.user_category_name}
        onChange={formik.handleChange}
        error={formik.touched.user_category_name && Boolean(formik.errors.user_category_name)}
        helperText={formik.touched.user_category_name && formik.errors.user_category_name}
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

export default EditUserCategory;



// const EditUserCategory = ({ showEditModel, setShowEditModel, selectedRow }) => {}
//  export default EditUserCategory;