export const environment = import.meta.env.MODE;

export const msalConfig = {
  auth: {
    clientId: "03fac4da-d106-4ff5-9683-a7bf7c23e63a",
    authority:
      "https://login.microsoftonline.com/6cf17317-d795-4861-a919-2a4d3ee8ca76",
    redirectUri:
      environment === "development"
        ? "http://localhost:5173"
        : "https://wap-fte-dev-frc02.azurewebsites.net/",
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {
  scopes: ["User.Read"],
};
