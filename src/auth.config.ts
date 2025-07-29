//old
// const clientId = "03fac4da-d106-4ff5-9683-a7bf7c23e63a";
// const tenantId = "6cf17317-d795-4861-a919-2a4d3ee8ca76";
// const authority = `https://login.microsoftonline.com/${tenantId}`;

//new
const clientId = "643879f2-ad46-44f2-a98e-3d674e78738d";
const tenantId = "b4e626d0-49bc-45f9-adfe-80f4dfa8ccac";
const authority = `https://DS2GTHR.ciamlogin.com/${tenantId}`;

export const msalConfig = {
  auth: {
    clientId,
    authority,
    redirectUri: import.meta.env.VITE_REDIRECT_URI, // Environment variable to redirect back to the application
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {
  scopes: ["User.Read"],
};
