//old
//const clientId = "03fac4da-d106-4ff5-9683-a7bf7c23e63a";
//const tenantId = "6cf17317-d795-4861-a919-2a4d3ee8ca76";
//const authority = `https://login.microsoftonline.com/${tenantId}`;


// JB  COlocar isto na variavel de ambiente **********************************************************
//SIT Envirments
//const clientId = "aa9855ba-4867-4f25-bce1-dc8907334549";
//const tenantId = "b4e626d0-49bc-45f9-adfe-80f4dfa8ccac";
//const authority = `https://DS2GTHR.ciamlogin.com/${tenantId}`;

const clientId = import.meta.env.VITE_CLIENT_ID
const tenantId = import.meta.env.VITE_TENANT_ID
const authority = import.meta.env.VITE_AUTORITY+tenantId


// JB TESTES COlocar isto na variavel de ambiente **********************************************************
export const msalConfig = {
  auth: {
    clientId,
    authority,
    redirectUri: import.meta.env.VITE_REDIRECT_URI,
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



//redirectUri: import.meta.env.VITE_REDIRECT_URI,