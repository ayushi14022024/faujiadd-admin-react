import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
} from "@mui/material";
import { useFormik, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  editStateRTOApi,
  getAllStateRTOApi,
} from "../../slices/stateRTOSlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";
import { getAllFuelTypeActiveApi } from "../../slices/fueltypeSlice";
import { getAllOtherChargesActiveApi } from "../../slices/otherchargesSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const EMPTY_GROUP = {
  sign1: "",
  amount1: "",
  sign2: "",
  amount2: "",
  amount: "",
};

const EditStateRTO = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cityList, setcityList] = useState([]);

  const { StateDetails = [] } = useSelector((state) => state.stateSlice);
  const { FuelTypeDetails = [] } = useSelector((state) => state.fueltypeSlice);
  const { OtherChargesDetails = [] } = useSelector((state) => state.otherchargesSlice)

  useEffect(() => {
    dispatch(getAllStateActiveApi());
    dispatch(getAllFuelTypeActiveApi());
    dispatch(getAllOtherChargesActiveApi());
  }, [dispatch]);


  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

const validationSchema = Yup.object().shape({
  state_id: Yup.string().required("State Name is required"),
  fuel_type_id: Yup.string().required("Fuel Type Name is required"),
 // ✅ other_charges validation
  other_charges: Yup.array()
    .of(
      Yup.object().shape({
        tax_id: Yup.string().required("Tax Name is required"),
        tax_amount: Yup.number()
          .typeError("Tax Amount must be a number")
          .required("Tax Amount is required"),
      })
    )
    .min(1, "At least one tax entry is required"),
  rto_tax_calculated_on: Yup.string().required(
    "RTO Tax Calculated On is required"
  ),
  price_type: Yup.string().when("rto_tax_calculated_on", {
    is: (val) => val === "Price",
    then: (schema) => schema.required("Price Type is required"),
    otherwise: (schema) => schema.notRequired().strip(),
  }),
  calculation_type:Yup.string().required("Calculation Type is required"),
  extra_surcharge: Yup.string().required("Extra Surcharge is required"),
  extra_surcharge_type: Yup.string().when("extra_surcharge", {
    is: (val) => val === "Yes",
    then: (schema) => schema.required("Extra Surcharge Type is required"),
    otherwise: (schema) => schema.notRequired().strip(),
  }),
  extra_surcharge_amount: Yup.number()
    .typeError("Extra Surcharge Amount must be a number")
    .when("extra_surcharge", {
      is: (val) => val === "Yes",
      then: (schema) => schema.required("Extra Surcharge Amount is required"),
      otherwise: (schema) => schema.notRequired().strip(),
    }),
  rebate: Yup.string().required("Rebate is required"),
  rebate_type: Yup.string().when("rebate", {
    is: (val) => val === "Yes",
    then: (schema) => schema.required("Rebate Type is required"),
    otherwise: (schema) => schema.notRequired().strip(),
  }),
  rebate_amount: Yup.number()
    .typeError("Rebate Amount must be a number")
    .when("rebate", {
      is: (val) => val === "Yes",
      then: (schema) => schema.required("Rebate Amount is required"),
      otherwise: (schema) => schema.notRequired().strip(),
    }),

  amountGroups: Yup.array()
    .of(
      Yup.object().shape({
        sign1: Yup.string().required("Sign is required"),
    amount1: Yup.number()
  .typeError("Required")
  .required("Required")
  .test(
    "is-greater-than-prev",
    function (value) {
      const { path, options } = this;
      const { rto_tax_calculated_on, amountGroups } =
        options.context || {};
      const index = this.options.index;

      // First row - no need to compare
      if (index === 0 || !amountGroups) return true;

      const prevAmount2 = amountGroups[index - 1]?.amount2;
      if (prevAmount2 === undefined || value === undefined) return true;

      // ✅ allow equal
      if (value < prevAmount2) {
        let label1 = "Amount";
        let label2 = "Amount";

        if (rto_tax_calculated_on === "Engine CC") {
          label1 = "CC";
          label2 = "CC";
        } else if (rto_tax_calculated_on === "Weight") {
          label1 = "Kg";
          label2 = "Kg";
        }

        return this.createError({
          path,
          message: `${value}${label1} must be greater than or equal to previous ${prevAmount2}${label2}`,
        });
      }

      return true;
    }
  ),

        sign2: Yup.string().required("Sign is required"),
        amount2: Yup.number().typeError("Required").required("Required"),
        amount: Yup.number().typeError("Required").required("Required"),
      })
    )
    .min(1, "At least one range is required"),


});

