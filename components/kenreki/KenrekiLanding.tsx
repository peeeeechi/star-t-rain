import Image from 'next/image';
import Link from 'next/link';
import {
  CalendarClock,
  ChartNoAxesCombined,
  ChevronRight,
  CircleCheck,
  Clock3,
  ExternalLink,
  Focus,
  History,
  LockKeyhole,
  Mail,
  MessageSquareText,
  Pause,
  Radio,
  RefreshCw,
  ShieldCheck,
  Timer,
  TimerReset,
  Workflow,
} from 'lucide-react';
import KenrekiNavigation from './KenrekiNavigation';

const appStoreUrl =
  'https://apps.apple.com/jp/app/id6796025630';

const homeScreen = '/kenreki/screenshots/telra/home-v110.webp';
const allocationScreen = '/kenreki/screenshots/telra/allocation-v110.webp';

const pillars = [
  {
    icon: Focus,
    title: '次の工程を、その場で始める',
    copy: '「今日」で研究を選ぶと、次に進める工程が分かります。「今から開始」で計測を始めるか、「空き枠を探す」で30分の予定を取れます。',
  },
  {
    icon: MessageSquareText,
    title: '次に開いたとき、続きを思い出す',
    copy: '作業を終えたら、使った時間と成果を記録。「次回はここから」に書いたメモが、同じ工程に戻ったときに表示されます。',
  },
  {
    icon: History,
    title: '中断した作業の残りを振り替える',
    copy: '一時停止したまま予定の終了時刻を過ぎたら、週の回復プランで振替先を確認。すでに取り組んだ時間は元の日に残ります。',
  },
];

const screens = [
  { src: homeScreen, title: '研究を選び、次の工程を確認する', tag: '今日' },
  { src: allocationScreen, title: '締切ごとに時間を配り、候補の日時を見る', tag: '週の計画' },
  { src: '/kenreki/screenshots/telra/03-month.png', title: '月の計画と実績を見比べる', tag: '月次' },
  { src: '/kenreki/screenshots/telra/04-year.png', title: '研究工程を年度で見渡す', tag: '年次' },
  { src: '/kenreki/screenshots/telra/05-log.png', title: '研究の成果と判断を記録する', tag: '振り返り' },
];

const flow = [
  ['締切を登録する', '論文や学会発表など、計画の名前と締切を入力します。'],
  ['最初の30分を選ぶ', '空いている候補から、最初の工程に取り組む日時を選びます。'],
  ['今日の工程を始める', '予定から計測を始め、終わったら実績と成果を記録します。'],
];

function PreviewRing({ compact = false }: { compact?: boolean }) {
  const size = compact ? 'h-14 w-14' : 'h-20 w-20';

  return (
    <div
      className={`relative grid shrink-0 place-items-center rounded-full ${size}`}
      style={{ background: 'conic-gradient(#008a9a 0deg 56deg, rgba(0,138,154,0.26) 56deg 297deg, #dce5e7 297deg)' }}
    >
      <div className={`grid place-items-center rounded-full bg-white ${compact ? 'h-[44px] w-[44px]' : 'h-[62px] w-[62px]'}`}>
        <div className="text-center leading-none text-[#102a35]">
          <strong className={compact ? 'text-sm' : 'text-lg'}>3.1</strong>
          <span className={`block text-[#405861] ${compact ? 'mt-0.5 text-[8px]' : 'mt-1 text-[9px]'}`}>/ 20h</span>
        </div>
      </div>
    </div>
  );
}

