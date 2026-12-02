import type { Metadata } from 'next';
import KenrekiLanding from '@/components/kenreki/KenrekiLanding';

const title = 'Telra（テルラ） | 研究計画と集中時間のカレンダー';
const description = 'iPhone向け研究計画アプリ「Telra（テルラ）」の公式サイト。Telra 1.1.0をApp Storeで配信中です。研究ごとの次の工程、締切に合わせた週の時間配分、作業の続きを残すメモを実際の画面で紹介します。';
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