const formik = useFormik({
  enableReinitialize: true,
  initialValues: {
    state_id: selectedRow?.state_id?._id || "",
    fuel_type_id: selectedRow?.fuel_type_id?._id || "",
    rto_tax_calculated_on: selectedRow?.rto_tax_calculated_on || "",
    price_type: selectedRow?.price_type || "",
    calculation_type: selectedRow?.calculation_type || "",
    extra_surcharge: selectedRow?.extra_surcharge || "",
    extra_surcharge_type: selectedRow?.extra_surcharge_type || "",
    extra_surcharge_amount: selectedRow?.extra_surcharge_amount || "",
    rebate: selectedRow?.rebate || "",
    rebate_type: selectedRow?.rebate_type || "",
    rebate_amount: selectedRow?.rebate_amount || "",
    amountGroups: selectedRow?.amountGroups?.length
      ? selectedRow.amountGroups
      : [{ ...EMPTY_GROUP }],

    // ✅ other_charges -> map all taxes, pre-fill with selectedRow values
    other_charges: OtherChargesDetails.map((tax) => {
      const existing = selectedRow?.other_charges?.find(
        (oc) => oc.tax_id?._id === tax._id // check match
      );
      return {
        tax_id: tax._id,
        tax_amount: existing?.tax_amount || "",
      };
    }),
  },

  validationSchema,
  validate: (values) => {
    try {
      validationSchema.validateSync(values, {
        abortEarly: false,
        context: {
          rto_tax_calculated_on: values.rto_tax_calculated_on,
          amountGroups: values.amountGroups,
        },
      });
    } catch (err) {
      return err.inner.reduce((acc, curr) => {
        acc[curr.path] = curr.message;
        return acc;
      }, {});
    }
  },

  onSubmit: async (values) => {
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("_id", selectedRow._id);

    Object.entries(values).forEach(([key, val]) => {
      if (key === "amountGroups" && Array.isArray(val)) {
        val.forEach((item, index) => {
          Object.entries(item).forEach(([subKey, subVal]) => {
            formData.append(`amountGroups[${index}][${subKey}]`, subVal);
          });
        });
      } else if (key === "other_charges" && Array.isArray(val)) {
        val.forEach((item, index) => {
          Object.entries(item).forEach(([subKey, subVal]) => {
            formData.append(`other_charges[${index}][${subKey}]`, subVal);
          });
        });
      } else {
        formData.append(key, val || "");
      }
    });

    const res = await dispatch(editStateRTOApi(formData));
    if (res?.status === true) {
      dispatch(getAllStateRTOApi());
      successNotification(res?.message);
      handleClose();
    } else {
      errorNotification(res?.message || "Update failed");
    }
    setIsSubmitting(false);
  },
});

    const handleCalculatedOnChange = (e) => {
    const val = e.target.value;
    formik.setFieldValue("rto_tax_calculated_on", val);
    if (val !== "Price") {
      formik.setFieldValue("price_type", "");
      formik.setFieldValue("calculation_type", "");
    }
  };
const getLabel = () => {
    switch (formik.values.rto_tax_calculated_on) {
      case "Price":
        return { amount: "Amount", amount1: "Amount", amount2: "Amount" };
      case "Weight":
        return { amount: "Amount", amount1: "Kg", amount2: "Kg" };
      case "Engine CC":
        return { amount: "Amount", amount1: "CC", amount2: "CC" };
      default:
        return { amount: "Amount", amount1: "Amount", amount2: "Amount" };
    }
  };

  const labels = getLabel();

useEffect(() => {
  if (formik.values.extra_surcharge === "No") {
    formik.setFieldValue("extra_surcharge_type", "");
    formik.setFieldValue("extra_surcharge_amount", "");
  }
}, [formik.values.extra_surcharge]);

