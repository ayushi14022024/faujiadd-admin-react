import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    StateDetails: [],
    error: null,
};

const StateSlice = createSlice({
    name: "StateSlice",
    initialState,
    reducers: {
        getStateSuccess(state, action) {
            state.loading = false;
            state.StateDetails = action.payload;
            state.error = null;
        },
        getStateFailure(state, action) {
            state.loading = false;
            state.StateDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getStateSuccess, getStateFailure } = StateSlice.actions;
export default StateSlice.reducer;

export const getAllStateApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllState);
        console.log(response);
        
        if (response?.status == true) {
            dispatch(getStateSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getStateFailure(error?.response.message));
    }
};

export const getAllStateActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllStateActive);
      
        if (response?.status == true) {
            dispatch(getStateSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getStateFailure(error?.response.message));
    }
};

export const getSingleStateApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleState}/${id}`);
        if (response?.status == true) {
            dispatch(getStateSuccess(response?.data));
        }
    } catch (error) {
        dispatch(getStateFailure(error?.response.message));
    }
};


export const addStateApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addState, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editStateApi = (data) => async () => {
    try {
     return await http.post(apiEndPoints.editState, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteStateApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteState}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveState, data);
    } catch (error) {
        return error.response.data;
    }
};