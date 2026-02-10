import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleTagDetails: [],
    error: null,
};

const VehicleTagSlice = createSlice({
    name: "VehicleTagSlice",
    initialState,
    reducers: {
        getVehicleTagSuccess(state, action) {
            state.loading = false;
            state.VehicleTagDetails = action.payload;
            state.error = null;
        },
        getVehicleTagFailure(state, action) {
            state.loading = false;
            state.VehicleTagDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleTagSuccess, getVehicleTagFailure } = VehicleTagSlice.actions;
export default VehicleTagSlice.reducer;

export const getAllVehicleTagApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleTag);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleTagSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleTagFailure(error?.response.message));
    }
};

export const getAllVehicleTagActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleTagActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleTagSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleTagFailure(error?.response.message));
    }
};
export const getSingleVehicleTagApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleTag}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleTagSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleTagFailure(error?.response.message));
    }
};


export const addVehicleTagApi = (data) => async () => {
    try {
console.log(data);

        return await http.post(apiEndPoints.addVehicleTag, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleTagApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editVehicleTag, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleTagApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleTag}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleTag, data);
    } catch (error) {
        return error.response.data;
    }
};