import type {ReactNode} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {TopNav, TopNavItem} from '@astryxdesign/core/TopNav';
import {DropdownMenu} from '@astryxdesign/core/DropdownMenu';
import {Icon} from '@astryxdesign/core/Icon';
import {Button} from '@astryxdesign/core/Button';
import {Banner} from '@astryxdesign/core/Banner';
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
