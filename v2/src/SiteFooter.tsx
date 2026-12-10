import {LayoutFooter, HStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {EMAIL} from './data/profile';

// 모든 페이지 끝에 연락 수단을 한 줄로. 인쇄(PDF로 저장)할 때도 이력서 하단에 남는다.
// 페이지 Layout이 min-height 100%라 Layout 밖에 붙이면 잘린다. 각 페이지 Layout의 footer 슬롯에 넣는다.
// Shell(첫 로드 묶음)에 두면 페이지 쪽 의존성이 첫 로드로 끌려와서 따로 둔다.
export function SiteFooter() {
  return (
    <LayoutFooter hasDivider padding={6} label="사이트 정보">
      <HStack gap={4} wrap="wrap" vAlign="center">
        <Text type="supporting" color="secondary">© 2026 유준형</Text>
        <Text type="supporting">
          <Link href={`mailto:${EMAIL}`} type="inherit">{EMAIL}</Link>
        </Text>
        <Text type="supporting">
          <Link href="https://github.com/JRyu91" target="_blank" rel="noopener" type="inherit">GitHub</Link>
        </Text>
        <Text type="supporting" color="secondary">최종 수정 2026.12</Text>
      </HStack>
    </LayoutFooter>
  );
}
