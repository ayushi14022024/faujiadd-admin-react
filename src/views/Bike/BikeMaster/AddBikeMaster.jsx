import React, { useEffect, useState , useRef  } from "react";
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
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  OutlinedInput,
  Checkbox,
  ListItemText,
} from "@mui/material";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  addBikeMasterApi,
  getAllBikeMasterApi,
  getAllBikeFeatureMasterByAssignToApi,
} from "../../../slices/Bike/bikemasterSlice";
import {
 getAllBikeMasterActiveApi
} from "../../../slices/Bike/bikevarientSlice";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";
import { getAllBikeBodytypeMasterActiveApi } from "../../../slices/Bike/bikebodytypemasterSlice";
import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";

const AddBikeMaster = ({ showAddModel, setShowAddModel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [featureList, setFeatureList] = useState([]);
  const [selectedSimilarModels, setSelectedSimilarModels] = useState([]);
  const [selectedCompairModels, setSelectedCompairModels] = useState([]);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);

  const { BikeBrandDetails = [] } = useSelector((state) => state.bikebrandSlice);
  const { BikeBodytypeMasterDetails = [] } = useSelector((state) => state.bikebodytypemasterSlice);
  const { BikeMasterDetails = [] } = useSelector((state) => state.bikemasterSlice);
const { BikeVarientDetails = [] } = useSelector((state) => state.bikevarientSlice);
  useEffect(() => {
    dispatch(getAllBikeBrandActiveApi());
    dispatch(getAllBikeBodytypeMasterActiveApi());
    dispatch(getAllBikeMasterActiveApi());

    dispatch(getAllBikeFeatureMasterByAssignToApi("Model")).then((res) => {
      console.log(res,"features response............");
      
      if (Array.isArray(res)) {
        setFeatureList(res);
      }
    });
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

  const validationSchema = Yup.object().shape({
    brand_id: Yup.string().required("Brand Name is required"),
      order: Yup.string().required("Order is required"),
    //  default_image_alt_text: Yup.string().required("Image Alt Text is required"),
    // default_image_prefix: Yup.string().required("Image Prefix Name is required"),
   
    vehicle_name: Yup.string().required("Model Name is required"),
    body_type_id: Yup.string().required("Body Type is required"),
    default_image_url: Yup.mixed()
      .required("Image is required")
      .test("fileType", "Only image files are allowed", (value) =>
        value && ["image/jpeg", "image/png", "image/jpg", "image/webp","image/svg+xml"].includes(value.type)
      ),
 
    similar_model: Yup.array(),
    compair_model: Yup.array(),

// brochure_image_url: Yup.mixed()
//   .test("fileType", "Only PDF, CSV, DOCX, XLSX, and TXT files are allowed", (file) => {
//     if (!file) return true; // let required() handle empty case
//     const validExtensions = [".pdf", ".csv", ".docx", ".xlsx", ".txt"];
//     return validExtensions.some(ext => file.name?.toLowerCase().endsWith(ext));
//   })
//   .required("Brochure file is required"),



  });

    const defaultFileInputRef = useRef(null);
  const brochureFileInputRef = useRef(null);

  const formik = useFormik({
    initialValues: {
        image_size: "",
              order: "",
      image_path: "",
      brand_id: "",
         default_image_alt_text:"",
       default_image_prefix:'',
     default_image_url: null,
      brochure_image_url: null,
      default_image_size: "",
      brochure_image_size: "",
      default_image_path: "",
      brochure_image_path: "",
      vehicle_name: "",
      body_type_id: "",
      similar_model: [],
      compair_model: [],
      features: [],
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      const formData = new FormData();
        formData.append("order", values.order);
       
            formData.append("default_image_alt_text", values.default_image_alt_text);
        formData.append("default_image_prefix", values.default_image_prefix);
      formData.append("brand_id", values.brand_id);
      formData.append("vehicle_name", values.vehicle_name);
      formData.append("default_image_url", values.default_image_url);
         formData.append("brochure_image_url", values.brochure_image_url);
      formData.append("body_type_id", values.body_type_id);

      values.similar_model.forEach((modelId) => {
        formData.append("similar_model[]", modelId);
      });
      values.compair_model.forEach((modelId) => {
        formData.append("compair_model[]", modelId);
      });
      values.features.forEach((f) => {
        formData.append("features[]", JSON.stringify(f));
      });

      try {
        const res = await dispatch(addBikeMasterApi(formData));
        if (res?.status === true) {
          dispatch(getAllBikeMasterApi());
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
    console.log(featureList,"featureList.............");
    
    if (featureList.length > 0) {
      const initialFeatures = featureList.map((feature) => ({
        feature_id: feature._id,
        feature_value: "",
      }));
      formik.setFieldValue("features", initialFeatures);
    }
  }, [featureList]);

  const handleModelChange = (e, type) => {
    const value = e.target.value;
    if (type === "similar") {
      setSelectedSimilarModels(value);
      formik.setFieldValue("similar_model", value);
    } else {
      setSelectedCompairModels(value);
      formik.setFieldValue("compair_model", value);
    }
  };

  const onDragEnd = (result, type) => {
    if (!result.destination) return;

    const list = type === "similar" ? [...selectedSimilarModels] : [...selectedCompairModels];
    const [removed] = list.splice(result.source.index, 1);
    list.splice(result.destination.index, 0, removed);

    if (type === "similar") {
      setSelectedSimilarModels(list);
      formik.setFieldValue("similar_model", list);
    } else {
      setSelectedCompairModels(list);
      formik.setFieldValue("compair_model", list);
    }
  };

  const renderOrderedValues = (ids) => {
    return ids
      .map(id => BikeMasterDetails.find(vm => vm._id === id))
      .filter(Boolean)
      .map(vm => vm.vehicle_name)
      .join(", ");
  };
 const formatFileSize = (bytes) => {
  const b = parseInt(bytes);
  if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(2) + " MB";
  if (b >= 1024) return (b / 1024).toFixed(2) + " KB";
  return b + " bytes";
};



  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontSize: "1.2rem", fontWeight: 600, backgroundColor: "#f5f5f5", borderBottom: "1px solid #ddd" }}>
        Add Model
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <form onSubmit={formik.handleSubmit}>
          {/* Brand */}
          <TextField
            select fullWidth size="small" label="Brand Name" margin="dense"
            {...formik.getFieldProps("brand_id")}
            error={formik.touched.brand_id && Boolean(formik.errors.brand_id)}
            helperText={formik.touched.brand_id && formik.errors.brand_id}
          >
            {BikeBrandDetails.map((brand) => (
              <MenuItem key={brand._id} value={brand._id}>{brand.brand_name}</MenuItem>
            ))}
          </TextField>

          {/* Model Name */}
          <TextField
            label="Model Name" fullWidth size="small" margin="dense"
            {...formik.getFieldProps("vehicle_name")}
            error={formik.touched.vehicle_name && Boolean(formik.errors.vehicle_name)}
            helperText={formik.touched.vehicle_name && formik.errors.vehicle_name}
          />

          {/* Body Type */}
          <TextField
            select label="Body Type Name" fullWidth size="small" margin="dense"
            {...formik.getFieldProps("body_type_id")}
            error={formik.touched.body_type_id && Boolean(formik.errors.body_type_id)}
            helperText={formik.touched.body_type_id && formik.errors.body_type_id}
          >
            {BikeBodytypeMasterDetails.map((b) => (
              <MenuItem key={b._id} value={b._id}>{b.bodytype_name}</MenuItem>
            ))}
          </TextField>

     {/* Brochure File Upload */}
      <Button
      variant="outlined"
            component="label"
            sx={{ mt: 2,ml:0.5, textTransform: "none" }}
            size="small"
        onClick={() => brochureFileInputRef.current.click()}
      >
        Upload Brochure File
      </Button>
      {/* {formik.touched.brochure_image_url && formik.errors.brochure_image_url && (
                       <FormHelperText error>{formik.errors.brochure_image_url}</FormHelperText>
                     )} */}
<input
  ref={brochureFileInputRef}
  type="file"
  accept=".pdf,.csv,.docx,.xlsx,.txt"
  hidden
  onChange={(e) => {
    const file = e.currentTarget.files[0];

    // ✅ Set touched so error shows right away
    formik.setFieldTouched("brochure_image_url", true, false);

    // ✅ Always set file (even if it's invalid), so Yup can run validation
    formik.setFieldValue("brochure_image_url", file, true); // 3rd arg = validateImmediately

    if (file) {
      formik.setFieldValue("brochure_image_path", file.name, false);
      formik.setFieldValue("brochure_image_size", file.size.toString(), false);
    } else {
      formik.setFieldValue("brochure_image_path", "", false);
      formik.setFieldValue("brochure_image_size", "", false);
    }

    // ✅ Trigger manual validation to show errors immediately
    formik.validateField("brochure_image_url");
  }}
/>


{formik.values.brochure_image_url &&
 !formik.errors.brochure_image_url && (
  <Box mt={1}>
    <Typography variant="subtitle2" fontWeight={600}>
      Brochure File Details:
    </Typography>
    <Typography variant="body2">
      <strong>Size:</strong>{" "}
      {formatFileSize(formik.values.brochure_image_size)}
    </Typography>
    <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
      <strong>Path:</strong>{" "}
      <a
        href={URL.createObjectURL(formik.values.brochure_image_url)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {formik.values.brochure_image_path}
      </a>
    </Typography>
  </Box>
)}


          {/* Similar Models Select */}
          <FormControl fullWidth size="small" margin="dense">
            <InputLabel>Similar Models</InputLabel>
            <Select
              multiple value={selectedSimilarModels}
              onChange={(e) => handleModelChange(e, "similar")}
              input={<OutlinedInput label="Similar Models" />}
              renderValue={() => renderOrderedValues(selectedSimilarModels)}
            >
              {BikeVarientDetails.map((m) => (
                <MenuItem key={m._id} value={m._id}>
                  <Checkbox checked={selectedSimilarModels.includes(m._id)} />
                  <ListItemText primary={m.vehicle_name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Similar Models Drag & Drop */}
          <DragDropContext onDragEnd={(result) => onDragEnd(result, "similar")}>
            <Droppable droppableId="similar-models">
              {(provided) => (
                <Box ref={provided.innerRef} {...provided.droppableProps} sx={{ mt: 1, border: "1px dashed #ccc", p: 1, borderRadius: 1 }}>
                  {selectedSimilarModels.map((id, index) => {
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

          {/* Compair Models Select */}
          <FormControl fullWidth size="small" margin="dense" sx={{ mt: 3 }}>
            <InputLabel>Compare Models</InputLabel>
            <Select
              multiple value={selectedCompairModels}
              onChange={(e) => handleModelChange(e, "compair")}
              input={<OutlinedInput label="Compare Models" />}
              renderValue={() => renderOrderedValues(selectedCompairModels)}
            >
              {BikeVarientDetails.map((m) => (
                <MenuItem key={m._id} value={m._id}>
                  <Checkbox checked={selectedCompairModels.includes(m._id)} />
                  <ListItemText primary={m.vehicle_name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Compair Models Drag & Drop */}
          <DragDropContext onDragEnd={(result) => onDragEnd(result, "compair")}>
            <Droppable droppableId="compair-models">
              {(provided) => (
                <Box ref={provided.innerRef} {...provided.droppableProps} sx={{ mt: 1, border: "1px dashed #ccc", p: 1, borderRadius: 1 }}>
                  {selectedCompairModels.map((id, index) => {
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

        {/* File Upload */}

             <Box>
      {/* Default Image Upload */}
      <Button
      variant="outlined"
            component="label"
            sx={{ mt: 2, textTransform: "none" }}
            size="small"
        onClick={() => defaultFileInputRef.current.click()}
      >
        Upload Image
      </Button>
        {formik.touched.default_image_url && formik.errors.default_image_url && (
                       <FormHelperText error>{formik.errors.default_image_url}</FormHelperText>
                     )}
      <input
        ref={defaultFileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const file = e.currentTarget.files[0];
          if (file) {
            formik.setFieldValue("default_image_url", file);
            formik.setFieldValue("default_image_size", file.size.toString());
            formik.setFieldValue("default_image_path", file.name);
          }
        }}
      />

      {formik.values.default_image_url && (
        <Box mt={1}>
          <Typography variant="subtitle2" fontWeight={600}>
             Image Details:
          </Typography>
          <Typography variant="body2">
            <strong>Size:</strong>{" "}
            {formatFileSize(formik.values.default_image_size)}
          </Typography>
          <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
            <strong>Path:</strong>{" "}
            <a
              href={URL.createObjectURL(formik.values.default_image_url)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {formik.values.default_image_path}
            </a>
          </Typography>
        </Box>
      )}

  <TextField
                  label="Image Prefix Name"
                  variant="outlined"
                  fullWidth
                  size="small"
                  margin="dense"
                  {...formik.getFieldProps("default_image_prefix")}
                />

            <TextField
                  label="Image Alt Text"
                  variant="outlined"
                  fullWidth
                  size="small"
                  margin="dense"
                  {...formik.getFieldProps("default_image_alt_text")}
                />
          

 
    </Box>
 
          
              
                
                  <TextField
                            label="Order"
                            variant="outlined"
                            fullWidth
                            size="small"
                            margin="dense"
                            type="number"
                            {...formik.getFieldProps("order")}
                            error={formik.touched.order && Boolean(formik.errors.order)}
                            helperText={formik.touched.order && formik.errors.order}
                          />

                                 <Typography sx={{ mt: 3, mb: 1, fontWeight: 600 }}>Features</Typography>

{formik.values.features.map((feature, index) => {
  const meta = featureList.find((f) => f._id === feature.feature_id);
  const inputType = meta?.input_type_id?.input_type_name?.toLowerCase();

  const handleValueChange = (e) => {
    const updated = [...formik.values.features];
    updated[index] = {
      ...updated[index],
      feature_value: e.target.value,
    };
    formik.setFieldValue("features", updated);
  };

  return (
    <Box key={feature.feature_id} display="flex" gap={2} alignItems="center" mt={1}>
      {/* Feature Name (readonly) */}
      <TextField
        label="Feature Name"
        variant="outlined"
        size="small"
        value={meta?.feature_name || ""}
        InputProps={{ readOnly: true }}
        sx={{ flex: 1 }}
      />

      {/* Feature Value (based on input_type_name) */}
      {inputType === "text" || inputType === "number" ? (
        <TextField
          label="Feature Value"
          variant="outlined"
          size="small"
          type={inputType}
          value={feature.feature_value}
          onChange={handleValueChange}
          sx={{ flex: 1 }}
        />
      ) : inputType === "select" ? (
        <FormControl fullWidth size="small" sx={{ flex: 1 }}>
          <InputLabel>Select Value</InputLabel>
          <Select
            label="Select Value"
            value={feature.feature_value}
            onChange={handleValueChange}
          >
            <MenuItem value="Yes">Yes</MenuItem>
            <MenuItem value="No">No</MenuItem>
          </Select>
        </FormControl>
      ) : (
        // fallback if input_type is not recognized
        <TextField
          label="Feature Value"
          variant="outlined"
          size="small"
          value={feature.feature_value}
          onChange={handleValueChange}
          sx={{ flex: 1 }}
        />
      )}
    </Box>
  );
})}

        </form>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} variant="outlined" size="small" sx={{ color: "#002F5F", borderColor: "#002F5F" }}>Cancel</Button>
        <Button onClick={formik.handleSubmit} variant="contained" size="small" sx={{ backgroundColor: "#002F5F" }} disabled={isLoading}>
          {isLoading ? "Adding..." : "Add Model"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddBikeMaster;
