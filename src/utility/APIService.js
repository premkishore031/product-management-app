import { API_URL } from "../const";

const getAccessToken = () => localStorage.getItem("accessToken");
const getRefreshToken = () => localStorage.getItem("refreshToken");

export const apiFetch = async (url, options = {}) => {
  let token = getAccessToken();

  console.log("Access token ::", token);
  // let refresh =
  console.log("Refresh ::", getRefreshToken());

  // ✅ Attach token only if present
  options.headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    options.headers.Authorization = `Bearer ${token}`;
  }
  console.log("API_URL", API_URL);
  console.log("url", url);

  let response = await fetch(API_URL + url, options);

  // 🔥 TOKEN EXPIRED
  if (response.status === 401 || response.status === 403) {
    const refreshToken = getRefreshToken();

    // ✅ If no refresh token → logout immediately
    if (!refreshToken) {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    console.log("Refreshing token...");

    const refreshResponse = await fetch(`${API_URL}/api/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!refreshResponse.ok) {
      // ❌ Refresh failed → logout
      console.log("Refresh failed → logout");
      localStorage.clear();
      window.location.href = "/login";
      return;
    }

    const data = await refreshResponse.json();

    console.log("New Access Token:", data.accessToken);
    console.log("Refresh Token:", data.refreshToken);

    // ✅ Save new token
    localStorage.setItem("accessToken", data.accessToken);

    // ✅ Retry original request
    options.headers.Authorization = `Bearer ${data.accessToken}`;
    console.log("API_URL", API_URL);
    console.log("url", url);
    response = await fetch(API_URL + url, options);
  }

  return response;
};
