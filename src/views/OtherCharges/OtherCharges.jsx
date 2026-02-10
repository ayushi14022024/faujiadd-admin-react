import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Tooltip } from "@mui/material";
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
  deleteOtherChargesApi,
  getAllOtherChargesApi,
  ActiveInactiveApi,
  multipledeleteOtherChargesApi,
} from "../../slices/otherchargesSlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";
import { getAllCityByStateIDApi } from "../../slices/citySlice";

import AddOtherCharges from "./AddOtherCharges";
import ViewOtherCharges from "./ViewOtherCharges";
import EditOtherCharges from "./EditOtherCharges";

const OtherCharges = () => {
  const dispatch = useDispatch();

  const { loading, OtherChargesDetails = [] } = useSelector(
    (state) => state.otherchargesSlice
  );
  const { StateDetails = [] } = useSelector((state) => state.stateSlice);

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("city_name");
  const [sortOrder, setSortOrder] = useState("asc");

  const [selectedStateId, setselectedStateId] = useState("");
  const [selectedCityId, setselectedCityId] = useState("");
  const [cityList, setcityList] = useState([]);

  useEffect(() => {
    dispatch(getAllStateActiveApi());
    dispatch(getAllOtherChargesApi());
  }, [dispatch]);

  const handleStatusToggle = (item) => {
    const formData = new FormData();
    formData.append("_id", item._id);
    formData.append("activestatus", !item.activestatus);

    dispatch(ActiveInactiveApi(formData)).then((res) => {
      if (res?.status === true) {
        successNotification(res?.message || "Status updated successfully");
        dispatch(getAllOtherChargesApi());
      } else {
        errorNotification(res?.message || "Failed to update status");
      }
    });
  };

  useEffect(() => {
    if (selectedStateId) {
      dispatch(getAllCityByStateIDApi(selectedStateId)).then((res) => {
        setcityList(Array.isArray(res) ? res : []);
      });
    } else {
      setcityList([]);
    }
  }, [selectedStateId, dispatch]);

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const handleAdd = () => setShowAddModel(true);
  const handleEdit = (item) => {
    setSelectedRow(item);
    setShowEditModel(true);
  };
  const handleView = (item) => {
    setSelectedRow(item);
    setShowViewModel(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this OtherCharges?")) {
      dispatch(deleteOtherChargesApi(id)).then((res) => {
        if (res?.status === true) {
          dispatch(getAllOtherChargesApi());
          successNotification(res?.message);
        } else {
          errorNotification(res?.message || "Failed to delete OtherCharges.");
        }
      });
    }
  };

  const handleMultipleDelete = () => {
    if (selectedIds.length === 0)
      return errorNotification("Please select at least one record.");
    if (
      window.confirm("Are you sure you want to delete all selected Charges?")
    ) {
      dispatch(multipledeleteOtherChargesApi(selectedIds)).then((res) => {
        if (res?.status === true) {
          dispatch(getAllOtherChargesApi());
          successNotification(res?.message);
          setSelectedIds([]);
        } else {
          errorNotification(res?.message || "Failed to delete.");
        }
      });
    }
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

  const handleFilter = () => {
    dispatch(
      getAllOtherChargesApi({
        states_id: selectedStateId || null,
        cities_id: selectedCityId || null,
      })
    );
  };

  const handleResetFilter = () => {
    setselectedStateId("");
    setselectedCityId("");
    dispatch(getAllOtherChargesApi());
  };

  const filteredAndSortedData = OtherChargesDetails.filter((item) => {
    const cityNames = Array.isArray(item?.cities_id)
      ? item.cities_id.map((c) => c?.city_name?.toLowerCase() || "").join(", ")
      : "";
    const state = Array.isArray(item?.states_id)
      ? item.states_id.map((s) => s?.state_name?.toLowerCase() || "").join(", ")
      : "";
    const description = item?.description?.toLowerCase() || "";
    const taxname = item?.tax_name?.toLowerCase() || "";

    return (
      cityNames.includes(searchTerm.toLowerCase()) ||
      state.includes(searchTerm.toLowerCase()) ||
      description.includes(searchTerm.toLowerCase()) ||
      taxname.includes(searchTerm.toLowerCase())
    );
  }).sort((a, b) => {
    const getValue = (item) => {
      switch (sortField) {
        case "city_name":
          return Array.isArray(item?.cities_id)
            ? item.cities_id.map((c) => c?.city_name || "").join(", ").toLowerCase()
            : "";
        case "state_name":
          return Array.isArray(item?.states_id)
            ? item.states_id.map((s) => s?.state_name || "").join(", ").toLowerCase()
            : "";
        case "description":
          return item?.description?.toLowerCase() || "";
        case "tax_name":
          return item?.tax_name?.toLowerCase() || "";
        default:
          return "";
      }
    };
    const aVal = getValue(a);
    const bVal = getValue(b);
    if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
    if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const headerLabels = {
    state_name: "State Name",
    city_name: "City Name",
    description: "Description",
    tax_name: "Tax Name",
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <TableContainer component={Paper} sx={{ mt: 2, mx: "auto", width: "95%" }}>
          {/* FILTER HEADER */}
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
              Other Charges Management
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
              {/* State Dropdown */}
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>State</InputLabel>
                <Select
                  value={selectedStateId}
                  onChange={(e) => {
                    setselectedStateId(e.target.value);
                    setselectedCityId("");
                  }}
                  sx={{ height: 32, fontSize: "13px" }}
                >
                  <MenuItem value="">All States</MenuItem>
                  {StateDetails.map((state) => (
                    <MenuItem key={state._id} value={state._id}>
                      {state.state_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {/* City Dropdown */}
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>City</InputLabel>
                <Select
                  value={selectedCityId}
                  onChange={(e) => setselectedCityId(e.target.value)}
                  disabled={!selectedStateId}
                  sx={{ height: 32, fontSize: "13px" }}
                >
                  <MenuItem value="">All Cities</MenuItem>
                  {cityList.map((city) => (
                    <MenuItem key={city._id} value={city._id}>
                      {city.city_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Button onClick={handleFilter} variant="contained" size="small" sx={{ backgroundColor: "#006400" ,textTransform: "none"}}>
                Filter
              </Button>
              <Button onClick={handleResetFilter} variant="outlined" size="small" sx={{ textTransform: "none" }} >
                Reset
              </Button>
              <TextField
                size="small"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{ width: 200 }}
              />
              <Button onClick={handleAdd} variant="contained" size="small" sx={{ backgroundColor: "#002F5F",    textTransform: "none" }}>
                Add Charges
              </Button>
              <Button onClick={handleMultipleDelete} variant="outlined" size="small" color="error"   >
                Delete Selected
              </Button>
            </Box>
          </Box>

          {/* TABLE */}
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
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                  S.No.
                </TableCell>
                {["tax_name", "state_name", "city_name", "description"].map((field) => (
                  <TableCell
                    key={field}
                    align="center"
                    sx={{ color: "#fff", fontSize: "13px", fontWeight: 500, cursor: "pointer" }}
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
                    {sortField === field ? (sortOrder === "asc" ? "🔼" : "🔽") : ""}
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
              {filteredAndSortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item, index) => (
                <TableRow key={item._id}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      color="primary"
                      checked={selectedIds.includes(item._id)}
                      onChange={() => handleSelectRow(item._id)}
                    />
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px" }}>
                    {page * rowsPerPage + index + 1}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px" }}>
                    {item?.tax_name}
                  </TableCell>
                  
             <TableCell
  align="center"
  sx={{
    fontSize: "13px",
    whiteSpace: "nowrap",   // nowrap
    overflow: "hidden",     // overflow hidden
    textOverflow: "ellipsis", // ellipsis lagane ke liye
    maxWidth: "150px",
  }}
>
  <Tooltip
    title={
      Array.isArray(item?.states_id) && item.states_id.length > 0
        ? item.states_id.map((state) => state?.state_name).join(", ")
        : item?.states_id?.state_name || "-"
    }
    arrow
  >
    <span>
      {Array.isArray(item?.states_id) && item.states_id.length > 0
        ? item.states_id.map((state) => state?.state_name).join(", ")
        : item?.states_id?.state_name || "-"}
    </span>
  </Tooltip>
</TableCell>

<TableCell
  align="center"
  sx={{
    fontSize: "13px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "150px",
  }}
>
  <Tooltip
    title={
      Array.isArray(item?.cities_id) && item.cities_id.length > 0
        ? item.cities_id.map((city) => city?.city_name).join(", ")
        : "-"
    }
    arrow
  >
    <span>
      {Array.isArray(item?.cities_id) && item.cities_id.length > 0
        ? item.cities_id.map((city) => city?.city_name).join(", ")
        : "-"}
    </span>
  </Tooltip>
</TableCell>


                  <TableCell align="center" sx={{ fontSize: "13px" }}>
                    {item?.description}
                  </TableCell>
                  <TableCell align="center">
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
                    <VisibilityIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => handleView(item)} />
                    <EditIcon fontSize="small" sx={{ mx: 1, cursor: "pointer" }} onClick={() => handleEdit(item)} />
                    <DeleteIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => handleDelete(item._id)} />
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
          />
        </TableContainer>
      )}

      {showAddModel && <AddOtherCharges showAddModel={showAddModel} setShowAddModel={setShowAddModel} />}
      {showEditModel && (
        <EditOtherCharges showEditModel={showEditModel} setShowEditModel={setShowEditModel} selectedRow={selectedRow} />
      )}
      {showViewModel && (
        <ViewOtherCharges selectedRow={selectedRow} showViewModel={showViewModel} setShowViewModel={setShowViewModel} />
      )}
    </>
  );
};

export default OtherCharges;
