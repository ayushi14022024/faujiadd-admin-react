import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeFeatureCategoryMasterDetails: [],
    error: null,
};

const BikeFeatureCategoryMasterSlice = createSlice({
    name: "BikeFeatureCategoryMasterSlice",
    initialState,
    reducers: {
        getBikeFeatureCategoryMasterSuccess(state, action) {
            state.loading = false;
            state.BikeFeatureCategoryMasterDetails = action.payload;
            state.error = null;
        },
        getBikeFeatureCategoryMasterFailure(state, action) {
            state.loading = false;
            state.BikeFeatureCategoryMasterDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeFeatureCategoryMasterSuccess, getBikeFeatureCategoryMasterFailure } = BikeFeatureCategoryMasterSlice.actions;
export default BikeFeatureCategoryMasterSlice.reducer;

export const getAllBikeFeatureCategoryMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeFeatureCategoryMaster);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeFeatureCategoryMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFeatureCategoryMasterFailure(error?.response.message));
    }
};

export const getAllBikeFeatureCategoryMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeFeatureCategoryMasterActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeFeatureCategoryMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFeatureCategoryMasterFailure(error?.response.message));
    }
};
export const getSingleBikeFeatureCategoryMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeFeatureCategoryMaster}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeFeatureCategoryMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFeatureCategoryMasterFailure(error?.response.message));
    }
};


export const addBikeFeatureCategoryMasterApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addBikeFeatureCategoryMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeFeatureCategoryMasterApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikeFeatureCategoryMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeFeatureCategoryMasterApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeFeatureCategoryMaster}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeFeatureCategoryMaster, data);
    } catch (error) {
        return error.response.data;
    }
};