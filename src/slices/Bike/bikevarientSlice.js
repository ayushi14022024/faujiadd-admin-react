import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeVarientDetails: [],
    error: null,
};

const BikeVarientSlice = createSlice({
    name: "BikeVarientSlice",
    initialState,
    reducers: {
        getBikeVarientSuccess(state, action) {
            state.loading = false;
            state.BikeVarientDetails = action.payload;
            state.error = null;
        },
        getBikeVarientFailure(state, action) {
            state.loading = false;
            state.BikeVarientDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeVarientSuccess, getBikeVarientFailure } = BikeVarientSlice.actions;
export default BikeVarientSlice.reducer;



export const getAllBikeVarientApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllBikeVarient}?${queryStr}`
      : apiEndPoints.getAllBikeVarient;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikeVarientSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeVarientFailure("Failed to fetch variant."));
      return [];
    }
  } catch (error) {
    console.error("Error fetching Bike variant:", error?.response?.message);
    dispatch(getBikeVarientFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};



export const getAllBikeVarientByBikeIdApi = (id) => async (dispatch) => {
    try {
       const response = await http.get(`${apiEndPoints.getAllBikeVarientActive}?${id}`);
        console.log(response?.result);
        
          
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching Bikes:", error?.response?.message);
         return [];
    }
};




export const getSingleBikeVarientApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeVarient}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeVarientSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeVarientFailure(error?.response.message));
    }
};


export const addBikeVarientApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.postFormData(apiEndPoints.addBikeVarient, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeVarientApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editBikeVarient, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeVarientApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeVarient}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeVarient, data);
    } catch (error) {
        return error.response.data;
    }
};
export const multipledeleteBikeVarientApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteBikeVariant}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};

export const getAllBikeMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeMasteActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeVarientSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeVarientFailure(error?.response.message));
    }
};