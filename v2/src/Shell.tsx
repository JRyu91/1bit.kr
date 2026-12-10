import type {ReactNode} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {TopNav, TopNavItem} from '@astryxdesign/core/TopNav';
import {DropdownMenu} from '@astryxdesign/core/DropdownMenu';
import {Icon} from '@astryxdesign/core/Icon';
import {Button} from '@astryxdesign/core/Button';
import {Banner} from '@astryxdesign/core/Banner';
import {LayoutFooter, HStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {EMAIL} from './data/profile';
import {page} from './paths';
import {CheckIcon, ComputerDesktopIcon, HomeIcon, MoonIcon, SunIcon} from '@heroicons/react/24/outline';

export type Mode = 'system' | 'light' | 'dark';

const menu = [
  {id: 'profile', label: 'Profile', href: page('profile')},
  {id: 'portfolio', label: 'Projects', href: page('portfolio')},
  {id: 'game', label: 'Game', href: '/game/'},
  {id: 'contact', label: 'Contact', href: page('contact')},
];
const modes = [
  {id: 'system', label: 'System', icon: ComputerDesktopIcon},
  {id: 'light', label: 'Light', icon: SunIcon},
  {id: 'dark', label: 'Dark', icon: MoonIcon},
] as const;

type Props = {current: string; mode: Mode; onModeChange: (mode: Mode) => void; children: ReactNode};

export default function Shell({current, mode, onModeChange, children}: Props) {
  const active = modes.find(item => item.id === mode) ?? modes[0];
  // v2.0 미리보기 동안만 쓰는 안내. 같은 페이지의 v1.0 주소로 보낸다(루트 교체 때 지운다).
  const v1 = location.pathname.replace(/^\/v20/, '') + location.hash;
  return (
    <AppShell
      variant="surface"
      height="auto"
      banner={
        <Banner
          status="info"
          container="section"
          title="v2.0 미리보기"
          description="운영 중인 v1.0과 비교해 보세요."
          endContent={<Button label="v1.0 보기" variant="secondary" size="sm" href={v1} />}
        />
      }
      topNav={
        <TopNav
          label="주 메뉴"
          heading={<Button label="Home" href={page()} variant="ghost" isIconOnly icon={<Icon icon={HomeIcon} size="sm" />} />}
          centerContent={menu.map(item => (
            <TopNavItem key={item.id} label={item.label} href={item.href} isSelected={item.id === current} />
          ))}
          endContent={
            <DropdownMenu
              button={{label: `Theme: ${active.label}`, variant: 'ghost', isIconOnly: true, icon: <Icon icon={active.icon} size="sm" />}}
              hasChevron={false}
              alignment="end"
              items={modes.map(item => ({
                label: item.label,
                icon: <Icon icon={item.icon} size="sm" />,
                endContent: item.id === mode ? <Icon icon={CheckIcon} size="sm" /> : undefined,
                onClick: () => onModeChange(item.id),
              }))}
            />
          }
        />
      }>
      {children}
    </AppShell>
  );
}

// 모든 페이지 끝에 연락 수단을 한 줄로. 인쇄(PDF로 저장)할 때도 이력서 하단에 남는다.
// 페이지 Layout이 min-height 100%라 Layout 밖에 붙이면 잘린다. 각 페이지 Layout의 footer 슬롯에 넣는다.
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
