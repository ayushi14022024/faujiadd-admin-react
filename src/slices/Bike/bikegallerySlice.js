import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeGalleryDetails: [],
    error: null,
};

const BikeGallerySlice = createSlice({
    name: "BikeGallerySlice",
    initialState,
    reducers: {
        getBikeGallerySuccess(state, action) {
            state.loading = false;
            state.BikeGalleryDetails = action.payload;
            state.error = null;
        },
        getBikeGalleryFailure(state, action) {
            state.loading = false;
            state.BikeGalleryDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeGallerySuccess, getBikeGalleryFailure } = BikeGallerySlice.actions;
export default BikeGallerySlice.reducer;

export const getAllBikeGalleryApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }

    if (params.vehicle_id) {
      queryParams.append("vehicle_id", params.vehicle_id);
    }

    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllBikeGallery}?${queryStr}`
      : apiEndPoints.getAllBikeGallery;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikeGallerySuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeGalleryFailure("Failed to fetch gallery"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching Bike gallery:", error?.response?.message);
    dispatch(getBikeGalleryFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};


export const getAllBikeGalleryActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeGalleryActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeGallerySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeGalleryFailure(error?.response.message));
    }
};
export const getSingleBikeGalleryApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeGallery}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeGallerySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeGalleryFailure(error?.response.message));
    }
};


export const addBikeGalleryApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.postFormData(apiEndPoints.addBikeGallery, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeGalleryApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editBikeGallery, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeGalleryApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeGallery}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeGallery, data);
    } catch (error) {
        return error.response.data;
    }
};
export const multipledeleteBikeGalleryApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteBikeGallery}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};