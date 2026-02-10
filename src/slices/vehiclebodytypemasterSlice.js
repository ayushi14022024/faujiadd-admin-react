import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleBodytypeMasterDetails: [],
    error: null,
};

const VehicleBodytypeMasterSlice = createSlice({
    name: "VehicleBodytypeMasterSlice",
    initialState,
    reducers: {
        getVehicleBodytypeMasterSuccess(state, action) {
            state.loading = false;
            state.VehicleBodytypeMasterDetails = action.payload;
            state.error = null;
        },
        getVehicleBodytypeMasterFailure(state, action) {
            state.loading = false;
            state.VehicleBodytypeMasterDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleBodytypeMasterSuccess, getVehicleBodytypeMasterFailure } = VehicleBodytypeMasterSlice.actions;
export default VehicleBodytypeMasterSlice.reducer;

export const getAllVehicleBodytypeMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleBodytypeMaster);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleBodytypeMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleBodytypeMasterFailure(error?.response.message));
    }
};

export const getAllVehicleBodytypeMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleBodytypeMasterActive);
        if (response?.status == true) {
            dispatch(getVehicleBodytypeMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleBodytypeMasterFailure(error?.response.message));
    }
};
export const getSingleVehicleBodytypeMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleBodytypeMaster}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleBodytypeMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleBodytypeMasterFailure(error?.response.message));
    }
};


export const addVehicleBodytypeMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.addVehicleBodytypeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleBodytypeMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editVehicleBodytypeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleBodytypeMasterApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleBodytypeMaster}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleBodytypeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};