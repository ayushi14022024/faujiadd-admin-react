import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeFaqDetails: [],
    error: null,
};

const BikeFaqSlice = createSlice({
    name: "BikeFaqSlice",
    initialState,
    reducers: {
        getBikeFaqSuccess(state, action) {
            state.loading = false;
            state.BikeFaqDetails = action.payload;
            state.error = null;
        },
        getBikeFaqFailure(state, action) {
            state.loading = false;
            state.BikeFaqDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeFaqSuccess, getBikeFaqFailure } = BikeFaqSlice.actions;
export default BikeFaqSlice.reducer;

// export const getAllBikeFaqApi = () => async (dispatch) => {
//     try {
//         const response = await http.get(apiEndPoints.getAllBikeFaq);
//         console.log(response?.result);
        
//         if (response?.status == true) {
//             dispatch(getBikeFaqSuccess(response?.result));
//         }
//     } catch (error) {
//         dispatch(getBikeFaqFailure(error?.response.message));
//     }
// };

export const getAllBikeFaqApi = (params = {}) => async (dispatch) => {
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
      ? `${apiEndPoints.getAllBikeFaq}?${queryStr}`
      : apiEndPoints.getAllBikeFaq;

  
    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikeFaqSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeFaqFailure("Failed to fetch faq"));
      return [];
    }
  } catch (error) {
    console.error("Error fetching Bike faq:", error?.response?.message);
    dispatch(getBikeFaqFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};

export const getAllBikeFaqActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeFaqActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeFaqSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFaqFailure(error?.response.message));
    }
};
export const getSingleBikeFaqApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeFaq}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeFaqSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFaqFailure(error?.response.message));
    }
};


export const addBikeFaqApi = (data) => async () => {
    try {
         for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        return await http.post(apiEndPoints.addBikeFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeFaqApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editBikeFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeFaqApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeFaq}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeFaq, data);
    } catch (error) {
        return error.response.data;
    }
};

export const multipledeleteBikeFaqApi = (ids) => async (dispatch) => {
  try {
   const response = await http.post(`${apiEndPoints.multipledeleteBikeFaq}`, {
      ids, // Send it in the request body as an array
    }); 
    return response;
  } catch (error) {
    return error?.response?.data || { status: false, message: "Server error" };
  }
};