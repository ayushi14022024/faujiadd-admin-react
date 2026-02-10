import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    FeatureCategoryMasterDetails: [],
    error: null,
};

const FeatureCategoryMasterSlice = createSlice({
    name: "FeatureCategoryMasterSlice",
    initialState,
    reducers: {
        getFeatureCategoryMasterSuccess(state, action) {
            state.loading = false;
            state.FeatureCategoryMasterDetails = action.payload;
            state.error = null;
        },
        getFeatureCategoryMasterFailure(state, action) {
            state.loading = false;
            state.FeatureCategoryMasterDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getFeatureCategoryMasterSuccess, getFeatureCategoryMasterFailure } = FeatureCategoryMasterSlice.actions;
export default FeatureCategoryMasterSlice.reducer;

export const getAllFeatureCategoryMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllFeatureCategoryMaster);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getFeatureCategoryMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFeatureCategoryMasterFailure(error?.response.message));
    }
};

export const getAllFeatureCategoryMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllFeatureCategoryMasterActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getFeatureCategoryMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFeatureCategoryMasterFailure(error?.response.message));
    }
};
export const getSingleFeatureCategoryMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleFeatureCategoryMaster}/${id}`);
        if (response?.status == true) {
            dispatch(getFeatureCategoryMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFeatureCategoryMasterFailure(error?.response.message));
    }
};


export const addFeatureCategoryMasterApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addFeatureCategoryMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editFeatureCategoryMasterApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editFeatureCategoryMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteFeatureCategoryMasterApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteFeatureCategoryMaster}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveFeatureCategoryMaster, data);
    } catch (error) {
        return error.response.data;
    }
};