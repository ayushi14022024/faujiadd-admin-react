import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    UserServiceDetails: [],
    error: null,
};

const UserServiceSlice = createSlice({
    name: "UserServiceSlice",
    initialState,
    reducers: {
        getUserServiceSuccess(state, action) {
            state.loading = false;
            state.UserServiceDetails = action.payload;
            state.error = null;
        },
        getUserServiceFailure(state, action) {
            state.loading = false;
            state.UserServiceDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getUserServiceSuccess, getUserServiceFailure } = UserServiceSlice.actions;
export default UserServiceSlice.reducer;

export const getAllUserServiceApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllUserService);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getUserServiceSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserServiceFailure(error?.response.message));
    }
};

export const getAllUserServiceActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllUserServiceActive);
        if (response?.status == true) {
            dispatch(getUserServiceSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserServiceFailure(error?.response.message));
    }
};
export const getSingleUserServiceApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleUserService}/${id}`);
        if (response?.status == true) {
            dispatch(getUserServiceSuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserServiceFailure(error?.response.message));
    }
};


export const addUserServiceApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addUserService, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editUserServiceApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editUserService, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteUserServiceApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteUserService}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveUserService, data);
    } catch (error) {
        return error.response.data;
    }
};