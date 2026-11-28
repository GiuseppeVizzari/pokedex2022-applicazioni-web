import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Auth0ProviderWithNavigate } from './auth/Auth0ProviderWithNavigate'

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './views/App/App';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Auth0ProviderWithNavigate>
                <App />
            </Auth0ProviderWithNavigate>
        </BrowserRouter>
    </StrictMode>,
)