
import * as React from "react";
import { useState, useEffect } from "react";
import { styled, useTheme } from "@mui/material/styles";
import {
  Box, CssBaseline, Toolbar, IconButton, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Divider, Menu, MenuItem, Typography
} from "@mui/material";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import LocationIcon from "@mui/icons-material/LocationOn";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import CategoryIcon from "@mui/icons-material/Category";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import ImageIcon from "@mui/icons-material/Image";
import HelpIcon from "@mui/icons-material/Help";
import PriceChangeIcon from "@mui/icons-material/PriceChange";
import TagIcon from "@mui/icons-material/LocalOffer";
import CalculateIcon from "@mui/icons-material/Calculate";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import { NavLink, useLocation, useNavigate, Link } from "react-router-dom";
import { getProfileApi } from "../../slices/authSlice";
import { useDispatch } from "react-redux";
import logo from "../../assets/logo1.jpg";

const drawerWidth = 300;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
  backgroundColor: "#002F5F",
  '&::-webkit-scrollbar': { width: '0px', background: 'transparent' },
  '&': { msOverflowStyle: 'none', scrollbarWidth: 'none' },
});

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "#ffffff",
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
  ...(!open && { width: "100%" }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && { display: "none" }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "flex-start",
}));

// ✅ Updated getIconByName
const getIconByName = (name, parent = "") => {
  name = name.toLowerCase();
  parent = parent.toLowerCase();
  const iconProps = { sx: { color: "#fff", fontSize: "20px" } };

  // Dashboard
  if (name.includes("dashboard")) return <DashboardIcon {...iconProps} />;

  // User
  if (name.includes("user")) return <PeopleIcon {...iconProps} />;
   //locaton
  if (name.includes("location")) return <LocationIcon {...iconProps} />;
  // Location
  if (name.includes("state") || name.includes("city")) return <LocationCityIcon {...iconProps} />;

  // --- Bike related (priority first) ---
  if (
    parent.includes("bike management") ||
    name.includes("bike") || 
    ["brand", "model", "variant" ,"body type"].some((kw) => name.includes(kw) && parent.includes("bike"))
  ) {
    return <DirectionsBikeIcon {...iconProps} />;
  }

  // --- Car related ---
  if (
    parent.includes("car management") ||
    name.includes("car") ||
    ["brand", "model", "variant", "entitlement"].some((kw) => name.includes(kw) && parent.includes("car"))
  ) {
    return <DirectionsCarIcon {...iconProps} />;
  }

  // Features (Generic)
  if (name.includes("feature") || name.includes("category") || name.includes("input"))
    return <CategoryIcon {...iconProps} />;

  // Colour
  if (name.includes("colour")) return <ColorLensIcon {...iconProps} />;

  // Images
  if (name.includes("image") || name.includes("gallery")) return <ImageIcon {...iconProps} />;

  // FAQ
  if (name.includes("faq")) return <HelpIcon {...iconProps} />;

  // Pricing
  if (name.includes("pricing") || name.includes("price")) return <PriceChangeIcon {...iconProps} />;

  // Tags
  if (name.includes("tag")) return <TagIcon {...iconProps} />;

  // Calculator
  if (name.includes("calculator")) return <CalculateIcon {...iconProps} />;

  // Charges
  if (name.includes("charges")) return <CurrencyRupeeIcon {...iconProps} />;

  // Default → Car
  return <DirectionsCarIcon {...iconProps} />;
};