useEffect(() => {
  if (formik.values.rebate === "No") {
    formik.setFieldValue("rebate_type", "");
    formik.setFieldValue("rebate_amount", "");
  }
}, [formik.values.rebate]);

  return (
     <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
       <DialogTitle
         sx={{
           fontSize: "1.2rem",
           fontWeight: 600,
           py: 1.5,
           backgroundColor: "#f5f5f5",
           borderBottom: "1px solid #ddd",
         }}
       >
         Edit State RTO
       </DialogTitle>
 
       <DialogContent sx={{ px: 3, py: 2,mt:3 }}>
         <FormikProvider value={formik}>
           <form onSubmit={formik.handleSubmit}>
             <Box display="flex" flexDirection="column" gap={2}>
               {/* State */}
               <TextField
                 select
                 label="State Name"
                 fullWidth
                 size="small"
                 margin="dense"
                 {...formik.getFieldProps("state_id")}
                 error={formik.touched.state_id && Boolean(formik.errors.state_id)}
                 helperText={formik.touched.state_id && formik.errors.state_id}
               >
                 {StateDetails.map((State) => (
                   <MenuItem key={State._id} value={State._id}>
                     {State.state_name}
                   </MenuItem>
                 ))}
               </TextField>
 
               {/* Fuel */}
               <TextField
                 select
                 label="Fuel Type Name"
                 fullWidth
                 size="small"
                 {...formik.getFieldProps("fuel_type_id")}
                 error={formik.touched.fuel_type_id && Boolean(formik.errors.fuel_type_id)}
                 helperText={formik.touched.fuel_type_id && formik.errors.fuel_type_id}
               >
                 {FuelTypeDetails.map((fuel) => (
                   <MenuItem key={fuel._id} value={fuel._id}>
                     {fuel.fuel_type_name}
                   </MenuItem>
                 ))}
               </TextField>
 
               {/* RTO Tax Calculated On */}
                 <Box display="flex" gap={2}>
               <TextField
                 select
                 label="RTO Tax Calculated On"
                 fullWidth
                 size="small"
                 name="rto_tax_calculated_on"
                 value={formik.values.rto_tax_calculated_on}
                 onChange={handleCalculatedOnChange}
                 onBlur={formik.handleBlur}
                 error={
                   formik.touched.rto_tax_calculated_on &&
                   Boolean(formik.errors.rto_tax_calculated_on)
                 }
                 helperText={
                   formik.touched.rto_tax_calculated_on &&
                   formik.errors.rto_tax_calculated_on
                 }
               >
                 <MenuItem value="Price">Price</MenuItem>
                 <MenuItem value="Weight">Weight</MenuItem>
                 <MenuItem value="Engine CC">Engine CC</MenuItem>
               </TextField>
 
               {/* Price Section */}
               {formik.values.rto_tax_calculated_on === "Price" && (
                
                   <TextField
                     select
                     label="Price Type"
                     fullWidth
                     size="small"
                     name="price_type"
                     value={formik.values.price_type}
                     onChange={formik.handleChange}
                     onBlur={formik.handleBlur}
                     error={formik.touched.price_type && Boolean(formik.errors.price_type)}
                     helperText={formik.touched.price_type && formik.errors.price_type}
                   >
                     <MenuItem value="exshowroom_civil_price">
                       Civil Ex Showroom Price
                     </MenuItem>
                     <MenuItem value="csd_base_price">CSD Basic Price</MenuItem>
                   </TextField>
                
               )}

</Box>

    <TextField
                     select
                     label="Calculation Type"
                     fullWidth
                     size="small"
                     name="calculation_type"
                     value={formik.values.calculation_type}
                     onChange={formik.handleChange}
                     onBlur={formik.handleBlur}
                     error={
                       formik.touched.calculation_type &&
                       Boolean(formik.errors.calculation_type)
                     }
                     helperText={
                       formik.touched.calculation_type &&
                       formik.errors.calculation_type
                     }
                   >
                     <MenuItem value="Fixed Amount">Fixed Amount</MenuItem>
                     <MenuItem value="Percentage">Percentage</MenuItem>
                   </TextField>
               {/* Amount Groups */}
               <FieldArray
                 name="amountGroups"
                 render={(arrayHelpers) => (
                   <Box display="flex" flexDirection="column" gap={2}>
                     {formik.values.amountGroups.map((group, index) => (
                       <Box
                         key={index}
                         display="flex"
                         gap={2}
                         alignItems="center"
                         flexWrap="wrap"
                       >
                         {/* Sign + amount1 */}
                         <TextField
                           select
                           label="Sign"
                           size="small"
                           name={`amountGroups[${index}].sign1`}
                           value={group.sign1}
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           error={
                             formik.touched.amountGroups?.[index]?.sign1 &&
                             Boolean(formik.errors.amountGroups?.[index]?.sign1)
                           }
                           helperText={
                             formik.touched.amountGroups?.[index]?.sign1 &&
                             formik.errors.amountGroups?.[index]?.sign1
                           }
                           sx={{ width: 80 }}
                         >
                           <MenuItem value="<">&lt;</MenuItem>
                           <MenuItem value=">">&gt;</MenuItem>
                           <MenuItem value="=">=</MenuItem>
                         </TextField>
 
                         <TextField
                           label={labels.amount1}
                           type="number"
                           size="small"
                           name={`amountGroups[${index}].amount1`}
                           value={group.amount1}
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           error={
                             formik.touched.amountGroups?.[index]?.amount1 &&
                             Boolean(formik.errors.amountGroups?.[index]?.amount1)
                           }
                           helperText={
                             formik.touched.amountGroups?.[index]?.amount1 &&
                             formik.errors.amountGroups?.[index]?.amount1
                           }
                           sx={{ flex: 1 }}
                         />
 
                         {/* Sign + amount2 */}
                         <TextField
                           select
                           label="Sign"
                           size="small"
                           name={`amountGroups[${index}].sign2`}
                           value={group.sign2}
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           error={
                             formik.touched.amountGroups?.[index]?.sign2 &&
                             Boolean(formik.errors.amountGroups?.[index]?.sign2)
                           }
                           helperText={
                             formik.touched.amountGroups?.[index]?.sign2 &&
                             formik.errors.amountGroups?.[index]?.sign2
                           }
                           sx={{ width: 80 }}
                         >
                           <MenuItem value="<">&lt;</MenuItem>
                           <MenuItem value=">">&gt;</MenuItem>
                           <MenuItem value="=">=</MenuItem>
                         </TextField>
 
                         <TextField
                           label={labels.amount2}
                           type="number"
                           size="small"
                           name={`amountGroups[${index}].amount2`}
                           value={group.amount2}
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           error={
                             formik.touched.amountGroups?.[index]?.amount2 &&
                             Boolean(formik.errors.amountGroups?.[index]?.amount2)
                           }
                           helperText={
                             formik.touched.amountGroups?.[index]?.amount2 &&
                             formik.errors.amountGroups?.[index]?.amount2
                           }
                           sx={{ flex: 1 }}
                         />
 
                         <TextField
                           label={labels.amount}
                           type="number"
                           size="small"
                           name={`amountGroups[${index}].amount`}
                           value={group.amount}
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           error={
                             formik.touched.amountGroups?.[index]?.amount &&
                             Boolean(formik.errors.amountGroups?.[index]?.amount)
                           }
                           helperText={
                             formik.touched.amountGroups?.[index]?.amount &&
                             formik.errors.amountGroups?.[index]?.amount
                           }
                           sx={{ flex: 1 }}
                         />
 
                         <Button
                           type="button"
                           color="error"
                           size="small"
                           onClick={() => arrayHelpers.remove(index)}
                           disabled={formik.values.amountGroups.length === 1}
                         >
                           Remove
                         </Button>
                       </Box>
                     ))}
 
                     <Button
                       type="button"
                       variant="outlined"
                       size="small"
                       onClick={() => arrayHelpers.push({ ...EMPTY_GROUP })}
                     >
                       Add More
                     </Button>
                   </Box>
                 )}
               />
 
               {/* Extra Surcharge */}
               <TextField
                 select
                 label="Extra Surcharge"
                 fullWidth
                 size="small"
                 {...formik.getFieldProps("extra_surcharge")}
                 error={
                   formik.touched.extra_surcharge &&
                   Boolean(formik.errors.extra_surcharge)
                 }
                 helperText={formik.touched.extra_surcharge && formik.errors.extra_surcharge}
               >
                 <MenuItem value="Yes">Yes</MenuItem>
                 <MenuItem value="No">No</MenuItem>
               </TextField>
 
               {formik.values.extra_surcharge === "Yes" && (
                 <Box display="flex" flexDirection="column" gap={2}>
                   <TextField
                     select
                     label="Extra Surcharge Type"
                     fullWidth
                     size="small"
                     {...formik.getFieldProps("extra_surcharge_type")}
                     error={
                       formik.touched.extra_surcharge_type &&
                       Boolean(formik.errors.extra_surcharge_type)
                     }
                     helperText={
                       formik.touched.extra_surcharge_type &&
                       formik.errors.extra_surcharge_type
                     }
                   >
                     <MenuItem value="Fixed Amount">Fixed Amount</MenuItem>
                     <MenuItem value="Percentage">Percentage</MenuItem>
                   </TextField>
 
                   <TextField
                     label="Extra Surcharge Amount"
                     type="number"
                     fullWidth
                     size="small"
                     {...formik.getFieldProps("extra_surcharge_amount")}
                     error={
                       formik.touched.extra_surcharge_amount &&
                       Boolean(formik.errors.extra_surcharge_amount)
                     }
                     helperText={
                       formik.touched.extra_surcharge_amount &&
                       formik.errors.extra_surcharge_amount
                     }
                   />
                 </Box>
               )}
 
               {/* Rebate */}
               <TextField
                 select
                 label="Rebate"
                 fullWidth
                 size="small"
                 {...formik.getFieldProps("rebate")}
                 error={formik.touched.rebate && Boolean(formik.errors.rebate)}
                 helperText={formik.touched.rebate && formik.errors.rebate}
               >
                 <MenuItem value="Yes">Yes</MenuItem>
                 <MenuItem value="No">No</MenuItem>
               </TextField>
 
               {formik.values.rebate === "Yes" && (
                 <Box display="flex" flexDirection="column" gap={2}>
                   <TextField
                     select
                     label="Rebate Type"
                     fullWidth
                     size="small"
                     {...formik.getFieldProps("rebate_type")}
                     error={
                       formik.touched.rebate_type && Boolean(formik.errors.rebate_type)
                     }
                     helperText={
                       formik.touched.rebate_type && formik.errors.rebate_type
                     }
                   >
                     <MenuItem value="Fixed Amount">Fixed Amount</MenuItem>
                     <MenuItem value="Percentage">Percentage</MenuItem>
                   </TextField>
 
                   <TextField
                     label="Rebate Amount"
                     type="number"
                     fullWidth
                     size="small"
                     {...formik.getFieldProps("rebate_amount")}
                     error={
                       formik.touched.rebate_amount &&
                       Boolean(formik.errors.rebate_amount)
                     }
                     helperText={formik.touched.rebate_amount && formik.errors.rebate_amount}
                   />
                 </Box>
               )}
 
                       {/* Other Charges */}
                           <Box display="flex" flexDirection="column" gap={2}>
               <Box sx={{ fontWeight: 500 }}>Other Charges :</Box>
             
               {OtherChargesDetails.map((tax, index) => (
                 <Box key={tax._id} display="flex" gap={2} alignItems="center">
                   {/* Tax Name readonly */}
                   <TextField
                     label="Tax Name"
                     size="small"
                     value={tax.tax_name}
                     fullWidth
                     InputProps={{ readOnly: true }}
                   />
             
                   {/* Amount input for each tax */}
                   <TextField
                     label="Amount"
                     type="number"
                     size="small"
                     fullWidth
                     name={`other_charges[${index}].tax_amount`}
                     value={formik.values.other_charges?.[index]?.tax_amount || ""}
                     onChange={(e) =>
                       formik.setFieldValue(`other_charges[${index}]`, {
                         tax_id: tax._id,
                         tax_amount: e.target.value,
                       })
                     }
                     error={
                       formik.touched.other_charges?.[index]?.tax_amount &&
                       Boolean(formik.errors.other_charges?.[index]?.tax_amount)
                     }
                     helperText={
                       formik.touched.other_charges?.[index]?.tax_amount &&
                       formik.errors.other_charges?.[index]?.tax_amount
                     }
                   />
                 </Box>
               ))}
             </Box>
             </Box>
           </form>
         </FormikProvider>
       </DialogContent>
 
       <DialogActions sx={{ px: 3, pb: 2, gap: 2 }}>
         <Button
           onClick={handleClose}
           variant="outlined"
           size="small"
           disabled={isSubmitting}
           sx={{ color: "#002F5F", borderColor: "#002F5F" }}
           type="button"
         >
           Cancel
         </Button>
         <Button
           type="submit"
           onClick={formik.handleSubmit}
           variant="contained"
           size="small"
           sx={{ backgroundColor: "#002F5F" }}
          disabled={isSubmitting}
         >
           {isSubmitting ? "Saving..." : "Save Changes"}
         </Button>
       </DialogActions>
     </Dialog>
   );
   
};

export default EditStateRTO;
