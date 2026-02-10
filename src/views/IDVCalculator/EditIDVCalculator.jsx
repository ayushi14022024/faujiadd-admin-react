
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
import { editIDVCalculatorApi, getAllIDVCalculatorApi } from "../../slices/IDVCalculatorSlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import CloseIcon from "@mui/icons-material/Close";


const EditIDVCalculator = ({ showEditModel, setShowEditModel, selectedRow }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(showEditModel);
    const [IDVCalculatorId, setIDVCalculatorId] = useState();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [depreciationStatus, setDepreciationStatus] = useState('update');



    useEffect(() => {
        setOpen(showEditModel);
    }, [showEditModel]);




    const handleDragEnd = (result) => {
        if (!result.destination) return; // If dropped outside the list, do nothing

        setDepreciationStatus("redepreciation");


    };


    useEffect(() => {
        setOpen(showEditModel);
    }, [showEditModel]);

    useEffect(() => {
        setIDVCalculatorId(selectedRow?._id);
    }, [selectedRow]);

    const handleClose = () => {
        setShowEditModel(false);
        setOpen(false);
    };




    const validationSchema = Yup.object().shape({
        premium_calculated_on: Yup.string().required("Premium Calculated On is required"),
       depreciation: Yup.string().required("Depreciation is required"),

    });

    const formik = useFormik({
        initialValues: {
            premium_calculated_on: selectedRow.premium_calculated_on || "",
             depreciation: selectedRow?.depreciation || "",

        },
        validationSchema,
        onSubmit: (values) => {

            setIsSubmitting(true);
            const formData = new FormData();
            formData.append("_id", selectedRow._id);
            formData.append("premium_calculated_on", values.premium_calculated_on);
             formData.append("depreciation", values.depreciation);

       
            dispatch(editIDVCalculatorApi(formData))
                .then((res) => {
                    if (res?.status == true) {
                        dispatch(getAllIDVCalculatorApi());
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
      bdepreciationBottom: "1px solid #ddd",
    }}
  >
    Edit Premium Calculated On
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      {/* Premium Calculated On Name (Read-only) */}
       <TextField
                          select
                          label="Premium Calculated On"
                          fullWidth
                          size="small"
                           sx={{ mt:1 }}
                          {...formik.getFieldProps("premium_calculated_on")}
                          error={formik.touched.premium_calculated_on && Boolean(formik.errors.premium_calculated_on)}
                          helperText={formik.touched.premium_calculated_on && formik.errors.premium_calculated_on}
                        >
                          <MenuItem value="exshowroom_civil_price">Civil Ex Showroom Price</MenuItem>
                          {/* <MenuItem value="csd_base_price">CSD Basic Price</MenuItem> */}
                        </TextField>
     <TextField 
     name="depreciation" 
     label="Depreciation" 
     type="number" 
     fullWidth size="small" 
     margin="dense" 
     value={formik.values.depreciation} 
     onChange={formik.handleChange}          
     error={formik.touched.depreciation && Boolean(formik.errors.depreciation)}
     helperText={formik.touched.depreciation && formik.errors.depreciation} />
   
    </form>
  </DialogContent>

  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button
      onClick={handleClose}
      variant="outlined"
      size="small"
      disabled={isSubmitting}
      sx={{ color: "#002F5F", bdepreciationColor: "#002F5F" }}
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

export default EditIDVCalculator;



// const EditIDVCalculator = ({ showEditModel, setShowEditModel, selectedRow }) => {}
//  export default EditIDVCalculator;