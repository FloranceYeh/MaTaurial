import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './global.css';
import '@theme/layout.css';
// 副作用导入：注册应用用到的 M3E SVG 图标
import '@services/IconRegistry';
import { disablePinchZoom } from '@services/preventPinchZoom';

disablePinchZoom();

const container = document.getElementById('root');
if (!container) {
  throw new Error('找不到 #root 挂载点');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
