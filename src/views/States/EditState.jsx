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
import { editStateApi, getAllStateApi } from "../../slices/stateSlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import CloseIcon from "@mui/icons-material/Close";


const EditState = ({ showEditModel, setShowEditModel, selectedRow }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(showEditModel);
    const [stateId, setStateId] = useState();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [orderStatus, setOrderStatus] = useState('update');
const indianStates = [
  { name: "Andaman and Nicobar Islands", code: "AN" },
  { name: "Andhra Pradesh", code: "AP" },
  { name: "Arunachal Pradesh", code: "AR" },
  { name: "Assam", code: "AS" },
  { name: "Bihar", code: "BR" },
  { name: "Chandigarh", code: "CH" },
  { name: "Chhattisgarh", code: "CG" },
  { name: "Dadra and Nagar Haveli and Daman and Diu", code: "DN" },
  { name: "Delhi", code: "DL" },
  { name: "Goa", code: "GA" },
  { name: "Gujarat", code: "GJ" },
  { name: "Haryana", code: "HR" },
  { name: "Himachal Pradesh", code: "HP" },
  { name: "Jammu and Kashmir", code: "JK" },
  { name: "Jharkhand", code: "JH" },
  { name: "Karnataka", code: "KA" },
  { name: "Kerala", code: "KL" },
  { name: "Ladakh", code: "LA" },
  { name: "Lakshadweep", code: "LD" },
  { name: "Madhya Pradesh", code: "MP" },
  { name: "Maharashtra", code: "MH" },
  { name: "Manipur", code: "MN" },
  { name: "Meghalaya", code: "ML" },
  { name: "Mizoram", code: "MZ" },
  { name: "Nagaland", code: "NL" },
  { name: "Odisha", code: "OD" },
  { name: "Puducherry", code: "PY" },
  { name: "Punjab", code: "PB" },
  { name: "Rajasthan", code: "RJ" },
  { name: "Sikkim", code: "SK" },
  { name: "Tamil Nadu", code: "TN" },
  { name: "Telangana", code: "TS" },
  { name: "Tripura", code: "TR" },
  { name: "Uttar Pradesh", code: "UP" },
  { name: "Uttarakhand", code: "UK" },
  { name: "West Bengal", code: "WB" },
];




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
        setStateId(selectedRow?._id);
    }, [selectedRow]);

    const handleClose = () => {
        setShowEditModel(false);
        setOpen(false);
    };




    const validationSchema = Yup.object().shape({
        state_name: Yup.string().required("State Name is required"),
        state_code: Yup.string().required("State Code is required"),
      

    });

    const formik = useFormik({
        initialValues: {
            state_name: selectedRow.state_name || "",
            state_code: selectedRow.state_code || "",
        

        },
        validationSchema,
        onSubmit: (values) => {

            setIsSubmitting(true);
            const formData = new FormData();
            formData.append("_id", selectedRow._id);
            formData.append("state_name", values.state_name);
            formData.append("state_code", values.state_code);
          

       
            dispatch(editStateApi(formData))
                .then((res) => {
                    if (res?.status == true) {
                        dispatch(getAllStateApi());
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
    Edit State
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
      {/* State Name Dropdown */}
      <FormControl
        fullWidth
        size="small"
        margin="dense"
        error={formik.touched.state_name && Boolean(formik.errors.state_name)}
      >
        <InputLabel id="state-name-label">State Name</InputLabel>
        <Select
          labelId="state-name-label"
          id="state_name"
          name="state_name"
          label="State Name"
          value={formik.values.state_name}
          onChange={(e) => {
            const selected = indianStates.find((s) => s.name === e.target.value);
            formik.setFieldValue("state_name", selected?.name || "");
            formik.setFieldValue("state_code", selected?.code || "");
          }}
          onBlur={formik.handleBlur}
        >
          {indianStates.map((state) => (
            <MenuItem key={state.code} value={state.name}>
              {state.name}
            </MenuItem>
          ))}
        </Select>
        {formik.touched.state_name && formik.errors.state_name && (
          <FormHelperText>{formik.errors.state_name}</FormHelperText>
        )}
      </FormControl>

      {/* State Code (Read-only) */}
      <TextField
        label="State Code"
        variant="outlined"
        fullWidth
        size="small"
        margin="dense"
        value={formik.values.state_code}
        InputProps={{ readOnly: true }}
        error={formik.touched.state_code && Boolean(formik.errors.state_code)}
        helperText={formik.touched.state_code && formik.errors.state_code}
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

export default EditState;