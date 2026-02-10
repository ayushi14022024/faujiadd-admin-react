import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeInputTypeDetails: [],
    error: null,
};

const BikeInputTypeSlice = createSlice({
    name: "BikeInputTypeSlice",
    initialState,
    reducers: {
        getBikeInputTypeSuccess(state, action) {
            state.loading = false;
            state.BikeInputTypeDetails = action.payload;
            state.error = null;
        },
        getBikeInputTypeFailure(state, action) {
            state.loading = false;
            state.BikeInputTypeDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeInputTypeSuccess, getBikeInputTypeFailure } = BikeInputTypeSlice.actions;
export default BikeInputTypeSlice.reducer;

export const getAllBikeInputTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeInputType);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeInputTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeInputTypeFailure(error?.response.message));
    }
};

export const getAllBikeInputTypeActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeInputTypeActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeInputTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeInputTypeFailure(error?.response.message));
    }
};
export const getSingleBikeInputTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeInputType}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeInputTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeInputTypeFailure(error?.response.message));
    }
};


export const addBikeInputTypeApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addBikeInputType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeInputTypeApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikeInputType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeInputTypeApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeInputType}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeInputType, data);
    } catch (error) {
        return error.response.data;
    }
};