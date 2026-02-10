import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    EntitlementDetails: [],
    error: null,
};

const EntitlementSlice = createSlice({
    name: "EntitlementSlice",
    initialState,
    reducers: {
        getEntitlementSuccess(state, action) {
            state.loading = false;
            state.EntitlementDetails = action.payload;
            state.error = null;
        },
        getEntitlementFailure(state, action) {
            state.loading = false;
            state.EntitlementDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getEntitlementSuccess, getEntitlementFailure } = EntitlementSlice.actions;
export default EntitlementSlice.reducer;

export const getAllEntitlementApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllEntitlement);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getEntitlementSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getEntitlementFailure(error?.response.message));
    }
};

export const getAllEntitlementActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllEntitlementActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getEntitlementSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getEntitlementFailure(error?.response.message));
    }
};

export const getSingleEntitlementApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleEntitlement}/${id}`);
        if (response?.status == true) {
            dispatch(getEntitlementSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getEntitlementFailure(error?.response.message));
    }
};


export const addEntitlementApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addEntitlement, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editEntitlementApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editEntitlement, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteEntitlementApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteEntitlement}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveEntitlement, data);
    } catch (error) {
        return error.response.data;
    }
};