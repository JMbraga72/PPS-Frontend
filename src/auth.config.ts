//old
//const clientId = "03fac4da-d106-4ff5-9683-a7bf7c23e63a";
//const tenantId = "6cf17317-d795-4861-a919-2a4d3ee8ca76";
//const authority = `https://login.microsoftonline.com/${tenantId}`;

//new
const clientId = "aa9855ba-4867-4f25-bce1-dc8907334549";
const tenantId = "b4e626d0-49bc-45f9-adfe-80f4dfa8ccac";
const authority = `https://DS2GTHR.ciamlogin.com/${tenantId}`;

export const msalConfig = {
  auth: {
    clientId,
    authority,
    redirectUri: "http://localhost:5173", // Environment variable to redirect back to the application
    postLogoutRedirectUri: '/', // Indicates the page to navigate after logout.
    navigateToLoginRequestUrl: false, // add esta parte
  },
  cache: {
    cacheLocation: "localStorage" as const, // add a parte do as const
    storeAuthStateInCookie: false,
  },
};

//export const loginRequest = {
  //scopes: ["openid", "profile", "email"], 
//};
export const loginRequest = {
  scopes: ["User.Read", "openid", "profile", "email"],
};
