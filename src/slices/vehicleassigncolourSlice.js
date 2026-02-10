import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleAssignColourDetails: [],
    error: null,
};

const VehicleAssignColourSlice = createSlice({
    name: "VehicleAssignColourSlice",
    initialState,
    reducers: {
        getVehicleAssignColourSuccess(state, action) {
            state.loading = false;
            state.VehicleAssignColourDetails = action.payload;
            state.error = null;
        },
        getVehicleAssignColourFailure(state, action) {
            state.loading = false;
            state.VehicleAssignColourDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleAssignColourSuccess, getVehicleAssignColourFailure } = VehicleAssignColourSlice.actions;
export default VehicleAssignColourSlice.reducer;


export const getAllVehicleAssignColourApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllVehicleAssignColour}?${queryStr}`
      : apiEndPoints.getAllVehicleAssignColour;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getVehicleAssignColourSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getVehicleAssignColourFailure("Failed to fetch vehicle assign colour"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle assign colour:", error?.response?.message);
    dispatch(getVehicleAssignColourFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllVehicleAssignColourActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleAssignColourActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleAssignColourSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleAssignColourFailure(error?.response.message));
    }
};
export const getSingleVehicleAssignColourApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleAssignColour}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleAssignColourSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleAssignColourFailure(error?.response.message));
    }
};


export const addVehicleAssignColourApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.postFormData(apiEndPoints.addVehicleAssignColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleAssignColourApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editVehicleAssignColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleAssignColourApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleAssignColour}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleAssignColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteVehicleAssignColourApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteVehicleAssignColour}`, {
      ids, // Send it in the request body as an array
    });
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};