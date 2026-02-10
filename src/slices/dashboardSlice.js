import { createSlice } from "@reduxjs/toolkit";
import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";

const initialState = {
  loading: true,
  dashboardDetails: {},
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboardSlice",
  initialState,
  reducers: {
    getDashboardSuccess(state, action) {
      state.loading = false;
      state.dashboardDetails = action.payload;
      state.error = null;
    },
    getDashboardFailure(state, action) {
      state.loading = false;
      state.dashboardDetails = [];
      state.error = action.payload;
    },
  },
});

export const { getDashboardSuccess, getDashboardFailure } = dashboardSlice.actions;
export default dashboardSlice.reducer;

export const getDashboardDetailsApi = () => async (dispatch) => {
  try {
    const response = await http.get(apiEndPoints.getDashboardDetails);
    if (response?.success) {
      dispatch(getDashboardSuccess(response?.data));
    }
  } catch (error) {
    dispatch(getDashboardFailure(error?.response.data));
  }
};