export default function Sidebar() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [profile, setProfile] = useState({ admin_name: "" });
  const [open, setOpen] = useState(true);
  const [accountMenuAnchorEl, setAccountMenuAnchorEl] = useState(null);
  const [openDropdowns, setOpenDropdowns] = useState({});

  useEffect(() => {
    const adminDetails = JSON.parse(localStorage.getItem("admin_details"));
    const userId = adminDetails?.userId;
    if (userId) {
      dispatch(getProfileApi(userId)).then((res) => {
        if (res?.status === true) {
          setProfile({ admin_name: res.result.admin_name || "" });
        }
      });
    }
  }, [dispatch]);

  const handleDrawerToggle = () => setOpen((prev) => !prev);
  const handleAccountMenuOpen = (event) => setAccountMenuAnchorEl(event.currentTarget);
  const handleAccountMenuClose = () => setAccountMenuAnchorEl(null);
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("admin_details");
      localStorage.removeItem("token");
      navigate("/admin/login");
    }
  };

  const SideWithDropDown = ({ text, data, level = 0 }) => {
    const isOpen = openDropdowns[text] || false;
    return (
      <List dense sx={{ paddingTop: 0, paddingBottom: 0, marginBottom: 1 }}>
        <ListItem disablePadding onClick={() => setOpenDropdowns((prev) => ({ ...prev, [text]: !isOpen }))}>
          <ListItemButton sx={{ minHeight: 36, pl: 2 + level * 2 }}>
            <ListItemIcon sx={{ minWidth: 0, mr: 2 }}>{getIconByName(text, text)}</ListItemIcon>
            <ListItemText primary={text} primaryTypographyProps={{ fontSize: "14px", color: "#D9D9D9" }} />
            <ListItemIcon sx={{ minWidth: 0, ml: "auto" }}>
              {isOpen ? <ExpandLessIcon sx={{ color: "#D9D9D9" }} /> : <ExpandMoreIcon sx={{ color: "#D9D9D9" }} />}
            </ListItemIcon>
          </ListItemButton>
        </ListItem>

        {isOpen &&
          data.map((item, idx) => {
            if (item.data) {
              return (
                <SideWithDropDown key={item.text + idx} text={item.text} data={item.data} level={level + 1} />
              );
            }
            const isActive = location.pathname === item.path;
            return (
              <NavLink to={item.path} key={item.name + idx} style={{ textDecoration: "none" }}>
                <ListItem sx={{ paddingLeft: 4 + level * 2, py: 0.25 }}>
                  <ListItemButton
                    sx={{
                      py: 0.25,
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      backgroundColor: isActive ? "black" : "transparent",
                      "&:hover": {
                        backgroundColor: isActive ? "black" : "#1a1a1a",
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: "20px" }}>
                      {getIconByName(item.name, text)}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.name}
                      primaryTypographyProps={{
                        fontSize: "13px",
                        color: isActive ? "#fff" : "#D9D9D9",
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              </NavLink>
            );
          })}
      </List>
    );
  };

  const SideNavLinks = ({ paths, text }) => {
    const isActive = location.pathname === paths;
    return (
      <NavLink to={paths} style={{ textDecoration: "none" }}>
        <ListItem disablePadding>
          <ListItemButton
            sx={{
              minHeight: 36,
              justifyContent: open ? "initial" : "center",
              px: 2,
              borderRadius: "4px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: isActive ? "black" : "transparent",
            }}
          >
            <ListItemIcon sx={{ minWidth: 0, mr: 2 }}>{getIconByName(text, text)}</ListItemIcon>
            <ListItemText
              primary={text}
              primaryTypographyProps={{
                fontSize: "14px",
                color: isActive ? "#fff" : "#D9D9D9",
              }}
            />
          </ListItemButton>
        </ListItem>
      </NavLink>
    );
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <IconButton color="inherit" onClick={handleDrawerToggle} edge="start" sx={{ marginRight: "36px", color: "black" }}>
            <MenuIcon />
          </IconButton>
          <IconButton onClick={handleAccountMenuOpen} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography sx={{ color: "#000", fontWeight: 600, fontSize: "16px" }}>{profile.admin_name}</Typography>
            <AccountCircleIcon sx={{ color: "#000" }} />
          </IconButton>
          <Menu anchorEl={accountMenuAnchorEl} open={Boolean(accountMenuAnchorEl)} onClose={handleAccountMenuClose}>
            <MenuItem onClick={handleAccountMenuClose}><Link to="/admin/profile" style={{ textDecoration: "none", color: "#000" }}>View Profile</Link></MenuItem>
            <MenuItem onClick={handleAccountMenuClose}><Link to="/admin/change-password" style={{ textDecoration: "none", color: "#000" }}>Change Password</Link></MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" open={open}>
        <DrawerHeader>{open && <img src={logo} alt="logo" style={{ height: "40px", width: "270px" }} />}</DrawerHeader>
        <Divider />
        <SideNavLinks paths="/admin" text="Dashboard" />
        <SideWithDropDown text="User Management" data={[
          { name: "User Category", path: "/admin/usercategory" },
          { name: "User Service", path: "/admin/userservice" },
          { name: "User Paylevel", path: "/admin/userpaylevel" },
          { name: "User Combine Category", path: "/admin/usercombinecategory" },
        ]} />
        <SideWithDropDown text="Location Management" data={[
          { name: "State", path: "/admin/states" },
          { name: "City", path: "/admin/cities" },
          { name: "Popular City", path: "/admin/popularcities" },
        ]} />

        {/* ✅ Car Management */}
        <SideWithDropDown
          text="Car Management"
          data={[
            {
              text: "Car Feature Management",
              data: [
                { name: "Feature Category", path: "/admin/featurecategorymaster" },
                { name: "Input Type", path: "/admin/vehicleinputtype" },
                { name: "Features", path: "/admin/featuremaster" },
                { name: "Variant Feature", path: "/admin/vehiclefeature" },
                { name: "Body Type", path: "/admin/vehiclebodytype" },
                { name: "Fuel Type", path: "/admin/fueltype" },
                { name: "Transmission", path: "/admin/transmission" },
                { name: "Sitting Capacity", path: "/admin/vehiclesitting" },
              ],
            },
            {
              text: "Car Listing Management",
              data: [
                { name: "Brand", path: "/admin/vehiclebrand" },
                { name: "Model", path: "/admin/vehiclemaster" },
                { name: "Sub Model", path: "/admin/subvehicle" },
                { name: "Variant", path: "/admin/vehiclevarient" },
                { name: "Pricing", path: "/admin/vehiclepriceing" },
                { name: "Image View", path: "/admin/vehicleimagetype" },
                { name: "Gallery", path: "/admin/vehiclegallery" },
                { name: "Colour", path: "/admin/vehiclecolour" },
                { name: "Model Assign Colour", path: "/admin/vehicleassigncolour" },
                { name: "Tag", path: "/admin/vehicletag" },
                { name: "Entitlement", path: "/admin/entitlement" },
                { name: "Popular Car Comparision", path: "/admin/popularcomparecar" },
                {
                  text: "FAQ Management",
                  data: [
                    { name: "Car FAQ", path: "/admin/vehiclefaq" },
                    { name: "Brand FAQ", path: "/admin/brandfaq" },
                  ],
                },
                {
                  text: "Road Tax Calculator",
                  data: [
                    { name: "Other Charges", path: "/admin/othercharges" },
                    { name: "State RTO", path: "/admin/stateRTO" },
                  ],
                },
                 {
                  text: "BH Calculator",
                  data: [
                    { name: "Bh Calulation", path: "/admin/bhCalculator" },
                  ],
                },
                {
                  text: "Insurance Calculator",
                  data: [
                    { name: "City Classification", path: "/admin/insurancecity" },
                     { name: "IDV Calculator", path: "/admin/idvcalculator" },
                             { name: "Third Party Premium", path: "/admin/thirdpartypremium" },
                       { name: "First Party Premium", path: "/admin/firstpartypremium" },
                  ],
                },
              ],
            },
          ]}
        />

     {/* ✅ Bike Management */}
     
        {/* <SideWithDropDown
          text="Bike Management"
          data={[
            {
              text: "Bike Feature Management",
              data: [
                { name: "Feature Category", path: "/admin/bikefeaturecategorymaster" },
                { name: "Input Type", path: "/admin/bikeinputtype" },
                { name: "Features", path: "/admin/bikefeaturemaster" },
                { name: "Variant Feature", path: "/admin/bikefeature" },
                { name: "Body Type", path: "/admin/bikebodytypemaster" },
              ],
            },
            {
              text: "Bike Listing Management",
              data: [
                { name: "Brand", path: "/admin/bikebrand" },
                { name: "Model", path: "/admin/bikemaster" },
                { name: "Variant", path: "/admin/bikevarient" },
                { name: "Pricing", path: "/admin/bikepriceing" },
                { name: "Image View", path: "/admin/bikeimagetype" },
                { name: "Gallery", path: "/admin/bikegallery" },
                { name: "Colour", path: "/admin/bikecolour" },
                { name: "Model Assign Colour", path: "/admin/bikeassigncolour" },
                { name: "Tag", path: "/admin/biketag" },
                { name: "Popular Bike Comparision", path: "/admin/popularcomparebike" },
                {
                  text: "FAQ Management",
                  data: [
                    { name: "Bike FAQ", path: "/admin/bikefaq" },
                    { name: "Brand FAQ", path: "/admin/bikebrandfaq" },
                  ],
                },
                // {
                //   text: "Road Tax Calculator",
                //   data: [
                //     { name: "Other Charges", path: "/admin/othercharges" },
                //     { name: "State RTO", path: "/admin/stateRTO" },
                //   ],
                // },
              ],
            },
          ]}
        /> */}

      </Drawer>
    </Box>
  );
}
