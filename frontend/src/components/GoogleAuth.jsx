import { useState } from 'react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';

const GoogleAuth = () => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const [message, setMessage] = useState('');

  if (!clientId) {
    return (
      <p className="text-muted" role="status">
        Google sign-in needs a client ID. Add VITE_GOOGLE_CLIENT_ID to
        frontend/.env.local and allow http://localhost:5173 in Google Cloud.
        Restart the frontend after changing the environment file.
      </p>
    );
  }

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <GoogleLogin
        onSuccess={() => {
          setMessage('Google sign-in succeeded in the browser.');
        }}
        onError={() => {
          setMessage('Google sign-in failed. Check your client ID and authorized origin.');
        }}
      />
      {message && <p className="mt-2 text-muted" role="status">{message}</p>}
    </GoogleOAuthProvider>
  );
};

export default GoogleAuth;
