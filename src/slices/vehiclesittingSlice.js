import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleSittingDetails: [],
    error: null,
};

const VehicleSittingSlice = createSlice({
    name: "VehicleSittingSlice",
    initialState,
    reducers: {
        getVehicleSittingSuccess(state, action) {
            state.loading = false;
            state.VehicleSittingDetails = action.payload;
            state.error = null;
        },
        getVehicleSittingFailure(state, action) {
            state.loading = false;
            state.VehicleSittingDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleSittingSuccess, getVehicleSittingFailure } = VehicleSittingSlice.actions;
export default VehicleSittingSlice.reducer;

export const getAllVehicleSittingApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleSitting);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleSittingSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleSittingFailure(error?.response.message));
    }
};

export const getAllVehicleSittingActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleSittingActive);
        if (response?.status == true) {
            dispatch(getVehicleSittingSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleSittingFailure(error?.response.message));
    }
};
export const getSingleVehicleSittingApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleSitting}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleSittingSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleSittingFailure(error?.response.message));
    }
};


export const addVehicleSittingApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addVehicleSitting, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleSittingApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editVehicleSitting, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleSittingApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleSitting}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleSitting, data);
    } catch (error) {
        return error.response.data;
    }
};