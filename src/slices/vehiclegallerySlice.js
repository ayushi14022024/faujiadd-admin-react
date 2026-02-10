import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleGalleryDetails: [],
    error: null,
};

const VehicleGallerySlice = createSlice({
    name: "VehicleGallerySlice",
    initialState,
    reducers: {
        getVehicleGallerySuccess(state, action) {
            state.loading = false;
            state.VehicleGalleryDetails = action.payload;
            state.error = null;
        },
        getVehicleGalleryFailure(state, action) {
            state.loading = false;
            state.VehicleGalleryDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleGallerySuccess, getVehicleGalleryFailure } = VehicleGallerySlice.actions;
export default VehicleGallerySlice.reducer;

export const getAllVehicleGalleryApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllVehicleGallery}?${queryStr}`
      : apiEndPoints.getAllVehicleGallery;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getVehicleGallerySuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getVehicleGalleryFailure("Failed to fetch gallery"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle gallery:", error?.response?.message);
    dispatch(getVehicleGalleryFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};


export const getAllVehicleGalleryActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleGalleryActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleGallerySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleGalleryFailure(error?.response.message));
    }
};
export const getSingleVehicleGalleryApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleGallery}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleGallerySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleGalleryFailure(error?.response.message));
    }
};

export const getAllSubVehicleByVehicleIdApi = (vehicleid) => async () => {
  try {
    const response = await http.get(`${apiEndPoints.getAllSubVehicleByVehicleId}/${vehicleid}`);
    if (response?.status === true) {
      return response?.result; // ✅ Just return result
    }
  } catch (error) {
    console.error("Error fetching sub vehicles:", error?.response?.message);
    return [];
  }
};

export const addVehicleGalleryApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.postFormData(apiEndPoints.addVehicleGallery, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleGalleryApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editVehicleGallery, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleGalleryApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleGallery}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleGallery, data);
    } catch (error) {
        return error.response.data;
    }
};
export const multipledeleteVehicleGalleryApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeletevehicleGallery}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};