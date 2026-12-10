import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// 기존 URL(/profile/ 등)을 유지하려고 라우터 없이 페이지별 HTML 진입점을 둔다.
// v2.0 미리보기는 /v20/ 아래에 배포한다(v1.0은 루트 유지).
export default defineConfig({
  base: '/v20/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', 'profile/index.html', 'portfolio/index.html', 'contact/index.html'],
    },
  },
});
