import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    PopularCompareCarDetails: [],
    error: null,
};

const PopularCompareCarSlice = createSlice({
    name: "PopularCompareCarSlice",
    initialState,
    reducers: {
        getPopularCompareCarSuccess(state, action) {
            state.loading = false;
            state.PopularCompareCarDetails = action.payload;
            state.error = null;
        },
        getPopularCompareCarFailure(state, action) {
            state.loading = false;
            state.PopularCompareCarDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getPopularCompareCarSuccess, getPopularCompareCarFailure } = PopularCompareCarSlice.actions;
export default PopularCompareCarSlice.reducer;

export const getAllPopularCompareCarApi = (params = {}) => async (dispatch) => {
  try {
  
  const response = await http.get(apiEndPoints.getAllPopularCompareCar);

    if (response?.status === true) {
      dispatch(getPopularCompareCarSuccess(response.result)); 
      return response.result;
    } else {
      dispatch(getPopularCompareCarFailure("Failed to fetch Priceing."));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle Price:", error?.response?.message);
    dispatch(getPopularCompareCarFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};
export const getAllPopularCompareCarActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllPopularCompareCarActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getPopularCompareCarSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getPopularCompareCarFailure(error?.response.message));
    }
};
export const getSinglePopularCompareCarApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSinglePopularCompareCar}/${id}`);
        if (response?.status == true) {
            dispatch(getPopularCompareCarSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getPopularCompareCarFailure(error?.response.message));
    }
};
export const addPopularCompareCarApi = (data) => async () => {
    try {
  
        return await http.post(apiEndPoints.addPopularCompareCar, data);
    } catch (error) {
        return error.response.data;
    }
};
export const editPopularCompareCarApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editPopularCompareCar, data);
    } catch (error) {
        return error.response.data;
    }
};
export const deletePopularCompareCarApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deletePopularCompareCar}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactivePopularCompareCar, data);
    } catch (error) {
        return error.response.data;
    }
};