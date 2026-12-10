// 한글 어절 단위 줄바꿈(keep-all)에서 가운뎃점(·)이 줄 맨 앞으로 떨어지지 않게 앞뒤를 붙인다(U+2060 WORD JOINER).
// 버튼 옆에 나란히 놓인 링크를 버튼 글자 크기(테마 button 15px)에 맞춘다.
export const actionText = {fontSize: '0.9375rem'};

export const keepDots = (s: string) => s.replaceAll('·', '⁠·⁠');
