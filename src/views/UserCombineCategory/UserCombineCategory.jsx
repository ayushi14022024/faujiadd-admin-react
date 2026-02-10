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
  deleteUserCombineCategoryApi,
  getAllUserCombineCategoryApi,
  ActiveInactiveApi
} from "../../slices/usercombinecategorySlice";

import AddUserCombineCategory from "./AddUserCombineCategory";
import ViewUserCombineCategory from "./ViewUserCombineCategory";
import EditUserCombineCategory from "./EditUserCombineCategory";

const UserCombineCategory = () => {
  const dispatch = useDispatch();
  const { loading, UserCombineCategoryDetails = [] } = useSelector(
    (state) => state.usercombinecategorySlice
  );

  const [showAddModel, setShowAddModel] = useState(false);
  const [showViewModel, setShowViewModel] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Controlled filters
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // Temporary UI states
  const [tempSearchTerm, setTempSearchTerm] = useState("");
  const [tempCategoryFilter, setTempCategoryFilter] = useState("");

  const [sortField, setSortField] = useState("user_combine_category_name");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    dispatch(getAllUserCombineCategoryApi());
  }, [dispatch]);

        const handleStatusToggle = (item) => {
                   const formData = new FormData();
                      formData.append("_id", item._id);
                      formData.append("activestatus", !item.activestatus);
                
                  dispatch(ActiveInactiveApi(formData)).then((res) => {
                    if (res?.status === true) {
                      successNotification(res?.message || "Status updated successfully");
                      dispatch(getAllUserCombineCategoryApi());
                    } else {
                      errorNotification(res?.message || "Failed to update status");
                    }
                  });
                };

  const uniqueCategories = Array.from(
    new Set(
      UserCombineCategoryDetails.map(
        (item) => item?.user_category_id?.user_category_name
      )
    )
  ).filter(Boolean);

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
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
    if (
      window.confirm("Are you sure you want to delete this User Combine Category?")
    ) {
      dispatch(deleteUserCombineCategoryApi(id))
        .then((res) => {
          if (res?.status === true) {
            dispatch(getAllUserCombineCategoryApi());
            successNotification(res?.message);
          } else {
            errorNotification(res?.message || "Failed to delete.");
          }
        })
        .catch(() => {
          errorNotification("Error occurred while deleting.");
        });
    }
  };

  const handleApplyFilter = () => {
    setSearchTerm(tempSearchTerm);
    setCategoryFilter(tempCategoryFilter);
    setPage(0);
  };

  const handleResetFilter = () => {
    setTempSearchTerm("");
    setTempCategoryFilter("");
    setSearchTerm("");
    setCategoryFilter("");
    setPage(0);
  };

  const filteredAndSortedData = UserCombineCategoryDetails
    .filter((item) => {
      const category = item?.user_category_id?.user_category_name?.toLowerCase() || "";
      const service = item?.user_service_id?.user_service_name?.toLowerCase() || "";
      const payLevel = item?.user_paylevel_id?.user_paylevel_number?.toString().toLowerCase() || "";
      const frompayLevel = item?.from_user_paylevel_id?.user_paylevel_number?.toString().toLowerCase() || "";
      const combineCategory = item?.user_combine_category_name?.toLowerCase() || "";

      const matchSearch =
        category.includes(searchTerm.toLowerCase()) ||
        service.includes(searchTerm.toLowerCase()) ||
        payLevel.includes(searchTerm.toLowerCase()) ||
          frompayLevel.includes(searchTerm.toLowerCase()) ||
        combineCategory.includes(searchTerm.toLowerCase());

      const matchCategory =
        !categoryFilter || category === categoryFilter.toLowerCase();

      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      const getField = (item) => {
        switch (sortField) {
          case "user_category_name":
            return item?.user_category_id?.user_category_name?.toLowerCase() || "";
          case "user_service_name":
            return item?.user_service_id?.user_service_name?.toLowerCase() || "";
          case "user_paylevel_number":
            return Number(item?.user_paylevel_id?.user_paylevel_number) || 0;
                 case "from_user_paylevel_id":
            return Number(item?.from_user_paylevel_id?.user_paylevel_number) || 0;
          case "user_combine_category_name":
            return item?.user_combine_category_name?.toLowerCase() || "";
          default:
            return "";
        }
      };
      const aVal = getField(a);
      const bVal = getField(b);
      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  const headerLabels = {
    user_category_name: "Category Name",
    user_service_name: "Service Name",
    user_paylevel_number: "To Pay Level Number",
      from_user_paylevel_number: "From Pay Level Number",
    user_combine_category_name: "User Combine Category Name",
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
             User Combine Category Management
            </Typography>


<Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
   <FormControl size="small" sx={{ minWidth: 200 }}>
                  <InputLabel sx={{ fontSize: "12px", lineHeight: "1" }}>Filter by Category</InputLabel>
                  <Select
                     value={tempCategoryFilter}
                  label="Filter by Category"
                  onChange={(e) => setTempCategoryFilter(e.target.value)}
                    sx={{
                      height: 32,
                      fontSize: "12px",
                      padding: 0,
                      "& .MuiSelect-select": {
                        paddingTop: "4px",
                        paddingBottom: "4px",
                      },
                    }}
                  >
                    <MenuItem value="">All Categories</MenuItem>
                    {uniqueCategories.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
                    </MenuItem>
                  ))}
                  </Select>
                </FormControl>
              

  {/* Filter & Reset Buttons */}
 <Button
                variant="contained"
                size="small"
                onClick={handleApplyFilter}
    sx={{ backgroundColor: "#006400", textTransform: "none", fontSize: "12px", px: 1.5 }}
  
              >
                Filter
              </Button>

              <Button
                variant="outlined"
                onClick={handleResetFilter}
                  size="small"
    sx={{ textTransform: "none", fontSize: "12px", px: 1.5 }}
              >
                Reset
              </Button>

 
  <Box sx={{ display: "flex", alignItems: "center", gap: 1, ml: "50px" }}>
    <TextField
      size="small"
      placeholder="Search"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      sx={{
        width: 200,
        "& .MuiOutlinedInput-root": { height: "35px", fontSize: "12px" },
        "& input": { padding: "6px 12px" },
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
     Add User Combine Category
    </Button>
  </Box>
</Box>




          </Box>




          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#002F5F", height: 40 }}>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "10" }}>
                  S.No.
                </TableCell>
                {["user_category_name", "user_service_name", "user_paylevel_number",  "from_user_paylevel_number","user_combine_category_name"].map((field) => (
                  <TableCell
                    key={field}
                    align="center"
                    onClick={() => {
                      if (sortField === field) {
                        setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                      } else {
                        setSortField(field);
                        setSortOrder("asc");
                      }
                    }}
                    sx={{
                      color: "#fff",
                      fontSize: "12px",
                      fontWeight: 500,
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    {headerLabels[field]}{" "}
                    {sortField === field ? (sortOrder === "asc" ? "🔼" : "🔽") : ""}
                  </TableCell>
                ))}
                  <TableCell align="center" sx={{ color: "#fff", fontSize: "12px", fontWeight: 500 }}>
                                                  Status
                                                </TableCell>
                <TableCell align="center" sx={{ color: "#fff", fontSize: "12px" }}>
                  Action
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredAndSortedData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => (
                  <TableRow key={item._id}>
                    <TableCell align="center" sx={{ fontSize: "12px" }}>
                      {page * rowsPerPage + index + 1}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "12px" }}>
                      {item?.user_category_id?.user_category_name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "12px" }}>
                      {item?.user_service_id?.user_service_name}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "12px" }}>
                      {item?.user_paylevel_id?.user_paylevel_number}
                    </TableCell>
                     <TableCell align="center" sx={{ fontSize: "12px" }}>
                      {item?.from_user_paylevel_id?.user_paylevel_number}
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize: "12px" }}>
                      {item?.user_combine_category_name}
                    </TableCell>
                       <TableCell align="center" sx={{ py: 0.5 }}>
                                                                                  <Button
                                                                                    variant="outlined"
                                                                                    size="small"
                                                                                    sx={{
                                                                                      fontSize: "12px",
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
        <AddUserCombineCategory
          showAddModel={showAddModel}
          setShowAddModel={setShowAddModel}
        />
      )}
      {showEditModel && (
        <EditUserCombineCategory
          showEditModel={showEditModel}
          setShowEditModel={setShowEditModel}
          selectedRow={selectedRow}
        />
      )}
      {showViewModel && (
        <ViewUserCombineCategory
          selectedRow={selectedRow}
          showViewModel={showViewModel}
          setShowViewModel={setShowViewModel}
        />
      )}
    </>
  );
};

export default UserCombineCategory;
