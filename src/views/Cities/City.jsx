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
  deleteCityApi,
  getAllCityApi,
  ActiveInactiveApi
} from "../../slices/citySlice";

import AddCity from "./AddCity";
import ViewCity from "./ViewCity";
import EditCity from "./EditCity";

const Cities = () => {
  const dispatch = useDispatch();
  const { loading, CityDetails = [] } = useSelector((state) => state.citySlice);

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("city_name");
  const [sortOrder, setSortOrder] = useState("asc");

  const [filterState, setFilterState] = useState("");
  const [filteredCities, setFilteredCities] = useState([]);

  useEffect(() => {
    dispatch(getAllCityApi());
  }, [dispatch]);

  useEffect(() => {
    setFilteredCities(CityDetails);
  }, [CityDetails]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleAdd = () => setShowAddModel(true);
  const handleEdit = (city) => {
    setSelectedRow(city);
    setShowEditModel(true);
  };
  const handleView = (city) => {
    setSelectedRow(city);
    setShowViewModel(true);
  };

useEffect(() => {
  const filtered = CityDetails.filter((city) => {
    const matchesSearch =
      city?.city_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city?.state_id?.state_name?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesState = filterState
      ? city?.state_id?.state_name === filterState
      : true;

    return matchesSearch && matchesState;
  });
  setFilteredCities(filtered);
  setPage(0);
}, [searchTerm, filterState, CityDetails]);

  const handleDelete = (cityId) => {
    if (window.confirm("Are you sure you want to delete this city?")) {
      dispatch(deleteCityApi(cityId))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllCityApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete city.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the city.");
        });
    }
  };

  const handleFilter = () => {
    const filtered = CityDetails.filter((city) => {
      const matchesSearch =
        city?.city_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        city?.state_id?.state_name?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesState = filterState
        ? city?.state_id?.state_name === filterState
        : true;

      return matchesSearch && matchesState;
    });
    setFilteredCities(filtered);
    setPage(0);
  };

  const handleReset = () => {
    setSearchTerm("");
    setFilterState("");
    setFilteredCities(CityDetails);
    setPage(0);
  };

  const sortedCities = [...filteredCities].sort((a, b) => {
    const aVal = sortField === "state_name" ? a?.state_id?.state_name : a[sortField];
    const bVal = sortField === "state_name" ? b?.state_id?.state_name : b[sortField];
    if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
    if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const stateNames = Array.from(
    new Set(CityDetails.map((city) => city?.state_id?.state_name).filter(Boolean))
  );

  const headerLabels = {
    state_name: "State Name",
    city_name: "City Name",
  };

  const handleStatusToggle = (item) => {
     const formData = new FormData();
        formData.append("_id", item._id);
        formData.append("activestatus", !item.activestatus);
  
    dispatch(ActiveInactiveApi(formData)).then((res) => {
      if (res?.status === true) {
        successNotification(res?.message || "Status updated successfully");
        dispatch(getAllCityApi());
      } else {
        errorNotification(res?.message || "Failed to update status");
      }
    });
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
    }}
  >
    
    <Typography variant="h6" sx={{ fontWeight: 600 }}>
     City Management
    </Typography>
 

<FormControl size="small" sx={{ minWidth: 180 }}>
  <InputLabel sx={{ fontSize: "13px", lineHeight: 1 }}>State</InputLabel>
  <Select
    value={filterState}
    onChange={(e) => setFilterState(e.target.value)}
    label="State"
    sx={{
      fontSize: "13px",
      "& .MuiSelect-select": {
        paddingTop: "6px",
        paddingBottom: "6px",
      },
    }}
  >
    <MenuItem value="">All States</MenuItem>
    {stateNames.map((state, i) => (
      <MenuItem key={i} value={state}>
        {state}
      </MenuItem>
    ))}
  </Select>
</FormControl>

    
      {/* Filter & Reset */}
      <Button
       onClick={handleFilter}
        variant="contained"
        size="small"
        sx={{ backgroundColor: "#006400", textTransform: "none", fontSize: "12px", px: 3.5 }}
      >
        Filter
      </Button>
      <Button
      onClick={handleReset}
        variant="outlined"
        size="small"
        sx={{ textTransform: "none", fontSize: "12px", px: 3.5 }}
      >
        Reset
      </Button>

 <TextField
                size="small"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
      minWidth: 150,
      "& .MuiOutlinedInput-root": {
        height: 32,
        fontSize: "13px",
      },
      "& input": {
        padding: "4px 8px",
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
      Add City
    </Button>
  </Box>



          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#002F5F", height: 40 }}>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                  S.No.
                </TableCell>
                {["state_name", "city_name"].map((field) => (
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
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500, minWidth: 200 }}>
                  Action
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {sortedCities
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((city, index) => (
                  <TableRow key={city._id}>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {page * rowsPerPage + index + 1}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {city?.state_id?.state_name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {city?.city_name}
                    </TableCell>
                        <TableCell align="center" sx={{ py: 0.5 }}>
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          fontSize: "11px",
                          textTransform: "none",
                          color: city.activestatus ? "green" : "red",
                          borderColor: city.activestatus ? "green" : "red",
                        }}
                        onClick={() => handleStatusToggle(city)}
                      >
                        {city.activestatus ? "Deactivate" : "Activate"}
                      </Button>
                    </TableCell>
                    <TableCell align="center" sx={{ py: 0.5 }}>
                      <VisibilityIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => handleView(city)} />
                      <EditIcon fontSize="small" sx={{ mx: 1, cursor: "pointer" }} onClick={() => handleEdit(city)} />
                      <DeleteIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => handleDelete(city._id)} />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={sortedCities.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ fontSize: "12px" }}
          />
        </TableContainer>
      )}

      {showAddModel && <AddCity showAddModel={showAddModel} setShowAddModel={setShowAddModel} />}
      {showEditModel && <EditCity showEditModel={showEditModel} setShowEditModel={setShowEditModel} selectedRow={selectedRow} />}
      {showViewModel && <ViewCity selectedRow={selectedRow} showViewModel={showViewModel} setShowViewModel={setShowViewModel} />}
    </>
  );
};

export default Cities;
