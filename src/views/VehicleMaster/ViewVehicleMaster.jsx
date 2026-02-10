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
  TextField,
  Typography,
  Grid
} from "@mui/material";
import { useDispatch } from "react-redux";
import { getAllVehicleFeatureByVehicleISubvehicleVarientDApi } from "../../slices/vehiclemasterSlice";

const ViewVehicleMaster = ({ showViewModel, setShowViewModel, selectedRow }) => {
  const [open, setOpen] = useState(showViewModel);
  const dispatch = useDispatch();
  const [featureList, setFeatureList] = useState([]);

  useEffect(() => {
    setOpen(showViewModel);
  }, [showViewModel]);

  const handleClose = () => {
    setShowViewModel(false);
    setOpen(false);
  };

  useEffect(() => {
    if (selectedRow._id) {
      const vehicle_id = new URLSearchParams({ vehicle_id: selectedRow._id }).toString();
      dispatch(getAllVehicleFeatureByVehicleISubvehicleVarientDApi(vehicle_id)).then((res) => {
        const vehicleFeatures = res?.[0]?.features || [];
        setFeatureList(vehicleFeatures);
      });
    }
  }, [selectedRow._id]);

  const formatFileSize = (bytes) => {
    if (!bytes) return "N/A";
    const size = typeof bytes === "string" ? parseInt(bytes, 10) : bytes;
    if (size >= 1024 * 1024) return (size / (1024 * 1024)).toFixed(2) + " MB";
    if (size >= 1024) return (size / 1024).toFixed(2) + " KB";
    return size + " bytes";
  };

  const isImageFile = (url) => {
    if (!url) return false;
    const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"];
    const lowerUrl = url.toLowerCase();
    return imageExtensions.some((ext) => lowerUrl.endsWith(ext));
  };

const renderFileDetails = (label, url, size, path, prefix, alt) => (
  <Box sx={{ mt: 3 }}>
    <Typography variant="h6" gutterBottom>{label}</Typography>

    {isImageFile(url) && (
      <Box sx={{ position: "relative", mb: 2, width: 100, height: 100 }}>
        <Card sx={{ width: 100, height: 100, overflow: "hidden" }}>
          <CardMedia
            component="img"
            image={url}
            alt={alt || "Image"}
            sx={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Card>
      </Box>
    )}

    {prefix && (
      <TextField
        label="Prefix"
        fullWidth
        size="small"
        margin="dense"
        value={prefix}
        InputProps={{ readOnly: true }}
      />
    )}

    {alt && (
      <TextField
        label="Alt Text"
        fullWidth
        size="small"
        margin="dense"
        value={alt}
        InputProps={{ readOnly: true }}
      />
    )}

    {/* ✅ Clickable path */}
    <Box sx={{ mb: 1 }}>
      <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5 }}>
        Path
      </Typography>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "block",
            color: "#1976d2",
            textDecoration: "underline",
            wordBreak: "break-all",
            fontSize: "14px"
          }}
        >
          {url}
        </a>
      ) : (
        <Typography variant="body2" color="text.secondary">N/A</Typography>
      )}
    </Box>

    <TextField
      label="Size"
      fullWidth
      size="small"
      margin="dense"
      value={formatFileSize(size)}
      InputProps={{ readOnly: true }}
    />
  </Box>
);


  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          fontSize: "1.2rem",
          fontWeight: 600,
          py: 1.5,
          backgroundColor: "#f5f5f5",
          borderBottom: "1px solid #ddd"
        }}
      >
        View Model
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Box mb={2}>
          <TextField label="Brand Name" fullWidth margin="dense" size="small" value={selectedRow?.brand_id?.brand_name || ""} InputProps={{ readOnly: true }} />
          <TextField label="Model Name" fullWidth margin="dense" size="small" value={selectedRow?.vehicle_name || ""} InputProps={{ readOnly: true }} />
          <TextField label="Body Type" fullWidth margin="dense" size="small" value={selectedRow?.body_type_id?.bodytype_name || ""} InputProps={{ readOnly: true }} />

          {/* Default Image */}
          {renderFileDetails(
            "Image",
            selectedRow.default_image_url,
            selectedRow.default_image_size,
            selectedRow.default_image_path,
            selectedRow.default_image_prefix,
            selectedRow.default_image_alt_text
          )}

          {/* Brochure (PDF, DOCX, etc.) */}
          {renderFileDetails(
            "Brochure File",
            selectedRow.brochure_image_url,
            selectedRow.brochure_image_size,
            selectedRow.brochure_image_path,
            selectedRow.brochure_image_prefix,
            selectedRow.brochure_image_alt_text
          )}

          {/* Similar Models */}
          {selectedRow?.similar_model?.length > 0 && (
            <Box mt={3}>
              <Typography variant="h6" gutterBottom>Similar Models</Typography>
              <Grid container spacing={2}>
                {selectedRow.similar_model.map((model, index) => (
                  <Grid item xs={6} key={model._id || index}>
                    <Card sx={{ p: 1 }}>
                      {isImageFile(model.default_image_url) && (
                        <CardMedia
                          component="img"
                          image={model.default_image_url}
                          alt={model.vehicle_name}
                          sx={{ height: 100, objectFit: "contain" }}
                        />
                      )}
                      <Typography variant="body2" sx={{ mt: 1, textAlign: "center" }}>{model.vehicle_name}</Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Compare Models */}
          {selectedRow?.compair_model?.length > 0 && (
            <Box mt={3}>
              <Typography variant="h6" gutterBottom>Compare Models</Typography>
              <Grid container spacing={2}>
                {selectedRow.compair_model.map((model, index) => (
                  <Grid item xs={6} key={model._id || index}>
                    <Card sx={{ p: 1 }}>
                      {isImageFile(model.default_image_url) && (
                        <CardMedia
                          component="img"
                          image={model.default_image_url}
                          alt={model.vehicle_name}
                          sx={{ height: 100, objectFit: "contain" }}
                        />
                      )}
                      <Typography variant="body2" sx={{ mt: 1, textAlign: "center" }}>{model.vehicle_name}</Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Features */}
          {featureList.filter(f => f.feature_value).length > 0 && (
            <Box mt={3}>
              <Typography variant="h6" gutterBottom>Model Features</Typography>
              <Grid container spacing={2}>
                {featureList.filter(f => f.feature_value).map((feature, index) => (
                  <Grid item xs={12} key={index}>
                    <Box display="flex" gap={2}>
                      <TextField label="Feature Name" fullWidth size="small" value={feature?.feature_id?.feature_name || ""} InputProps={{ readOnly: true }} />
                      <TextField label="Feature Value" fullWidth size="small" value={feature?.feature_value || ""} InputProps={{ readOnly: true }} />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          <TextField label="Order" fullWidth margin="dense" size="small" value={selectedRow.order || ""} InputProps={{ readOnly: true }} />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} variant="outlined" size="small" sx={{ color: "#002F5F", borderColor: "#002F5F" }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ViewVehicleMaster;
