import axios from "axios";
const baseUrl = "http://localhost:10040/";

// const baseUrl = "https://new.foujiadda.in/";
// const baseUrl = "http://13.204.51.28:10040/";
const http = {
  // only use for formdata or text not for media
  post: (path, body) => {
    
    return new Promise(async (resolve, reject) => {
      const headers = {
        "Content-Type": "application/json", // Fixed case to match standard MIME type
        "Authorization": `Bearer ${body?.token || ""}`
      };
      await axios
        .post(`${baseUrl}${path}`, body, {headers})
        .then((res) => {
          resolve(res.data);
        })
        .catch((Err) => {
          reject(Err);
        });
    });
  },
  get: (path) => {
    return new Promise(async (resolve, reject) => {
      await axios
        .get(`${baseUrl}${path}`)
        .then((res) => {
          resolve(res.data);
        })
        .catch((Err) => {
          reject(Err);
        });
    });
  },
  // use Image or video as file upload
  postFormData: (path, body) => {
    return new Promise(async (resolve, reject) => {
      await axios
        .post(`${baseUrl}${path}`, body, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          resolve(res.data);
        })
        .catch((Err) => {
          reject(Err);
        });
    });
  },
  update: (path, body) => {
    return new Promise(async (resolve, reject) => {
      await axios
        .patch(`${baseUrl}${path}`, body, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          resolve(res.data);
        })
        .catch((Err) => {
          reject(Err);
        });
    });
  },
  delete: (path) => {
    return new Promise(async (resolve, reject) => {
      await axios
        .delete(`${baseUrl}${path}`)
        .then((res) => {
          resolve(res.data);
        })
        .catch((Err) => {
          reject(Err);
        });
    });
  },
};

export default http;
