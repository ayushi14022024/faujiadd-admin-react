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
  deleteIDVCalculatorApi,
  getAllIDVCalculatorApi,
  ActiveInactiveApi
} from "../../slices/IDVCalculatorSlice";

import AddIDVCalculator from "./AddIDVCalculator";
import ViewIDVCalculator from "./ViewIDVCalculator";
import EditIDVCalculator from "./EditIDVCalculator";

const IDVCalculators = () => {
  const dispatch = useDispatch();
  const { loading, IDVCalculatorDetails = [] } = useSelector(
    (state) => state.IDVCalculatorSlice
  );

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("premium_calculated_on");
  const [sortDepreciation, setSortDepreciation] = useState("asc");

  useEffect(() => {
    dispatch(getAllIDVCalculatorApi());
  }, [dispatch]);

 const handleStatusToggle = (item) => {
     const formData = new FormData();
        formData.append("_id", item._id);
        formData.append("activestatus", !item.activestatus);
  
    dispatch(ActiveInactiveApi(formData)).then((res) => {
      if (res?.status === true) {
        successNotification(res?.message || "Status updated successfully");
        dispatch(getAllIDVCalculatorApi());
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
    if (window.confirm("Are you sure you want to delete this Premium Calculated On?")) {
      dispatch(deleteIDVCalculatorApi(id))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllIDVCalculatorApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting.");
        });
    }
  };

  const filteredAndSortedData = IDVCalculatorDetails
    .filter((item) =>
      item?.premium_calculated_on?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.depreciation?.toString().toLowerCase().includes(searchTerm.toLowerCase()) 
    )
      .sort((a, b) => {
      const getFieldValue = (item) => {
        switch (sortField) {
         
          case "premium_calculated_on":
            return item?.premium_calculated_on?.toLowerCase() || "";
           case "depreciation": return Number(item?.depreciation) || 0;
          default:
            return "";
        }
      };
      const aVal = getFieldValue(a);
      const bVal = getFieldValue(b);
      if (aVal < bVal) return sortDepreciation === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDepreciation === "asc" ? 1 : -1;
      return 0;
    });
  const headerLabels = {

    premium_calculated_on: 'Premium Calculated On Name',
     depreciation:'Depreciation',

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
              Premium Calculated On Management
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <TextField
                size="small"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  mr: 2,
                  width: 180,
                  "& .MuiOutlinedInput-root": {
                    height: "35px",
                    fontSize: "13px",
                  },
                  "& input": {
                    padding: "6px 10px",
                  },
                }}
              />
              {/* <Button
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
                Add Premium Calculated On
              </Button> */}
            </Box>
          </Box>

          <Table size="small">
          <TableHead>
                      <TableRow sx={{ backgroundColor: "#002F5F", height: 40 }}>
                      
                        {["depreciation","premium_calculated_on"].map((field) => (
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
                                setSortDepreciation(sortDepreciation === "asc" ? "desc" : "asc");
                              } else {
                                setSortField(field);
                                setSortDepreciation("asc");
                              }
                            }}
                          >
                            {headerLabels[field]}{" "}
                            {sortField === field
                              ? sortDepreciation === "asc"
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
                                                                          {item?.depreciation}
                                                                        </TableCell>
                   <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
  {{
    exshowroom_civil_price: "Civil Ex Showroom Price",
    csd_base_price: "CSD Basic Price"
  }[item?.premium_calculated_on] || item?.premium_calculated_on}
</TableCell>
                     <TableCell align="center" sx={{ py: 0.5 }}>
                                          <Button
                                            variant="outlined"
                                            size="small"
                                            sx={{
                                              fontSize: "11px",
                                              textTransform: "none",
                                              color: item.activestatus ? "green" : "red",
                                              bdepreciationColor: item.activestatus ? "green" : "red",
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
                      {/* <DeleteIcon
                        fontSize="small"
                        sx={{ cursor: "pointer" }}
                        onClick={() => handleDelete(item._id)}
                      /> */}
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
        <AddIDVCalculator
          showAddModel={showAddModel}
          setShowAddModel={setShowAddModel}
        />
      )}
      {showEditModel && (
        <EditIDVCalculator
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}
      {showViewModel && (
        <ViewIDVCalculator
          selectedRow={selectedRow}
          showViewModel={showViewModel}
          setShowViewModel={setShowViewModel}
        />
      )}
    </>
  );
};

export default IDVCalculators;
