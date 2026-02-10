import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    PopularCompareBikeDetails: [],
    error: null,
};

const PopularCompareBikeSlice = createSlice({
    name: "PopularCompareBikeSlice",
    initialState,
    reducers: {
        getPopularCompareBikeSuccess(state, action) {
            state.loading = false;
            state.PopularCompareBikeDetails = action.payload;
            state.error = null;
        },
        getPopularCompareBikeFailure(state, action) {
            state.loading = false;
            state.PopularCompareBikeDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getPopularCompareBikeSuccess, getPopularCompareBikeFailure } = PopularCompareBikeSlice.actions;
export default PopularCompareBikeSlice.reducer;

export const getAllPopularCompareBikeApi = (params = {}) => async (dispatch) => {
  try {
  
  const response = await http.get(apiEndPoints.getAllPopularCompareBike);

    if (response?.status === true) {
      dispatch(getPopularCompareBikeSuccess(response.result)); 
      return response.result;
    } else {
      dispatch(getPopularCompareBikeFailure("Failed to fetch Priceing."));
      return [];
    }
  } catch (error) {
    console.error("Error fetching Bike Price:", error?.response?.message);
    dispatch(getPopularCompareBikeFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};
export const getAllPopularCompareBikeActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllPopularCompareBikeActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getPopularCompareBikeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getPopularCompareBikeFailure(error?.response.message));
    }
};
export const getSinglePopularCompareBikeApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSinglePopularCompareBike}/${id}`);
        if (response?.status == true) {
            dispatch(getPopularCompareBikeSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getPopularCompareBikeFailure(error?.response.message));
    }
};
export const addPopularCompareBikeApi = (data) => async () => {
    try {
  
        return await http.post(apiEndPoints.addPopularCompareBike, data);
    } catch (error) {
        return error.response.data;
    }
};
export const editPopularCompareBikeApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editPopularCompareBike, data);
    } catch (error) {
        return error.response.data;
    }
};
export const deletePopularCompareBikeApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deletePopularCompareBike}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactivePopularCompareBike, data);
    } catch (error) {
        return error.response.data;
    }
};