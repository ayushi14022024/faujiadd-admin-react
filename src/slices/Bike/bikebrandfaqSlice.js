import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeBrandFaqDetails: [],
    error: null,
};

const BikeBrandFaqSlice = createSlice({
    name: "BikeBrandFaqSlice",
    initialState,
    reducers: {
        getBikeBrandFaqSuccess(state, action) {
            state.loading = false;
            state.BikeBrandFaqDetails = action.payload;
            state.error = null;
        },
        getBikeBrandFaqFailure(state, action) {
            state.loading = false;
            state.BikeBrandFaqDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeBrandFaqSuccess, getBikeBrandFaqFailure } = BikeBrandFaqSlice.actions;
export default BikeBrandFaqSlice.reducer;

export const getAllBikeBrandFaqApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }


    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllBikeBrandFaq}?${queryStr}`
      : apiEndPoints.getAllBikeBrandFaq;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikeBrandFaqSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeBrandFaqFailure("Failed to fetch faq"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle faq:", error?.response?.message);
    dispatch(getBikeBrandFaqFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllBikeBrandFaqActiveApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }


    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllBikeBrandFaqActive}?${queryStr}`
      : apiEndPoints.getAllBikeBrandFaqActive;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikeBrandFaqSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeBrandFaqFailure("Failed to fetch faq"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle faq:", error?.response?.message);
    dispatch(getBikeBrandFaqFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const addBikeBrandFaqApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addBikeBrandFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeBrandFaqApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikeBrandFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeBrandFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeBrandFaqApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeBrandFaq}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteBikeBrandFaqApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteBikeBrandFaq}`, {
      ids, // Send it in the request body as an array
    });
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};