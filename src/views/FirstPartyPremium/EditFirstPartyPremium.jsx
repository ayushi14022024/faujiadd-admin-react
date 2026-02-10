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
  editFirstPartyPremiumApi,
  getAllFirstPartyPremiumApi,
} from "../../slices/FirstPartyPremiumSlice";
import { getAllInsuranceCityActiveApi } from "../../slices/InsuranceCitySlice";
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

const EditFirstPartyPremium = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { InsuranceCityDetails = [] } = useSelector(
      (state) => state.InsuranceCitySlice
    );

  useEffect(() => {
   dispatch(getAllInsuranceCityActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };
const validationSchema = Yup.object().shape({
   insurancecity_id: Yup.string().required("City Group Name is required"),
  first_party_calculated_on: Yup.string().required(
    "First Party Calculated On is required"
  ),
compulsory_pai_amount:Yup.string().required("Compulsory PAI Amount is required"),
  calculation_type:Yup.string().required("Calculation Type is required"),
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
      const { first_party_calculated_on, amountGroups } =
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
     insurancecity_id: selectedRow?.insurancecity_id?._id || "",
    first_party_calculated_on: selectedRow?.first_party_calculated_on || "",
       compulsory_pai_amount: selectedRow?.compulsory_pai_amount || "",
    calculation_type: selectedRow?.calculation_type || "",
    amountGroups: selectedRow?.amountGroups?.length
      ? selectedRow.amountGroups
      : [{ ...EMPTY_GROUP }],

 
  },

  validationSchema,
  validate: (values) => {
    try {
      validationSchema.validateSync(values, {
        abortEarly: false,
        context: {
          first_party_calculated_on: values.first_party_calculated_on,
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
      }  else {
        formData.append(key, val || "");
      }
    });

    const res = await dispatch(editFirstPartyPremiumApi(formData));
    if (res?.status === true) {
      dispatch(getAllFirstPartyPremiumApi());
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
    formik.setFieldValue("first_party_calculated_on", val);
    if (val !== "Price") {
      formik.setFieldValue("calculation_type", "");
    }
  };
const getLabel = () => {
    switch (formik.values.first_party_calculated_on) {
      case "Price":
        return { amount: "Amount", amount1: "Amount", amount2: "Amount" };
          case "Engine CC":
        return { amount: "Amount", amount1: "CC", amount2: "CC" };
      default:
        return { amount: "Amount", amount1: "Amount", amount2: "Amount" };
    }
  };

  const labels = getLabel();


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
         Edit First Party Premium
       </DialogTitle>
 
       <DialogContent sx={{ px: 3, py: 2,mt:3 }}>
         <FormikProvider value={formik}>
           <form onSubmit={formik.handleSubmit}>
             <Box display="flex" sx={{ mt:1 }} flexDirection="column" gap={2}>
           
 
               {/* First Party Calculated On */}
                 <Box display="flex" gap={2}>

                            
                     <TextField
                                              select
                                              label="City Group Name"
                                              fullWidth
                                              size="small"
                                              margin="dense"
                                              {...formik.getFieldProps("insurancecity_id")}
                                              error={formik.touched.insurancecity_id && Boolean(formik.errors.insurancecity_id)}
                                              helperText={formik.touched.insurancecity_id && formik.errors.insurancecity_id}
                                            >
                                              {InsuranceCityDetails.map((City) => (
                                                <MenuItem key={City._id} value={City._id}>
                                                  {City.city_group_name}
                                                </MenuItem>
                                              ))}
                                            </TextField>

                                            
               <TextField
                 select
                 label="First Party Calculated On"
                 fullWidth
                 size="small"
                 name="first_party_calculated_on"
                 value={formik.values.first_party_calculated_on}
                 onChange={handleCalculatedOnChange}
                 onBlur={formik.handleBlur}
                 error={
                   formik.touched.first_party_calculated_on &&
                   Boolean(formik.errors.first_party_calculated_on)
                 }
                 helperText={
                   formik.touched.first_party_calculated_on &&
                   formik.errors.first_party_calculated_on
                 }
               >
               <MenuItem value="Price">Price</MenuItem>
                             <MenuItem value="Engine CC">Engine CC</MenuItem>
               </TextField>
 
            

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
 

    <TextField
      type="number"
                   label="Compulsory PAI Amount"
                   variant="outlined"
                   fullWidth
                   size="small"
                   margin="dense"
                   {...formik.getFieldProps("compulsory_pai_amount")}
                   error={
                     formik.touched.compulsory_pai_amount && Boolean(formik.errors.compulsory_pai_amount)
                   }
                   helperText={formik.touched.compulsory_pai_amount && formik.errors.compulsory_pai_amount}
                 />


                 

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

export default EditFirstPartyPremium;
