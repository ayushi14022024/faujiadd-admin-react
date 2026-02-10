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
  deleteStateApi,
  getAllStateApi,
  ActiveInactiveApi
} from "../../slices/stateSlice";

import AddState from "./AddState";
import ViewState from "./ViewState";
import EditState from "./EditState";

const States = () => {
  const dispatch = useDispatch();
  const { loading, StateDetails = [] } = useSelector(
    (state) => state.stateSlice
  );

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("state_name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    dispatch(getAllStateApi());
  }, [dispatch]);

    const handleStatusToggle = (item) => {
           const formData = new FormData();
              formData.append("_id", item._id);
              formData.append("activestatus", !item.activestatus);
        
          dispatch(ActiveInactiveApi(formData)).then((res) => {
            if (res?.status === true) {
              successNotification(res?.message || "Status updated successfully");
              dispatch(getAllStateApi());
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

  const handleEdit = (state) => {
    setSelectedRow(state);
    setShowEditModel(true);
  };

  const handleView = (state) => {
    setSelectedRow(state);
    setShowViewModel(true);
  };

  const handleDelete = (stateId) => {
    if (window.confirm("Are you sure you want to delete this State?")) {
      dispatch(deleteStateApi(stateId))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllStateApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete State.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the State.");
        });
    }
  };

  // Filter & sort data
  const filteredAndSortedData = StateDetails
    .filter(
      (state) =>
        state?.state_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        state?.state_code?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aVal = (a[sortField] || "").toString().toLowerCase();
      const bVal = (b[sortField] || "").toString().toLowerCase();
      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
    const headerLabels = {
  state_name: "State Name",
state_code:'State Code'

 
};
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <TableContainer
          component={Paper}
          sx={{ mt: 2, mx: "auto", width: "95%" }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 2,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              State Management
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
                Add State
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
                                                          {["state_name","state_code"].map((field) => (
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
                  .map((state, index) => (
                                                                                        <TableRow key={state._id}>
                                                                                            <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                                                                                {(page * rowsPerPage) + index + 1}
                                                                              </TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontSize: "13px", py: 0.5 }}
                    >
                      {state?.state_name}
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontSize: "13px", py: 0.5 }}
                    >
                      {state?.state_code}
                    </TableCell>
  <TableCell align="center" sx={{ py: 0.5 }}>
                                                              <Button
                                                                variant="outlined"
                                                                size="small"
                                                                sx={{
                                                                  fontSize: "11px",
                                                                  textTransform: "none",
                                                                  color: state.activestatus ? "green" : "red",
                                                                  borderColor: state.activestatus ? "green" : "red",
                                                                }}
                                                                onClick={() => handleStatusToggle(state)}
                                                              >
                                                                {state.activestatus ? "Deactivate" : "Activate"}
                                                              </Button>
                                                            </TableCell>
                    <TableCell align="center" sx={{ py: 0.5 }}>
                      <VisibilityIcon
                        fontSize="small"
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleView(state)}
                      />
                      <EditIcon
                        fontSize="small"
                        sx={{ mx: 1, cursor: "pointer" }}
                        onClick={() => handleEdit(state)}
                      />
                      <DeleteIcon
                        fontSize="small"
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleDelete(state._id)}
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
        <AddState showAddModel={showAddModel} setShowAddModel={setShowAddModel} />
      )}
      {showEditModel && (
        <EditState
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}
      {showViewModel && (
        <ViewState
          selectedRow={selectedRow}
          showViewModel={showViewModel}
          setShowViewModel={setShowViewModel}
        />
      )}
    </>
  );
};

export default States;
