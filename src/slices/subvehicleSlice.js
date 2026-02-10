import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    SubVehicleDetails: [],
    error: null,
};

const SubVehicleSlice = createSlice({
    name: "SubVehicleSlice",
    initialState,
    reducers: {
        getSubVehicleSuccess(state, action) {
            state.loading = false;
            state.SubVehicleDetails = action.payload;
            state.error = null;
        },
        getSubVehicleFailure(state, action) {
            state.loading = false;
            state.SubVehicleDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getSubVehicleSuccess, getSubVehicleFailure } = SubVehicleSlice.actions;
export default SubVehicleSlice.reducer;


export const getAllSubVehicleApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }

    if (params.vehicle_id) {
      queryParams.append("vehicle_id", params.vehicle_id);
    }
  if (params.transmission_id) {
      queryParams.append("transmission_id", params.transmission_id);
    }
     if (params.fuel_type_id) {
      queryParams.append("fuel_type_id", params.fuel_type_id);
    }


    
    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllSubVehicle}?${queryStr}`
      : apiEndPoints.getAllSubVehicle;

    const response = await http.get(url);
        
    if (response?.status === true) {
        console.log(response.result,"response................");

      dispatch(getSubVehicleSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getSubVehicleFailure("Failed to fetch sub vehicle"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching sub vehicle:", error?.response?.message);
    dispatch(getSubVehicleFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllSubVehicleByVehicleIdApi = (params = {}) => async (dispatch) => {
    try {
       
 const queryParams = new URLSearchParams();

    if (params.vehicle_id) {
      queryParams.append("vehicle_id", params.vehicle_id);
    }
console.log(queryParams);

         const queryStr = queryParams.toString();
         console.log(queryStr);
         
    const url = queryStr
      ? `${apiEndPoints.getAllSubVehicleActive}?${queryStr}`
      : apiEndPoints.getAllSubVehicleActive;

    const response = await http.get(url);
          
        if (response?.status == true) {
            console.log(response?.result);
            
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching sub vehicles:", error?.response?.message);
         return [];
    }
};

export const getAllSubVehicleActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllSubVehicleActive);
        if (response?.status == true) {
            dispatch(getSubVehicleSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getSubVehicleFailure(error?.response.message));
    }
};
export const getSingleSubVehicleApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleSubVehicle}/${id}`);
        if (response?.status == true) {
            dispatch(getSubVehicleSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getSubVehicleFailure(error?.response.message));
    }
};


export const addSubVehicleApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addSubVehicle, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editSubVehicleApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editSubVehicle, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteSubVehicleApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteSubVehicle}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveSubVehicle, data);
    } catch (error) {
        return error.response.data;
    }
};


export const getAllVehicleMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleMasteActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getSubVehicleSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getSubVehicleFailure(error?.response.message));
    }
};

export const multipledeleteSubVehicleApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeletesubVehicle}`, {
      ids, // Send it in the request body as an array
    });
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};