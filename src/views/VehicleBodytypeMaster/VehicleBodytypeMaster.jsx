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
  deleteVehicleBodytypeMasterApi,
  getAllVehicleBodytypeMasterApi,
  ActiveInactiveApi
} from "../../slices/vehiclebodytypemasterSlice";

import AddVehicleBodytypeMaster from "./AddVehicleBodytypeMaster";
import ViewVehicleBodytypeMaster from "./ViewVehicleBodytypeMaster";
import EditVehicleBodytypeMaster from "./EditVehicleBodytypeMaster";

const VehicleBodytypeMasters = () => {
  const dispatch = useDispatch();
  const { loading, VehicleBodytypeMasterDetails = [] } = useSelector(
    (state) => state.vehiclebodytypemasterSlice
  );

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // New states for search and sorting
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("bodytype_name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    dispatch(getAllVehicleBodytypeMasterApi());
  }, [dispatch]);

     const handleStatusToggle = (item) => {
                             const formData = new FormData();
                                formData.append("_id", item._id);
                                formData.append("activestatus", !item.activestatus);
                          
                            dispatch(ActiveInactiveApi(formData)).then((res) => {
                              if (res?.status === true) {
                                successNotification(res?.message || "Status updated successfully");
                                dispatch(getAllVehicleBodytypeMasterApi());
                              } else {
                                errorNotification(res?.message || "Failed to update status");
                              }
                            });
                          };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleAdd = () => {
    setShowAddModel(true);
  };

  const handleEdit = (VehicleBodytypeMaster) => {
    setSelectedRow(VehicleBodytypeMaster);
    setShowEditModel(true);
  };

  const handleView = (VehicleBodytypeMaster) => {
    setSelectedRow(VehicleBodytypeMaster);
    setShowViewModel(true);
  };

  const handleDelete = (VehicleBodytypeMasterId) => {
    if (window.confirm("Are you sure you want to delete this Vehicle Body Type?")) {
      dispatch(deleteVehicleBodytypeMasterApi(VehicleBodytypeMasterId))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllVehicleBodytypeMasterApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete Vehicle Body Type.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the Vehicle Body Type.");
        });
    }
  };

  // Filter and sort data
  const filteredAndSortedData = VehicleBodytypeMasterDetails
    .filter((item) =>
      item?.bodytype_name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aVal = (a[sortField] || "").toString().toLowerCase();
      const bVal = (b[sortField] || "").toString().toLowerCase();
      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    const headerLabels = {
  bodytype_name: "Vehicle Body Type Name",
 icon: "Icon",

 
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
              Body Type Management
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
                Add Vehicle Body Type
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
                                               {["bodytype_name","icon"].map((field) => (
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
                      {item?.bodytype_name}
                    </TableCell>
                     <TableCell align="center" sx={{ py: 0.5 }}>
                                                              <img
                                                                src={item?.icon}
                                                                alt="Vehicle"
                                                                style={{
                                                                  height: "40px",
                                                                  width: "40px",
                                                                  borderRadius: "50%",
                                                                  objectFit: "cover",
                                                                }}
                                                              />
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
                      {/* <VisibilityIcon
                        fontSize="small"
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleView(item)}
                      /> */}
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
        <AddVehicleBodytypeMaster
          showAddModel={showAddModel}
          setShowAddModel={setShowAddModel}
        />
      )}
      {showEditModel && (
        <EditVehicleBodytypeMaster
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}
      {showViewModel && (
        <ViewVehicleBodytypeMaster
          selectedRow={selectedRow}
          showViewModel={showViewModel}
          setShowViewModel={setShowViewModel}
        />
      )}
    </>
  );
};

export default VehicleBodytypeMasters;
