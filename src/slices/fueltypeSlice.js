import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    FuelTypeDetails: [],
    error: null,
};

const FuelTypeSlice = createSlice({
    name: "FuelTypeSlice",
    initialState,
    reducers: {
        getFuelTypeSuccess(state, action) {
            state.loading = false;
            state.FuelTypeDetails = action.payload;
            state.error = null;
        },
        getFuelTypeFailure(state, action) {
            state.loading = false;
            state.FuelTypeDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getFuelTypeSuccess, getFuelTypeFailure } = FuelTypeSlice.actions;
export default FuelTypeSlice.reducer;

export const getAllFuelTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllFuelType);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getFuelTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFuelTypeFailure(error?.response.message));
    }
};

export const getAllFuelTypeActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllFuelTypeActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getFuelTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFuelTypeFailure(error?.response.message));
    }
};

export const getSingleFuelTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleFuelType}/${id}`);
        if (response?.status == true) {
            dispatch(getFuelTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFuelTypeFailure(error?.response.message));
    }
};


export const addFuelTypeApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.addFuelType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editFuelTypeApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editFuelType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteFuelTypeApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteFuelType}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveFuelType, data);
    } catch (error) {
        return error.response.data;
    }
};