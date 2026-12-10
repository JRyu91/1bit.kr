// v2.0은 1bit.kr/v20/ 아래에서 미리보기로 돈다. 페이지 링크에만 base를 붙이고,
// 발표자료·도면·사진 같은 공용 자원(/projects, /assets, /profile)은 루트(v1.0) 배포본을 그대로 쓴다.
export const page = (name = '') => `${import.meta.env.BASE_URL}${name ? `${name}/` : ''}`;
// v2가 따로 만든 작은 이미지(public/img). 표시 크기에 맞춰 줄인 사본이라 base를 따라간다.
export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;
