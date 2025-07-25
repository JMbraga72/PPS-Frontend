// const clientId = "03fac4da-d106-4ff5-9683-a7bf7c23e63a";
// const tenantId = "6cf17317-d795-4861-a919-2a4d3ee8ca76";

const clientId = "643879f2-ad46-44f2-a98e-3d674e78738d";
const tenantId = "b4e626d0-49bc-45f9-adfe-80f4dfa8ccac";

export const msalConfig = {
  auth: {
    clientId,
    authority: `https://login.microsoftonline.com/${tenantId}`,
    redirectUri: import.meta.env.VITE_REDIRECT_URI, // Environment variable to redirect back to the application
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};

//Old
//Client ID - 03fac4da-d106-4ff5-9683-a7bf7c23e63a
//Tenant ID - 6cf17317-d795-4861-a919-2a4d3ee8ca76

//New
//Client ID - 643879f2-ad46-44f2-a98e-3d674e78738d
//Tenant ID - b4e626d0-49bc-45f9-adfe-80f4dfa8ccac

export const loginRequest = {
  scopes: ["User.Read"],
};
