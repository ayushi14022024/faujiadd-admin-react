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
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";

const ViewVehicleTag = ({ showViewModel, setShowViewModel, selectedRow }) => {
  const [open, setOpen] = useState(showViewModel);

  useEffect(() => {
    setOpen(showViewModel);
  }, [showViewModel]);

  const handleClose = () => {
    setShowViewModel(false);
    setOpen(false);
  };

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
        View Tag
      </DialogTitle>

      <DialogContent sx={{ px: 3, mt: 3 }}>
        <Box mb={2}>
          {/* Tag Name */}
          <TextField
            label="Tag Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.tag_name || ""}
            InputProps={{ readOnly: true }}
          />

          {/* Slug */}
          <TextField
            label="Slug"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.slug || ""}
            InputProps={{ readOnly: true }}
          />

          {/* Short Code */}
          <TextField
            label="Short Code"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={selectedRow?.short_code || ""}
            InputProps={{ readOnly: true }}
          />

          {/* Brandmodels */}
          {Array.isArray(selectedRow?.brandmodels) &&
            selectedRow.brandmodels.map((bm, idx) => (
              <Box key={idx} mt={3} mb={2}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  Brand: {bm.brand_id?.brand_name || "N/A"}
                </Typography>

                {bm.models?.length > 0 && (
                  <Box mt={1}>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                      Models:
                    </Typography>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      {bm.models.map((model) => (
                        <Card
                          key={model._id}
                          variant="outlined"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            p: 1,
                            borderRadius: 2,
                            boxShadow: 1,
                          }}
                        >
                          <CardMedia
                            component="img"
                            image={model.default_image_url || ""}
                            alt={model.vehicle_name || "model"}
                            sx={{
                              width: 80,
                              height: 60,
                              objectFit: "contain",
                              mr: 2,
                            }}
                          />
                          <CardContent sx={{ padding: "8px 0" }}>
                            <Typography variant="body1">
                              {model.vehicle_name || "Unnamed Model"}
                            </Typography>
                          </CardContent>
                        </Card>
                      ))}
                    </Box>
                  </Box>
                )}
              </Box>
            ))}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          size="small"
          sx={{ color: "#002F5F", borderColor: "#002F5F" }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ViewVehicleTag;
