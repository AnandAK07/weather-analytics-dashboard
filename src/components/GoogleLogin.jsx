import React from "react";
import { useDispatch } from "react-redux";
import {
  GoogleLogin as GoogleLoginButton,
  GoogleOAuthProvider,
} from "@react-oauth/google";
import { setUser } from "../features/auth/authSlice";

const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;

const GoogleLogin = () => {
  const dispatch = useDispatch();

  return (
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <GoogleLoginButton
        onSuccess={(credentialResponse) => {
          console.log("Login success:", credentialResponse);
          // Decode JWT to get user info (optional)
          dispatch(setUser({ name: "Google User" })); // Simplified
        }}
        onError={() => {
          console.log("Login Failed");
        }}
        useOneTap
      />
    </GoogleOAuthProvider>
  );
};

export default GoogleLogin;
