import axios from 'axios'

const baseURL = import.meta.env.VITE_BASE_URL;

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});
//GET Job status /analysis/{job_id}/status

export const currentStatus=(job_id,data)=> api.get(`${baseURL}/analysis/${job_id}/status`)

// GET Job results /analysis/{job_id}/results

export const getJobResults=(job_id)=>api.get(`${baseURL}/analysis/${job_id}/results`)

//GET Job Lists

export const getJobListing=()=> api.get(`${baseURL}/analysis`)

//GET Map tiles
export const MapTile=(job_id)=>api.get(`${baseURL}/map/tile/${job_id}/{z}/{x}/{y}.png`)