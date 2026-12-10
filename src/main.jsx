import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from '@auth0/auth0-react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Auth0Provider
      domain="dev-hg4jh3twcwwx6qk0.us.auth0.com"
      clientId="YbuMEwLu7l3X2ARtubPGjgk3GBRvASry"
      authorizationParams={{
        audience: "https://dev-hg4jh3twcwwx6qk0.us.auth0.com/api/v2/",
        redirect_uri: window.location.origin
      }}
    >
      <App />
    </Auth0Provider>
  </StrictMode>,
)