import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleColourDetails: [],
    error: null,
};

const VehicleColourSlice = createSlice({
    name: "VehicleColourSlice",
    initialState,
    reducers: {
        getVehicleColourSuccess(state, action) {
            state.loading = false;
            state.VehicleColourDetails = action.payload;
            state.error = null;
        },
        getVehicleColourFailure(state, action) {
            state.loading = false;
            state.VehicleColourDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleColourSuccess, getVehicleColourFailure } = VehicleColourSlice.actions;
export default VehicleColourSlice.reducer;


export const getAllVehicleColourApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }

    if (params.vehicle_id) {
      queryParams.append("vehicle_id", params.vehicle_id);
    }

    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllVehicleColour}?${queryStr}`
      : apiEndPoints.getAllVehicleColour;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getVehicleColourSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getVehicleColourFailure("Failed to fetch colour"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle colour:", error?.response?.message);
    dispatch(getVehicleColourFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllVehicleColourActiveApi = (params) => async (dispatch) => {
    try {


          // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }

    if (params.vehicle_id) {
      queryParams.append("vehicle_id", params.vehicle_id);
    }

    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllVehicleColourActive}?${queryStr}`
      : apiEndPoints.getAllVehicleColourActive;

  
    const response = await http.get(url);
        // const response = await http.get(apiEndPoints.getAllVehicleColourActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            return response?.result
            // dispatch(getVehicleColourSuccess(response?.result));
        }
    } catch (error) {
        return error?.response.message
        // dispatch(getVehicleColourFailure(error?.response.message));
    }
};

export const getSingleVehicleColourApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleColour}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleColourSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleColourFailure(error?.response.message));
    }
};


export const addVehicleColourApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addVehicleColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleColourApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editVehicleColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleColourApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleColour}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleColour, data);
    } catch (error) {
        return error.response.data;
    }
};