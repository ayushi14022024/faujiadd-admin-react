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
  Checkbox,
} from "@mui/material";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

import {
  deleteVehiclePriceingApi,
  getAllVehiclePriceingApi,
  ActiveInactiveApi,
  multipledeleteVehiclePriceingApi,
  getmultipleidsforeditVehiclePriceingApi,
} from "../../slices/vehiclepriceingSlice";

import { getAllVehicleBrandActiveApi } from "../../slices/vehiclebrandSlice";
import { getAllVehicleMasterBrandIDApi } from "../../slices/vehiclemasterSlice";
import { getAllVehicleVarientByVehicleSubvehicleIdApi } from "../../slices/vehiclevarientSlice";

import AddVehiclePriceing from "./AddVehiclePriceing";
import ViewVehiclePriceing from "./ViewVehiclePriceing";
import EditVehiclePriceing from "./EditVehiclePriceing";
import MultipleEditVehiclePriceing from "./MultipleEditVehiclePriceing";

const headerLabels = {
  index_number: "Index No.",
  brand_name: "Brand Name",
  vehicle_name: "Model Name",
  variant_name: "Variant Name",
  // csd_base_price: "Basic Price",
  // state_name: "State Name",
  // CSD_ex_showroom_price: "CSD Price",
  // exshowroom_civil_price: "Civil Price",
};

