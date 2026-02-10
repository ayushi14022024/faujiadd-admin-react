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
import { modelHeader } from "../../common/styles/styles";
import { useDispatch, useSelector } from "react-redux";
import { addEntitlementApi, getAllEntitlementApi } from "../../slices/entitlementSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { getAllUserCategoryActiveApi } from "../../slices/usercategorySlice";

const AddEntitlement = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);
const { UserCategoryDetails = [] } = useSelector(
    (state) => state.usercategorySlice
  );

 useEffect(() => {
    dispatch(getAllUserCategoryActiveApi());   
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(!open);
    setOpen(!open);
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
      user_category_id: "",
    price_label:'',
    sign:'',
    amount: '',
   
  },
  validationSchema,
  onSubmit: async (values) => {
    setIsLoading(true);
    const formData = new FormData();
      formData.append("user_category_id", values.user_category_id);
       formData.append("price_label", values.price_label);
          formData.append("sign", values.sign);
    formData.append("amount", values.amount);
  
    try {
      const res = await dispatch(addEntitlementApi(formData));
      if (res?.status === true) {
        dispatch(getAllEntitlementApi());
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
    Add Entitlement
  </DialogTitle>

  <DialogContent sx={{ px: 3, mt:3}}>
    <form onSubmit={formik.handleSubmit}>
        <TextField
          select
          label="Price Label"
          variant="outlined"
          fullWidth
          size="small"
          margin="dense"
          name="price_label"
          value={formik.values.price_label}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.price_label && Boolean(formik.errors.price_label)}
          helperText={formik.touched.price_label && formik.errors.price_label}
        >
           <MenuItem value="csd_base_price">CSD Basic Price</MenuItem>
          <MenuItem value="CSD_ex_showroom_price">CSD Ex Showroom Price</MenuItem>
            <MenuItem value="exshowroom_civil_price">Civil Ex Showroom Price</MenuItem>
          
        </TextField>  

   {/* User Category Name */}
     <TextField
            select
            label="User Category Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("user_category_id")}
            error={
              formik.touched.user_category_id &&
              Boolean(formik.errors.user_category_id)
            }
            helperText={
              formik.touched.user_category_id &&
              formik.errors.user_category_id
            }
          >
            {UserCategoryDetails.map((usercategory) => (
              <MenuItem key={usercategory._id} value={usercategory._id}>
                {usercategory.user_category_name}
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
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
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
                        fullWidth
                        size="small"
                        margin="dense"
                        {...formik.getFieldProps("amount")}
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
      {formik.isSubmitting ? "Adding..." : "Submit"}
    </Button>
  </DialogActions>
</Dialog>

  );
};

export default AddEntitlement;

