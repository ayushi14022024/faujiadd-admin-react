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
  deleteEntitlementApi,
  getAllEntitlementApi,
  ActiveInactiveApi
} from "../../slices/entitlementSlice";

import AddEntitlement from "./AddEntitlement";

import EditEntitlement from "./EditEntitlement";

const Entitlements = () => {
  const dispatch = useDispatch();
  const { loading, EntitlementDetails = [] } = useSelector(
    (state) => state.entitlementSlice
  );

  const [showAddModel, setShowAddModel] = useState(false);

  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // New states for search and sorting
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("amount");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    dispatch(getAllEntitlementApi());
  }, [dispatch]);


 const handleStatusToggle = (item) => {
     const formData = new FormData();
        formData.append("_id", item._id);
        formData.append("activestatus", !item.activestatus);
  
    dispatch(ActiveInactiveApi(formData)).then((res) => {
      if (res?.status === true) {
        successNotification(res?.message || "Status updated successfully");
        dispatch(getAllEntitlementApi());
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

  const handleEdit = (Entitlement) => {
    setSelectedRow(Entitlement);
    setShowEditModel(true);
  };


  const handleDelete = (EntitlementId) => {
    if (window.confirm("Are you sure you want to delete this Entitlement?")) {
      dispatch(deleteEntitlementApi(EntitlementId))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllEntitlementApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete Entitlement.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the Entitlement.");
        });
    }
  };

  // Filter and sort data
  const filteredAndSortedData = EntitlementDetails
    .filter((item) =>
      item?.user_category_id?.user_category_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.price_label?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.amount?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const getFieldValue = (item) => {
        switch (sortField) {
          case "price_label":
            return item?.price_label?.toLowerCase() || "";
          case "user_category_name":
            return item?.user_category_id?.user_category_name?.toLowerCase() || "";
          case "amount": return Number(item?.order) || 0;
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
    user_category_name: "User Category Name",
    price_label: "Price Label",
    amount: "Amount",
    sign: "Sign"


  };

  const priceLabelMap = {
    csd_base_price: "CSD Basic Price",
    CSD_ex_showroom_price: "CSD Ex Showroom Price",
    exshowroom_civil_price: "Civil Ex Showroom Price"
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
              Entitlement Management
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
                Add Entitlement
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
                {["price_label", "user_category_name", "amount", "sign"].map((field) => (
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
                      {priceLabelMap[item?.price_label] || item?.price_label}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px" }}>
                      {item?.user_category_id?.user_category_name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {item?.amount}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                      {item?.sign}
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
        <AddEntitlement
          showAddModel={showAddModel}
          setShowAddModel={setShowAddModel}
        />
      )}
      {showEditModel && (
        <EditEntitlement
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}

    </>
  );
};

export default Entitlements;
