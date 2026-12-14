import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-6c5db987.up.railway.app",
});

export default api;
