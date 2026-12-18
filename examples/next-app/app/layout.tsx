import type { ReactNode } from 'react';
import '@uiwwsw/stackflow-next/style.css';
import './style.css';

export const metadata = {
  title: 'Stackflow Next',
  description: 'Next.js App Router에 슬라이드 화면 전환, 스와이프 뒤로가기, 화면별 스크롤 복원을 더하는 비공식 라이브러리입니다.',
  verification: {
    google: 'sQbayCLifq40q8AiPmSlbnfZ_UPMLMyOuCmx8xxQyjI',
    other: { 'naver-site-verification': '9fe4beb5a388aaff206912564cede8a1005c49df' },
  },
};

export default function Layout({children}: {children: ReactNode}) {
  return <html lang="ko"><body>{children}</body></html>;
}
