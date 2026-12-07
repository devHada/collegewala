import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react({jsxRuntime:'classic'})],server:{proxy:{'/api':{target:`http://127.0.0.1:${process.env.API_PORT||4174}`,changeOrigin:false}}}});
