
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
import { editVehicleSittingApi, getAllVehicleSittingApi } from "../../slices/vehiclesittingSlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import CloseIcon from "@mui/icons-material/Close";


const EditVehicleSitting = ({ showEditModel, setShowEditModel, selectedRow }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(showEditModel);
    const [VehicleSittingId, setVehicleSittingId] = useState();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [orderStatus, setOrderStatus] = useState('update');



    useEffect(() => {
        setOpen(showEditModel);
    }, [showEditModel]);





    useEffect(() => {
        setOpen(showEditModel);
    }, [showEditModel]);

    useEffect(() => {
        setVehicleSittingId(selectedRow?._id);
    }, [selectedRow]);

    const handleClose = () => {
        setShowEditModel(false);
        setOpen(false);
    };




    const validationSchema = Yup.object().shape({
        seat_number: Yup.number()
                    .required("Index Number is required")
                    .min(0, "Must be non-negative"),
   

    });

    const formik = useFormik({
        initialValues: {
            seat_number: selectedRow.seat_number || 0,
           

        },
        validationSchema,
        onSubmit: (values) => {

            setIsSubmitting(true);
            const formData = new FormData();
            formData.append("_id", selectedRow._id);
            formData.append("seat_number", values.seat_number);
          
       
            dispatch(editVehicleSittingApi(formData))
                .then((res) => {
                    if (res?.status == true) {
                        dispatch(getAllVehicleSittingApi());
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
    Edit Vehicle Sitting Capacity
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
 
  
             <TextField
                        label="Seat"
                        type="number"
                        inputProps={{ min: 0 }}
                        fullWidth
                        size="small"
                        margin="dense"
                        name="seat_number"
                        value={formik.values.seat_number}
                        onChange={formik.handleChange}
                        error={formik.touched.seat_number && Boolean(formik.errors.seat_number)}
                        helperText={formik.touched.seat_number && formik.errors.seat_number}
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

export default EditVehicleSitting;



// const EditVehicleSitting = ({ showEditModel, setShowEditModel, selectedRow }) => {}
//  export default EditVehicleSitting;