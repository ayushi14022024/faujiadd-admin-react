import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikePriceingDetails: [],
    error: null,
};

const BikePriceingSlice = createSlice({
    name: "BikePriceingSlice",
    initialState,
    reducers: {
        getBikePriceingSuccess(state, action) {
            state.loading = false;
            state.BikePriceingDetails = action.payload;
            state.error = null;
        },
        getBikePriceingFailure(state, action) {
            state.loading = false;
            state.BikePriceingDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikePriceingSuccess, getBikePriceingFailure } = BikePriceingSlice.actions;
export default BikePriceingSlice.reducer;

export const getAllBikePriceingApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }

    if (params.vehicle_id) {
      queryParams.append("vehicle_id", params.vehicle_id);
    }

     if (params.variant_id) {
      queryParams.append("variant_id", params.variant_id);
    }

    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllBikePriceing}?${queryStr}`
      : apiEndPoints.getAllBikePriceing;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikePriceingSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikePriceingFailure("Failed to fetch Priceing."));
      return [];
    }
  } catch (error) {
    console.error("Error fetching Bike Price:", error?.response?.message);
    dispatch(getBikePriceingFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};





export const getAllBikePriceingActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikePriceingActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikePriceingSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikePriceingFailure(error?.response.message));
    }
};
export const getSingleBikePriceingApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikePriceing}/${id}`);
        if (response?.status == true) {
            dispatch(getBikePriceingSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikePriceingFailure(error?.response.message));
    }
};


export const addBikePriceingApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addBikePriceing, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikePriceingApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikePriceing, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikePriceingApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikePriceing}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};


export const multipledeleteBikePriceingApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteBikePriceing}`, {
      ids, // Send it in the request body as an array
    });
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};

export const getmultipleidsforeditBikePriceingApi = (ids) => async (dispatch) => {
  try {
    // Ensure ids is always an array
    const idArray = Array.isArray(ids) ? ids : [ids];

    console.log(idArray, "ids.................");

    const queryParams = new URLSearchParams();
    idArray.forEach((id) => queryParams.append("ids", id)); // always treated as array

    const response = await http.get(
      `${apiEndPoints.getmultipleidsforeditBikePriceing}?${queryParams.toString()}`
    );
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};



export const editmultipleidsBikePriceingApi = (data) => async () => {
    try {
      console.log(data,"data service for edit....................");
      
        return await http.post(apiEndPoints.multipleeditBikePriceing, data);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikePriceing, data);
    } catch (error) {
        return error.response.data;
    }
};


