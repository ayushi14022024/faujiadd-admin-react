// EditBikeMaster.jsx (fully fixed brochure file handling + existing logic retained)
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
  FormHelperText,
  Typography,
  Select,
  InputLabel,
  FormControl,
  OutlinedInput,
  Chip,
} from "@mui/material";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  editBikeMasterApi,
  getAllBikeMasterApi,
  getAllBikeFeatureMasterByAssignToApi,
  getAllBikeFeatureByBikeVarientIDApi,
} from "../../../slices/Bike/bikemasterSlice";
import {
 getAllBikeMasterActiveApi
} from "../../../slices/Bike/bikevarientSlice";
import { successNotification, errorNotification } from "../../../common/toast/toast";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";
import { getAllBikeBodytypeMasterActiveApi } from "../../../slices/Bike/bikebodytypemasterSlice";

const EditBikeMaster = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [featureList, setFeatureList] = useState([]);

  const { BikeBrandDetails = [] } = useSelector((state) => state.bikebrandSlice);
  const { BikeBodytypeMasterDetails = [] } = useSelector((state) => state.bikebodytypemasterSlice);
  const { BikeMasterDetails = [] } = useSelector((state) => state.bikemasterSlice);
const { BikeVarientDetails = [] } = useSelector((state) => state.bikevarientSlice);
  useEffect(() => {
    dispatch(getAllBikeBrandActiveApi());
    dispatch(getAllBikeBodytypeMasterActiveApi());
    dispatch(getAllBikeMasterActiveApi());
    dispatch(getAllBikeFeatureMasterByAssignToApi("Model")).then((res) => {
      console.log(res,"features response .................");
      
      if (res && Array.isArray(res)) setFeatureList(res);
    });
  }, [dispatch]);

  const [mergedFeatures, setMergedFeatures] = useState([]);

  useEffect(() => {
    if (selectedRow._id) {
      const vehicle_id  = new URLSearchParams({ vehicle_id : selectedRow._id }).toString();
      dispatch(getAllBikeFeatureByBikeVarientIDApi(vehicle_id )).then((res) => {
        const BikeFeatures = res?.[0]?.features || [];
        const updated = featureList.map((feature) => {
          const existing = BikeFeatures.find((vf) => vf.feature_id?._id === feature._id);
          return {
            feature_id: feature._id,
            feature_name: feature.feature_name,
            feature_value: existing?.feature_value || "",
          };
        });
        setMergedFeatures(updated);
      });
    }
  }, [selectedRow._id, featureList]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  const formatFileSize = (bytes) => {
    const size = typeof bytes === "string" ? parseInt(bytes) : bytes;
    if (isNaN(size)) return "N/A";
    if (size >= 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + " MB";
    if (size >= 1024) return (size / 1024).toFixed(2) + " KB";
    return size + " bytes";
  };

  const validationSchema = Yup.object().shape({
    brand_id: Yup.string().required("Brand Name is required"),
    order: Yup.string().required("Order is required"),
    vehicle_name: Yup.string().required("Model Name is required"),
    body_type_id: Yup.string().required("Body Type is required"),
    default_image_url: Yup.mixed()
      .required("Image is required")
      .test("fileType", "Only image files are allowed", (value) => {
        if (!value) return false;
        if (typeof value === "string") return true;
        return ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type);
      }),
// brochure_image_url: Yup.mixed()
//   .required("Brochure file is required")
//   .test(
//     "fileType",
//     "Only PDF, CSV, DOCX, XLSX, and TXT files are allowed",
//     (value) => {
//       if (!value) return false;
//       if (typeof value === "string") return true;
//       const allowedTypes = [
//         "application/pdf",
//         "text/csv",
//         "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
//         "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//         "text/plain"
//       ];
//       return allowedTypes.includes(value.type);
//     }
//   ),



  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      brand_id: selectedRow?.brand_id?._id || "",
      order: selectedRow?.order || "",
      vehicle_name: selectedRow?.vehicle_name || "",
      body_type_id: selectedRow?.body_type_id?._id || "",
      default_image_alt_text: selectedRow?.default_image_alt_text || "",
      default_image_prefix: selectedRow?.default_image_prefix || "",
      default_image_url: selectedRow?.default_image_url || "",
      brochure_image_url: selectedRow?.brochure_image_url || "",
      default_image_size: selectedRow?.default_image_size || "",
      brochure_image_size: selectedRow?.brochure_image_size || "",
      default_image_path: selectedRow?.default_image_path || "",
      brochure_image_path: selectedRow?.brochure_image_path || "",
      similar_model: selectedRow?.similar_model?.map((m) => m._id) || [],
      compair_model: selectedRow?.compair_model?.map((m) => m._id) || [],
      features: mergedFeatures,
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      Object.entries(values).forEach(([key, val]) => {
        if (Array.isArray(val)) {
          val.forEach((item) => formData.append(key, item));
        } else {
          formData.append(key, val);
        }
      });
      values.features.forEach((f, i) => {
        formData.append(`features[${i}][feature_id]`, f.feature_id);
        formData.append(`features[${i}][feature_value]`, f.feature_value);
      });
      const res = await dispatch(editBikeMasterApi(formData));
      if (res?.status === true) {
        dispatch(getAllBikeMasterApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }
      setIsSubmitting(false);
    },
  });

const handleBrochureFileChange = (e) => {
  const file = e.currentTarget.files[0];
  console.log("Selected file:", file);

  const allowedTypes = [
    "application/pdf",
    "text/csv",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
    "text/plain"
  ];

  const isValid = file && allowedTypes.includes(file.type);
  console.log("Is valid file:", isValid);

  // Always set field as touched
  formik.setFieldTouched("brochure_image_url", true, true);

  // Always set the value to trigger Yup test()
  formik.setFieldValue("brochure_image_url", file);
  formik.setFieldValue("brochure_image_path", isValid ? file.name : "");
  formik.setFieldValue("brochure_image_size", isValid ? file.size.toString() : "");

  // Delay validateField to ensure Formik sees updated touched/value states
  setTimeout(() => {
    formik.validateField("brochure_image_url").then(() => {
      console.log("Formik touched:", formik.touched.brochure_image_url);
      console.log("Formik error:", formik.errors.brochure_image_url);
    });
  }, 0);
};
const handleFileChange = (field, event) => {
  const file = event.target.files[0];

  if (file) {
    const sizeField = field.replace("_url", "_size");
    const pathField = field.replace("_url", "_path");

    // Update Formik values
    formik.setFieldValue(field, file);
    formik.setFieldValue(sizeField, Math.round(file.size / 1024)); // size in KB
    formik.setFieldValue(pathField, file.name);
  } else {
    // Reset if no file is selected
    formik.setFieldValue(field, "");
    formik.setFieldValue(field.replace("_url", "_size"), "");
    formik.setFieldValue(field.replace("_url", "_path"), "");
  }

  // Mark the field as touched
  formik.setFieldTouched(field, true, true);
};



const renderFilePreview = (label, urlField, sizeField, pathField) => {
    const url = formik.values[urlField];
    const fileName = typeof url === "string" ? url.split("/").pop() : url?.name;
    const href = typeof url === "string" ? url : URL.createObjectURL(url);
    return (
      <Box sx={{ mt: 2, p: 1.5, backgroundColor: "#f9f9f9", border: "1px solid #ccc", borderRadius: "8px" }}>
        <Typography variant="subtitle2" fontWeight={600}>{label}</Typography>
        <Typography variant="body2"><strong>File Name:</strong> {fileName}</Typography>
        <Typography variant="body2"><strong>Size:</strong> {formatFileSize(formik.values[sizeField])}</Typography>
        <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
          <strong>Path:</strong> <a href={href} target="_blank" rel="noopener noreferrer">{fileName}</a>
        </Typography>
      </Box>
    );
  };
  const onDragEnd = (result, type) => {
    if (!result.destination) return;
    const items = [...formik.values[type]];
    const [removed] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, removed);
    formik.setFieldValue(type, items);
  };


  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Model</DialogTitle>
      <DialogContent>
        <form onSubmit={formik.handleSubmit}>
         
          <TextField name="brand_id" select label="Brand" fullWidth size="small" margin="dense" value={formik.values.brand_id} onChange={formik.handleChange} error={formik.touched.brand_id && Boolean(formik.errors.brand_id)} helperText={formik.touched.brand_id && formik.errors.brand_id}>
            {BikeBrandDetails.map((b) => <MenuItem key={b._id} value={b._id}>{b.brand_name}</MenuItem>)}
          </TextField>
          <TextField name="vehicle_name" label="Model Name" fullWidth size="small" margin="dense" value={formik.values.vehicle_name} onChange={formik.handleChange} error={formik.touched.vehicle_name && Boolean(formik.errors.vehicle_name)} helperText={formik.touched.vehicle_name && formik.errors.vehicle_name} />


          <TextField select label="Body Type Name" fullWidth size="small" margin="dense" name="body_type_id" value={formik.values.body_type_id} onChange={formik.handleChange} error={formik.touched.body_type_id && Boolean(formik.errors.body_type_id)} helperText={formik.touched.body_type_id && formik.errors.body_type_id}>
            {BikeBodytypeMasterDetails.map((bt) => (
              <MenuItem key={bt._id} value={bt._id}>{bt.bodytype_name}</MenuItem>
            ))}
          </TextField>



    <Button component="label" variant="outlined" size="small" sx={{ mt: 2 }}>
  Upload Brochure File
  <input
    type="file"
    hidden
    accept=".pdf,.csv,.docx,.xlsx,.txt"
    onChange={handleBrochureFileChange}
  />
