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
    deleteStateRTOApi,
    getAllStateRTOApi,
    ActiveInactiveApi,
    multipledeleteStateRTOApi,
} from "../../slices/stateRTOSlice";
import { getAllStateActiveApi } from "../../slices/stateSlice";
import { getAllFuelTypeActiveApi } from "../../slices/fueltypeSlice";

import AddStateRTO from "./AddStateRTO";
import ViewStateRTO from "./ViewStateRTO";
import EditStateRTO from "./EditStateRTO";

const StateRTO = () => {
    const dispatch = useDispatch();

    const { loading, StateRTODetails = [] } = useSelector(
        (state) => state.stateRTOSlice
    );

    const { FuelTypeDetails = [] } = useSelector((state) => state.fueltypeSlice);
    const { StateDetails = [] } = useSelector((state) => state.stateSlice);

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
        dispatch(getAllStateActiveApi());
        dispatch(getAllFuelTypeActiveApi());
        dispatch(getAllStateRTOApi()).then((res) => {
            console.log(res, "state RTO...............");

        });
    }, [dispatch]);

    const handleStatusToggle = (item) => {
        const formData = new FormData();
        formData.append("_id", item._id);
        formData.append("activestatus", !item.activestatus);

        dispatch(ActiveInactiveApi(formData)).then((res) => {
            if (res?.status === true) {
                successNotification(res?.message || "Status updated successfully");
                dispatch(getAllStateRTOApi());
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
        if (window.confirm("Are you sure you want to delete this StateRTO?")) {
            dispatch(deleteStateRTOApi(id)).then((res) => {
                if (res?.status === true) {
                    dispatch(getAllStateRTOApi());
                    successNotification(res?.message);
                } else {
                    errorNotification(res?.message || "Failed to delete StateRTO.");
                }
            });
        }
    };

    const handleMultipleDelete = () => {
        if (selectedIds.length === 0)
            return errorNotification("Please select at least one record.");
        if (
            window.confirm("Are you sure you want to delete all selected RTO?")
        ) {
            dispatch(multipledeleteStateRTOApi(selectedIds)).then((res) => {
                if (res?.status === true) {
                    dispatch(getAllStateRTOApi());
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

    const handleFilter = () => {
        dispatch(
            getAllStateRTOApi({
                state_id: selectedStateId || null,
                fuel_type_id: selectedFuelTypeId || null,
            })
        );
    };

    const handleResetFilter = () => {
        setselectedStateId("");
        setselectedFuelTypeId("");
        dispatch(getAllStateRTOApi());
    };

    const filteredAndSortedData = StateRTODetails.filter((item) => {

        const state = item?.state_id?.state_name?.toLowerCase() || "";
        const fueltype = item?.fuel_type_id?.fuel_type_name?.toLowerCase() || "";
        const rto_tax_calculated_on = item?.rto_tax_calculated_on?.toLowerCase() || "";

        return (
            fueltype.includes(searchTerm.toLowerCase()) ||
            state.includes(searchTerm.toLowerCase()) ||
            rto_tax_calculated_on.includes(searchTerm.toLowerCase())
        );
    }).sort((a, b) => {
        const getValue = (item) => {
            switch (sortField) {

                case "state_name":
                    return item?.state_id?.state_name?.toLowerCase() || "";
                case "fuel_type_name":
                    return item?.fuel_type_id?.fuel_type_name?.toLowerCase() || "";
                case "rto_tax_calculated_on":
                    return item?.rto_tax_calculated_on?.toLowerCase() || "";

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
        state_name: "State Name",
        fuel_type_name: "Fuel Type Name",
        rto_tax_calculated_on: "RTO Tax Calculated On",

    };

    return (
        <>
            {loading ? (
                <Loader />
            ) : (
                <TableContainer component={Paper} sx={{ mt: 2, mx: "auto", width: "95%" }}>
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
                            State RTO Management
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
                            {/* State Dropdown */}
                            <FormControl size="small" sx={{ minWidth: 160 }}>
                                <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>State</InputLabel>
                                <Select
                                    value={selectedStateId}
                                    onChange={(e) => {
                                        setselectedStateId(e.target.value);

                                    }}
                                    sx={{ height: 32, fontSize: "13px" }}
                                >
                                    <MenuItem value="">All States</MenuItem>
                                    {StateDetails.map((state) => (
                                        <MenuItem key={state._id} value={state._id}>
                                            {state.state_name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                            {/* State Dropdown */}
                            <FormControl size="small" sx={{ minWidth: 160 }}>
                                <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>Fuel Type</InputLabel>
                                <Select
                                    value={selectedFuelTypeId}
                                    onChange={(e) => {
                                        setselectedFuelTypeId(e.target.value);
                                    }}
                                    sx={{ height: 32, fontSize: "13px" }}
                                >
                                    <MenuItem value="">All Fuel</MenuItem>
                                    {FuelTypeDetails.map((fuel) => (
                                        <MenuItem key={fuel._id} value={fuel._id}>
                                            {fuel.fuel_type_name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>


                            <Button onClick={handleFilter} variant="contained" size="small" sx={{ backgroundColor: "#006400",textTransform: "none" }}>
                                Filter
                            </Button>
                            <Button onClick={handleResetFilter} variant="outlined" size="small" sx={{ textTransform: "none" }}>
                                Reset
                            </Button>
                            <TextField
                                size="small"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                sx={{ width: 200 }}
                            />
                            <Button onClick={handleAdd} variant="contained" size="small" sx={{ backgroundColor: "#002F5F" ,textTransform: "none"}}>
                                Add State RTO
                            </Button>
                            <Button onClick={handleMultipleDelete} variant="outlined" size="small" color="error">
                                Delete Selected
                            </Button>
                        </Box>
                    </Box>

                    {/* TABLE */}
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#002F5F", height: 40 }}>
                                <TableCell padding="checkbox">
                                    <Checkbox
                                        color="primary"
                                        checked={selectedIds.length > 0 && selectedIds.length === filteredAndSortedData.length}
                                        onChange={handleSelectAll}
                                    />
                                </TableCell>
                                <TableCell align="center" sx={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>
                                    S.No.
                                </TableCell>
                                {["state_name", "fuel_type_name", "rto_tax_calculated_on"].map((field) => (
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
                                    <TableCell padding="checkbox">
                                        <Checkbox
                                            color="primary"
                                            checked={selectedIds.includes(item._id)}
                                            onChange={() => handleSelectRow(item._id)}
                                        />
                                    </TableCell>
                                    <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {page * rowsPerPage + index + 1}
                                    </TableCell>

                                    <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.state_id?.state_name}
                                    </TableCell>
                                    <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.fuel_type_id?.fuel_type_name}
                                    </TableCell>

                                    <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.rto_tax_calculated_on}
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
                                        <DeleteIcon fontSize="small" sx={{ cursor: "pointer" }} onClick={() => handleDelete(item._id)} />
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

            {showAddModel && <AddStateRTO showAddModel={showAddModel} setShowAddModel={setShowAddModel} />}
            {showEditModel && (
                <EditStateRTO showEditModel={showEditModel} setShowEditModel={setShowEditModel} selectedRow={selectedRow} />
            )}
            {showViewModel && (
                <ViewStateRTO selectedRow={selectedRow} showViewModel={showViewModel} setShowViewModel={setShowViewModel} />
            )}
        </>
    );
};

export default StateRTO;
