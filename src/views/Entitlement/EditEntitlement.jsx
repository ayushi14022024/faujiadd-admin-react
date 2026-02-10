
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
import { editEntitlementApi, getAllEntitlementApi } from "../../slices/entitlementSlice";
import { successNotification, errorNotification } from "../../common/toast/toast";
import { getAllUserCategoryActiveApi } from "../../slices/usercategorySlice";
const EditEntitlement = ({ showEditModel, setShowEditModel, selectedRow }) => {
    const dispatch = useDispatch();
    const [open, setOpen] = useState(showEditModel);
    const [EntitlementId, setEntitlementId] = useState();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [orderStatus, setOrderStatus] = useState('update');


    useEffect(() => {
        setOpen(showEditModel);
    }, [showEditModel]);

    useEffect(() => {
        setEntitlementId(selectedRow?._id);
    }, [selectedRow]);

      const { UserCategoryDetails = [] } = useSelector(
    (state) => state.usercategorySlice
  );
  useEffect(() => {
       dispatch(getAllUserCategoryActiveApi());
     }, [dispatch]);


    const handleClose = () => {
        setShowEditModel(false);
        setOpen(false);
    };




    const validationSchema = Yup.object().shape({
            user_category_id: Yup.string().required("User Category Name is required"),
     price_label: Yup.string().required("Price Label is required"),
         sign: Yup.string().required("Sign is required"),
       amount: Yup.number()
                 .typeError("Amount must be a number")
                 .required("Amount is required"),
   

    });

    const formik = useFormik({
        initialValues: {
              user_category_id: selectedRow?.user_category_id._id || "",
            amount: selectedRow.amount || 0,
            price_label: selectedRow?.price_label || "",
                    sign: selectedRow?.sign || "",

        },
        validationSchema,
        onSubmit: (values) => {

            setIsSubmitting(true);
            const formData = new FormData();
            console.log(selectedRow._id);
            
            formData.append("_id", selectedRow._id);
                  formData.append("user_category_id", values.user_category_id);
              formData.append("price_label", values.price_label);
          formData.append("sign", values.sign);
    formData.append("amount", values.amount);
          
       
            dispatch(editEntitlementApi(formData))
                .then((res) => {
                    if (res?.status == true) {
                        dispatch(getAllEntitlementApi());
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
    Edit Entitlement 
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
 
  
            <TextField
              select
              label="Price Lable"
              variant="outlined"
              fullWidth
              size="small"
              margin="dense"
              name="price_label"
              value={formik.values.price_label}
              onChange={(e) => formik.setFieldValue("price_label", e.target.value)}
              error={formik.touched.price_label && Boolean(formik.errors.price_label)}
              helperText={formik.touched.price_label && formik.errors.price_label}
            >
                <MenuItem value="csd_base_price">CSD Basic Price</MenuItem>
                       <MenuItem value="CSD_ex_showroom_price">CSD Ex Showroom Price</MenuItem>
                         <MenuItem value="exshowroom_civil_price">Civil Ex Showroom Price</MenuItem>
            </TextField>
            
                     
                   
                      <TextField
                        select
                       label="User Category Name"
                        fullWidth
                        size="small"
                        margin="dense"
                        name="user_category_id"
                        value={formik.values.user_category_id}
                        onChange={(e) => formik.setFieldValue("user_category_id", e.target.value)}
                        error={formik.touched.user_category_id && Boolean(formik.errors.user_category_id)}
                        helperText={formik.touched.user_category_id && formik.errors.user_category_id}
                      >
                        {UserCategoryDetails.map((c) => (
                          <MenuItem key={c._id} value={c._id}>
                            {c.user_category_name}
                          </MenuItem>
                        ))}
                      </TextField>
                      
                      <TextField
                        select
                        label="Sign"
                        variant="outlined"
                        fullWidth
                        size="small"
                        margin="dense"
                        name="sign"
                        value={formik.values.sign}
                        onChange={(e) => formik.setFieldValue("sign", e.target.value)}
                        error={formik.touched.sign && Boolean(formik.errors.sign)}
                        helperText={formik.touched.sign && formik.errors.sign}
                      >
                       <MenuItem value="<">&lt;</MenuItem>
                       <MenuItem value=">">&gt;</MenuItem>
                       <MenuItem value="=">=</MenuItem>
                      </TextField>

             <TextField
                        label="Amount"
                        type="number"
                        inputProps={{ min: 0 }}
                        fullWidth
                        size="small"
                        margin="dense"
                        name="amount"
                        value={formik.values.amount}
                        onChange={formik.handleChange}
                        error={formik.touched.amount && Boolean(formik.errors.amount)}
                        helperText={formik.touched.amount && formik.errors.amount}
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

export default EditEntitlement;



// const EditEntitlement = ({ showEditModel, setShowEditModel, selectedRow }) => {}
//  export default EditEntitlement;