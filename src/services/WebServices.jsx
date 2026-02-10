import axios from "axios";

const base_uri = "http://localhost:10040/";

const token = localStorage.getItem("token");

export const signup = ({ firstName, lastName, email, password }) => {
  const formData = new FormData();
  formData.append("firstName", firstName);
  formData.append("lastName", lastName);
  formData.append("email", email);
  formData.append("password", password);


  return axios.post(`${base_uri}/user/register`, formData, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const signin = ({ email, password }) => {

  const formData = new FormData();

  formData.append("email", email);
  formData.append("password", password);

  return axios.post(`${base_uri}/user/login`, formData, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const forgetPassword = ({ email }) => {
  const formData = new FormData();
  formData.append("email", email);
  return axios.patch(`${base_uri}/user/forget_password`, formData, {
    headers: {
      "Content-Type": "application/json",
      // 'Authorization': `Bearer ${token}`
    },
  });
};

export const resetPassword = ({
  oldPassword,
  newPassword,
  confirmPassword,
}) => {
  // console.log(token)

  const formData = new FormData();

  formData.append("oldpassword", oldPassword);
  formData.append("newpassword", newPassword);
  formData.append("confirmpassword", confirmPassword);

  return axios.put(`${base_uri}/user/reset_password`, formData, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const updateProfile = ({
  firstName,
  lastName,
  email,
  profileImg,
  bgImg,
}) => {
  const formData = new FormData();

  formData.append("firstName", firstName);
  formData.append("lastName", lastName);
  formData.append("email", email);
  formData.append("avatar", profileImg);
  formData.append("banner", bgImg);

  // formData.forEach((key,value)=>{
  //   console.log(key,value)
  // })

  return axios.post(`${base_uri}/user/updateuser`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const logout = () => {
  return axios.post(
    `${base_uri}/user/logout`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const addPressMedia = ({ formData }) => {

  return axios.post(`${base_uri}/press/upload_news`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const postPressMedia = ({ link, title, selectedImage }) => {
  const formData = new FormData();

  formData.append("newsLink", link);
  formData.append("title", title);
  formData.append("file", selectedImage);

  // formData.forEach((key,value)=>{
  //   console.log(key,value)
  // })

  return axios.post(`${base_uri}/press/upload_news`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const uploadAssets = ({ file, selectedVideo, type, likes }) => {
  const formData = new FormData();
  formData.append("assets", file);
  formData.append("likes", likes);
  formData.append("type", type);
  
  return axios.post(`${base_uri}/gallery/upload_media`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const addLinks = ({ title, socialLinks }) => {
  const formData = new FormData();

  formData.append("title", title);
  formData.append("url", socialLinks);

  // formData.forEach((key,value)=>{
  //   console.log(key,value)
  // })

  return axios.post(`${base_uri}/links/add_link`, formData, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

//
export const addContent = ({ formData }) => {
 
  return axios.post(`${base_uri}/content/add_content`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const changeContent = ({ title, description }) => {
  const formData = new FormData();

  formData.append("title", title);
  formData.append("description", description);

  return axios.post(`${base_uri}/add_privacy_terms`, formData, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getContent = ({ title }) => {
  const formData = new FormData();
  formData.append("title", title);
  return axios.post(`${base_uri}/get_privacy_terms`, formData, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const updatePrivacyandTerms = ({ id, description }) => {
  const formData = new FormData();
  formData.append("description", description);
  return axios.patch(`${base_uri}/update_privacy_terms/${id}`, formData, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getAllUsers = () => {

  return axios.get(`${base_uri}/user/all_users`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteUser = () => {
  return axios.delete(`${base_uri}/user/delete/:id`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getEmailListNewsLetter = () => {

  return axios.get(`${base_uri}/newsletter/get_email`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteEmailListNewsLetter = ({ id }) => {
  return axios.delete(`${base_uri}/newsletter/delete_email/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteContactData = ({ id }) => {

  return axios.delete(`${base_uri}/query/delete_message/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteAllContactData = () => {

  return axios.delete(`${base_uri}/query/delete_all_message`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getContactData = () => {

  return axios.get(`${base_uri}/query/get_messages`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

//press

export const getPressMedia = () => {
  return axios.get(`${base_uri}/press/get_all_news`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const updatePressMediaById = ({ formData }) => {
  // const formData = new FormData();
  // formData.append("id", id);
  // formData.append("mediaLink", mediaLink);
  // formData.append("title", title);
  // formData.append("file", file);

  return axios.put(`${base_uri}/press/update_news_id`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deletePressMediaById = ({ id }) => {

  return axios.delete(`${base_uri}/press/delete_news/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getPressMediaById = ({ id }) => {

  return axios.delete(`${base_uri}/press/get_news/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

//teams

export const addTeamMembers = ({ formData }) => {
  return axios.post(`${base_uri}/team/add_member`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteTeamProfile = ({ id }) => {
  return axios.delete(`${base_uri}/team/delete_member/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const updateTeamMember = ({ formData, id }) => {
  return axios.patch(`${base_uri}/team/update_member/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getTeamMemberById = ({ id }) => {
  return axios.get(`${base_uri}/team/get_member/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const addYtLinks = ({ link }) => {
  const formData = new FormData();

  formData.append("link", link);

  return axios.post(`${base_uri}/gallery/upload_yt_links`, formData, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getTeamMembers = () => {
  return axios.get(`${base_uri}/team/get_members`, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
};

//home

export const getAllHeadings = ({ title }) => {
  const formData = new FormData();
  formData.append("title", title);

  return axios.post(`${base_uri}/content/get_all_headings`, formData, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};
