import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeColourDetails: [],
    error: null,
};

const BikeColourSlice = createSlice({
    name: "BikeColourSlice",
    initialState,
    reducers: {
        getBikeColourSuccess(state, action) {
            state.loading = false;
            state.BikeColourDetails = action.payload;
            state.error = null;
        },
        getBikeColourFailure(state, action) {
            state.loading = false;
            state.BikeColourDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeColourSuccess, getBikeColourFailure } = BikeColourSlice.actions;
export default BikeColourSlice.reducer;


export const getAllBikeColourApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllBikeColour}?${queryStr}`
      : apiEndPoints.getAllBikeColour;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikeColourSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeColourFailure("Failed to fetch colour"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching Bike colour:", error?.response?.message);
    dispatch(getBikeColourFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllBikeColourActiveApi = (params) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllBikeColourActive}?${queryStr}`
      : apiEndPoints.getAllBikeColourActive;

  
    const response = await http.get(url);
        // const response = await http.get(apiEndPoints.getAllBikeColourActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            return response?.result
            // dispatch(getBikeColourSuccess(response?.result));
        }
    } catch (error) {
        return error?.response.message
        // dispatch(getBikeColourFailure(error?.response.message));
    }
};

export const getSingleBikeColourApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeColour}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeColourSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeColourFailure(error?.response.message));
    }
};


export const addBikeColourApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addBikeColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeColourApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikeColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeColourApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeColour}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeColour, data);
    } catch (error) {
        return error.response.data;
    }
};