import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    InsuranceCityDetails: [],
    error: null,
};

const InsuranceCitySlice = createSlice({
    name: "InsuranceCitySlice",
    initialState,
    reducers: {
        getInsuranceCitySuccess(state, action) {
            state.loading = false;
            state.InsuranceCityDetails = action.payload;
            state.error = null;
        },
        getInsuranceCityFailure(state, action) {
            state.loading = false;
            state.InsuranceCityDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getInsuranceCitySuccess, getInsuranceCityFailure } = InsuranceCitySlice.actions;
export default InsuranceCitySlice.reducer;

export const getAllInsuranceCityApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllInsuranceCity}?${queryStr}`
      : apiEndPoints.getAllInsuranceCity;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getInsuranceCitySuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getInsuranceCityFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching charges:", error?.response?.message);
    dispatch(getInsuranceCityFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllInsuranceCityActiveApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllInsuranceCityActive}?${queryStr}`
      : apiEndPoints.getAllInsuranceCityActive;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getInsuranceCitySuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getInsuranceCityFailure("Failed to fetch charges"));
      return [];
    }
  } catch (error) {
        dispatch(getInsuranceCityFailure(error?.response.message));
    }
};

export const getSingleInsuranceCityApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleInsuranceCity}/${id}`);
        if (response?.status == true) {
            dispatch(getInsuranceCitySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getInsuranceCityFailure(error?.response.message));
    }
};


export const addInsuranceCityApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addInsuranceCity, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editInsuranceCityApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editInsuranceCity, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteInsuranceCityApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteInsuranceCity}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveInsuranceCity, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteInsuranceCityApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteInsuranceCity}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};