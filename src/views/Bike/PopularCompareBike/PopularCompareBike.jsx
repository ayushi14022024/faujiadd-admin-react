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
  Tooltip,
} from "@mui/material";

import {
  deletePopularCompareBikeApi,
  getAllPopularCompareBikeApi,
  ActiveInactiveApi
} from "../../../slices/Bike/popularcomparebikeSlice";
import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";
import AddPopularCompareBike from "./AddPopularCompareBike";
import ViewPopularCompareBike from "./ViewPopularCompareBike";
import EditPopularCompareBike from "./EditPopularCompareBike";

const headerLabels = [
  { key: "Bike1_details.brand_id.brand_name", label: "Bike 1 Brand" },
  { key: "Bike1_details.vehicle_id.vehicle_name", label: "Bike 1 Model" },
  { key: "Bike1_details.variant_id.variant_name", label: "Bike 1 Variant" },
  { key: "Bike2_details.brand_id.brand_name", label: "Bike 2 Brand" },
  { key: "Bike2_details.vehicle_id.vehicle_name", label: "Bike 2 Model" },
  { key: "Bike2_details.variant_id.variant_name", label: "Bike 2 Variant" },
];

const PopularCompareBike = () => {
  const dispatch = useDispatch();
  const { loading, PopularCompareBikeDetails = [] } = useSelector(
    (state) => state.popularcomparebikeSlice || {}
  );

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);

  const [selectedRow, setSelectedRow] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    dispatch(getAllPopularCompareBikeApi());
  }, [dispatch]);
  const handleStatusToggle = (item) => {
         const formData = new FormData();
            formData.append("_id", item._id);
            formData.append("activestatus", !item.activestatus);
      
        dispatch(ActiveInactiveApi(formData)).then((res) => {
          if (res?.status === true) {
            successNotification(res?.message || "Status updated successfully");
            dispatch(getAllPopularCompareBikeApi());
          } else {
            errorNotification(res?.message || "Failed to update status");
          }
        });
      };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      dispatch(deletePopularCompareBikeApi(id)).then((res) => {
        if (res?.status) {
          dispatch(getAllPopularCompareBikeApi());
        }
      });
    }
  };

  const getNestedValue = (obj, path) => {
    return path.split(".").reduce((acc, key) => acc?.[key], obj);
  };

  const filteredAndSortedData = PopularCompareBikeDetails.filter((item) => {
    return headerLabels.some(({ key }) => {
      const val = getNestedValue(item, key);
      return val?.toString().toLowerCase().includes(searchTerm.toLowerCase());
    });
  }).sort((a, b) => {
    if (!sortField) return 0;
    const valA = getNestedValue(a, sortField)?.toLowerCase() || "";
    const valB = getNestedValue(b, sortField)?.toLowerCase() || "";
    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <TableContainer component={Paper} sx={{ mt: 2, mx: "auto", width: "95%" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Popular Bike Comparisions
            </Typography>
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <TextField
                size="small"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{ width: 200 }}
              />
              <Button
                onClick={() => setShowAddModel(true)}
                variant="contained"
                size="small"
                sx={{ backgroundColor: "#002F5F", textTransform: "none" }}
              >
                Add Compare
              </Button>
            </Box>
          </Box>

          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#002F5F" }}>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", whiteSpace: "nowrap" }}>
                  S.No
                </TableCell>
                {headerLabels.map(({ key, label }) => (
                  <TableCell
                    key={key}
                    align="center"
                    sx={{
                      color: "#fff",
                      fontSize: "13px",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                    onClick={() => {
                      if (sortField === key) {
                        setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
                      } else {
                        setSortField(key);
                        setSortOrder("asc");
                      }
                    }}
                  >
                    {label} {sortField === key ? (sortOrder === "asc" ? "🔼" : "🔽") : ""}
                  </TableCell>
                ))}
                  <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                                                  Status
                                                </TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", whiteSpace: "nowrap" }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredAndSortedData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <TableRow key={item._id}>
                    <TableCell align="center" sx={{ fontSize: "13px", whiteSpace: "nowrap" }}>
                      {(page * rowsPerPage) + index + 1}
                    </TableCell>
                    {headerLabels.map(({ key }) => (
                      <TableCell
                        key={key}
                        align="center"
                        sx={{
                          fontSize: "13px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          maxWidth: 180,
                        }}
                      >
                        <Tooltip title={getNestedValue(item, key)}>
                          <span>{getNestedValue(item, key)}</span>
                        </Tooltip>
                      </TableCell>
                    ))}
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
                    <TableCell align="center" sx={{ whiteSpace: "nowrap" }}>
                      <VisibilityIcon
                        sx={{ cursor: "pointer", fontSize: "18px", mr: 1 }}
                        onClick={() => {
                          setSelectedRow(item);
                          setShowViewModel(true);
                        }}
                      />
                      <EditIcon
                        sx={{ cursor: "pointer", fontSize: "18px", mr: 1 }}
                        onClick={() => {
                          setSelectedRow(item);
                          setShowEditModel(true);
                        }}
                      />
                      <DeleteIcon
                        sx={{ cursor: "pointer", fontSize: "18px" }}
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
            onPageChange={(_, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
          />
        </TableContainer>
      )}

      {showAddModel && (
        <AddPopularCompareBike showAddModel={showAddModel} setShowAddModel={setShowAddModel} />
      )}
      {showEditModel && (
        <EditPopularCompareBike showEditModel={showEditModel} setShowEditModel={setShowEditModel} selectedRow={selectedRow} />
      )}
      {showViewModel && (
        <ViewPopularCompareBike showViewModel={showViewModel} setShowViewModel={setShowViewModel} selectedRow={selectedRow} />
      )}
    </>
  );
};

export default PopularCompareBike;