const VehiclePriceing = () => {
  const dispatch = useDispatch();

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [showMultipleEditModel, setShowMultipleEditModel] = useState(false);

  const [selectedRow, setSelectedRow] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]); // ✅ For multiple edit

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("variant_name");
  const [sortOrder, setSortOrder] = useState("asc");
 
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedBrandId, setSelectedBrandId] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [selectedVariantId, setSelectedVariantId] = useState("");

  const [vehicleList, setVehicleList] = useState([]);
  const [variantList, setVariantList] = useState([]);

  const { loading, VehiclePriceingDetails = [] } = useSelector((state) => state.vehiclepriceingSlice);
  const { VehicleBrandDetails = [] } = useSelector((state) => state.vehiclebrandSlice);

  useEffect(() => {
    dispatch(getAllVehiclePriceingApi()).then((res)=>{
      console.log(res,"priceing..........");
      
    });
    dispatch(getAllVehicleBrandActiveApi());
  }, [dispatch]);

   const handleStatusToggle = (item) => {
                                           const formData = new FormData();
                                              formData.append("_id", item._id);
                                              formData.append("activestatus", !item.activestatus);
                                        
                                          dispatch(ActiveInactiveApi(formData)).then((res) => {
                                            if (res?.status === true) {
                                              successNotification(res?.message || "Status updated successfully");
                                              dispatch(getAllVehiclePriceingApi());
                                            } else {
                                              errorNotification(res?.message || "Failed to update status");
                                            }
                                          });
                                        };

  useEffect(() => {
    if (selectedBrandId) {
      dispatch(getAllVehicleMasterBrandIDApi(selectedBrandId)).then((res) => {
        setVehicleList(Array.isArray(res) ? res : []);
      });
    } else {
      setVehicleList([]);
    }
    setSelectedVehicleId("");
    setSelectedVariantId("");
    setVariantList([]);
  }, [selectedBrandId, dispatch]);

  useEffect(() => {
    if (selectedVehicleId) {
      const query = new URLSearchParams({ vehicle_id: selectedVehicleId }).toString();
      dispatch(getAllVehicleVarientByVehicleSubvehicleIdApi(query)).then((res) => {
        setVariantList(Array.isArray(res) ? res : []);
      });
    } else {
      setVariantList([]);
    }
    setSelectedVariantId("");
  }, [selectedVehicleId, dispatch]);

  const handleFilter = () => {
    const filterPayload = {
      ...(selectedBrandId && { brand_id: selectedBrandId }),
      ...(selectedVehicleId && { vehicle_id: selectedVehicleId }),
      ...(selectedVariantId && { variant_id: selectedVariantId }),
    };
    dispatch(getAllVehiclePriceingApi(filterPayload));
    setPage(0);
  };

  const handleResetFilter = () => {
    setSelectedBrandId("");
    setSelectedVehicleId("");
    setSelectedVariantId("");
    setVehicleList([]);
    setVariantList([]);
    setSearchTerm("");
    dispatch(getAllVehiclePriceingApi());
    setPage(0);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this Pricing?")) {
      dispatch(deleteVehiclePriceingApi(id)).then((res) => {
        if (res?.status === true) {
          dispatch(getAllVehiclePriceingApi());
          successNotification(res?.message);
        } else {
          errorNotification(res?.message || "Failed to delete Pricing.");
        }
      });
    }
  };

  const handleMultipleDelete = () => {
    if (selectedIds.length === 0) return errorNotification("Please select at least one record.");
    if (window.confirm("Are you sure you want to delete all selected Pricings?")) {
      dispatch(multipledeleteVehiclePriceingApi(selectedIds)).then((res) => {
        if (res?.status === true) {
          dispatch(getAllVehiclePriceingApi());
          successNotification(res?.message);
          setSelectedIds([]);
        } else {
          errorNotification(res?.message || "Failed to delete Pricing.");
        }
      });
    }
  };

  const handleMultipleEdit = () => {
    if (selectedIds.length === 0) return errorNotification("Please select at least one record.");
    dispatch(getmultipleidsforeditVehiclePriceingApi(selectedIds)).then((res) => {
      if (res?.status === true && Array.isArray(res?.result)) {
        setSelectedRows(res.result);
        setShowMultipleEditModel(true);
      } else {
        errorNotification(res?.message || "Failed to fetch selected Pricing.");
      }
    });
  };

  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = filteredAndSortedData.map((item) => item._id);
      setSelectedIds(allIds);
    } else {
      setSelectedIds([]);
    }
  };

  const filteredAndSortedData = VehiclePriceingDetails
    .filter((item) => {
      const index = item?.index_number?.toLowerCase() || "";
      const variant = item?.variant_id?.variant_name?.toLowerCase() || "";
      const vehicle = item?.vehicle_id?.vehicle_name?.toLowerCase() || "";
      // const state = item?.state_id?.state_name?.toLowerCase() || "";
      const brand = item?.brand_id?.brand_name?.toLowerCase() || "";
      return (
        index.includes(searchTerm.toLowerCase()) ||
        variant.includes(searchTerm.toLowerCase()) ||
        vehicle.includes(searchTerm.toLowerCase()) ||
        // state.includes(searchTerm.toLowerCase()) ||
        brand.includes(searchTerm.toLowerCase())
      );
    })
    .sort((a, b) => {
      const getValue = (item) => {
        switch (sortField) {
          case "index_number":
            return String(item?.index_number || "").toLowerCase();
          case "variant_name":
            return item?.variant_id?.variant_name?.toLowerCase() || "";
          case "vehicle_name":
            return item?.vehicle_id?.vehicle_name?.toLowerCase() || "";
          case "brand_name":
            return item?.brand_id?.brand_name?.toLowerCase() || "";
          // case "state_name":
          //   return item?.state_id?.state_name?.toLowerCase() || "";
          // case "csd_base_price":
          //   return Number(item?.csd_base_price) || 0;
          // case "CSD_ex_showroom_price":
          //   return Number(item?.CSD_ex_showroom_price) || 0;
          // case "exshowroom_civil_price":
          //   return Number(item?.exshowroom_civil_price) || 0;
          default:
            return "";
        }
      };

      const aVal = getValue(a);
      const bVal = getValue(b);

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }

      // Proper string sorting with numeric awareness
      return aVal.localeCompare(bVal, undefined, {
        numeric: true,
        sensitivity: "base",
      }) * (sortOrder === "asc" ? 1 : -1);
    });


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
              Pricing Management
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
              {/* Filter Controls (same styling as requested) */}
              {/* Brand */}
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>Brand</InputLabel>
                <Select
                  value={selectedBrandId}
                  onChange={(e) => setSelectedBrandId(e.target.value)}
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

              {/* Vehicle */}
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>Model</InputLabel>
                <Select
                  value={selectedVehicleId}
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

              {/* Variant */}
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>Variant</InputLabel>
                <Select
                  value={selectedVariantId}
                  onChange={(e) => setSelectedVariantId(e.target.value)}
                  disabled={!selectedVehicleId}
                  sx={{
                    height: 32,
                    fontSize: "13px",
                    "& .MuiSelect-select": {
                      paddingTop: "4px",
                      paddingBottom: "4px",
                    },
                  }}
                >
                  <MenuItem value="">All Variants</MenuItem>
                  {variantList.map((variant) => (
                    <MenuItem key={variant._id} value={variant._id}>
                      {variant.variant_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Filter / Reset / Add / Edit / Delete */}
              <Button onClick={handleFilter} variant="contained" size="small" sx={{ backgroundColor: "#006400", textTransform: "none" }}>
                Filter
              </Button>
              <Button onClick={handleResetFilter} variant="outlined" size="small" sx={{ textTransform: "none" }}>
                Reset
              </Button>
              <TextField
                size="small"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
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
              <Button onClick={() => setShowAddModel(true)} variant="contained" size="small" sx={{ backgroundColor: "#002F5F", textTransform: "none" }}>
                Add Pricing
              </Button>
              <Button onClick={handleMultipleDelete} variant="outlined" size="small" color="error">
                Delete Selected
              </Button>
              {/* <Button onClick={handleMultipleEdit} variant="outlined" size="small" color="secondary">
                Edit Selected
              </Button> */}
            </Box>
          </Box>

          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#002F5F", height: 40 }}>
                <TableCell padding="checkbox">
                  <Checkbox 
                    color="primary"
                    checked={selectedIds.length > 0 && selectedIds.length === filteredAndSortedData.length}
                    onChange={handleSelectAll}
                  />
                </TableCell>
                {["index_number", "brand_name", "vehicle_name", "variant_name"].map((field) => (
                  <TableCell
                    key={field}
                    align="center"
                    onClick={() => {
                      setSortField(field);
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                    }}
                    sx={{ cursor: "pointer", color: "#fff", fontSize: "13px", fontWeight: 500 }}
                  >
                    {headerLabels[field]} {sortField === field ? (sortOrder === "asc" ? "🔼" : "🔽") : ""}
                  </TableCell>
                ))}
                  <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                                                  Status
                                                </TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAndSortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item) => (
                <TableRow key={item._id}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      color="primary"
                      checked={selectedIds.includes(item._id)}
                      onChange={() => handleSelectRow(item._id)}
                    />
                  </TableCell>

                  <TableCell align="center" sx={{ fontSize: "13px" }}>{item?.index_number}</TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px" }}>{item?.brand_id?.brand_name}</TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px" }}>{item?.vehicle_id?.vehicle_name}</TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px" }}>{item?.variant_id?.variant_name}</TableCell>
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
                  <TableCell align="center">
                    <VisibilityIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => { setSelectedRow(item); setShowViewModel(true); }} />
                    <EditIcon fontSize="small" sx={{ mx: 1, cursor: "pointer" }} onClick={() => { setSelectedRow(item); setShowEditModel(true); }} />
                    <DeleteIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => handleDelete(item._id)} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <TablePagination
            component="div"
            count={filteredAndSortedData.length}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            sx={{ fontSize: "12px" }}
          />
        </TableContainer>
      )}

      {showAddModel && <AddVehiclePriceing showAddModel={showAddModel} setShowAddModel={setShowAddModel} />}
      {showEditModel && <EditVehiclePriceing showEditModel={showEditModel} setShowEditModel={setShowEditModel} selectedRow={selectedRow} />}
      {showViewModel && <ViewVehiclePriceing showViewModel={showViewModel} setShowViewModel={setShowViewModel} selectedRow={selectedRow} />}
      {showMultipleEditModel && (
        <MultipleEditVehiclePriceing
          showMultipleEditModel={showMultipleEditModel}
          setShowMultipleEditModel={setShowMultipleEditModel}
          selectedRows={selectedRows}  // this should be populated from API response
        />
      )}

    </>
  );
};

export default VehiclePriceing;
