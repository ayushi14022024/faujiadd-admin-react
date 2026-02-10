import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehiclePriceingDetails: [],
    error: null,
};

const VehiclePriceingSlice = createSlice({
    name: "VehiclePriceingSlice",
    initialState,
    reducers: {
        getVehiclePriceingSuccess(state, action) {
            state.loading = false;
            state.VehiclePriceingDetails = action.payload;
            state.error = null;
        },
        getVehiclePriceingFailure(state, action) {
            state.loading = false;
            state.VehiclePriceingDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehiclePriceingSuccess, getVehiclePriceingFailure } = VehiclePriceingSlice.actions;
export default VehiclePriceingSlice.reducer;

export const getAllVehiclePriceingApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllVehiclePriceing}?${queryStr}`
      : apiEndPoints.getAllVehiclePriceing;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getVehiclePriceingSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getVehiclePriceingFailure("Failed to fetch Priceing."));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle Price:", error?.response?.message);
    dispatch(getVehiclePriceingFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};





export const getAllVehiclePriceingActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehiclePriceingActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehiclePriceingSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehiclePriceingFailure(error?.response.message));
    }
};
export const getSingleVehiclePriceingApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehiclePriceing}/${id}`);
        if (response?.status == true) {
            dispatch(getVehiclePriceingSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehiclePriceingFailure(error?.response.message));
    }
};


export const addVehiclePriceingApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addVehiclePriceing, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehiclePriceingApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editVehiclePriceing, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehiclePriceingApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehiclePriceing}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};


export const multipledeleteVehiclePriceingApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteVehiclePriceing}`, {
      ids, // Send it in the request body as an array
    });
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};

export const getmultipleidsforeditVehiclePriceingApi = (ids) => async (dispatch) => {
  try {
    // Ensure ids is always an array
    const idArray = Array.isArray(ids) ? ids : [ids];

    console.log(idArray, "ids.................");

    const queryParams = new URLSearchParams();
    idArray.forEach((id) => queryParams.append("ids", id)); // always treated as array

    const response = await http.get(
      `${apiEndPoints.getmultipleidsforeditVehiclePriceing}?${queryParams.toString()}`
    );
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};



export const editmultipleidsVehiclePriceingApi = (data) => async () => {
    try {
      console.log(data,"data service for edit....................");
      
        return await http.post(apiEndPoints.multipleeditVehiclePriceing, data);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehiclePriceing, data);
    } catch (error) {
        return error.response.data;
    }
};


