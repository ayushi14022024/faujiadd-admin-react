import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeAssignColourDetails: [],
    error: null,
};

const BikeAssignColourSlice = createSlice({
    name: "BikeAssignColourSlice",
    initialState,
    reducers: {
        getBikeAssignColourSuccess(state, action) {
            state.loading = false;
            state.BikeAssignColourDetails = action.payload;
            state.error = null;
        },
        getBikeAssignColourFailure(state, action) {
            state.loading = false;
            state.BikeAssignColourDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeAssignColourSuccess, getBikeAssignColourFailure } = BikeAssignColourSlice.actions;
export default BikeAssignColourSlice.reducer;


export const getAllBikeAssignColourApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllBikeAssignColour}?${queryStr}`
      : apiEndPoints.getAllBikeAssignColour;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikeAssignColourSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeAssignColourFailure("Failed to fetch Bike assign colour"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching Bike assign colour:", error?.response?.message);
    dispatch(getBikeAssignColourFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllBikeAssignColourActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeAssignColourActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeAssignColourSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeAssignColourFailure(error?.response.message));
    }
};
export const getSingleBikeAssignColourApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeAssignColour}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeAssignColourSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeAssignColourFailure(error?.response.message));
    }
};


export const addBikeAssignColourApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.postFormData(apiEndPoints.addBikeAssignColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeAssignColourApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editBikeAssignColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeAssignColourApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeAssignColour}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeAssignColour, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteBikeAssignColourApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteBikeAssignColour}`, {
      ids, // Send it in the request body as an array
    });
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};