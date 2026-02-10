import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    ThirdPartyPremiumDetails: [],
    error: null,
};

const ThirdPartyPremiumSlice = createSlice({
    name: "ThirdPartyPremiumSlice",
    initialState,
    reducers: {
        getThirdPartyPremiumSuccess(state, action) {
            state.loading = false;
            state.ThirdPartyPremiumDetails = action.payload;
            state.error = null;
        },
        getThirdPartyPremiumFailure(state, action) {
            state.loading = false;
            state.ThirdPartyPremiumDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getThirdPartyPremiumSuccess, getThirdPartyPremiumFailure } = ThirdPartyPremiumSlice.actions;
export default ThirdPartyPremiumSlice.reducer;

export const getAllThirdPartyPremiumApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();
 
    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllThirdPartyPremium}?${queryStr}`
      : apiEndPoints.getAllThirdPartyPremium;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getThirdPartyPremiumSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getThirdPartyPremiumFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching charges:", error?.response?.message);
    dispatch(getThirdPartyPremiumFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllThirdPartyPremiumActiveApi = (params = {}) => async (dispatch) => {
  try {
    const queryParams = new URLSearchParams();
    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllThirdPartyPremiumActive}?${queryStr}`
      : apiEndPoints.getAllThirdPartyPremiumActive;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getThirdPartyPremiumSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getThirdPartyPremiumFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
        dispatch(getThirdPartyPremiumFailure(error?.response.message));
    }
};

export const getSingleThirdPartyPremiumApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleThirdPartyPremium}/${id}`);
        if (response?.status == true) {
            dispatch(getThirdPartyPremiumSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getThirdPartyPremiumFailure(error?.response.message));
    }
};


export const addThirdPartyPremiumApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addThirdPartyPremium, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editThirdPartyPremiumApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editThirdPartyPremium, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteThirdPartyPremiumApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteThirdPartyPremium}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveThirdPartyPremium, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteThirdPartyPremiumApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteThirdPartyPremium}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};