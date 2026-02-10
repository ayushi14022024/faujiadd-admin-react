import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    TransmissionDetails: [],
    error: null,
};

const TransmissionSlice = createSlice({
    name: "TransmissionSlice",
    initialState,
    reducers: {
        getTransmissionSuccess(state, action) {
            state.loading = false;
            state.TransmissionDetails = action.payload;
            state.error = null;
        },
        getTransmissionFailure(state, action) {
            state.loading = false;
            state.TransmissionDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getTransmissionSuccess, getTransmissionFailure } = TransmissionSlice.actions;
export default TransmissionSlice.reducer;

export const getAllTransmissionApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllTransmission);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getTransmissionSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getTransmissionFailure(error?.response.message));
    }
};

export const getAllTransmissionActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllTransmissionActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getTransmissionSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getTransmissionFailure(error?.response.message));
    }
};

export const getSingleTransmissionApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleTransmission}/${id}`);
        if (response?.status == true) {
            dispatch(getTransmissionSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getTransmissionFailure(error?.response.message));
    }
};


export const addTransmissionApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addTransmission, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editTransmissionApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editTransmission, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteTransmissionApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteTransmission}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveTransmission, data);
    } catch (error) {
        return error.response.data;
    }
};