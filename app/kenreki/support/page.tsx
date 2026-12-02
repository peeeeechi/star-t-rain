import type { Metadata } from 'next';
import {
  Bell,
  BookOpen,
  CalendarClock,
  CalendarDays,
  Database,
  Mail,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Timer,
  Wrench,
} from 'lucide-react';
import KenrekiLegalShell from '@/components/kenreki/KenrekiLegalShell';

export const metadata: Metadata = {
  title: 'サポート | Telra（テルラ）',
  description: '研究計画アプリ「Telra（旧名・研暦）」のサポート。最初の研究計画の立て方、時間配分、中断した研究の再開手順とお問い合わせ窓口を案内します。',
  alternates: {
    canonical: '/kenreki/support',
  },
};

const telraFaqs = [
  {
    icon: Timer,
    question: '最初の30分を予定に入れるには？',
    answer: '初回設定で「自分の計画を始める」を選び、計画名と締切を入力します。「最初の30分」に作業を書き、候補の時刻を選んで「最初の30分を予定に入れる」をタップします。「サンプルで試す」を選ぶと、申請書と論文の2件の研究計画で操作を試せます。',
  },
  {
    icon: BookOpen,
    question: '次に同じ工程を進めるときのためにメモを残せますか？',
    answer: '「今日」で「完了して記録」を開き、「Backcast ステップ」で工程を選びます。「次回はここから」に続きの作業を書いて「完了を記録」をタップしてください。次に同じ工程の予定を開くと「前回からの続き」にメモが表示されます。',
  },
  {
    icon: SlidersHorizontal,
    question: '複数の締切に今週の研究時間を配るには？',
    answer: '進行中の締切が2件以上あると、「週の計画」に「研究時間の配分」が表示されます。「時間配分を調整」を開き、締切ごとの＋・−で15分ずつ調整します。候補の日時を確認し、「○件を予定に追加」をタップしてください。',
  },
  {
    icon: CalendarClock,
    question: '中断した研究の残り時間だけを振り替えるには？',
    answer: '一時停止したまま予定の終了時刻を過ぎたら、「週の計画」の「週の回復プラン」で「候補を作成」をタップします。実施した分数と残りの作業の移動先を確認し、「この候補で振り替える」を選びます。実績は元の日に残ります。',
  },
];

const commonFaqs = [
  {
    icon: Database,
    question: '機種変更後も研究計画を引き継げますか？',
    answer:
      '現在、研究計画、実績、成果メモ、設定は端末内に保存されます。アカウント同期や独自クラウドへの引き継ぎには対応していないため、機種変更やアプリ削除でデータが失われる場合があります。OSのバックアップ設定によっては、暗号化バックアップに含まれる場合があります。',
  },
  {
    icon: CalendarDays,
    question: '端末カレンダーの予定はすべて取り込まれますか？',
    answer:
      '同期するカレンダー、対象期間、予定名のキーワードやタグを選びます。条件に一致した予定だけを端末内へ取り込みます。端末カレンダーとの連携は読み取り専用です。',
  },
  {
    icon: Bell,
    question: '通知やLive Activityが表示されません。',
    answer:
      'iPhoneの「設定」→「通知」で使用中のアプリ名（研暦またはTelra）を選び、通知が許可されているか確認してください。Live ActivityはCore Timeを開始したときに表示されます。WidgetとLive Activityの利用にはiOS 17.0以降が必要です。',
  },
  {
    icon: RotateCcw,
    question: 'すべてのデータを削除できますか？',
    answer:
      'アプリの「設定」→「アプリ」→「全データを初期化」から削除できます。研究計画、実績、成果メモ、同期した予定、設定が初期化され、この操作は元に戻せません。',
  },
  {
    icon: Smartphone,
    question: '画面が見切れる、Widgetが更新されない場合は？',
    answer:
      'アプリを一度終了して再起動し、iOSとアプリが最新の状態か確認してください。Widgetはホーム画面から一度削除して追加し直すと改善する場合があります。',
  },
  {
    icon: Wrench,
    question: '不具合報告には何を書けばよいですか？',
    answer:
      '端末名、iOSバージョン、アプリバージョン、問題が起きた画面、操作手順、再現頻度をお知らせください。研究内容、カレンダー予定、個人情報が写った画像は、必要な部分を隠してから送信してください。',
  },
];

export default function KenrekiSupportPage() {
  return (
    <KenrekiLegalShell
      eyebrow="SUPPORT"
      title="サポート"
      lead="「研暦」はバージョン1.1.0から「Telra（テルラ）」に名前が変わりました。研暦をお使いの方は、これまでと同じApp Storeページに「アップデート」が表示されたら、そのまま更新できます。"
      updated="2026年12月3日"
    >
      <section className="rounded-lg border border-[#d2e5e8] bg-white p-6 sm:p-8">
        <h2>動作環境</h2>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <dt>対応端末</dt>
            <dd>iPhone</dd>
          </div>
          <div>
            <dt>対応OS</dt>
            <dd>iOS 16.4以降</dd>
          </div>
          <div>
            <dt>Widget・Live Activity</dt>
            <dd>iOS 17.0以降</dd>
          </div>
          <div>
            <dt>アカウント</dt>
            <dd>登録・ログイン不要</dd>
          </div>
        </dl>
        <p className="mt-5">
          <a href="https://apps.apple.com/jp/app/id6796025630">App StoreでTelraを開く</a>
        </p>
      </section>

      <section id="faq" className="mt-14 scroll-mt-24">
        <p className="section-label">FAQ</p>
        <h2>よくある質問</h2>
        {[
          { title: 'Telra 1.1.0の使い方', faqs: telraFaqs },
          { title: 'データ・通知・設定', faqs: commonFaqs },
        ].map(({ title, faqs }) => (
          <div key={title} className="mt-7">
            <h3>{title}</h3>
            <div className="mt-3 divide-y divide-[#d2e5e8] border-y border-[#d2e5e8]">
              {faqs.map((faq) => (
                <details key={faq.question} className="group bg-transparent">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-5 font-semibold text-[#14343c]">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e4f5f7] text-[#007d8c]">
                      <faq.icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1">{faq.question}</span>
                    <span className="text-xl font-normal text-[#789097] group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-6 pl-[3.25rem] text-sm leading-7 text-[#58737a]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section id="contact" className="mt-14 scroll-mt-24 rounded-lg bg-[#082a33] p-6 text-white sm:p-8">
        <Mail className="h-6 w-6 text-[#56d6df]" />
        <h2 className="mt-5 !text-white">解決しない場合</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c5dde0]">
          ご質問、ご要望、不具合報告はメールで受け付けています。研究内容や個人情報を本文へ記載する必要はありません。
        </p>
        <a
          href="mailto:star0cone.dev@gmail.com?subject=Telra%E3%82%B5%E3%83%9D%E3%83%BC%E3%83%88"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold !text-[#14343c] !no-underline hover:bg-[#dff5f7]"
        >
          <Mail className="h-4 w-4" />
          star0cone.dev@gmail.com
        </a>
        <p className="mt-4 text-xs leading-6 text-[#9fc3c8]">
          内容を確認後、必要に応じて返信します。返信を保証するものではありません。
        </p>
      </section>
    </KenrekiLegalShell>
  );
}
