import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    UserPaylevelDetails: [],
    error: null,
};

const UserPaylevelSlice = createSlice({
    name: "UserPaylevelSlice",
    initialState,
    reducers: {
        getUserPaylevelSuccess(state, action) {
            state.loading = false;
            state.UserPaylevelDetails = action.payload;
            state.error = null;
        },
        getUserPaylevelFailure(state, action) {
            state.loading = false;
            state.UserPaylevelDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getUserPaylevelSuccess, getUserPaylevelFailure } = UserPaylevelSlice.actions;
export default UserPaylevelSlice.reducer;

export const getAllUserPaylevelApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllUserPaylevel);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getUserPaylevelSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserPaylevelFailure(error?.response.message));
    }
};

export const getAllUserPaylevelActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllUserPaylevelActive);
        if (response?.status == true) {
            dispatch(getUserPaylevelSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserPaylevelFailure(error?.response.message));
    }
};
export const getSingleUserPaylevelApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleUserPaylevel}/${id}`);
        if (response?.status == true) {
            dispatch(getUserPaylevelSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserPaylevelFailure(error?.response.message));
    }
};


export const addUserPaylevelApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addUserPaylevel, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editUserPaylevelApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editUserPaylevel, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteUserPaylevelApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteUserPaylevel}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveUserPaylevel, data);
    } catch (error) {
        return error.response.data;
    }
};