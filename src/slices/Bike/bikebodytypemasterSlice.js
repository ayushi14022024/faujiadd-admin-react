import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeBodytypeMasterDetails: [],
    error: null,
};

const BikeBodytypeMasterSlice = createSlice({
    name: "BikeBodytypeMasterSlice",
    initialState,
    reducers: {
        getBikeBodytypeMasterSuccess(state, action) {
            state.loading = false;
            state.BikeBodytypeMasterDetails = action.payload;
            state.error = null;
        },
        getBikeBodytypeMasterFailure(state, action) {
            state.loading = false;
            state.BikeBodytypeMasterDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeBodytypeMasterSuccess, getBikeBodytypeMasterFailure } = BikeBodytypeMasterSlice.actions;
export default BikeBodytypeMasterSlice.reducer;

export const getAllBikeBodytypeMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeBodytypeMaster);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeBodytypeMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeBodytypeMasterFailure(error?.response.message));
    }
};

export const getAllBikeBodytypeMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeBodytypeMasterActive);
        if (response?.status == true) {
            dispatch(getBikeBodytypeMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeBodytypeMasterFailure(error?.response.message));
    }
};
export const getSingleBikeBodytypeMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeBodytypeMaster}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeBodytypeMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeBodytypeMasterFailure(error?.response.message));
    }
};


export const addBikeBodytypeMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.addBikeBodytypeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeBodytypeMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editBikeBodytypeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeBodytypeMasterApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeBodytypeMaster}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeBodytypeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};