import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  FormHelperText,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  addBikeVarientApi,
  getAllBikeVarientApi,
} from "../../../slices/Bike/bikevarientSlice";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";
import {getAllBikeMasterBrandIDApi} from "../../../slices/Bike/bikemasterSlice";
import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";

const AddBikeVarient = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
   const [BikeList, setBikeList] = useState([]);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);

  const { BikeBrandDetails = [] } = useSelector((state) => state.bikebrandSlice);
  useEffect(() => {
    dispatch(getAllBikeBrandActiveApi()).then((res) => {
      console.log("Bike Brand API response:", res);
    });
  }, [dispatch]);


  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
      brand_id: Yup.string().required("Brand Name is required"),
    vehicle_id: Yup.string().required("Model Name is required"),
    CSD_toggle: Yup.string().required("CSD is required"),
    index_number: Yup.string().required("Index Number must be a number"),
    variant_name: Yup.string().required("Variant Name is required"),
  
  });

  const formik = useFormik({
    initialValues: {
        brand_id: "",
      vehicle_id: "",
       CSD_toggle: "",
        index_number: "",
      // icon: null,
      variant_name: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
       formData.append("brand_id", values.brand_id);
      formData.append("vehicle_id", values.vehicle_id);
       formData.append("CSD_toggle", values.CSD_toggle);
        formData.append("index_number", values.index_number);
      formData.append("variant_name", values.variant_name);
      // formData.append("icon", values.icon);
      for (let [key, value] of formData.entries()) {
  console.log(key, value);
}


      try {
        const res = await dispatch(addBikeVarientApi(formData));
        if (res?.status === true) {
          dispatch(getAllBikeVarientApi());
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

 useEffect(() => {
  if (formik.values.brand_id) {
    formik.setFieldValue("vehicle_id", "");
    dispatch(getAllBikeMasterBrandIDApi(formik.values.brand_id)).then((res) => {
      console.log("Bike API response:", res);
      if (res && Array.isArray(res)) {
        setBikeList(res);
      }
    });
  } else {
    setBikeList([]);
    formik.setFieldValue("vehicle_id", "");
  }
}, [formik.values.brand_id, dispatch]);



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
        Add Variant
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>



          {/* Brand Dropdown */}
          <TextField
            select
            label="Brand Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("brand_id")}
            error={
              formik.touched.brand_id && Boolean(formik.errors.brand_id)
            }
            helperText={
              formik.touched.brand_id && formik.errors.brand_id
            }
          >
            {BikeBrandDetails.map((Bike) => (
              <MenuItem key={Bike._id} value={Bike._id}>
                {Bike.brand_name}
              </MenuItem>
            ))}
          </TextField>

      <FormControl fullWidth size="small" margin="dense">
              <InputLabel id="model-label"> Model</InputLabel>
              <Select
                labelId="model-label"
                label=" Model"
                value={formik.values.vehicle_id}
                onChange={(e) =>
                  formik.setFieldValue("vehicle_id", e.target.value)
                }
                error={
                  formik.touched.vehicle_id &&
                  Boolean(formik.errors.vehicle_id)
                }
              >
                {BikeList.map((m) => (
                  <MenuItem key={m._id} value={m._id}>
                    {m.vehicle_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.vehicle_id  &&
                formik.errors.vehicle_id  && (
                  <FormHelperText error>
                    {formik.errors.vehicle_id}
                  </FormHelperText>
                )}
            </FormControl>


   
  {/* index_number */}
          <TextField
                    label="Index Number"
                    variant="outlined"
                    fullWidth
                    size="small"
                    margin="dense"
                    {...formik.getFieldProps("index_number")}
                    error={formik.touched.index_number && Boolean(formik.errors.index_number)}
                    helperText={formik.touched.index_number && formik.errors.index_number}
                  />

          {/* Variant Name */}
          <TextField
            label="Variant Name"
            variant="outlined"
            fullWidth
            size="small"
            margin="dense"
            {...formik.getFieldProps("variant_name")}
            error={
              formik.touched.variant_name &&
              Boolean(formik.errors.variant_name)
            }
            helperText={
              formik.touched.variant_name && formik.errors.variant_name
            }
          />

       {/* CSD*/}
<TextField
  select
  label="CSD"
  variant="outlined"
  fullWidth
  size="small"
  margin="dense"
  name="CSD_toggle"
  value={formik.values.CSD_toggle}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  error={formik.touched.CSD_toggle && Boolean(formik.errors.CSD_toggle)}
  helperText={formik.touched.CSD_toggle && formik.errors.CSD_toggle}
>
  <MenuItem value="Yes">Yes</MenuItem>
  <MenuItem value="No">No</MenuItem>
</TextField>    



          
          {/* Icon Upload */}
          {/* <Button variant="outlined" component="label" sx={{ mt: 2 }}>
            Upload Icon
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(event) =>
                formik.setFieldValue("icon", event.currentTarget.files[0])
              }
            />
          </Button>

          {formik.touched.icon && formik.errors.icon && (
            <FormHelperText error sx={{ mt: 1 }}>
              {formik.errors.icon}
            </FormHelperText>
          )}

          {formik.values.icon && (
            <Typography variant="body2" sx={{ mt: 1 }}>
              Selected: {formik.values.icon.name}
            </Typography>
          )} */}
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
          disabled={isLoading}
        >
          {isLoading ? "Adding..." : "Add Variant"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddBikeVarient;
