import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../../common/api/apiEndPoints";
import http from "../../common/api/http";

const initialState = {
    loading: true,
    BikeBrandDetails: [],
    error: null,
};

const BikeBrandSlice = createSlice({
    name: "BikeBrandSlice",
    initialState,
    reducers: {
        getBikeBrandSuccess(state, action) {
            state.loading = false;
            state.BikeBrandDetails = action.payload;
            state.error = null;
        },
        getBikeBrandFailure(state, action) {
            state.loading = false;
            state.BikeBrandDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getBikeBrandSuccess, getBikeBrandFailure } = BikeBrandSlice.actions;
export default BikeBrandSlice.reducer;

export const getAllBikeBrandApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeBrand);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getBikeBrandSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeBrandFailure(error?.response.message));
    }
};
export const getAllBikeBrandActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllBikeBrandActive);
      
        if (response?.status == true) {
            dispatch(getBikeBrandSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeBrandFailure(error?.response.message));
    }
};

export const getSingleBikeBrandApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleBikeBrand}/${id}`);
        if (response?.status == true) {
            dispatch(getBikeBrandSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getBikeBrandFailure(error?.response.message));
    }
};


export const addBikeBrandApi = (data) => async () => {
    try {
        console.log(data);
        
        return await http.postFormData(apiEndPoints.addBikeBrand, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editBikeBrandApi = (data) => async () => {
    try {
        return await http.postFormData(apiEndPoints.editBikeBrand, data);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
              for (let [key, value] of data.entries()) {
  console.log(key, value);
}
        
        return await http.post(apiEndPoints.ActiveInactiveBikeBrand, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteBikeBrandApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteBikeBrand}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};