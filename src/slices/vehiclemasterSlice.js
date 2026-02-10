import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleMasterDetails: [],
    error: null,
};

const VehicleMasterSlice = createSlice({
    name: "VehicleMasterSlice",
    initialState,
    reducers: {
        getVehicleMasterSuccess(state, action) {
            state.loading = false;
            state.VehicleMasterDetails = action.payload;
            state.error = null;
        },
        getVehicleMasterFailure(state, action) {
            state.loading = false;
            state.VehicleMasterDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleMasterSuccess, getVehicleMasterFailure } = VehicleMasterSlice.actions;
export default VehicleMasterSlice.reducer;


export const getAllVehicleMasterApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllVehicleMaster}?${queryStr}`
      : apiEndPoints.getAllVehicleMaster;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getVehicleMasterSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getVehicleMasterFailure("Failed to fetch gallery"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle gallery:", error?.response?.message);
    dispatch(getVehicleMasterFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllVehicleMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleMasteActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleMasterFailure(error?.response.message));
    }
};

export const getAllVehicleMasterBrandIDApi = (brandid) => async (dispatch) => {
    try {
        console.log(brandid);
        
        const response = await http.get(`${apiEndPoints.getAllVehicleMasteBrandId}/${brandid}`);
        console.log(response?.result);
             
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching vehicles:", error?.response?.message);
         return [];
    }
      
};

export const getAllVehicleMasterBrandIDForTagApi = (brandid) => async (dispatch) => {
  try {
    const response = await http.get(`${apiEndPoints.getAllVehicleMasteBrandId}/${brandid}`);
    console.log(response?.result);

    if (response?.status === true) {
      dispatch(getVehicleMasterSuccess(response?.result));
      return { status: true, data: response.result }; // ✅ return response
    } else {
      return { status: false, message: "Failed to fetch models" };
    }
  } catch (error) {
    dispatch(getVehicleMasterFailure(error?.response?.message));
    return { status: false, message: error?.response?.message || "Error occurred" }; // ✅ return error
  }
};

export const getAllFeatureMasterByAssignToApi = (assignto) => async (dispatch) => {
    try {
       
        const response = await http.get(`${apiEndPoints.getAllFeatureMasterByAssignTo}/${assignto}`);
     
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching sub vehicles:", error?.response?.message);
         return [];
    }
};
export const getAllVehicleFeatureByVehicleISubvehicleVarientDApi = (params) => async (dispatch) => {
    try {
      
        
        const response = await http.get(`${apiEndPoints.getAllVehicleFeatureMasterByVehicleVarientSubvehicleID}?${params}`);
        console.log(response?.result);
        
           
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching sub vehicles:", error?.response?.message);
         return [];
    }
};



export const getSingleVehicleMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleMaster}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleMasterFailure(error?.response.message));
    }
};


export const addVehicleMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.addVehicleMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editVehicleMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleMasterApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleMaster}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleMaster, data);
    } catch (error) {
        return error.response.data;
    }
};
export const multipledeleteVehicleMasterApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeletevehicleMaster}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};