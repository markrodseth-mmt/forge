import {defineConfig} from 'vite';
export default defineConfig({server:{proxy:{'/api':'http://api:3000'}},esbuild:{jsx:'automatic'},test:{include:['src/*.test.tsx','src/*.acceptance.tsx']}});
