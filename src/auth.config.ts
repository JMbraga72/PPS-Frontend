export const msalConfig = {
  auth: {
    clientId: "643879f2-ad46-44f2-a98e-3d674e78738d",
    authority:
      "https://login.microsoftonline.com/b4e626d0-49bc-45f9-adfe-80f4dfa8ccac",
    redirectUri: import.meta.env.VITE_REDIRECT_URI, // Environment variable to redirect back to the application
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};

//Client ID - 643879f2-ad46-44f2-a98e-3d674e78738d
//Tenant ID - b4e626d0-49bc-45f9-adfe-80f4dfa8ccac

export const loginRequest = {
  scopes: ["User.Read"],
};
