import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    VehicleFaqDetails: [],
    error: null,
};

const VehicleFaqSlice = createSlice({
    name: "VehicleFaqSlice",
    initialState,
    reducers: {
        getVehicleFaqSuccess(state, action) {
            state.loading = false;
            state.VehicleFaqDetails = action.payload;
            state.error = null;
        },
        getVehicleFaqFailure(state, action) {
            state.loading = false;
            state.VehicleFaqDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getVehicleFaqSuccess, getVehicleFaqFailure } = VehicleFaqSlice.actions;
export default VehicleFaqSlice.reducer;

// export const getAllVehicleFaqApi = () => async (dispatch) => {
//     try {
//         const response = await http.get(apiEndPoints.getAllVehicleFaq);
//         console.log(response?.result);
        
//         if (response?.status == true) {
//             dispatch(getVehicleFaqSuccess(response?.result));
//         }
//     } catch (error) {
//         dispatch(getVehicleFaqFailure(error?.response.message));
//     }
// };

export const getAllVehicleFaqApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllVehicleFaq}?${queryStr}`
      : apiEndPoints.getAllVehicleFaq;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getVehicleFaqSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getVehicleFaqFailure("Failed to fetch faq"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicle faq:", error?.response?.message);
    dispatch(getVehicleFaqFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllVehicleFaqActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllVehicleFaqActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getVehicleFaqSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleFaqFailure(error?.response.message));
    }
};
export const getSingleVehicleFaqApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleVehicleFaq}/${id}`);
        if (response?.status == true) {
            dispatch(getVehicleFaqSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getVehicleFaqFailure(error?.response.message));
    }
};


export const addVehicleFaqApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addVehicleFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editVehicleFaqApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editVehicleFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteVehicleFaqApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteVehicleFaq}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveVehicleFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteVehicleFaqApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeletevehicleFaq}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};