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
    deleteFirstPartyPremiumApi,
    getAllFirstPartyPremiumApi,
    ActiveInactiveApi,
    multipledeleteFirstPartyPremiumApi,
} from "../../slices/FirstPartyPremiumSlice";
import { getAllInsuranceCityActiveApi } from "../../slices/InsuranceCitySlice";

import AddFirstPartyPremium from "./AddFirstPartyPremium";
import ViewFirstPartyPremium from "./ViewFirstPartyPremium";
import EditFirstPartyPremium from "./EditFirstPartyPremium";

const FirstPartyPremium = () => {
    const dispatch = useDispatch();

    const { loading, FirstPartyPremiumDetails = [] } = useSelector(
        (state) => state.FirstPartyPremiumSlice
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
   const [selectedInsurancecityId, setSelectedInsurancecityId] = useState("");

  const { InsuranceCityDetails = [] } = useSelector(
      (state) => state.InsuranceCitySlice
    );
    useEffect(() => {
        dispatch(getAllFirstPartyPremiumApi()).then((res) => {
            console.log(res, "first party...............");

        });
         dispatch(getAllInsuranceCityActiveApi());
    }, [dispatch]);


  const handleFilter = () => {
    const filterPayload = {
      insurancecity_id: selectedInsurancecityId || null
    };
    dispatch(getAllFirstPartyPremiumApi(filterPayload));
  };

  const handleResetFilter = () => {
    setSelectedInsurancecityId("");
    dispatch(getAllFirstPartyPremiumApi());
  };
    const handleStatusToggle = (item) => {
        const formData = new FormData();
        formData.append("_id", item._id);
        formData.append("activestatus", !item.activestatus);

        dispatch(ActiveInactiveApi(formData)).then((res) => {
            if (res?.status === true) {
                successNotification(res?.message || "Status updated successfully");
                dispatch(getAllFirstPartyPremiumApi());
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
        if (window.confirm("Are you sure you want to delete this First Party Premium?")) {
            dispatch(deleteFirstPartyPremiumApi(id)).then((res) => {
                if (res?.status === true) {
                    dispatch(getAllFirstPartyPremiumApi());
                    successNotification(res?.message);
                } else {
                    errorNotification(res?.message || "Failed to delete FirstPartyPremium.");
                }
            });
        }
    };

    const handleMultipleDelete = () => {
        if (selectedIds.length === 0)
            return errorNotification("Please select at least one record.");
        if (
            window.confirm("Are you sure you want to delete all selected First Party Premium?")
        ) {
            dispatch(multipledeleteFirstPartyPremiumApi(selectedIds)).then((res) => {
                if (res?.status === true) {
                    dispatch(getAllFirstPartyPremiumApi());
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


    const filteredAndSortedData = FirstPartyPremiumDetails.filter((item) => {
  const city_group_name = item?.insurancecity_id?.city_group_name.toLowerCase() || "";
        const first_party_calculated_on = item?.first_party_calculated_on?.toLowerCase() || "";
   const calculation_type = item?.calculation_type?.toLowerCase() || "";
      const compulsory_pai_amount = item?.compulsory_pai_amount?.toString().toLowerCase() || "";
        return (
             city_group_name.includes(searchTerm.toLowerCase()) ||
            first_party_calculated_on.includes(searchTerm.toLowerCase()) ||
             calculation_type.includes(searchTerm.toLowerCase()) ||
              compulsory_pai_amount.includes(searchTerm.toLowerCase())
        );
    }).sort((a, b) => {
        const getValue = (item) => {
            switch (sortField) {
   case "city_group_name":
            return item?.insurancecity_id?.city_group_name?.toLowerCase() || "";
                case "first_party_calculated_on":
                    return item?.first_party_calculated_on?.toLowerCase() || "";
   case "calculation_type":
                    return item?.calculation_type?.toLowerCase() || "";
                       case "compulsory_pai_amount":
                    return Number(item?.compulsory_pai_amount) || 0;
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
  city_group_name:"City Group Name",
        first_party_calculated_on: "First Party Calculated On",
compulsory_pai_amount:"Compulsory PAI Amount",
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
                            First Party Premium Management
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
                        
                            <FormControl size="small" sx={{ minWidth: 160 }}>
                                           <InputLabel sx={{ fontSize: "13px", lineHeight: "1" }}>Group City Name</InputLabel>
                                           <Select
                                             value={selectedInsurancecityId}
                                             label="Group City"
                                             onChange={(e) => {
                                               setSelectedInsurancecityId(e.target.value);
                                             }}
                                             sx={{
                                               height: 32,
                                               fontSize: "13px",
                                               padding: 0,
                                               "& .MuiSelect-select": {
                                                 paddingTop: "4px",
                                                 paddingBottom: "4px",
                                               },
                                             }}
                                           >
                                             <MenuItem value="">All Cities</MenuItem>
                                             {InsuranceCityDetails.map((city) => (
                                               <MenuItem key={city._id} value={city._id}>
                                                 {city.city_group_name}
                                               </MenuItem>
                                             ))}
                                           </Select>
                                         </FormControl>

                                          {/* Filter & Reset Buttons */}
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
                            <TextField
                                size="small"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                sx={{ width: 200 }}
                            />
                            <Button onClick={handleAdd} variant="contained" size="small" sx={{ backgroundColor: "#002F5F",textTransform: "none"  }}>
                                Add First Party Premium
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
                                {[ "city_group_name", "first_party_calculated_on","calculation_type"].map((field) => (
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

                                     <TableCell align="center" sx={{ fontSize: "13px"}}>
                                                         {item?.insurancecity_id?.city_group_name}
                                                       </TableCell>

                                    <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.first_party_calculated_on}
                                    </TableCell>
                                       <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.calculation_type}
                                    </TableCell>
                                       {/* <TableCell align="center" sx={{ fontSize: "13px" }}>
                                        {item?.compulsory_pai_amount}
                                    </TableCell> */}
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

            {showAddModel && <AddFirstPartyPremium showAddModel={showAddModel} setShowAddModel={setShowAddModel} />}
            {showEditModel && (
                <EditFirstPartyPremium showEditModel={showEditModel} setShowEditModel={setShowEditModel} selectedRow={selectedRow} />
            )}
            {showViewModel && (
                <ViewFirstPartyPremium selectedRow={selectedRow} showViewModel={showViewModel} setShowViewModel={setShowViewModel} />
            )}
        </>
    );
};

export default FirstPartyPremium;