function HomeWidgetPreview() {
  return (
    <div className="relative flex h-full min-h-[360px] flex-col bg-[#dff1f3] p-5 text-[#102a35]" aria-hidden="true">
      <div className="flex items-center justify-between text-xs font-semibold"><span>9:41</span><span>5G · 100%</span></div>
      <div className="mt-9 rounded-[22px] bg-white p-4 shadow-[0_18px_50px_rgba(16,42,53,0.15)]">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-bold tracking-[0.18em] text-[#008a9a]">✧ TELRA</span>
          <span className="text-[10px] font-medium text-[#405861]">THIS WEEK</span>
        </div>
        <div className="flex items-center gap-5">
          <PreviewRing />
          <div className="min-w-0 flex-1 space-y-3">
            <p className="text-[10px] font-semibold text-[#405861]">このあと</p>
            {['論文の考察をまとめる', '解析メモを整理する'].map((title, index) => (
              <div key={title} className="border-l-2 border-[#008a9a] pl-2">
                <p className="truncate text-xs font-semibold">{title}</p>
                <p className="mt-1 text-[10px] text-[#405861]">{index === 0 ? '13:00–15:00' : '16:00–17:00'}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 border-t border-[#dce5e7] pt-3 text-[10px] text-[#405861]">
          <CalendarClock className="h-3 w-3 text-[#008a9a]" />
          <span>次の締切 · 論文投稿</span>
        </div>
      </div>
      <div className="mt-auto grid grid-cols-4 gap-5 px-3 pb-2">
        {[Timer, CalendarClock, MessageSquareText, Focus].map((Icon, index) => (
          <div key={index} className="grid aspect-square place-items-center rounded-[14px] bg-white/70 text-[#008a9a]"><Icon className="h-5 w-5" /></div>
        ))}
      </div>
    </div>
  );
}

function LockScreenPreview() {
  return (
    <div className="relative flex h-full min-h-[360px] flex-col items-center bg-[#b8d9dd] px-5 py-6 text-[#102a35]" aria-hidden="true">
      <LockKeyhole className="h-4 w-4" />
      <p className="mt-5 text-xs font-medium">7月30日 木曜日</p>
      <p className="mt-1 text-6xl font-light">9:41</p>
      <div className="mt-12 flex w-full max-w-[280px] items-center justify-center gap-3">
        <div className="grid h-[66px] w-[66px] place-items-center rounded-full bg-white/30 backdrop-blur-sm">
          <PreviewRing compact />
        </div>
        <div className="h-[66px] min-w-0 flex-1 rounded-[18px] bg-white/30 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-xs font-semibold">Telra 3.1/20h</p>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#102a35]" />
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#102a35]/20">
            <div className="h-full w-[16%] rounded-full bg-[#102a35]" />
          </div>
          <p className="mt-1.5 truncate text-[10px]">執筆・保護帯フル</p>
        </div>
      </div>
      <div className="mt-auto flex items-center gap-1.5 rounded-full bg-white/25 px-4 py-2 text-[11px] backdrop-blur-sm">
        <Timer className="h-3.5 w-3.5" />
        <span>Telra 3.1/20h</span>
      </div>
    </div>
  );
}

function DynamicIslandPreview() {
  return (
    <div className="relative flex h-full min-h-[360px] flex-col bg-[#f3f7f8] px-5 py-6 text-[#102a35]" aria-hidden="true">
      <div className="mx-auto flex h-10 w-[235px] items-center justify-between rounded-full bg-black px-4 text-white shadow-lg">
        <div className="flex min-w-0 items-center gap-2 text-[#62cad6]">
          <Timer className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate text-[11px] font-medium">執筆・保護帯フル</span>
        </div>
        <span className="ml-2 shrink-0 text-[11px] font-medium text-[#56d6df]">0:42:18</span>
      </div>

      <div className="mx-auto mt-16 w-full max-w-[285px] rounded-[28px] bg-black px-5 py-4 text-white shadow-[0_18px_45px_rgba(0,0,0,0.2)]">
        <div className="flex items-center justify-between text-[10px]">
          <span className="flex items-center gap-1.5 text-[#56d6df]"><Timer className="h-3 w-3" /> TELRA</span>
          <span className="text-[#56d6df]">0:42:18</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">執筆・保護帯フル</p>
            <p className="mt-1 text-[10px] text-white/55">予定 4h</p>
          </div>
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#62cad6] text-[#102a35]">
            <Pause className="h-4 w-4 fill-current" />
          </div>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-center gap-2 text-xs text-[#405861]">
        <Radio className="h-4 w-4 text-[#08715d]" />
        <span>実行状態と経過時間をリアルタイム表示</span>
      </div>
    </div>
  );
}

export default function KenrekiLanding() {
  return (
    <div className="min-h-screen bg-white text-[#12333b]">
      <KenrekiNavigation />

      <section className="overflow-hidden border-b border-[#cde5e9] bg-gradient-to-br from-white via-[#f2fbfa] to-[#def2f0] px-5 pb-12 pt-28 sm:px-8 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_0.95fr] md:gap-12">
          <div>
            <div className="flex items-center gap-4">
              <Image src="/kenreki/app-icon-telra.png" alt="" width={72} height={72} className="h-16 w-16 rounded-2xl shadow-md sm:h-[72px] sm:w-[72px]" priority />
              <div>
                <h1 className="text-5xl font-semibold tracking-tight text-[#0c3038] sm:text-6xl">Telra</h1>
                <p className="mt-1 text-sm text-[#39636b]">テルラ · 研究計画カレンダー</p>
              </div>
            </div>
            <p className="mt-9 text-3xl font-semibold leading-snug text-[#103d43] sm:text-4xl sm:leading-snug">
              締切から逆算して、<br />今日の研究を始める。
            </p>
            <p className="mt-5 max-w-lg text-base leading-8 text-[#385d64]">
              論文の執筆と学会発表の準備が重なったら、今週の研究時間をどう分けますか。
              Telraでは締切ごとに時間を配り、今日進める工程からそのまま計測を始められます。
            </p>
            <div className="mt-7 border-l-2 border-[#008494] pl-4 text-sm leading-6 text-[#315860]">
              <p className="font-semibold text-[#164951]">「研暦」の次期版、Telra 1.1.0はApp Storeで審査中です。</p>
              <p>現在ダウンロードできるのは「研暦」1.0.1です。</p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="配信中の「研暦」をApp Storeで見る（新しいタブで開きます）" className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008494] focus-visible:ring-offset-4">
                <Image src="/kenreki/app-store-badge-ja.svg" alt="App Storeからダウンロード" width={136} height={50} className="h-12 w-auto" />
              </a>
              <a href="#features" className="text-sm font-semibold text-[#006b76] underline decoration-[#86b8b8] underline-offset-4 hover:decoration-current">1.1.0の新機能を見る</a>
            </div>
            <p className="mt-4 text-sm text-[#4a676c]">iOS 16.4以降 · 無料 · ログイン不要</p>
          </div>
          <div className="mx-auto w-full max-w-[32rem]">
            <div className="relative flex items-start justify-center pb-4 pl-2 pt-3">
              <Image src={homeScreen} alt="Telraの「今日の研究」。選んだ研究の次の工程から計測を開始できる" width={1320} height={2868} sizes="(min-width: 768px) 250px, 46vw" priority className="relative z-10 w-[49%] rounded-[1.35rem] border border-[#b9d9d8] bg-white shadow-[0_16px_36px_rgba(30,92,91,0.16)]" />
              <Image src={allocationScreen} alt="週の計画で、2つの研究への時間配分を調整する画面" width={1320} height={2868} sizes="(min-width: 768px) 235px, 44vw" priority className="-ml-4 mt-12 w-[46%] rounded-[1.35rem] border border-[#b9d9d8] bg-white shadow-[0_16px_36px_rgba(30,92,91,0.12)]" />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-20 border-b border-[#d8e9ec] bg-white px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-[#008fa1]">Telra 1.1.0 の新機能</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#12333b] sm:text-4xl">
              研究を始めてから、次に再開するまで
            </h2>
          </div>

          <div className="mt-12 grid border-y border-[#d8e9ec] md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className={`py-8 md:px-8 ${index > 0 ? 'border-t border-[#d8e9ec] md:border-l md:border-t-0' : ''}`}
              >
                <pillar.icon className="h-6 w-6 text-[#008fa1]" />
                <h3 className="mt-7 text-xl font-semibold text-[#12333b]">{pillar.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#476168]">{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="scroll-mt-20 border-b border-[#16414b] bg-[#06252e] px-4 py-20 text-white sm:px-6 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3 text-[#56d6df]">
              <TimerReset className="h-5 w-5" />
              <p className="text-sm font-bold">週の計画</p>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal sm:text-4xl">
              今週の時間を、複数の締切に配る
            </h2>
            <p className="mt-5 text-base leading-8 text-[#bdd5d9]">
              「研究時間の配分」では、今週、各研究にあと何時間必要かを、研究用に確保した時間帯の空きと見比べられます。「時間配分を調整」で15分ずつ割り当て、候補の日時を確かめてから予定に追加します。
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ['今週追加で必要な時間', Clock3],
                ['保護帯の空き時間', ChartNoAxesCombined],
                ['15分単位の調整', RefreshCw],
                ['追加する日時の確認', CalendarClock],
              ].map(([label, Icon]) => {
                const ItemIcon = Icon as typeof Clock3;
                return (
                  <div key={label as string} className="flex items-center gap-3 text-sm text-[#d9eaec]">
                    <ItemIcon className="h-4 w-4 shrink-0 text-[#56d6df]" />
                    {label as string}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[620px]">
            <div className="absolute inset-x-8 bottom-0 top-10 bg-[#0b3a45]" aria-hidden="true" />
            <Image
              src={allocationScreen}
              alt="2件の研究の必要時間と空き時間、配分した時間の候補日時を示す画面"
              width={1320}
              height={2868}
              className="relative mx-auto h-auto w-[260px] rounded-[24px] border border-[#56d6df]/35 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:w-[320px]"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-[#d8e9ec] bg-[#f5fafb] px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3 text-[#765eb8]">
              <Workflow className="h-5 w-5" />
              <p className="text-sm font-bold">初回設定</p>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal text-[#12333b] sm:text-4xl">
              締切と、最初の30分を決める
            </h2>
            <p className="mt-5 text-base leading-8 text-[#58737a]">
              自分の締切から始めることも、「サンプルで試す」から今週の予定と2件の研究計画を開くこともできます。
            </p>
          </div>

          <ol className="border-y border-[#cfe2e5]">
            {flow.map(([title, copy], index) => (
              <li
                key={title}
                className={`grid gap-3 py-6 sm:grid-cols-[48px_180px_1fr] sm:items-center sm:gap-5 ${index < flow.length - 1 ? 'border-b border-[#cfe2e5]' : ''}`}
              >
                <span className="text-sm font-bold text-[#008fa1]">0{index + 1}</span>
                <strong className="text-base font-semibold text-[#12333b]">{title}</strong>
                <span className="text-sm leading-7 text-[#58737a]">{copy}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Image
            src="/kenreki/screenshots/telra/04-year.png"
            alt="研究工程を年度で表示する画面"
            width={1320}
            height={2868}
            className="mx-auto h-auto w-full max-w-[360px] rounded-[24px] border border-[#008fa1]/25 shadow-xl"
          />
          <div>
            <p className="text-sm font-bold text-[#765eb8]">日・週・月・年を往復</p>
            <h3 className="mt-3 text-2xl font-semibold text-[#12333b] sm:text-3xl">
              長期計画と、いま使う1時間を同じ暦で見る
            </h3>
            <p className="mt-5 text-base leading-8 text-[#58737a]">
              年次の研究工程、月ごとの配分、週の保護帯、今日の実行ブロックを切り離しません。成果メモも締切やBackcastステップへつながります。
            </p>
            <div className="mt-7 space-y-3">
              {['複数プロジェクトと複数期日', '計画時間と実績時間の差', '一言振り返りと研究マップ'].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-medium text-[#31555d]">
                  <CircleCheck className="h-4 w-4 text-[#008fa1]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="screens" className="scroll-mt-20 overflow-hidden border-b border-[#cde5e9] bg-[#eaf7f8] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold text-[#008fa1]">アプリ画面</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#12333b] sm:text-4xl">
                Telra 1.1.0 の画面
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#58737a]">
              今日の実行から年度計画まで、必要な粒度へ移動しながら同じ研究計画を確認できます。
            </p>
          </div>
        </div>

        <div className="kenreki-screen-scroll mt-12 flex snap-x gap-5 overflow-x-auto px-[max(1rem,calc((100vw-80rem)/2))] pb-8">
          {screens.map((screen) => (
            <figure key={screen.src} className="w-[245px] shrink-0 snap-start sm:w-[280px]">
              <div className="overflow-hidden rounded-[22px] border border-[#aacfd4] bg-white shadow-lg">
                <Image
                  src={screen.src}
                  alt={screen.title}
                  width={1320}
                  height={2868}
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="px-1 pt-4">
                <span className="text-xs font-bold text-[#008fa1]">{screen.tag}</span>
                <p className="mt-1 text-sm font-semibold text-[#12333b]">{screen.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="surfaces" className="scroll-mt-20 border-b border-[#16414b] bg-[#082a33] px-4 py-20 text-white sm:px-6 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <p className="text-sm font-bold text-[#56d6df]">Widget・ロック画面・Dynamic Island</p>
              <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-normal sm:text-4xl">
                アプリを開かなくても、研究時間は動いている
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#bdd5d9] lg:justify-self-end">
              今週の進捗と次の予定をひと目で確認。Core Timeの実行中は、ロック画面とDynamic Islandから経過時間を見て、一時停止・再開できます。
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {[
              {
                label: 'ホーム画面',
                title: '週の進捗と次の予定',
                copy: '小・中サイズのWidgetで週の実績と目標を確認できます。中サイズでは次の予定と直近の締切も表示します。',
                preview: <HomeWidgetPreview />,
              },
              {
                label: 'ロック画面',
                title: '解除せずにペースを確認',
                copy: '円形・横長・インラインの各スペースに週の実績を表示します。横長では、実行中の作業名も確認できます。',
                preview: <LockScreenPreview />,
              },
              {
                label: 'Dynamic Island',
                title: 'Core Timeを常に手元へ',
                copy: 'コンパクト表示では作業名と経過時間、長押し時には一時停止・再開操作を表示します。',
                preview: <DynamicIslandPreview />,
              },
            ].map((item) => (
              <figure key={item.label} className="min-w-0">
                <div className="overflow-hidden rounded-lg border border-white/15 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
                  {item.preview}
                </div>
                <figcaption className="pt-5">
                  <span className="text-xs font-bold text-[#56d6df]">{item.label}</span>
                  <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#bdd5d9]">{item.copy}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-10 border-t border-white/15 pt-5 text-xs leading-6 text-[#8fb3b8]">
            表示は機能紹介のイメージです。WidgetとLive ActivityはiOS 17以降に対応。Dynamic Island表示には対応するiPhoneが必要です。表示内容は端末やiOSの設定により異なる場合があります。
          </p>
        </div>
      </section>

      <section className="border-b border-[#d8e9ec] bg-white px-4 py-20 sm:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-3 md:divide-x md:divide-[#d8e9ec]">
            <div className="md:pr-8">
              <ShieldCheck className="h-6 w-6 text-[#008fa1]" />
              <h2 className="mt-5 text-xl font-semibold text-[#12333b]">研究内容は端末の中に</h2>
              <p className="mt-3 text-sm leading-7 text-[#58737a]">
                アカウント、広告、解析SDKはありません。計画、実績、成果メモを開発者のサーバーへ送信しません。
              </p>
              <Link href="/kenreki/privacy" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#007d8c]">
                プライバシーポリシー
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="border-t border-[#d8e9ec] pt-8 md:border-t-0 md:px-8 md:pt-0">
              <CalendarClock className="h-6 w-6 text-[#765eb8]" />
              <h2 className="mt-5 text-xl font-semibold text-[#12333b]">カレンダー連携は選択式</h2>
              <p className="mt-3 text-sm leading-7 text-[#58737a]">
                端末カレンダーから、選んだカレンダーと条件に一致する予定だけを読み取ります。書き換えや削除は行いません。
              </p>
            </div>

            <div className="border-t border-[#d8e9ec] pt-8 md:border-t-0 md:pl-8 md:pt-0">
              <MessageSquareText className="h-6 w-6 text-[#d29032]" />
              <h2 className="mt-5 text-xl font-semibold text-[#12333b]">困ったときの窓口</h2>
              <p className="mt-3 text-sm leading-7 text-[#58737a]">
                動作環境、データの保存、通知やWidgetについて、よくある質問と問い合わせ先を用意しています。
              </p>
              <Link href="/kenreki/support" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#007d8c]">
                サポートを見る
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#082a33] px-4 py-16 text-white sm:px-6 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold text-[#81dce2]">現在の配信版 · 1.0.1</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal">研暦をApp Storeで見る</h2>
          </div>
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="配信中の研暦をApp Storeで表示（新しいタブで開きます）"
            className="inline-flex h-[50px] w-fit items-center gap-2 rounded-md bg-white px-5 text-sm font-bold text-[#12333b] transition-colors hover:bg-[#dff5f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56d6df] focus-visible:ring-offset-4 focus-visible:ring-offset-[#082a33]"
          >
            App Storeで見る
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      <footer className="bg-[#041d24] px-4 py-10 text-[#8fb3b8] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/kenreki/app-icon-telra.png"
              alt=""
              width={34}
              height={34}
              className="h-8 w-8 rounded-[7px]"
            />
            <div>
              <p className="text-sm font-semibold text-white">Telra</p>
              <p className="mt-1 text-xs">© 2026 Momotaro Nakamura</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            <Link href="/kenreki/support" className="hover:text-white">サポート</Link>
            <Link href="/kenreki/privacy" className="hover:text-white">プライバシー</Link>
            <Link href="/kenreki/terms" className="hover:text-white">利用規約</Link>
            <a
              href="mailto:star0cone.dev@gmail.com?subject=Telra%E3%81%AE%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Mail className="h-3 w-3" />
              お問い合わせ
            </a>
            <Link href="/" className="inline-flex items-center gap-1 hover:text-white">
              開発者サイト
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
        <p className="mx-auto mt-7 max-w-7xl border-t border-white/10 pt-5 text-[11px] leading-5 text-[#668d94]">
          App StoreおよびAppleロゴは、米国およびその他の国で登録されたApple Inc.の商標です。
        </p>
      </footer>
    </div>
  );
}
