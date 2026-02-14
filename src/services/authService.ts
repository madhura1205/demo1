import axios from "axios";

const API = "http://localhost:8000";

export const signupUser = async (data: {
    name: string;
    email: string;
    password: string;
}) => {
    return axios.post(`${API}/auth/signup`, data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};

export const loginUser = async (data: {
    email: string;
    password: string;
}) => {
    return axios.post(`${API}/auth/login`, data, {
        headers: {
            "Content-Type": "application/json",
        },
    });
};
