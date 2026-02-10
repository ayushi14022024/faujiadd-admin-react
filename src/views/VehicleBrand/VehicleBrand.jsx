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
} from "@mui/material";

import {
  successNotification,
  errorNotification,
} from "../../common/toast/toast";

import {
  deleteVehicleBrandApi,
  getAllVehicleBrandApi,
  ActiveInactiveApi 
} from "../../slices/vehiclebrandSlice";

import AddVehicleBrand from "./AddVehicleBrand";
import ViewVehicleBrand from "./ViewVehicleBrand";
import EditVehicleBrand from "./EditVehicleBrand";

const VehicleBrand = () => {
  const dispatch = useDispatch();
  const { loading, VehicleBrandDetails = [] } = useSelector(
    (state) => state.vehiclebrandSlice
  );

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("brand_name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    dispatch(getAllVehicleBrandApi());
  }, [dispatch]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleAdd = () => setShowAddModel(true);
  const handleEdit = (brand) => {
    setSelectedRow(brand);
    setShowEditModel(true);
  };
  const handleView = (brand) => {
    setSelectedRow(brand);
    setShowViewModel(true);
  };

  const handleDelete = (brandId) => {
    if (window.confirm("Are you sure you want to delete this Vehicle Brand?")) {
      dispatch(deleteVehicleBrandApi(brandId))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllVehicleBrandApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete Vehicle Brand.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the Vehicle Brand.");
        });
    }
  };

  // Filter + Sort
  const filteredAndSortedData = VehicleBrandDetails
    .filter((item) =>
      item?.brand_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.order?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const getFieldValue = (item) => {
        switch (sortField) {
          case "brand_name":
            return item?.brand_name?.toLowerCase() || "";
           case "order": return Number(item?.order) || 0;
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

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };
const headerLabels = {
  brand_name: "Brand Name",
  brand_logo: "Brand Logo", // ✅ Changed from Vehicle Name
   order:'Order'
 
};


const handleStatusToggle = (item) => {
   const formData = new FormData();
      formData.append("_id", item._id);
      formData.append("activestatus", !item.activestatus);

  dispatch(ActiveInactiveApi(formData)).then((res) => {
    if (res?.status === true) {
      successNotification(res?.message || "Status updated successfully");
      dispatch(getAllVehicleBrandApi());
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
              Brand Management
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center" }}>
              <TextField
                size="small"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  mr: 2,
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
                Add Brand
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
                                            {["brand_name", "brand_logo","order"].map((field) => (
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
                 .map((brand, index) => (
                                                                              <TableRow key={brand._id}>
                                                                                  <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                                                                      {(page * rowsPerPage) + index + 1}
                                                                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {brand?.brand_name}
                    </TableCell>
                    <TableCell align="center" sx={{ py: 0.5 }}>
                      <img
                        src={`${brand?.brand_logo}`}
                        style={{
                          height: "35px",
                          width: "35px",
                          borderRadius: "50%",
                        }}
                        alt="logo"
                      />
                    </TableCell>
                  
                   
                     <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {brand?.order}
                    </TableCell>

                           <TableCell align="center" sx={{ py: 0.5 }}>
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          fontSize: "11px",
                          textTransform: "none",
                          color: brand.activestatus ? "green" : "red",
                          borderColor: brand.activestatus ? "green" : "red",
                        }}
                        onClick={() => handleStatusToggle(brand)}
                      >
                        {brand.activestatus ? "Deactivate" : "Activate"}
                      </Button>
                    </TableCell>

                    <TableCell align="center" sx={{ py: 0.5 }}>
                      <VisibilityIcon
                        fontSize="small"
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleView(brand)}
                      />
                      <EditIcon
                        fontSize="small"
                        sx={{ mx: 1, cursor: "pointer" }}
                        onClick={() => handleEdit(brand)}
                      />
                      <DeleteIcon
                        fontSize="small"
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleDelete(brand._id)}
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
        <AddVehicleBrand showAddModel={showAddModel} setShowAddModel={setShowAddModel} />
      )}
      {showEditModel && (
        <EditVehicleBrand
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}
      {showViewModel && (
        <ViewVehicleBrand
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

export default VehicleBrand;
