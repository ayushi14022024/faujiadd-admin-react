import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleBrandDetails: [],
    error: null,
};

const VehicleBrandSlice = createSlice({
    name: "VehicleBrandSlice",
    initialState,
    reducers: {
        getVehicleBrandSuccess(state, action) {
            state.loading = false;
            state.VehicleBrandDetails = action.payload;
            state.error = null;
        },
        getVehicleBrandFailure(state, action) {
            state.loading = false;
            state.VehicleBrandDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleBrandSuccess, getVehicleBrandFailure } = VehicleBrandSlice.actions;
export default VehicleBrandSlice.reducer;

export const getAllVehicleBrandApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleBrand);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleBrandSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleBrandFailure(error?.response.message));
    }
};
export const getAllVehicleBrandActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleBrandActive);
      
        if (response?.status == true) {
            dispatch(getVehicleBrandSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleBrandFailure(error?.response.message));
    }
};

export const getSingleVehicleBrandApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleBrand}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleBrandSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleBrandFailure(error?.response.message));
    }
};


export const addVehicleBrandApi = (data) => async () => {
    try {
        console.log(data);
        
        return await http.postFormData(apiEndPoints.addVehicleBrand, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleBrandApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editVehicleBrand, data);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
              for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        
        return await http.post(apiEndPoints.ActiveInactiveVehicleBrand, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleBrandApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleBrand}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};