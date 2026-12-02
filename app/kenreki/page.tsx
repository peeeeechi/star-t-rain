import type { Metadata } from 'next';
import KenrekiLanding from '@/components/kenreki/KenrekiLanding';

const title = 'Telra（テルラ／研暦） | 研究計画と集中時間のカレンダー';
const description = '研究計画アプリ「研暦」の次期版、Telra 1.1.0の公式ガイド。研究ごとの次の工程、締切に合わせた週の時間配分、作業の続きを残すメモを実際の画面で紹介します。';
const icon = '/kenreki/app-icon-telra.png';

export const metadata: Metadata = {
  title,
  description,
  keywords: ['Telra', 'テルラ', '研暦', '研究計画', 'カレンダー', '締切', '論文', '時間管理'],
  alternates: { canonical: '/kenreki' },
  openGraph: {
    title, description, url: '/kenreki', type: 'website',
    images: [{ url: icon, width: 1024, height: 1024, alt: 'Telraのアプリアイコン' }],
  },
  twitter: { card: 'summary', title, description, images: [icon] },
};

export default function KenrekiPage() {
  return <KenrekiLanding />;
}
