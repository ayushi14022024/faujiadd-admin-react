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
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Checkbox,
  Tooltip
} from "@mui/material";

import {
  successNotification,
  errorNotification,
} from "../../../common/toast/toast";

import {
  deleteBikeBrandFaqApi,
  getAllBikeBrandFaqApi,
  ActiveInactiveApi,
  multipledeleteBikeBrandFaqApi
} from "../../../slices/Bike/bikebrandfaqSlice";
import { getAllBikeBrandActiveApi } from "../../../slices/Bike/bikebrandSlice";

import AddBikeBrandFaq from "./AddBikeBrandFaq";
import ViewBikeBrandFaq from "./ViewBikeBrandFaq";
import EditBikeBrandFaq from "./EditBikeBrandFaq";

const BikeBrandFaq = () => {
  const dispatch = useDispatch();
  const { loading, BikeBrandFaqDetails = [] } = useSelector(
    (state) => state.bikebrandfaqSlice
  );
  const { BikeBrandDetails = [] } = useSelector(
    (state) => state.bikebrandSlice
  );

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedBrandId, setSelectedBrandId] = useState("");

  useEffect(() => {
    dispatch(getAllBikeBrandActiveApi());
    dispatch(getAllBikeBrandFaqApi());
  }, [dispatch]);

  const handleFilter = () => {
    const filterPayload = {
      brand_id: selectedBrandId || null
    };
    dispatch(getAllBikeBrandFaqApi(filterPayload));
  };

  const handleResetFilter = () => {
    setSelectedBrandId("");
    dispatch(getAllBikeBrandFaqApi());
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleAdd = () => setShowAddModel(true);

  const handleEdit = (BikeBrandFaq) => {
    setSelectedRow(BikeBrandFaq);
    setShowEditModel(true);
  };

  const handleView = (BikeBrandFaq) => {
    setSelectedRow(BikeBrandFaq);
    setShowViewModel(true);
  };

  const handleDelete = (BikeBrandFaqId) => {
    if (window.confirm("Are you sure you want to delete this Bike FAQ?")) {
      dispatch(deleteBikeBrandFaqApi(BikeBrandFaqId))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllBikeBrandFaqApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete Bike FAQ.");
          }
        })
        .catch(() => {
          errorNotification("An error occurred while deleting the Bike FAQ.");
        });
    }
  };

  const handleMultipleDelete = () => {
    if (selectedIds.length === 0)
      return errorNotification("Please select at least one record.");
    if (window.confirm("Are you sure you want to delete all selected Brand Faq?")) {
      dispatch(multipledeleteBikeBrandFaqApi(selectedIds)).then((res) => {
        if (res?.status === true) {
          dispatch(getAllBikeBrandFaqApi());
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

  const paginatedData = BikeBrandFaqDetails.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = paginatedData.map((item) => item._id);
      setSelectedIds((prev) => [...new Set([...prev, ...allIds])]);
    } else {
      const unselected = paginatedData.map((item) => item._id);
      setSelectedIds((prev) => prev.filter((id) => !unselected.includes(id)));
    }
  };

  const handleStatusToggle = (item) => {
    const formData = new FormData();
    formData.append("_id", item._id);
    formData.append("activestatus", !item.activestatus);

    dispatch(ActiveInactiveApi(formData)).then((res) => {
      if (res?.status === true) {
        successNotification(res?.message || "Status updated successfully");
        dispatch(getAllBikeBrandFaqApi());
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
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Brand FAQ Management
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
              <FormControl size="small" sx={{ minWidth: 200 }}>
                <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>Brand</InputLabel>
                <Select
                  value={selectedBrandId}
                  label="Brand"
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
                  {BikeBrandDetails.map((brand) => (
                    <MenuItem key={brand._id} value={brand._id}>
                      {brand.brand_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                onClick={handleFilter}
                variant="contained"
                size="small"
                sx={{ backgroundColor: "#006400", textTransform: "none" }}
              >
                Filter
              </Button>
              <Button
                onClick={handleResetFilter}
                variant="outlined"
                size="small"
                sx={{ textTransform: "none" }}
              >
                Reset
              </Button>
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
                Add Brand Faq
              </Button>
              <Button
                onClick={handleMultipleDelete}
                variant="outlined"
                size="small"
                color="error"
              >
                Delete Selected
              </Button>
            </Box>
          </Box>

          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#002F5F", height: 40 }}>
                <TableCell padding="checkbox">
                  <Checkbox
                    color="primary"
                    checked={paginatedData.length > 0 && paginatedData.every((item) => selectedIds.includes(item._id))}
                    onChange={handleSelectAll}
                  />
                </TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>S.No.</TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>Brand Name</TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>Question</TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>Answer</TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>Status</TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500, minWidth: 200 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((item, index) => (
                <TableRow key={item._id}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      color="primary"
                      checked={selectedIds.includes(item._id)}
                      onChange={() => handleSelectRow(item._id)}
                    />
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                    {(page * rowsPerPage) + index + 1}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                    {item?.brand_id?.brand_name}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", py: 0.5 }}>
                    {item?.question}
                  </TableCell>
                  <TableCell align="center" sx={{ fontSize: "13px", py: 0.5, maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <Tooltip title={item?.answer || ""} arrow>
                      <span>{item?.answer}</span>
                    </Tooltip>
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
            count={BikeBrandFaqDetails.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ fontSize: "12px" }}
          />
        </TableContainer>
      )}

      {showAddModel && <AddBikeBrandFaq showAddModel={showAddModel} setShowAddModel={setShowAddModel} />}
      {showEditModel && <EditBikeBrandFaq showEditModel={showEditModel} setShowEditModel={setShowEditModel} selectedRow={selectedRow} />}
      {showViewModel && <ViewBikeBrandFaq selectedRow={selectedRow} showViewModel={showViewModel} setShowViewModel={setShowViewModel} />}
    </>
  );
};

export default BikeBrandFaq;
