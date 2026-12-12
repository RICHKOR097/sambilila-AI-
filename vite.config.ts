import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Single-file build keeps the payload tiny and trivially cacheable for low-bandwidth campuses.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: { target: 'es2020' },
});
