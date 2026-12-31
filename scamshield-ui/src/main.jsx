import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { keycloak } from './keycloak'
import './index.css'

const root = createRoot(document.getElementById('root'))

keycloak.init({ onLoad: 'check-sso', pkceMethod: 'S256' })
  .then(() => root.render(<App />))
  .catch((err) => {
    console.error(err)
    root.render(
      <p className="p-4 text-center text-red-600">
        Keycloak init failed. Make sure Keycloak is running at
        http://localhost:8180. Press F12 and check the Console.
      </p>
    )
  })
