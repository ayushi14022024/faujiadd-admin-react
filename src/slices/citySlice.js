import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    CityDetails: [],
    error: null,
};

const CitySlice = createSlice({
    name: "CitySlice",
    initialState,
    reducers: {
        getCitySuccess(state, action) {
            state.loading = false;
            state.CityDetails = action.payload;
            state.error = null;
        },
        getCityFailure(state, action) {
            state.loading = false;
            state.CityDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getCitySuccess, getCityFailure } = CitySlice.actions;
export default CitySlice.reducer;

export const getAllCityApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllCity);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getCitySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getCityFailure(error?.response.message));
    }
};

export const getAllCityActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllCityActive);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getCitySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getCityFailure(error?.response.message));
    }
};

export const getAllCityPopularApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllCityPopular);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getCitySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getCityFailure(error?.response.message));
    }
};

export const getAllCityByStateIDApi = (stateid) => async (dispatch) => {
    try {
        
        const response = await http.get(`${apiEndPoints.getAllCityId}/${stateid}`);
        console.log(response?.result);
             
        if (response?.status == true) {
           return response?.result;
        }
    } catch (error) {
         console.error("Error fetching vehicles:", error?.response?.message);
         return [];
    }
      
};

export const getSingleCityApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleCity}/${id}`);
        if (response?.status == true) {
            dispatch(getCitySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getCityFailure(error?.response.message));
    }
};


export const addCityApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addCity, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editCityApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editCity, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteCityApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteCity}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};

export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveCity, data);
    } catch (error) {
        return error.response.data;
    }
};