import React, { useEffect, useState } from "react";
import {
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
  Box,
  Typography,
  IconButton,
  Grid,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  addVehicleTagApi,
  getAllVehicleTagApi,
} from "../../slices/vehicletagSlice";
import { getAllVehicleMasterBrandIDForTagApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

const AddVehicleTag = ({ showAddModel, setShowAddModel }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(showAddModel);
  const [isLoading, setIsLoading] = useState(false);
  const [brandModelsList, setBrandModelsList] = useState([]);
  const [modelOptions, setModelOptions] = useState({});

  const { VehicleBrandDetails = [] } = useSelector(
    (state) => state.vehiclebrandSlice
  );

  useEffect(() => {
    dispatch(getAllVehicleBrandActiveApi());
  }, [dispatch]);

  const handleClose = () => {
    setShowAddModel(false);
    setOpen(false);
  };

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
    initialValues: {
      tag_name: "",
      slug: "",
      short_code: "",
      brandmodels: [],
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);

      const payload = {
        tag_name: values.tag_name,
        slug: values.slug,
        short_code: values.short_code,
        brandmodels: values.brandmodels,
      };

      try {
        const res = await dispatch(addVehicleTagApi(payload));
        if (res?.status === true) {
          dispatch(getAllVehicleTagApi());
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

  const addBrandModelEntry = () => {
    const updatedUI = [...brandModelsList, { brand_id: "", models: [], orderedModels: [] }];
    setBrandModelsList(updatedUI);

    const updatedFormik = [...formik.values.brandmodels, { brand_id: "", models: [] }];
    formik.setFieldValue("brandmodels", updatedFormik);
  };

  const removeBrandModelEntry = (index) => {
    const updatedUI = [...brandModelsList];
    updatedUI.splice(index, 1);
    setBrandModelsList(updatedUI);

    const updatedFormik = [...formik.values.brandmodels];
    updatedFormik.splice(index, 1);
    formik.setFieldValue("brandmodels", updatedFormik);
  };

  const updateBrand = async (index, brand_id) => {
    const updatedList = [...brandModelsList];
    updatedList[index].brand_id = brand_id;
    updatedList[index].models = [];
    updatedList[index].orderedModels = [];
    setBrandModelsList(updatedList);

    const updatedFormik = [...formik.values.brandmodels];
    updatedFormik[index].brand_id = brand_id;
    updatedFormik[index].models = [];
    formik.setFieldValue("brandmodels", updatedFormik);

    const res = await dispatch(getAllVehicleMasterBrandIDForTagApi(brand_id));
    if (res?.data) {
      setModelOptions((prev) => ({
        ...prev,
        [brand_id]: res.data,
      }));
    }
  };

  const updateModels = (index, selected) => {
    const updatedList = [...brandModelsList];
    updatedList[index].models = selected;
    updatedList[index].orderedModels = selected;
    setBrandModelsList(updatedList);

    const updatedFormik = [...formik.values.brandmodels];
    updatedFormik[index].models = selected;
    formik.setFieldValue("brandmodels", updatedFormik);
  };

  const onDragEnd = (index, result) => {
    if (!result.destination) return;
    const reordered = Array.from(brandModelsList[index].orderedModels);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);

    const updatedList = [...brandModelsList];
    updatedList[index].orderedModels = reordered;
    updatedList[index].models = reordered;
    setBrandModelsList(updatedList);

    const updatedFormik = [...formik.values.brandmodels];
    updatedFormik[index].models = reordered;
    formik.setFieldValue("brandmodels", updatedFormik);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontWeight: 600 }}>Add Tag</DialogTitle>
      <DialogContent>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={1}>
            <Grid item xs={4}>
              <TextField
                label="Tag Name"
                fullWidth
                size="small"
                margin="dense"
                {...formik.getFieldProps("tag_name")}
                error={formik.touched.tag_name && Boolean(formik.errors.tag_name)}
                helperText={formik.touched.tag_name && formik.errors.tag_name}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                label="Slug"
                fullWidth
                size="small"
                margin="dense"
                {...formik.getFieldProps("slug")}
                error={formik.touched.slug && Boolean(formik.errors.slug)}
                helperText={formik.touched.slug && formik.errors.slug}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                label="Short Code"
                fullWidth
                size="small"
                margin="dense"
                {...formik.getFieldProps("short_code")}
                error={formik.touched.short_code && Boolean(formik.errors.short_code)}
                helperText={formik.touched.short_code && formik.errors.short_code}
              />
            </Grid>
          </Grid>

          {brandModelsList.map((bm, index) => (
            <Box
              key={index}
              sx={{
                border: "1px solid #ccc",
                p: 1,
                my: 2,
                borderRadius: 1,
                position: "relative",
              }}
            >
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Brand-Model #{index + 1}
              </Typography>

              <IconButton
                size="small"
                onClick={() => removeBrandModelEntry(index)}
                sx={{ position: "absolute", top: 8, right: 8 }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>

              <Grid container spacing={1}>
                <Grid item xs={5}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    margin="dense"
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
                <Grid item xs={7}>
                  {bm.brand_id && modelOptions[bm.brand_id] && (
                    <FormControl fullWidth size="small" margin="dense">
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
                                modelOptions[bm.brand_id].find((m) => m._id === id)
                                  ?.vehicle_name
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
                  )}
                </Grid>
              </Grid>

              <DragDropContext onDragEnd={(res) => onDragEnd(index, res)}>
                <Droppable droppableId={`droppable-${index}`}>
                  {(provided) => (
                    <Box
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      sx={{ mt: 1, border: "1px dashed #ccc", p: 1 }}
                    >
                      {bm.orderedModels.map((id, idx) => {
                        const model = modelOptions[bm.brand_id]?.find(
                          (m) => m._id === id
                        );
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
                                  fontSize: "0.85rem",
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

          <Button onClick={addBrandModelEntry} variant="outlined" sx={{ mt: 1 }}>
            + Add Brand-Model
          </Button>
        </form>
      </DialogContent>

      <DialogActions sx={{ pr: 3, pb: 2 }}>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={formik.handleSubmit}
          disabled={isLoading}
          variant="contained"
        >
          {isLoading ? "Adding..." : "Add Tag"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddVehicleTag;