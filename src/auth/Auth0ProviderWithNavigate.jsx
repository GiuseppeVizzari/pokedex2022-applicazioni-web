import React from 'react';
import { Auth0Provider } from '@auth0/auth0-react';
import { useNavigate } from 'react-router';

/**
 * Auth0Provider wrapper that works with BrowserRouter
 * For GitHub Pages deployment with nested base path
 */
export const Auth0ProviderWithNavigate = ({ children }) => {
    const navigate = useNavigate();
    const domain = import.meta.env.VITE_AUTH0_DOMAIN;
    const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;

    // Pin redirect_uri to the app base URL so Auth0 callback validation works from any route
    const baseUrl = import.meta.env.BASE_URL.endsWith('/')
        ? import.meta.env.BASE_URL
        : `${import.meta.env.BASE_URL}/`;
    const redirectUri = window.location.origin + baseUrl;

    const onRedirectCallback = (appState) => {
        navigate(appState?.returnTo || '/', { replace: true });
    };

    // Show error if configuration is missing
    if (!domain || !clientId) {
        return (
            <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>
                <h2>⚠️ Auth0 Configuration Error</h2>
                <p>Auth0 environment variables are missing. Please check your configuration:</p>
                <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '20px auto' }}>
                    <li><strong>VITE_AUTH0_DOMAIN:</strong> {domain || '❌ MISSING'}</li>
                    <li><strong>VITE_AUTH0_CLIENT_ID:</strong> {clientId ? '✅ Set' : '❌ MISSING'}</li>
                </ul>
                <p>See <code>AUTH0_SETUP.md</code> for instructions on setting up Auth0.</p>
                <p>For local development, create a <code>.env</code> file in the project root.</p>
            </div>
        );
    }

    return (
        <Auth0Provider
            domain={domain}
            clientId={clientId}
            authorizationParams={{
                redirect_uri: redirectUri,
            }}
            onRedirectCallback={onRedirectCallback}
            useRefreshTokens={true}
            cacheLocation="localstorage"
        >
            {children}
        </Auth0Provider>
    );
};
