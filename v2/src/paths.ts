// 페이지 링크에 base를 붙인다. 발표자료·도면·사진 같은 공용 자원(/projects, /assets, /profile)은
// app/public(v1.0 빌드)에서 같이 배포된다.
export const page = (name = '') => `${import.meta.env.BASE_URL}${name ? `${name}/` : ''}`;
// v2가 따로 만든 작은 이미지(public/img). 표시 크기에 맞춰 줄인 사본이라 base를 따라간다.
export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;
