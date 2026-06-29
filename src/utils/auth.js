export const BASE_URL = "https://se-register-api.en.tripleten-services.com/v1";

export const register = (email, password) => {
  console.log("email: " + email + ", " + "Pass: " + password);
  return fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  })
    .then((res) => {
      if (!res.ok) {
        return res.json().then((errData) => {
          return Promise.reject({
            status: res.status,
            message: errData.message || "Request failed",
          });
        });
      }
      return res.json();
    })
    .then((data) => {
      console.log("Registry succesful", data);
    });
};

export const authorize = (email, password) => {
  return fetch(`${BASE_URL}/signin`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  })
    .then((res) => {
      
if (!res.ok) {
        return res.json().then((errData) => {
          return Promise.reject({
            status: res.status,
            message: errData.message || "Request failed",
          });
        });
      }
      return res.json();

    })
    .then((data) => {
      console.log("User verified, Log in succesful", data);
      return data;
    })
};
