import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    BrandFaqDetails: [],
    error: null,
};

const BrandFaqSlice = createSlice({
    name: "BrandFaqSlice",
    initialState,
    reducers: {
        getBrandFaqSuccess(state, action) {
            state.loading = false;
            state.BrandFaqDetails = action.payload;
            state.error = null;
        },
        getBrandFaqFailure(state, action) {
            state.loading = false;
            state.BrandFaqDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBrandFaqSuccess, getBrandFaqFailure } = BrandFaqSlice.actions;
export default BrandFaqSlice.reducer;

export const getAllBrandFaqApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }


    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllBrandFaq}?${queryStr}`
      : apiEndPoints.getAllBrandFaq;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBrandFaqSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBrandFaqFailure("Failed to fetch faq"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle faq:", error?.response?.message);
    dispatch(getBrandFaqFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllBrandFaqActiveApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }


    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllBrandFaqActive}?${queryStr}`
      : apiEndPoints.getAllBrandFaqActive;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBrandFaqSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBrandFaqFailure("Failed to fetch faq"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle faq:", error?.response?.message);
    dispatch(getBrandFaqFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const addBrandFaqApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addBrandFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBrandFaqApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBrandFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBrandFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBrandFaqApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBrandFaq}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteBrandFaqApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeletebrandFaq}`, {
      ids, // Send it in the request body as an array
    });
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};