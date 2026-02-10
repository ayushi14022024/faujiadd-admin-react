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
  deleteVehicleTagApi,
  getAllVehicleTagApi,
  ActiveInactiveApi
} from "../../slices/vehicletagSlice";

import AddVehicleTag from "./AddVehicleTag";
import ViewVehicleTag from "./ViewVehicleTag";
import EditVehicleTag from "./EditVehicleTag";

const VehicleTag = () => {
  const dispatch = useDispatch();
  const { loading, VehicleTagDetails = [] } = useSelector(
    (state) => state.vehicletagSlice
  );

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("tag_name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    dispatch(getAllVehicleTagApi());
  }, [dispatch]);

      const handleStatusToggle = (item) => {
                                               const formData = new FormData();
                                                  formData.append("_id", item._id);
                                                  formData.append("activestatus", !item.activestatus);
                                            
                                              dispatch(ActiveInactiveApi(formData)).then((res) => {
                                                if (res?.status === true) {
                                                  successNotification(res?.message || "Status updated successfully");
                                                  dispatch(getAllVehicleTagApi());
                                                } else {
                                                  errorNotification(res?.message || "Failed to update status");
                                                }
                                              });
                                            };

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
const headerLabels = {
  tag_name: "Tag Name",
  slug: "Slug", 
  // brand_name: "Brand Name",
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
    if (window.confirm("Are you sure you want to delete this Tag?")) {
      dispatch(deleteVehicleTagApi(id))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllVehicleTagApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete Tag.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the Tag.");
        });
    }
  };

  const filteredAndSortedData = VehicleTagDetails
    .filter((item) => {
      // const brand = item?.brand_id?.brand_name?.toLowerCase() || "";
       const tagName = item?.tag_name?.toLowerCase() || "";
       const slug = item?.slug?.toLowerCase() || "";
      return (
        // brand.includes(searchTerm.toLowerCase()) ||
      tagName.includes(searchTerm.toLowerCase()) ||
       slug.includes(searchTerm.toLowerCase()) 
      );
    })
    .sort((a, b) => {
      const getFieldValue = (item) => {
        switch (sortField) {
          // case "brand_name":
          //   return item?.brand_id?.brand_name?.toLowerCase() || "";
             case "slug":
            return item?.slug?.toLowerCase() || "";
             case "tag_name":
            return item?.tag_name?.toLowerCase() || "";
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
              Tag Management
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
                Add Tag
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
    {["tag_name","slug"].map((field) => (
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
                      {item?.tag_name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {item?.slug}
                    </TableCell>
                    {/* <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {item?.brand_id?.brand_name}
                    </TableCell> */}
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
        <AddVehicleTag
          showAddModel={showAddModel}
          setShowAddModel={setShowAddModel}
        />
      )}
      {showEditModel && (
        <EditVehicleTag
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}
      {showViewModel && (
        <ViewVehicleTag
          selectedRow={selectedRow}
          showViewModel={showViewModel}
          setShowViewModel={setShowViewModel}
        />
      )}
    </>
  );
};

export default VehicleTag;
