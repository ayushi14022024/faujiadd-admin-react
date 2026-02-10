import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeFeatureMasterDetails: [],
    error: null,
};

const BikeFeatureMasterSlice = createSlice({
    name: "BikeFeatureMasterSlice",
    initialState,
    reducers: {
        getBikeFeatureMasterSuccess(state, action) {
            state.loading = false;
            state.BikeFeatureMasterDetails = action.payload;
            state.error = null;
        },
        getBikeFeatureMasterFailure(state, action) {
            state.loading = false;
            state.BikeFeatureMasterDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeFeatureMasterSuccess, getBikeFeatureMasterFailure } = BikeFeatureMasterSlice.actions;
export default BikeFeatureMasterSlice.reducer;

// export const getAllBikeFeatureMasterApi = () => async (dispatch) => {
//     try {
//         const response = await http.get(apiEndPoints.getAllBikeFeatureMaster);
//         console.log(response?.result);
        
//         if (response?.status == true) {
//             dispatch(getBikeFeatureMasterSuccess(response?.result));
//         }
//     } catch (error) {
//         dispatch(getBikeFeatureMasterFailure(error?.response.message));
//     }
// };

export const getAllBikeFeatureMasterApi = (params = {}) => async (dispatch) => {
  try {
    // Convert params object to query string
    const queryParams = new URLSearchParams();

    if (params.feature_category_id) {
      queryParams.append("feature_category_id", params.feature_category_id);
    }


    const queryStr = queryParams.toString();
    const url = queryStr
      ? `${apiEndPoints.getAllBikeFeatureMaster}?${queryStr}`
      : apiEndPoints.getAllBikeFeatureMaster;

    const response = await http.get(url);

    if (response?.status === true) {
      dispatch(getBikeFeatureMasterSuccess(response.result)); // ✅ dispatch to store
      return response.result;
    } else {
      dispatch(getBikeFeatureMasterFailure("Failed to fetch features."));
      return [];
    }
  } catch (error) {
    console.error("Error fetching features:", error?.response?.message);
    dispatch(getBikeFeatureMasterFailure(error?.response?.message || "Unknown error"));
    return [];
  }
};


export const getAllBikeFeatureMasterActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeFeatureMasterActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeFeatureMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFeatureMasterFailure(error?.response.message));
    }
};

export const getSingleBikeFeatureMasterApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeFeatureMaster}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeFeatureMasterSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeFeatureMasterFailure(error?.response.message));
    }
};


export const addBikeFeatureMasterApi = (data) => async () => {
    try {
        console.log(data);
        
        return await http.postFormData(apiEndPoints.addBikeFeatureMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeFeatureMasterApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editBikeFeatureMaster, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeFeatureMasterApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeFeatureMaster}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveBikeFeatureMaster, data);
    } catch (error) {
        return error.response.data;
    }
};