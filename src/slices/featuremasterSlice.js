import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    FeatureMasterDetails: [],
    error: null,
};

const FeatureMasterSlice = createSlice({
    name: "FeatureMasterSlice",
    initialState,
    reducers: {
        getFeatureMasterSuccess(state, action) {
            state.loading = false;
            state.FeatureMasterDetails = action.payload;
            state.error = null;
        },
        getFeatureMasterFailure(state, action) {
            state.loading = false;
            state.FeatureMasterDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getFeatureMasterSuccess, getFeatureMasterFailure } = FeatureMasterSlice.actions;
export default FeatureMasterSlice.reducer;

// export const getAllFeatureMasterApi = () => async (dispatch) => {
//     try {
//         const response = await http.get(apiEndPoints.getAllFeatureMaster);
//         console.log(response?.result);
        
//         if (response?.status == true) {
//             dispatch(getFeatureMasterSuccess(response?.result));
//         }
//     } catch (error) {
//         dispatch(getFeatureMasterFailure(error?.response.message));
//     }
// };

export const getAllFeatureMasterApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.feature_category_id) {
      queryParams.append("feature_category_id", params.feature_category_id);
    }


    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllFeatureMaster}?${queryStr}`
      : apiEndPoints.getAllFeatureMaster;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getFeatureMasterSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getFeatureMasterFailure("Failed to fetch features."));
      return [];
    }
  } catch (error) {
    console.error("Error fetching features:", error?.response?.message);
    dispatch(getFeatureMasterFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};


export const getAllFeatureMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllFeatureMasterActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getFeatureMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFeatureMasterFailure(error?.response.message));
    }
};

export const getSingleFeatureMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleFeatureMaster}/${id}`);
        if (response?.status == true) {
            dispatch(getFeatureMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getFeatureMasterFailure(error?.response.message));
    }
};


export const addFeatureMasterApi = (data) => async () => {
    try {
        console.log(data);
        
        return await http.postFormData(apiEndPoints.addFeatureMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editFeatureMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editFeatureMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteFeatureMasterApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteFeatureMaster}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveFeatureMaster, data);
    } catch (error) {
        return error.response.data;
    }
};