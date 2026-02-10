import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    IDVCalculatorDetails: [],
    error: null,
};

const IDVCalculatorSlice = createSlice({
    name: "IDVCalculatorSlice",
    initialState,
    reducers: {
        getIDVCalculatorSuccess(state, action) {
            state.loading = false;
            state.IDVCalculatorDetails = action.payload;
            state.error = null;
        },
        getIDVCalculatorFailure(state, action) {
            state.loading = false;
            state.IDVCalculatorDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getIDVCalculatorSuccess, getIDVCalculatorFailure } = IDVCalculatorSlice.actions;
export default IDVCalculatorSlice.reducer;

export const getAllIDVCalculatorApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllIDVCalculator}?${queryStr}`
      : apiEndPoints.getAllIDVCalculator;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getIDVCalculatorSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getIDVCalculatorFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching charges:", error?.response?.message);
    dispatch(getIDVCalculatorFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllIDVCalculatorActiveApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllIDVCalculatorActive}?${queryStr}`
      : apiEndPoints.getAllIDVCalculatorActive;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getIDVCalculatorSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getIDVCalculatorFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
        dispatch(getIDVCalculatorFailure(error?.response.message));
    }
};

export const getSingleIDVCalculatorApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleIDVCalculator}/${id}`);
        if (response?.status == true) {
            dispatch(getIDVCalculatorSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getIDVCalculatorFailure(error?.response.message));
    }
};


export const addIDVCalculatorApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addIDVCalculator, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editIDVCalculatorApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editIDVCalculator, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteIDVCalculatorApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteIDVCalculator}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveIDVCalculator, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteIDVCalculatorApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteIDVCalculator}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};