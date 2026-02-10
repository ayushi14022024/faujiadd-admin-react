import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeFeatureDetails: [],
    error: null,
};

const BikeFeatureSlice = createSlice({
    name: "BikeFeatureSlice",
    initialState,
    reducers: {
        getBikeFeatureSuccess(state, action) {
            state.loading = false;
            state.BikeFeatureDetails = action.payload;
            state.error = null;
        },
        getBikeFeatureFailure(state, action) {
            state.loading = false;
            state.BikeFeatureDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeFeatureSuccess, getBikeFeatureFailure } = BikeFeatureSlice.actions;
export default BikeFeatureSlice.reducer;

export const getAllBikeFeatureApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeFeature);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeFeatureSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFeatureFailure(error?.response.message));
    }
};

export const getAllBikeFeatureActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeFeatureActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeFeatureSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFeatureFailure(error?.response.message));
    }
};

export const getSingleBikeFeatureApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeFeature}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeFeatureSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFeatureFailure(error?.response.message));
    }
};


export const addBikeFeatureApi = (data) => async () => {
    try {
   console.log(data);
   
        return await http.post(apiEndPoints.addBikeFeature, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeFeatureApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikeFeature, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeFeatureApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeFeature}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeFeature, data);
    } catch (error) {
        return error.response.data;
    }
};