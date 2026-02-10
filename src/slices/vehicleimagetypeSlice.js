import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleImageTypeDetails: [],
    error: null,
};

const VehicleImageTypeSlice = createSlice({
    name: "VehicleImageTypeSlice",
    initialState,
    reducers: {
        getVehicleImageTypeSuccess(state, action) {
            state.loading = false;
            state.VehicleImageTypeDetails = action.payload;
            state.error = null;
        },
        getVehicleImageTypeFailure(state, action) {
            state.loading = false;
            state.VehicleImageTypeDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleImageTypeSuccess, getVehicleImageTypeFailure } = VehicleImageTypeSlice.actions;
export default VehicleImageTypeSlice.reducer;

export const getAllVehicleImageTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleImageType);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleImageTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleImageTypeFailure(error?.response.message));
    }
};

export const getAllVehicleImageTypeActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleImageTypeActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleImageTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleImageTypeFailure(error?.response.message));
    }
};

export const getSingleVehicleImageTypeApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleImageType}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleImageTypeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleImageTypeFailure(error?.response.message));
    }
};


export const addVehicleImageTypeApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addVehicleImageType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleImageTypeApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editVehicleImageType, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleImageTypeApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleImageType}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleImageType, data);
    } catch (error) {
        return error.response.data;
    }
};