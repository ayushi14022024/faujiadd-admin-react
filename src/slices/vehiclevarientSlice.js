import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleVarientDetails: [],
    error: null,
};

const VehicleVarientSlice = createSlice({
    name: "VehicleVarientSlice",
    initialState,
    reducers: {
        getVehicleVarientSuccess(state, action) {
            state.loading = false;
            state.VehicleVarientDetails = action.payload;
            state.error = null;
        },
        getVehicleVarientFailure(state, action) {
            state.loading = false;
            state.VehicleVarientDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleVarientSuccess, getVehicleVarientFailure } = VehicleVarientSlice.actions;
export default VehicleVarientSlice.reducer;



export const getAllVehicleVarientApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.brand_id) {
      queryParams.append("brand_id", params.brand_id);
    }

    if (params.vehicle_id) {
      queryParams.append("vehicle_id", params.vehicle_id);
    }

     if (params.sub_vehicle_id) {
      queryParams.append("sub_vehicle_id", params.sub_vehicle_id);
    }

    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllVehicleVarient}?${queryStr}`
      : apiEndPoints.getAllVehicleVarient;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getVehicleVarientSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getVehicleVarientFailure("Failed to fetch variant."));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle variant:", error?.response?.message);
    dispatch(getVehicleVarientFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllVehicleVarientByVehicleSubvehicleIdApi = (id) => async (dispatch) => {
    try {
        console.log(id,"all varient by id...........");

        const response = await http.get(`${apiEndPoints.getAllVehicleVarientActive}?${id}`);
        console.log(response?.result);
        
          
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching sub vehicles:", error?.response?.message);
         return [];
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


export const getSingleVehicleVarientApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleVarient}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleVarientSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleVarientFailure(error?.response.message));
    }
};


export const addVehicleVarientApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.postFormData(apiEndPoints.addVehicleVarient, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleVarientApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editVehicleVarient, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleVarientApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleVarient}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleVarient, data);
    } catch (error) {
        return error.response.data;
    }
};
export const multipledeleteVehicleVarientApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeletevehicleVariant}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};