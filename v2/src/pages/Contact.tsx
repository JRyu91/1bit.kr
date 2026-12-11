// 틀: Astryx `blank` 페이지 템플릿 + 링크 목록(List/ListItem).
import {useState} from 'react';
import {useClipboard} from '@astryxdesign/core/hooks';
import {Layout, LayoutContent, VStack, HStack} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {List, ListItem} from '@astryxdesign/core/List';
import {ArrowUpRightIcon, CodeBracketIcon, EnvelopeIcon} from '@heroicons/react/24/outline';
import {EMAIL} from '../data/profile';
import {SiteFooter} from '../SiteFooter';

// 설명 줄은 `이름 · note`로 나온다. note에 이름을 또 쓰면 겹친다.
const links = [
  {name: 'Email', address: EMAIL, note: '채용·협업 문의', href: `mailto:${EMAIL}`, icon: EnvelopeIcon},
  {name: 'GitHub', address: 'github.com/JRyu91', note: '프로필', href: 'https://github.com/JRyu91', icon: CodeBracketIcon, target: '_blank', isExternal: true},
];

export default function Contact() {
  const {copy, isCopied} = useClipboard({announce: '이메일 주소를 복사했습니다.'});
  const [failed, setFailed] = useState(false);

  return (
    <Layout
      height="auto"
      contentWidth={864}
      footer={<SiteFooter />}
      content={
        <LayoutContent padding={6}>
          <VStack gap={6}>
            <VStack gap={2}>
              <Heading level={1} type="display-2">Contact</Heading>
              <Text as="p" color="secondary">채용 관련 연락은 이메일로 받습니다.</Text>
            </VStack>
            <List hasDividers edge="flush">
              {links.map(link => (
                <ListItem
                  key={link.name}
                  href={link.href}
                  target={link.target}
                  startContent={<Icon icon={link.icon} size="lg" color="secondary" />}
                  label={
                    <Text weight="bold" wordBreak="break-all">
                      {link.address}
                    </Text>
                  }
                  description={<Text type="supporting">{`${link.name} · ${link.note}`}</Text>}
                  endContent={link.isExternal ? <Icon icon={ArrowUpRightIcon} size="sm" color="secondary" /> : undefined}
                />
              ))}
            </List>
            <HStack gap={3} vAlign="center" wrap="wrap">
              <Button label={isCopied ? '복사했습니다' : '이메일 복사'} clickAction={async () => setFailed(!(await copy(EMAIL)))} />
              {failed && (
                <Text type="supporting" as="p" role="status">
                  복사하지 못했습니다. 위 이메일 주소를 선택해 복사해 주세요.
                </Text>
              )}
            </HStack>
          </VStack>
        </LayoutContent>
      }
    />
  );
}
