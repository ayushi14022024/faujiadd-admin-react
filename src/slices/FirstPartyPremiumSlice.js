import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    FirstPartyPremiumDetails: [],
    error: null,
};

const FirstPartyPremiumSlice = createSlice({
    name: "FirstPartyPremiumSlice",
    initialState,
    reducers: {
        getFirstPartyPremiumSuccess(state, action) {
            state.loading = false;
            state.FirstPartyPremiumDetails = action.payload;
            state.error = null;
        },
        getFirstPartyPremiumFailure(state, action) {
            state.loading = false;
            state.FirstPartyPremiumDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getFirstPartyPremiumSuccess, getFirstPartyPremiumFailure } = FirstPartyPremiumSlice.actions;
export default FirstPartyPremiumSlice.reducer;

export const getAllFirstPartyPremiumApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();
  if (params.insurancecity_id) {
      queryParams.append("insurancecity_id", params.insurancecity_id);
    }

    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllFirstPartyPremium}?${queryStr}`
      : apiEndPoints.getAllFirstPartyPremium;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getFirstPartyPremiumSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getFirstPartyPremiumFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching charges:", error?.response?.message);
    dispatch(getFirstPartyPremiumFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllFirstPartyPremiumActiveApi = (params = {}) => async (dispatch) => {
  try {
    const queryParams = new URLSearchParams();
  if (params.insurancecity_id) {
      queryParams.append("insurancecity_id", params.insurancecity_id);
    }

    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllFirstPartyPremiumActive}?${queryStr}`
      : apiEndPoints.getAllFirstPartyPremiumActive;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getFirstPartyPremiumSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getFirstPartyPremiumFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
        dispatch(getFirstPartyPremiumFailure(error?.response.message));
    }
};

export const getSingleFirstPartyPremiumApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleFirstPartyPremium}/${id}`);
        if (response?.status == true) {
            dispatch(getFirstPartyPremiumSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFirstPartyPremiumFailure(error?.response.message));
    }
};


export const addFirstPartyPremiumApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addFirstPartyPremium, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editFirstPartyPremiumApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editFirstPartyPremium, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteFirstPartyPremiumApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteFirstPartyPremium}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveFirstPartyPremium, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteFirstPartyPremiumApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteFirstPartyPremium}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};