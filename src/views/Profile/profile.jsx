import React, { useEffect, useState } from "react";
import { Box, Typography, Card, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { getProfileApi } from "../../slices/authSlice";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ admin_name: "", admin_email: "" });

  useEffect(() => {
    const adminDetails = JSON.parse(localStorage.getItem("admin_details"));
    const userId = adminDetails?.userId;

    if (userId) {
      dispatch(getProfileApi(userId)).then((res) => {
        if (res?.status === true) {
          setProfile({
            admin_name: res.result.admin_name || "",
            admin_email: res.result.admin_email || "",
          });
        }
      });
    }

    // Disable scroll
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [dispatch]);

  const handleEdit = (profile) => {
    navigate("/admin/editprofile", { state: { profile } });
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "81vh", // 🔁 Changed from 100vh to 81vh here
        backgroundColor: "#f4f6f8",
        overflow: "hidden",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 450,
          borderRadius: 2,
          boxShadow: 2,
          p: 3,
        }}
      >
        <Box component="form" noValidate sx={{ width: "100%" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Profile Details
            </Typography>
            <EditIcon
              sx={{
                cursor: "pointer",
                fontSize: 20,
                color: "#1976d2",
                "&:hover": { color: "#115293" },
              }}
              onClick={() => handleEdit(profile)}
            />
          </Box>

          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={profile.admin_name}
            InputProps={{ readOnly: true }}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            value={profile.admin_email}
            InputProps={{ readOnly: true }}
          />
        </Box>
      </Card>
    </Box>
  );
};

export default Profile;
