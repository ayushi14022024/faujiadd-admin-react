import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleFeatureDetails: [],
    error: null,
};

const VehicleFeatureSlice = createSlice({
    name: "VehicleFeatureSlice",
    initialState,
    reducers: {
        getVehicleFeatureSuccess(state, action) {
            state.loading = false;
            state.VehicleFeatureDetails = action.payload;
            state.error = null;
        },
        getVehicleFeatureFailure(state, action) {
            state.loading = false;
            state.VehicleFeatureDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleFeatureSuccess, getVehicleFeatureFailure } = VehicleFeatureSlice.actions;
export default VehicleFeatureSlice.reducer;

export const getAllVehicleFeatureApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleFeature);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleFeatureSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleFeatureFailure(error?.response.message));
    }
};

export const getAllVehicleFeatureActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleFeatureActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleFeatureSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleFeatureFailure(error?.response.message));
    }
};

export const getSingleVehicleFeatureApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleFeature}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleFeatureSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleFeatureFailure(error?.response.message));
    }
};


export const addVehicleFeatureApi = (data) => async () => {
    try {
   console.log(data);
   
        return await http.post(apiEndPoints.addVehicleFeature, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleFeatureApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editVehicleFeature, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleFeatureApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleFeature}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleFeature, data);
    } catch (error) {
        return error.response.data;
    }
};