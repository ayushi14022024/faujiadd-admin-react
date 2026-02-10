import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeTagDetails: [],
    error: null,
};

const BikeTagSlice = createSlice({
    name: "BikeTagSlice",
    initialState,
    reducers: {
        getBikeTagSuccess(state, action) {
            state.loading = false;
            state.BikeTagDetails = action.payload;
            state.error = null;
        },
        getBikeTagFailure(state, action) {
            state.loading = false;
            state.BikeTagDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeTagSuccess, getBikeTagFailure } = BikeTagSlice.actions;
export default BikeTagSlice.reducer;

export const getAllBikeTagApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeTag);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeTagSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeTagFailure(error?.response.message));
    }
};

export const getAllBikeTagActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeTagActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeTagSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeTagFailure(error?.response.message));
    }
};
export const getSingleBikeTagApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeTag}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeTagSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeTagFailure(error?.response.message));
    }
};


export const addBikeTagApi = (data) => async () => {
    try {
console.log(data);

        return await http.post(apiEndPoints.addBikeTag, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeTagApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikeTag, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeTagApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeTag}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeTag, data);
    } catch (error) {
        return error.response.data;
    }
};