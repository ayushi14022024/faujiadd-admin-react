import apiEndPoints from "../common/api/apiEndPoints";
import http from "../common/api/http";
const token = JSON.parse(localStorage.getItem('token'));
const headers= {
    Authorization: `Bearer ${token}`,
  }

// const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
export const loginApi = (data) => async () => {
  try {
    const datavalue =await http.post(apiEndPoints.login, data);
    console.log(datavalue);
    
    return  datavalue;
   
    
  } catch (error) {
    return error.response.data;
  }
};
export const sendOtpApi = (data) => async () => {
  try {
    return await http.post(apiEndPoints.sendOtp, data);
  } catch (error) {
    return error.response.result;
  }
};
export const submitOtpApi = (data) => async () => {
  try {
   return await http.post(apiEndPoints.submitOtp, data);
  } catch (error) {
    return error.response.data;
  }
};
export const resetPasswordApi = (data) => async () => {
  try {
    return await http.post(apiEndPoints.resetPassword, data);
  } catch (error) {
    return error.response.data;
  }
};
export const changePasswordApi  = (data) => async () => {
  try {
     return await http.post(apiEndPoints.changePassword, data);
  } catch (error) {
    return error?.response.data;
  }
};
export const getProfileApi = (id) => async () => {
  try {
    console.log(id);
     return await http.get(`${apiEndPoints.getProfile}/${id}`);
    
  } catch (error) {
    return error?.response.data;
  }
};

export const updateProfileApi  = (data) => async () => {
  try {
     return await http.post(apiEndPoints.updateProfile, data);
  } catch (error) {
    return error?.response.data;
  }
};