import axios from "axios";

const api = axios.create({
    baseURL: "https://api.go4explore.com/api"
})
export const frontURL = "https://go4explore.com/";

export const apiURL = "https://api.go4explore.com/api";

export const cloudFrontUrl = "https://d2qa7a8q0vuocm.cloudfront.net";


export default api;

