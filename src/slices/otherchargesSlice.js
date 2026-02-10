import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    OtherChargesDetails: [],
    error: null,
};

const OtherChargesSlice = createSlice({
    name: "OtherChargesSlice",
    initialState,
    reducers: {
        getOtherChargesSuccess(state, action) {
            state.loading = false;
            state.OtherChargesDetails = action.payload;
            state.error = null;
        },
        getOtherChargesFailure(state, action) {
            state.loading = false;
            state.OtherChargesDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getOtherChargesSuccess, getOtherChargesFailure } = OtherChargesSlice.actions;
export default OtherChargesSlice.reducer;

export const getAllOtherChargesApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();
  if (params.states_id) {
      queryParams.append("states_id", params.states_id);
    }

    if (params.cities_id) {
      queryParams.append("cities_id", params.cities_id);
    }
  if (params.bh_other_charges) {
      queryParams.append("bh_other_charges", params.bh_other_charges);
    }
    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllOtherCharges}?${queryStr}`
      : apiEndPoints.getAllOtherCharges;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getOtherChargesSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getOtherChargesFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching charges:", error?.response?.message);
    dispatch(getOtherChargesFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllOtherChargesActiveApi = (params = {}) => async (dispatch) => {
  try {
    const queryParams = new URLSearchParams();
  if (params.states_id) {
      queryParams.append("states_id", params.states_id);
    }

    if (params.cities_id) {
      queryParams.append("cities_id", params.cities_id);
    }
  if (params.bh_other_charges) {
      queryParams.append("bh_other_charges", params.bh_other_charges);
    }
    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllOtherChargesActive}?${queryStr}`
      : apiEndPoints.getAllOtherChargesActive;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getOtherChargesSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getOtherChargesFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
        dispatch(getOtherChargesFailure(error?.response.message));
    }
};

export const getSingleOtherChargesApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleOtherCharges}/${id}`);
        if (response?.status == true) {
            dispatch(getOtherChargesSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getOtherChargesFailure(error?.response.message));
    }
};


export const addOtherChargesApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addOtherCharges, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editOtherChargesApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editOtherCharges, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteOtherChargesApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteOtherCharges}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveOtherCharges, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteOtherChargesApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteOtherCharges}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};