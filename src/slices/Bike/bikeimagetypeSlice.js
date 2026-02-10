import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeImageTypeDetails: [],
    error: null,
};

const BikeImageTypeSlice = createSlice({
    name: "BikeImageTypeSlice",
    initialState,
    reducers: {
        getBikeImageTypeSuccess(state, action) {
            state.loading = false;
            state.BikeImageTypeDetails = action.payload;
            state.error = null;
        },
        getBikeImageTypeFailure(state, action) {
            state.loading = false;
            state.BikeImageTypeDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeImageTypeSuccess, getBikeImageTypeFailure } = BikeImageTypeSlice.actions;
export default BikeImageTypeSlice.reducer;

export const getAllBikeImageTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeImageType);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeImageTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeImageTypeFailure(error?.response.message));
    }
};

export const getAllBikeImageTypeActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeImageTypeActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeImageTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeImageTypeFailure(error?.response.message));
    }
};

export const getSingleBikeImageTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeImageType}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeImageTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeImageTypeFailure(error?.response.message));
    }
};


export const addBikeImageTypeApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addBikeImageType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeImageTypeApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikeImageType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeImageTypeApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeImageType}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeImageType, data);
    } catch (error) {
        return error.response.data;
    }
};