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
    Checkbox,
} from "@mui/material";

import {
    successNotification,
    errorNotification,
} from "../../common/toast/toast";

import {
    deleteThirdPartyPremiumApi,
    getAllThirdPartyPremiumApi,
    ActiveInactiveApi,
    multipledeleteThirdPartyPremiumApi,
} from "../../slices/ThirdPartyPremiumSlice";


import AddThirdPartyPremium from "./AddThirdPartyPremium";
import ViewThirdPartyPremium from "./ViewThirdPartyPremium";
import EditThirdPartyPremium from "./EditThirdPartyPremium";

const ThirdPartyPremium = () => {
    const dispatch = useDispatch();

    const { loading, ThirdPartyPremiumDetails = [] } = useSelector(
        (state) => state.ThirdPartyPremiumSlice
    );

 

    const [showAddModel, setShowAddModel] = useState(false);
    const [showViewModel, setShowViewModel] = useState(false);
    const [showEditModel, setShowEditModel] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const [searchTerm, setSearchTerm] = useState("");
    const [sortField, setSortField] = useState("city_name");
    const [sortOrder, setSortOrder] = useState("asc");

    const [selectedStateId, setselectedStateId] = useState("");
    const [selectedFuelTypeId, setselectedFuelTypeId] = useState("");


    useEffect(() => {
        dispatch(getAllThirdPartyPremiumApi()).then((res) => {
            console.log(res, "third party...............");

        });
    }, [dispatch]);

    const handleStatusToggle = (item) => {
        const formData = new FormData();
        formData.append("_id", item._id);
        formData.append("activestatus", !item.activestatus);

        dispatch(ActiveInactiveApi(formData)).then((res) => {
            if (res?.status === true) {
                successNotification(res?.message || "Status updated successfully");
                dispatch(getAllThirdPartyPremiumApi());
            } else {
                errorNotification(res?.message || "Failed to update status");
            }
        });
    };

    const handleChangePage = (_, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (e) => {
        setRowsPerPage(parseInt(e.target.value, 10));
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
        if (window.confirm("Are you sure you want to delete this Third Party Premium?")) {
            dispatch(deleteThirdPartyPremiumApi(id)).then((res) => {
                if (res?.status === true) {
                    dispatch(getAllThirdPartyPremiumApi());
                    successNotification(res?.message);
                } else {
                    errorNotification(res?.message || "Failed to delete ThirdPartyPremium.");
                }
            });
        }
    };

    const handleMultipleDelete = () => {
        if (selectedIds.length === 0)
            return errorNotification("Please select at least one record.");
        if (
            window.confirm("Are you sure you want to delete all selected Third Party Premium?")
        ) {
            dispatch(multipledeleteThirdPartyPremiumApi(selectedIds)).then((res) => {
                if (res?.status === true) {
                    dispatch(getAllThirdPartyPremiumApi());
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

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allIds = filteredAndSortedData.map((item) => item._id);
            setSelectedIds(allIds);
        } else {
            setSelectedIds([]);
        }
    };


    const filteredAndSortedData = ThirdPartyPremiumDetails.filter((item) => {

        const third_party_calculated_on = item?.third_party_calculated_on?.toLowerCase() || "";
   const calculation_type = item?.calculation_type?.toLowerCase() || "";
      const number_of_years = item?.number_of_years?.toString().toLowerCase() || "";
        return (
            third_party_calculated_on.includes(searchTerm.toLowerCase()) ||
             calculation_type.includes(searchTerm.toLowerCase()) ||
              number_of_years.includes(searchTerm.toLowerCase())
        );
    }).sort((a, b) => {
        const getValue = (item) => {
            switch (sortField) {

                case "third_party_calculated_on":
                    return item?.third_party_calculated_on?.toLowerCase() || "";
   case "calculation_type":
                    return item?.calculation_type?.toLowerCase() || "";
                       case "number_of_years":
                    return Number(item?.number_of_years) || 0;
                default:
                    return "";
            }
        };
        const aVal = getValue(a);
        const bVal = getValue(b);
        if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
        if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
        return 0;
    });

    const headerLabels = {
  
        third_party_calculated_on: "Third Party Calculated On",
number_of_years:"No. Of Years",
calculation_type:"Calculation Type"
    };

    return (
        <>
            {loading ? (
                <Loader />
            ) : (
                <TableContainer component={Paper} sx={{ mt: 2, mx: "auto" }}>
                    {/* FILTER HEADER */}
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
                            Third Party Premium Management
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
                        
                           
                            <TextField
                                size="small"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                sx={{ width: 200 }}
                            />
                            {/* <Button onClick={handleAdd} variant="contained" size="small" sx={{ backgroundColor: "#002F5F",textTransform: "none"  }}>
                                Add Third Party Premium
                            </Button> */}
                            {/* <Button onClick={handleMultipleDelete} variant="outlined" size="small" color="error">
                                Delete Selected
                            </Button> */}
                        </Box>
                    </Box>

                    {/* TABLE */}
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#002F5F", height: 40 }}>
                                {/* <TableCell padding="checkbox">
                                    <Checkbox
                                        color="primary"
                                        checked={selectedIds.length > 0 && selectedIds.length === filteredAndSortedData.length}
                                        onChange={handleSelectAll}
                                    />
                                </TableCell> */}
                                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                                    S.No.
                                </TableCell>
                                {[  "third_party_calculated_on","calculation_type","number_of_years"].map((field) => (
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
                                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                                    Action
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredAndSortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item, index) => (
                                <TableRow key={item._id}>
                                    {/* <TableCell padding="checkbox">
                                        <Checkbox
                                            color="primary"
                                            checked={selectedIds.includes(item._id)}
                                            onChange={() => handleSelectRow(item._id)}
                                        />
                                    </TableCell> */}
                                    <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {page * rowsPerPage + index + 1}
                                    </TableCell>

                                   

                                    <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.third_party_calculated_on}
                                    </TableCell>
                                       <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.calculation_type}
                                    </TableCell>
                                       <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.number_of_years}
                                    </TableCell>
                                    <TableCell align="center">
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
                                    <TableCell align="center">
                                        <VisibilityIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => handleView(item)} />
                                        <EditIcon fontSize="small" sx={{ mx: 1, cursor: "pointer" }} onClick={() => handleEdit(item)} />
                                        {/* <DeleteIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => handleDelete(item._id)} /> */}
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
                    />
                </TableContainer>
            )}

            {showAddModel && <AddThirdPartyPremium showAddModel={showAddModel} setShowAddModel={setShowAddModel} />}
            {showEditModel && (
                <EditThirdPartyPremium showEditModel={showEditModel} setShowEditModel={setShowEditModel} selectedRow={selectedRow} />
            )}
            {showViewModel && (
                <ViewThirdPartyPremium selectedRow={selectedRow} showViewModel={showViewModel} setShowViewModel={setShowViewModel} />
            )}
        </>
    );
};

export default ThirdPartyPremium;
