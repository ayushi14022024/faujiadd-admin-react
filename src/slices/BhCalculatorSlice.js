import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    BhCalculatorDetails: [],
    error: null,
};

const BhCalculatorSlice = createSlice({
    name: "BhCalculatorSlice",
    initialState,
    reducers: {
        getBhCalculatorSuccess(state, action) {
            state.loading = false;
            state.BhCalculatorDetails = action.payload;
            state.error = null;
        },
        getBhCalculatorFailure(state, action) {
            state.loading = false;
            state.BhCalculatorDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBhCalculatorSuccess, getBhCalculatorFailure } = BhCalculatorSlice.actions;
export default BhCalculatorSlice.reducer;

export const getAllBhCalculatorApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();



    if (params.fuel_type_id) {
      queryParams.append("fuel_type_id", params.fuel_type_id);
    }
if (params.tax_id) {
      queryParams.append("tax_id", params.tax_id);
    }
    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllBhCalculator}?${queryStr}`
      : apiEndPoints.getAllBhCalculator;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBhCalculatorSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBhCalculatorFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching charges:", error?.response?.message);
    dispatch(getBhCalculatorFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllBhCalculatorActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBhCalculatorActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBhCalculatorSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBhCalculatorFailure(error?.response.message));
    }
};

export const getSingleBhCalculatorApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBhCalculator}/${id}`);
        if (response?.status == true) {
            dispatch(getBhCalculatorSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBhCalculatorFailure(error?.response.message));
    }
};


export const addBhCalculatorApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addBhCalculator, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBhCalculatorApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBhCalculator, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBhCalculatorApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBhCalculator}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBhCalculator, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteBhCalculatorApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteBhCalculator}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};