import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    UserCategoryDetails: [],
    error: null,
};

const UserCategorySlice = createSlice({
    name: "UserCategorySlice",
    initialState,
    reducers: {
        getUserCategorySuccess(state, action) {
            state.loading = false;
            state.UserCategoryDetails = action.payload;
            state.error = null;
        },
        getUserCategoryFailure(state, action) {
            state.loading = false;
            state.UserCategoryDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getUserCategorySuccess, getUserCategoryFailure } = UserCategorySlice.actions;
export default UserCategorySlice.reducer;

export const getAllUserCategoryApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllUserCategory);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getUserCategorySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserCategoryFailure(error?.response.message));
    }
};

export const getAllUserCategoryActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllUserCategoryActive);
        if (response?.status == true) {
            dispatch(getUserCategorySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserCategoryFailure(error?.response.message));
    }
};
export const getSingleUserCategoryApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleUserCategory}/${id}`);
        if (response?.status == true) {
            dispatch(getUserCategorySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserCategoryFailure(error?.response.message));
    }
};


export const addUserCategoryApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addUserCategory, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editUserCategoryApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editUserCategory, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteUserCategoryApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteUserCategory}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveUserCategory, data);
    } catch (error) {
        return error.response.data;
    }
};