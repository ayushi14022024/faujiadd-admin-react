import React, { useEffect } from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getDashboardDetailsApi } from "../../slices/dashboardSlice";
import { useNavigate } from "react-router-dom";
import SailingIcon from "@mui/icons-material/Sailing";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";

// RevenueCard component with clickable support
const RevenueCard = ({ primary, secondary, iconPrimary: Icon, color, onClick, style }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      <CardContent
        sx={{
          backgroundColor: "#002F5F",
          color: "#fff",
          "& .MuiTypography-root": { color: "#fff" },
          "& svg": { color: "#fff" },
        }}
      >
        <Typography variant="body2">
          <Icon fontSize="large" color={color} />
        </Typography>
        <Typography variant="h5">{primary}</Typography>
        <Typography variant="h3">{secondary}</Typography>
      </CardContent>
    </Card>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { dashboardDetails } = useSelector((state) => state.dashboardSlice);

  useEffect(() => {
    dispatch(getDashboardDetailsApi());
  }, [dispatch]);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} lg={4} md={12}>
        <RevenueCard
          primary="Total City"
          secondary={dashboardDetails.boats}
          iconPrimary={SailingIcon}
          color="secondary.main"
          onClick={() => navigate("/admin/cities")}
        />
      </Grid>

      <Grid item xs={12} lg={4} sm={6}>
        <RevenueCard
          primary="Total State"
          secondary={dashboardDetails.activities}
          iconPrimary={LocalActivityIcon}
          color="secondary.main"
          onClick={() => navigate("/admin/states")}
        />
      </Grid>
       <Grid item xs={12} lg={4} sm={6}>
        <RevenueCard
          primary="Total Brand"
          secondary={dashboardDetails.activities}
          iconPrimary={LocalActivityIcon}
          color="secondary.main"
          onClick={() => navigate("/admin/vehiclebrand")}
        />
      </Grid>
    </Grid>
  );
};

export default Dashboard;