</Button>

{/* {formik.touched.brochure_image_url && formik.errors.brochure_image_url && (
  <FormHelperText error>{formik.errors.brochure_image_url}</FormHelperText>
)} */}


{formik.values.brochure_image_url &&
 !formik.errors.brochure_image_url &&
 renderFilePreview("Brochure File Details", "brochure_image_url", "brochure_image_size", "brochure_image_path")}




          <FormControl fullWidth margin="dense" size="small">
            <InputLabel>Similar Models</InputLabel>
            <Select multiple value={formik.values.similar_model} onChange={(e) => formik.setFieldValue("similar_model", e.target.value)} input={<OutlinedInput label="Similar Models" />} renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((id) => {
                  const model = BikeVarientDetails.find((v) => v._id === id);
                  return model ? <Chip key={id} label={model.vehicle_name} /> : null;
                })}
              </Box>
            )}>
              {BikeVarientDetails.filter((v) => v._id !== selectedRow._id).map((model) => (
                <MenuItem key={model._id} value={model._id}>{model.vehicle_name}</MenuItem>
              ))}
            </Select>
            <DragDropContext onDragEnd={(result) => onDragEnd(result, "similar_model")}>
              <Droppable droppableId="similar-models">
                {(provided) => (
                  <Box ref={provided.innerRef} {...provided.droppableProps} sx={{ mt: 1, border: "1px dashed #ccc", p: 1, borderRadius: 1 }}>
                    {formik.values.similar_model.map((id, index) => {
                      const model = BikeVarientDetails.find(vm => vm._id === id);
                      return (
                        <Draggable key={id} draggableId={id} index={index}>
                          {(provided) => (
                            <Box
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              sx={{
                                mb: 1, p: 1, backgroundColor: "#e0e0e0",
                                borderRadius: 1, border: "1px solid #bbb",
                                ...provided.draggableProps.style,
                              }}
                            >
                              {model?.vehicle_name}
                            </Box>
                          )}
                        </Draggable>
                      );
                    })}
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            </DragDropContext>
          </FormControl>


          <FormControl fullWidth margin="dense" size="small">
            <InputLabel>Compare Models</InputLabel>
            <Select multiple value={formik.values.compair_model} onChange={(e) => formik.setFieldValue("compair_model", e.target.value)} input={<OutlinedInput label="Compair Models" />} renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((id) => {
                  const model = BikeVarientDetails.find((v) => v._id === id);
                  return model ? <Chip key={id} label={model.vehicle_name} /> : null;
                })}
              </Box>
            )}>
              {BikeVarientDetails.filter((v) => v._id !== selectedRow._id).map((model) => (
                <MenuItem key={model._id} value={model._id}>{model.vehicle_name}</MenuItem>
              ))}
            </Select>
            <DragDropContext onDragEnd={(result) => onDragEnd(result, "compair_model")}>
              <Droppable droppableId="compair-models">
                {(provided) => (
                  <Box ref={provided.innerRef} {...provided.droppableProps} sx={{ mt: 1, border: "1px dashed #ccc", p: 1, borderRadius: 1 }}>
                    {formik.values.compair_model.map((id, index) => {
                      const model = BikeVarientDetails.find(vm => vm._id === id);
                      return (
                        <Draggable key={id} draggableId={id} index={index}>
                          {(provided) => (
                            <Box
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              sx={{
                                mb: 1, p: 1, backgroundColor: "#e0e0e0",
                                borderRadius: 1, border: "1px solid #bbb",
                                ...provided.draggableProps.style,
                              }}
                            >
                              {model?.vehicle_name}
                            </Box>
                          )}
                        </Draggable>
                      );
                    })}
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            </DragDropContext>
          </FormControl>
          <Button component="label" variant="outlined" size="small" sx={{ mt: 2 }}>Upload Image
            <input type="file" hidden accept="image/*" onChange={(e) => handleFileChange("default_image_url", e)} />
          </Button>
          {formik.touched.default_image_url && formik.errors.default_image_url && <FormHelperText error>{formik.errors.default_image_url}</FormHelperText>}
          {formik.values.default_image_url && renderFilePreview("Image Details", "default_image_url", "default_image_size", "default_image_path")}

          <TextField name="default_image_prefix" label="Image Prefix" fullWidth size="small" margin="dense" value={formik.values.default_image_prefix} onChange={formik.handleChange}      />
          <TextField name="default_image_alt_text" label="Image Alt Text" fullWidth size="small" margin="dense" value={formik.values.default_image_alt_text} onChange={formik.handleChange}  />

       
          <TextField name="order" label="Order" type="number" fullWidth size="small" margin="dense" value={formik.values.order} onChange={formik.handleChange}          error={formik.touched.order && Boolean(formik.errors.order)}
            helperText={formik.touched.order && formik.errors.order} />
   <Typography sx={{ mt: 3, mb: 1, fontWeight: 600 }}>Features</Typography>
          {formik.values.features.map((feature, index) => {
            const meta = featureList.find(f => f._id === feature.feature_id);
            const inputType = meta?.input_type_id?.input_type_name?.toLowerCase();

            return (
              <Box key={feature.feature_id} display="flex" gap={1} mt={1}>
                {/* Read-only feature name */}
                <TextField
                  fullWidth
                  size="small"
                  variant="outlined"
                  value={meta?.feature_name || ""}
                  InputProps={{ readOnly: true }}
                />

                {/* Dynamic feature value field */}
                {inputType === "text" || inputType === "number" ? (
                  <TextField
                    fullWidth
                    size="small"
                    variant="outlined"
                    placeholder="Enter value"
                    type={inputType === "number" ? "number" : "text"}
                    value={feature.feature_value}
                    onChange={(e) => {
                      const updatedFeatures = [...formik.values.features];
                      updatedFeatures[index].feature_value = e.target.value;
                      formik.setFieldValue("features", updatedFeatures);
                    }}
                  />
                ) : inputType === "select" ? (
                  <FormControl fullWidth size="small">
                    <InputLabel>Select Value</InputLabel>
                    <Select
                      label="Select Value"
                      value={feature.feature_value}
                      onChange={(e) => {
                        const updatedFeatures = [...formik.values.features];
                        updatedFeatures[index].feature_value = e.target.value;
                        formik.setFieldValue("features", updatedFeatures);
                      }}
                    >
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No">No</MenuItem>
                    </Select>
                  </FormControl>
                ) : (
                  <TextField
                    fullWidth
                    size="small"
                    variant="outlined"
                    placeholder="Enter value"
                    value={feature.feature_value}
                    onChange={(e) => {
                      const updatedFeatures = [...formik.values.features];
                      updatedFeatures[index].feature_value = e.target.value;
                      formik.setFieldValue("features", updatedFeatures);
                    }}
                  />
                )}
              </Box>
            );
          })}

          <DialogActions>
            <Button onClick={handleClose} variant="outlined" disabled={isSubmitting}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save Changes"}</Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditBikeMaster;
