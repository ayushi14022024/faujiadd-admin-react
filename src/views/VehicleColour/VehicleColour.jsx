import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Loader from "../../common/Loader/loader";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import {
 Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  TablePagination,
  Button,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

import {
  deleteVehicleColourApi,
  getAllVehicleColourApi,
  ActiveInactiveApi
} from "../../slices/vehiclecolourSlice";
import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";
import AddVehicleColour from "./AddVehicleColour";
import ViewVehicleColour from "./ViewVehicleColour";
import EditVehicleColour from "./EditVehicleColour";

const VehicleColours = () => {
  const dispatch = useDispatch();
  const { loading, VehicleColourDetails = [] } = useSelector(
    (state) => state.vehiclecolourSlice
  );
 const { VehicleBrandDetails = [] } = useSelector(
    (state) => state.vehiclebrandSlice
  );
  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("colour_name");
  const [sortOrder, setSortOrder] = useState("asc");
 const [selectedBrandId, setSelectedBrandId] = useState("");
    const [selectedVehicleId, setSelectedVehicleId] = useState("");
    const [vehicleList, setVehicleList] = useState([]);
  
    useEffect(() => {
      dispatch(getAllVehicleBrandActiveApi());
    }, [dispatch]);
  useEffect(() => {
    dispatch(getAllVehicleColourApi());
  }, [dispatch]);

    const handleStatusToggle = (item) => {
                               const formData = new FormData();
                                  formData.append("_id", item._id);
                                  formData.append("activestatus", !item.activestatus);
                            
                              dispatch(ActiveInactiveApi(formData)).then((res) => {
                                if (res?.status === true) {
                                  successNotification(res?.message || "Status updated successfully");
                                  dispatch(getAllVehicleColourApi());
                                } else {
                                  errorNotification(res?.message || "Failed to update status");
                                }
                              });
                            };

     useEffect(() => {
        if (selectedBrandId) {
          dispatch(getAllVehicleMasterBrandIDApi(selectedBrandId)).then((res) => {
            if (Array.isArray(res)) {
              setVehicleList(res);
            } else {
              setVehicleList([]);
            }
          });
        } else {
          setVehicleList([]);
        }
      }, [selectedBrandId, dispatch]);
  
       const handleFilter = () => {
         const filterPayload = {
           brand_id: selectedBrandId || null,
           vehicle_id: selectedVehicleId || null,
         };
         dispatch(getAllVehicleColourApi(filterPayload));
       };
       
       
         const handleResetFilter = () => {
           setSelectedBrandId("");
           setSelectedVehicleId("");
           dispatch(getAllVehicleColourApi());
         };
        
  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleAdd = () => setShowAddModel(true);
  const handleEdit = (row) => {
    setSelectedRow(row);
    setShowEditModel(true);
  };
  const handleView = (row) => {
    setSelectedRow(row);
    setShowViewModel(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this VehicleColour?")) {
      dispatch(deleteVehicleColourApi(id))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllVehicleColourApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete VehicleColour.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the VehicleColour.");
        });
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const filteredAndSortedData = VehicleColourDetails
    .filter((item) => {
      const vehicle = item?.vehicle_id?.vehicle_name?.toLowerCase() || "";
      const brand = item?.brand_id?.brand_name?.toLowerCase() || "";
      const colour = item?.colour_name?.toLowerCase() || "";

      return (
        vehicle.includes(searchTerm.toLowerCase()) ||
        brand.includes(searchTerm.toLowerCase()) ||
        colour.includes(searchTerm.toLowerCase())

      )
    }
    )
    .sort((a, b) => {
      const getFieldValue = (item) => {
        switch (sortField) {
          case "vehicle_name":
            return item?.vehicle_id?.vehicle_name?.toLowerCase() || "";
          case "brand_name":
            return item?.brand_id?.brand_name?.toLowerCase() || "";
          case "colour_name":
            return item?.colour_name?.toLowerCase() || "";

          default:
            return "";
        }
      };
      const aVal = getFieldValue(a);
      const bVal = getFieldValue(b);
      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  const headerLabels = {
    brand_name: "brand Name",
    vehicle_name: "Model Name",
    colour_name: "Colour Name",
    colour_code: "Colour Code", // ✅ Changed from Vehicle Name

  };
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
            <TableContainer component={Paper} sx={{ mt: 2, mx: "auto", width: "95%" }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        p: 2,
                        flexWrap: "wrap",
                        gap: 1,
                      }}
                    >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Colour Management
            </Typography>
<Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
             {/* Brand Dropdown */}
             <FormControl size="small" sx={{ minWidth: 130 }}>
               <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>Brand</InputLabel>
               <Select
                 value={selectedBrandId}
                 label="Brand"
                 onChange={(e) => {
                   setSelectedBrandId(e.target.value);
                   setSelectedVehicleId("");
                 }}
                 sx={{
                   height: 32,
                   fontSize: "13px",
                   "& .MuiSelect-select": {
                     paddingTop: "4px",
                     paddingBottom: "4px",
                   },
                 }}
               >
                 <MenuItem value="">All Brands</MenuItem>
                 {VehicleBrandDetails.map((brand) => (
                   <MenuItem key={brand._id} value={brand._id}>
                     {brand.brand_name}
                   </MenuItem>
                 ))}
               </Select>
             </FormControl>
           
             {/* Model Dropdown */}
             <FormControl size="small" sx={{ minWidth: 130 }}>
               <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>Model</InputLabel>
               <Select
                 value={selectedVehicleId}
                 label="Model"
                 onChange={(e) => setSelectedVehicleId(e.target.value)}
                 disabled={!selectedBrandId}
                 sx={{
                   height: 32,
                   fontSize: "13px",
                   "& .MuiSelect-select": {
                     paddingTop: "4px",
                     paddingBottom: "4px",
                   },
                 }}
               >
                 <MenuItem value="">All Models</MenuItem>
                 {vehicleList.map((vehicle) => (
                   <MenuItem key={vehicle._id} value={vehicle._id}>
                     {vehicle.vehicle_name}
                   </MenuItem>
                 ))}
               </Select>
             </FormControl>
           
             {/* Filter & Reset */}
             <Button
               onClick={handleFilter}
               variant="contained"
               size="small"
               sx={{ backgroundColor: "#006400", textTransform: "none", fontSize: "12px", px: 1.5 }}
             >
               Filter
             </Button>
             <Button
               onClick={handleResetFilter}
               variant="outlined"
               size="small"
               sx={{ textTransform: "none", fontSize: "12px", px: 1.5 }}
             >
               Reset
             </Button>
              <TextField
                size="small"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  ml: 10,
                  width: 200,
                  "& .MuiOutlinedInput-root": {
                    height: "35px",
                    fontSize: "13px",
                  },
                  "& input": {
                    padding: "6px 10px",
                  },
                }}
              />
              <Button
                onClick={handleAdd}
                variant="contained"
                size="small"
                sx={{
                  backgroundColor: "#002F5F",
                  textTransform: "none",
                  fontSize: "14px",
                  px: 2,
                  py: 0.5,
                  "&:hover": { backgroundColor: "#001d3a" },
                }}
              >
                Add Colour
              </Button>
            </Box>
          </Box>

          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#002F5F", height: 40 }}>
                <TableCell
                  align="center"
                  sx={{
                    color: "#fff",
                    fontSize: "13px",
                    fontWeight: 500,
                    userSelect: "none",
                  }}
                >
                  S.No.
                </TableCell>
                {["brand_name", "vehicle_name", "colour_name", "colour_code"].map((field) => (
                  <TableCell
                    key={field}
                    align="center"
                    sx={{
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: 500,
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                    onClick={() => {
                      if (sortField === field) {
                        setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                      } else {
                        setSortField(field);
                        setSortOrder("asc");
                      }
                    }}
                  >
                    {headerLabels[field]}{" "}
                    {sortField === field
                      ? sortOrder === "asc"
                        ? "🔼"
                        : "🔽"
                      : ""}
                  </TableCell>
                ))}
                  <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                                                  Status
                                                </TableCell>
                <TableCell
                  align="center"
                  sx={{ color: "#fff", fontSize: "13px", fontWeight: 500, minWidth: 200 }}
                >
                  Action
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredAndSortedData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <TableRow key={item._id}>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {(page * rowsPerPage) + index + 1}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {item?.brand_id?.brand_name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {item?.vehicle_id?.vehicle_name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {item?.colour_name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {item?.colour_code}
                    </TableCell>
                       <TableCell align="center" sx={{ py: 0.5 }}>
                                                                                  <Button
                                                                                    variant="outlined"
                                                                                    size="small"
                                                                                    sx={{
                                                                                      fontSize: "11px",
                                                                                      textTransform: "none",
                                                                                      color: item.activestatus ? "green" : "red",
                                                                                      borderColor: item.activestatus ? "green" : "red",
                                                                                    }}
                                                                                    onClick={() => handleStatusToggle(item)}
                                                                                  >
                                                                                    {item.activestatus ? "Deactivate" : "Activate"}
                                                                                  </Button>
                                                                                </TableCell>
                    <TableCell align="center" sx={{ py: 0.5 }}>
                      <VisibilityIcon
                        fontSize="small"
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleView(item)}
                      />
                      <EditIcon
                        fontSize="small"
                        sx={{ mx: 1, cursor: "pointer" }}
                        onClick={() => handleEdit(item)}
                      />
                      <DeleteIcon
                        fontSize="small"
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleDelete(item._id)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredAndSortedData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ fontSize: "12px" }}
          />
        </TableContainer>
      )}

      {showAddModel && (
        <AddVehicleColour
          showAddModel={showAddModel}
          setShowAddModel={setShowAddModel}
        />
      )}
      {showEditModel && (
        <EditVehicleColour
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}
      {showViewModel && (
        <ViewVehicleColour
          selectedRow={selectedRow}
          showViewModel={showViewModel}
          setShowViewModel={setShowViewModel}
        />
      )}
    </>
  );
};

const headerCellStyle = {
  color: "#fff",
  fontSize: "13px",
  fontWeight: 500,
  py: 1,
  cursor: "pointer",
  userSelect: "none",
};

export default VehicleColours;
