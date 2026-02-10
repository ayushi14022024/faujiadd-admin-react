import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeMasterDetails: [],
    error: null,
};

const BikeMasterSlice = createSlice({
    name: "BikeMasterSlice",
    initialState,
    reducers: {
        getBikeMasterSuccess(state, action) {
            state.loading = false;
            state.BikeMasterDetails = action.payload;
            state.error = null;
        },
        getBikeMasterFailure(state, action) {
            state.loading = false;
            state.BikeMasterDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeMasterSuccess, getBikeMasterFailure } = BikeMasterSlice.actions;
export default BikeMasterSlice.reducer;


export const getAllBikeMasterApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllBikeMaster}?${queryStr}`
      : apiEndPoints.getAllBikeMaster;

    const response = await http.get(url);
  if (response?.status === true) {
      dispatch(getBikeMasterSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeMasterFailure("Failed to fetch gallery"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching Bike gallery:", error?.response?.message);
    dispatch(getBikeMasterFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllBikeMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeMasteActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeMasterFailure(error?.response.message));
    }
};

export const getAllBikeMasterBrandIDApi = (brandid) => async (dispatch) => {
    try {
        console.log(brandid);
        
        const response = await http.get(`${apiEndPoints.getAllBikeMasteBrandId}/${brandid}`);
        console.log(response?.result);
             
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching Bikes:", error?.response?.message);
         return [];
    }
      
};

export const getAllBikeMasterBrandIDForTagApi = (brandid) => async (dispatch) => {
  try {
    const response = await http.get(`${apiEndPoints.getAllBikeMasteBrandId}/${brandid}`);
    console.log(response?.result);

    if (response?.status === true) {
      dispatch(getBikeMasterSuccess(response?.result));
      return { status: true, data: response.result }; // ✅ return response
    } else {
      return { status: false, message: "Failed to fetch models" };
    }
  } catch (error) {
    dispatch(getBikeMasterFailure(error?.response?.message));
    return { status: false, message: error?.response?.message || "Error occurred" }; // ✅ return error
  }
};

export const getAllBikeFeatureMasterByAssignToApi = (assignto) => async (dispatch) => {
    try {
       
        const response = await http.get(`${apiEndPoints.getAllBikeFeatureMasterByAssignTo}/${assignto}`);
        console.log(response?.result);
        
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching Bikes:", error?.response?.message);
         return [];
    }
};
export const getAllBikeFeatureByBikeVarientIDApi = (params) => async (dispatch) => {
    try {
      
        
        const response = await http.get(`${apiEndPoints.getAllBikeFeatureMasterByBikeVarientID}?${params}`);
        console.log(response?.result);
        
           
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching Bikes:", error?.response?.message);
         return [];
    }
};



export const getSingleBikeMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeMaster}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeMasterFailure(error?.response.message));
    }
};


export const addBikeMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.addBikeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editBikeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeMasterApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeMaster}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeMaster, data);
    } catch (error) {
        return error.response.data;
    }
};
export const multipledeleteBikeMasterApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteBikeMaster}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};