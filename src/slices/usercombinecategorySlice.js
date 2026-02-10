import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
    loading: true,
    UserCombineCategoryDetails: [],
    error: null,
};

const UserCombineCategorySlice = createSlice({
    name: "UserCombineCategorySlice",
    initialState,
    reducers: {
        getUserCombineCategorySuccess(state, action) {
            state.loading = false;
            state.UserCombineCategoryDetails = action.payload;
            state.error = null;
        },
        getUserCombineCategoryFailure(state, action) {
            state.loading = false;
            state.UserCombineCategoryDetails = [];
            state.error = action.payload;
        },
    },
});

export const { getUserCombineCategorySuccess, getUserCombineCategoryFailure } = UserCombineCategorySlice.actions;
export default UserCombineCategorySlice.reducer;

export const getAllUserCombineCategoryApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllUserCombineCategory);
        console.log(response?.result);
        
        if (response?.status == true) {
            dispatch(getUserCombineCategorySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserCombineCategoryFailure(error?.response.message));
    }
};

export const getAllUserCombineCategoryActiveApi = () => async (dispatch) => {
    try {
        const response = await http.get(apiEndPoints.getAllUserCombineCategoryActive);
        if (response?.status == true) {
            dispatch(getUserCombineCategorySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserCombineCategoryFailure(error?.response.message));
    }
};
export const getSingleUserCombineCategoryApi = () => async (dispatch) => {
    try {
        const response = await http.get(`${apiEndPoints.getSingleUserCombineCategory}/${id}`);
        if (response?.status == true) {
            dispatch(getUserCombineCategorySuccess(response?.result));
        }
    } catch (error) {
        dispatch(getUserCombineCategoryFailure(error?.response.message));
    }
};


export const addUserCombineCategoryApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.addUserCombineCategory, data);
    } catch (error) {
        return error.response.data;
    }
};

export const editUserCombineCategoryApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.editUserCombineCategory, data);
    } catch (error) {
        return error.response.data;
    }
};

export const deleteUserCombineCategoryApi = (id) => async (dispatch) => {
    try {
        return await http.post(`${apiEndPoints.deleteUserCombineCategory}/${id}`);
    } catch (error) {
        return error.response.data;
    }
};
export const ActiveInactiveApi = (data) => async () => {
    try {
        return await http.post(apiEndPoints.ActiveInactiveUserCombineCategory, data);
    } catch (error) {
        return error.response.data;
    }
};