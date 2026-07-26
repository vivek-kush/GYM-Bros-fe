// Authentication API utilities for GYM-Bros
import axios from "axios";
import type {
  RegisterUserRequest,
  RegisterUserResponse,
  LoginUserRequest,
  LoginUserResponse,
} from "./types";

import API_URL from "./config";

export async function login(username: string, password: string) {
  const payload: LoginUserRequest = { username, password };
  const res = await axios.post<LoginUserResponse>(
    `${API_URL}/users/login`,
    payload,
  );
  // userId is returned in header or data
  const userId =
    res.headers["userid"] || res.headers["user-id"] || res.data?.userId;
  if (userId) localStorage.setItem("userId", userId);
  return userId;
}

export async function register(data: RegisterUserRequest) {
  const res = await axios.post<RegisterUserResponse>(
    `${API_URL}/users/register`,
    data,
  );
  const userId =
    res.headers["userid"] || res.headers["user-id"] || res.data?.userId;
  if (userId) localStorage.setItem("userId", userId);
  return userId;
}

export function logout() {
  localStorage.removeItem("userId");
}

export function getUserId() {
  return typeof window !== "undefined" ? localStorage.getItem("userId") : null;
}
