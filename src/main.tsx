import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Static SEO HTML is injected into #root by inject-seo.js for crawlers;
// clear and mount client React tree cleanly to avoid React #418 hydration mismatch.
container.replaceChildren();
createRoot(container).render(app);
