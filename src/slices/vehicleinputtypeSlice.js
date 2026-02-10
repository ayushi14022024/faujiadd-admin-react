import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleInputTypeDetails: [],
    error: null,
};

const VehicleInputTypeSlice = createSlice({
    name: "VehicleInputTypeSlice",
    initialState,
    reducers: {
        getVehicleInputTypeSuccess(state, action) {
            state.loading = false;
            state.VehicleInputTypeDetails = action.payload;
            state.error = null;
        },
        getVehicleInputTypeFailure(state, action) {
            state.loading = false;
            state.VehicleInputTypeDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleInputTypeSuccess, getVehicleInputTypeFailure } = VehicleInputTypeSlice.actions;
export default VehicleInputTypeSlice.reducer;

export const getAllVehicleInputTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleInputType);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleInputTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleInputTypeFailure(error?.response.message));
    }
};

export const getAllVehicleInputTypeActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleInputTypeActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleInputTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleInputTypeFailure(error?.response.message));
    }
};
export const getSingleVehicleInputTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleInputType}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleInputTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleInputTypeFailure(error?.response.message));
    }
};


export const addVehicleInputTypeApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addVehicleInputType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleInputTypeApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editVehicleInputType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleInputTypeApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleInputType}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleInputType, data);
    } catch (error) {
        return error.response.data;
    }
};