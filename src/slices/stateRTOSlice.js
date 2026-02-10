import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    StateRTODetails: [],
    error: null,
};

const StateRTOSlice = createSlice({
    name: "StateRTOSlice",
    initialState,
    reducers: {
        getStateRTOSuccess(state, action) {
            state.loading = false;
            state.StateRTODetails = action.payload;
            state.error = null;
        },
        getStateRTOFailure(state, action) {
            state.loading = false;
            state.StateRTODetails = [];
            state.error = action.payload;
        },
    },
});

export const { getStateRTOSuccess, getStateRTOFailure } = StateRTOSlice.actions;
export default StateRTOSlice.reducer;

export const getAllStateRTOApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.state_id) {
      queryParams.append("state_id", params.state_id);
    }

    if (params.fuel_type_id) {
      queryParams.append("fuel_type_id", params.fuel_type_id);
    }
if (params.tax_id) {
      queryParams.append("tax_id", params.tax_id);
    }
    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllStateRTO}?${queryStr}`
      : apiEndPoints.getAllStateRTO;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getStateRTOSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getStateRTOFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching charges:", error?.response?.message);
    dispatch(getStateRTOFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllStateRTOActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllStateRTOActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getStateRTOSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getStateRTOFailure(error?.response.message));
    }
};

export const getSingleStateRTOApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleStateRTO}/${id}`);
        if (response?.status == true) {
            dispatch(getStateRTOSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getStateRTOFailure(error?.response.message));
    }
};


export const addStateRTOApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addStateRTO, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editStateRTOApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editStateRTO, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteStateRTOApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteStateRTO}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveStateRTO, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteStateRTOApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteStateRTO}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};