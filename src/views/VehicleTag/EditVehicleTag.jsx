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
  Select,
  InputLabel,
  FormControl,
  OutlinedInput,
  Checkbox,
  ListItemText,
  Typography,
  IconButton,
  Grid,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  editVehicleTagApi,
  getAllVehicleTagApi,
} from "../../slices/vehicletagSlice";
import { getAllVehicleMasterBrandIDForTagApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const EditVehicleTag = ({ showEditModel, setShowEditModel, selectedRow }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showEditModel);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [brandModels, setBrandModels] = useState([]);
  const [modelOptions, setModelOptions] = useState({});

  const { VehicleBrandDetails = [] } = useSelector(
    (state) => state.vehiclebrandSlice
  );

  useEffect(() => {
    setOpen(showEditModel);
    dispatch(getAllVehicleBrandActiveApi());
  }, [showEditModel, dispatch]);

  const handleClose = () => {
    setShowEditModel(false);
    setOpen(false);
  };

  useEffect(() => {
    if (selectedRow?.brandmodels?.length) {
      const fetchModels = async () => {
        const updated = [];
        const options = {};
        for (const bm of selectedRow.brandmodels) {
          const res = await dispatch(getAllVehicleMasterBrandIDForTagApi(bm.brand_id._id));
          if (res?.data) {
            options[bm.brand_id._id] = res.data;
            updated.push({
              brand_id: bm.brand_id._id,
              models: bm.models.map((m) => m._id),
              orderedModels: bm.models.map((m) => m._id),
            });
          }
        }
        setBrandModels(updated);
        setModelOptions(options);
      };
      fetchModels();
    }
  }, [selectedRow, dispatch]);

  const validationSchema = Yup.object().shape({
    tag_name: Yup.string().required("Tag Name is required"),
    slug: Yup.string().required("Slug is required"),
    short_code: Yup.string().required("Short Code is required"),
    brandmodels: Yup.array()
      .of(
        Yup.object().shape({
          brand_id: Yup.string().required("Brand is required"),
          models: Yup.array().min(1, "Select at least one model"),
        })
      )
      .min(1, "Add at least one brand-model pair"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      tag_name: selectedRow?.tag_name || "",
      slug: selectedRow?.slug || "",
      short_code: selectedRow?.short_code || "",
      brandmodels: brandModels,
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("_id", selectedRow._id);
      formData.append("tag_name", values.tag_name);
      formData.append("slug", values.slug);
      formData.append("short_code", values.short_code);
      formData.append("brandmodels", JSON.stringify(values.brandmodels));

      const res = await dispatch(editVehicleTagApi(formData));
      if (res?.status === true) {
        dispatch(getAllVehicleTagApi());
        successNotification(res?.message);
        handleClose();
      } else {
        errorNotification(res?.message || "Update failed");
      }
      setIsSubmitting(false);
    },
  });

  const updateBrand = async (index, brand_id) => {
    const updated = [...brandModels];
    updated[index].brand_id = brand_id;
    updated[index].models = [];
    updated[index].orderedModels = [];
    setBrandModels(updated);
    formik.setFieldValue("brandmodels", updated);

    const res = await dispatch(getAllVehicleMasterBrandIDForTagApi(brand_id));
    if (res?.data) {
      setModelOptions((prev) => ({ ...prev, [brand_id]: res.data }));
    }
  };

  const updateModels = (index, selected) => {
    const updated = [...brandModels];
    updated[index].models = selected;
    updated[index].orderedModels = selected;
    setBrandModels(updated);
    formik.setFieldValue("brandmodels", updated);
  };

  const onDragEnd = (index, result) => {
    if (!result.destination) return;
    const reordered = [...brandModels[index].orderedModels];
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);

    const updated = [...brandModels];
    updated[index].orderedModels = reordered;
    updated[index].models = reordered;
    setBrandModels(updated);
    formik.setFieldValue("brandmodels", updated);
  };

  const addBrandModelEntry = () => {
    const updated = [
      ...brandModels,
      { brand_id: "", models: [], orderedModels: [] },
    ];
    setBrandModels(updated);
    formik.setFieldValue("brandmodels", updated);
  };

  const removeBrandModelEntry = (index) => {
    const updated = [...brandModels];
    updated.splice(index, 1);
    setBrandModels(updated);
    formik.setFieldValue("brandmodels", updated);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Edit Tag</DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
  <form onSubmit={formik.handleSubmit}>
    <Grid container spacing={2} sx={{ mt: 1 }}>
      <Grid item xs={12} sm={4}>
        <TextField
          label="Tag Name"
          fullWidth
          size="small"
          {...formik.getFieldProps("tag_name")}
          error={formik.touched.tag_name && Boolean(formik.errors.tag_name)}
          helperText={formik.touched.tag_name && formik.errors.tag_name}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField
          label="Slug"
          fullWidth
          size="small"
          {...formik.getFieldProps("slug")}
          error={formik.touched.slug && Boolean(formik.errors.slug)}
          helperText={formik.touched.slug && formik.errors.slug}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField
          label="Short Code"
          fullWidth
          size="small"
          {...formik.getFieldProps("short_code")}
          error={formik.touched.short_code && Boolean(formik.errors.short_code)}
          helperText={formik.touched.short_code && formik.errors.short_code}
        />
      </Grid>
    </Grid>


          {brandModels.map((bm, index) => (
            <Box key={index} sx={{ border: "1px solid #ccc", p: 2, my: 2, position: "relative" }}>
              <Typography fontWeight={500} mb={1}>Brand-Model #{index + 1}</Typography>
              <IconButton
                size="small"
                onClick={() => removeBrandModelEntry(index)}
                sx={{ position: "absolute", top: 8, right: 8 }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Select Brand"
                    value={bm.brand_id}
                    onChange={(e) => updateBrand(index, e.target.value)}
                  >
                    {VehicleBrandDetails.map((brand) => (
                      <MenuItem key={brand._id} value={brand._id}>
                        {brand.brand_name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                {bm.brand_id && modelOptions[bm.brand_id] && (
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Select Models</InputLabel>
                      <Select
                        multiple
                        value={bm.models}
                        onChange={(e) => updateModels(index, e.target.value)}
                        input={<OutlinedInput label="Select Models" />}
                        renderValue={() =>
                          bm.orderedModels
                            .map(
                              (id) =>
                                modelOptions[bm.brand_id]?.find((m) => m._id === id)?.vehicle_name
                            )
                            .filter(Boolean)
                            .join(", ")
                        }
                      >
                        {modelOptions[bm.brand_id].map((model) => (
                          <MenuItem key={model._id} value={model._id}>
                            <Checkbox checked={bm.models.includes(model._id)} />
                            <ListItemText primary={model.vehicle_name} />
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                )}
              </Grid>

              <DragDropContext onDragEnd={(res) => onDragEnd(index, res)}>
                <Droppable droppableId={`droppable-${index}`}>
                  {(provided) => (
                    <Box
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      sx={{ mt: 2, border: "1px dashed #ccc", p: 1 }}
                    >
                      {bm.orderedModels.map((id, idx) => {
                        const model = modelOptions[bm.brand_id]?.find((m) => m._id === id);
                        return (
                          <Draggable key={id} draggableId={id} index={idx}>
                            {(provided) => (
                              <Box
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                sx={{
                                  mb: 1,
                                  p: 1,
                                  backgroundColor: "#e0e0e0",
                                  borderRadius: 1,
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
            </Box>
          ))}

          <Button onClick={addBrandModelEntry} variant="outlined" sx={{ mt: 2 }}>
            + Add Brand-Model
          </Button>
        </form>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={formik.handleSubmit}
          disabled={isSubmitting}
          variant="contained"
        >
          {isSubmitting ? "Saving..." : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditVehicleTag;
