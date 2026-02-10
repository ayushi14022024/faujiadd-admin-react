import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Loader from "../../../common/Loader/loader";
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
} from "../../../common/toast/toast";

import {
  deleteBikeColourApi,
  getAllBikeColourApi,
  ActiveInactiveApi
} from "../../../slices/Bike/bikecolourSlice";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";
import { getAllBikeMasterBrandIDApi } from "../../../slices/Bike/bikemasterSlice";
import AddBikeColour from "./AddBikeColour";
import ViewBikeColour from "./ViewBikeColour";
import EditBikeColour from "./EditBikeColour";

const BikeColours = () => {
  const dispatch = useDispatch();
  const { loading, BikeColourDetails = [] } = useSelector(
    (state) => state.bikecolourSlice
  );
 const { BikeBrandDetails = [] } = useSelector(
    (state) => state.bikebrandSlice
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
    const [selectedBikeId, setSelectedBikeId] = useState("");
    const [BikeList, setBikeList] = useState([]);
  
    useEffect(() => {
      dispatch(getAllBikeBrandActiveApi());
    }, [dispatch]);
  useEffect(() => {
    dispatch(getAllBikeColourApi());
  }, [dispatch]);

    const handleStatusToggle = (item) => {
                               const formData = new FormData();
                                  formData.append("_id", item._id);
                                  formData.append("activestatus", !item.activestatus);
                            
                              dispatch(ActiveInactiveApi(formData)).then((res) => {
                                if (res?.status === true) {
                                  successNotification(res?.message || "Status updated successfully");
                                  dispatch(getAllBikeColourApi());
                                } else {
                                  errorNotification(res?.message || "Failed to update status");
                                }
                              });
                            };

     useEffect(() => {
        if (selectedBrandId) {
          dispatch(getAllBikeMasterBrandIDApi(selectedBrandId)).then((res) => {
            if (Array.isArray(res)) {
              setBikeList(res);
            } else {
              setBikeList([]);
            }
          });
        } else {
          setBikeList([]);
        }
      }, [selectedBrandId, dispatch]);
  
       const handleFilter = () => {
         const filterPayload = {
           brand_id: selectedBrandId || null,
           vehicle_id: selectedBikeId || null,
         };
         dispatch(getAllBikeColourApi(filterPayload));
       };
       
       
         const handleResetFilter = () => {
           setSelectedBrandId("");
           setSelectedBikeId("");
           dispatch(getAllBikeColourApi());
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
    if (window.confirm("Are you sure you want to delete this BikeColour?")) {
      dispatch(deleteBikeColourApi(id))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllBikeColourApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete BikeColour.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the BikeColour.");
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

  const filteredAndSortedData = BikeColourDetails
    .filter((item) => {
      const Bike = item?.vehicle_id?.vehicle_name?.toLowerCase() || "";
      const brand = item?.brand_id?.brand_name?.toLowerCase() || "";
      const colour = item?.colour_name?.toLowerCase() || "";

      return (
        Bike.includes(searchTerm.toLowerCase()) ||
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
    colour_code: "Colour Code", // ✅ Changed from Bike Name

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
                   setSelectedBikeId("");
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
                 {BikeBrandDetails.map((brand) => (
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
                 value={selectedBikeId}
                 label="Model"
                 onChange={(e) => setSelectedBikeId(e.target.value)}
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
                 {BikeList.map((Bike) => (
                   <MenuItem key={Bike._id} value={Bike._id}>
                     {Bike.vehicle_name}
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
        <AddBikeColour
          showAddModel={showAddModel}
          setShowAddModel={setShowAddModel}
        />
      )}
      {showEditModel && (
        <EditBikeColour
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}
      {showViewModel && (
        <ViewBikeColour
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

export default BikeColours;
