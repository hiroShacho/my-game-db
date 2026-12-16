import { ReactNode, useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useRouter } from "next/router";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";
import { AdSenseSidebarUnit } from "@/components/AdSenseSidebarUnit";
import { ArrowUp, Menu, Moon, Sun } from "lucide-react";
import Link from "next/link";

// NEWSデータ
const sidebarNewsItems = [
  {
    text: [
      "「",
      { label: "Ver6.6テストサーバー", href: "/event/ver6-5/ver6-6_testserver" },
      "」のページを作成。\nテスト募集の締め切りは21日(月)までとなっています。",
    ],
    date: "2026/12/16",
  },
  {
    text: [
      "「",
      { label: "大陸版情報", href: "/CN_info/" },
      "」を更新。\nネタバレなので閲覧は自己責任でお願いします。\nスマホ版のダークモードの切り替えをメニュー内に格納。",
    ],
    date: "2026/12/13",
  },
  {
    text: [
      "試験的にサイトを公開しました。（まだテストバージョン㌥）"
    ],
    date: "2025/06/20",
  },
];

const basicNavLinks = [
  { href: "/", label: "トップ" },
  { href: "/tag-search", label: "タグ検索" },
  { href: "/map", label: "探索攻略" },
  { href: "/weapons", label: "武器一覧" },
  { href: "/matrices", label: "ボリション一覧" },
  { href: "/trait", label: "アバター特性一覧" },
  { href: "/relics", label: "アルケー一覧" },
  { href: "/CN_info", label: "大陸版情報", isCn: true }
];

const soloMultiPveLinks = [
  { href: "/jointoperation", label: "連合作戦" },
  { href: "/fce", label: "進化辺境" },
  { href: "/voidabyss", label: "虚空のアビス" },
  { href: "/raid", label: "討伐作戦" }
];

const latestContentsLinks = [
  { href: "/event/ver6-5/New_ver_info", label: "アップデート情報まとめ" },
  { href: "/weapons/ImperialStaff", label: "ペインター武器：オラクルセプター" },
  { href: "/event/ver6-5/WondrousNight", label: "イベントミニゲーム：ミステリー・オールナイト" },
  { href: "/map/Lockhart_EverspringIsland", label: "探索攻略 ロックハート" },
];

// 追加: 新規・初心者向け項目
const newbieLinks = [
  { href: "/newbie/beginning", label: "はじめに" },
  { href: "/newbie/tutorial", label: "ゲーム序盤の進め方" },
  { href: "/newbie/levelup", label: "育成要素のまとめ" },
  { href: "/newbie/distribution", label: "防具厳選について" },
  { href: "/newbie/basicknowledge", label: "基礎知識" },
  { href: "/newbie/trivia", label: "豆知識" }
];


// NEWSセクション（モバイル・PC共通表示、黒枠＋タイトル黒背景＋内容白背景）
function SidebarNewsBlock({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border-2 border-gray-300 dark:border-slate-500">
      <div className="bg-gray-900 px-3 py-2 font-bold text-white dark:bg-slate-900 dark:text-gray-100">
        NEWS
      </div>
      <div className="rounded-b-lg bg-white px-3 py-2 text-gray-900 dark:bg-slate-800 dark:text-gray-100">
        <ul className="space-y-2 text-sm">
          {sidebarNewsItems.map((item, idx) => (
            <li key={idx} className="flex flex-col">
              <span style={{ whiteSpace: "pre-line" }}>
                {item.text.map((chunk, i) =>
                  typeof chunk === "string" ? (
                    chunk
                  ) : (
                    <Link
                      href={chunk.href}
                      className="mx-[2px] font-semibold text-blue-700 hover:underline dark:text-blue-300"
                    >
                      {chunk.label}
                    </Link>
                  )
                )}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {item.date}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SidebarLinksAndAdBlock({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <div>
      <div className="text-sm text-muted mb-2 mt-4">幻塔公式SNSリンク</div>
      <div className={`flex flex-col items-center ${isMobile ? "space-y-2 mb-4" : "space-y-3 mb-6"}`}>
        <a href="https://tof.perfectworld.com/jp/" target="_blank" rel="noopener noreferrer">
          <Image src="/ToF-official-HOME-icon.PNG" alt="公式サイト" width={isMobile ? 200 : 180} height={isMobile ? 200 : 180} />
        </a>
        <a href="https://x.com/ToF_JP" target="_blank" rel="noopener noreferrer">
          <Image src="/ToF-official-x-icon.PNG" alt="公式X" width={isMobile ? 200 : 180} height={isMobile ? 200 : 180} />
        </a>
        <a href="https://www.youtube.com/@toweroffantasyJP" target="_blank" rel="noopener noreferrer">
          <Image src="/ToF-official-youtube-icon.PNG" alt="公式YouTube" width={isMobile ? 200 : 180} height={isMobile ? 200 : 180} />
        </a>
      </div>
      <div className="text-sm text-muted mb-2">管理人SNSリンク</div>
      <div className="flex flex-col items-center space-y-2">
        <a href="https://x.com/hiro28298793" target="_blank" rel="noopener noreferrer">
          <Image src="/x-icon.png" alt="X (旧Twitter)" width={isMobile ? 200 : 180} height={isMobile ? 200 : 180} />
        </a>
        <a href="https://www.youtube.com/@hiro_Shacho_ToF" target="_blank" rel="noopener noreferrer">
          <Image src="/youtube-icon.png" alt="YouTube" width={isMobile ? 200 : 180} height={isMobile ? 200 : 180} />
        </a>
      </div>
      <div className="text-sm text-muted mt-4">広告スペース</div>
      <div className="flex flex-col items-center mt-1 mb-2">
        <div className="text-xs text-muted mb-1">
          管理人がPC購入に使ったBTOサイト
        </div>
        <a href="https://px.a8.net/svt/ejp?a8mat=459PZA+3ENBEA+34WQ+5YZ75" rel="nofollow" target="_blank">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://www26.a8.net/svt/bgt?aid=250716358206&wid=001&eno=01&mid=s00000014633001003000&mc=1"
            alt="Sycomバナー"
            width={234}
            height={60}
            style={{ marginBottom: 4, border: "none" }}
          />
        </a>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://www14.a8.net/0.gif?a8mat=459PZA+3ENBEA+34WQ+5YZ75"
          width={1}
          height={1}
          alt=""
          style={{ display: "none" }}
        />
      </div>
      {/* Skebリンクをここに移動 */}
{/*      <div className="flex flex-col items-center m-0 p-0">*/}
{/*        <a*/}
{/*          href="/skeb"*/}
{/*          className="block text-base font-semibold text-sky-700 underline hover:text-pink-600 transition m-0 p-0"*/}
{/*          style={{ marginTop: 0, paddingTop: 0 }}*/}
{/*        >*/}
{/*          Skebで制作リクエストをしたい方へ*/}
{/*        </a>*/}
{/*      </div>*/}
      {/* AdSense広告ユニットをSkebリンクの下に移動 */}
      <div style={{ width: 320, minWidth: 200, maxWidth: '100%' }}>
        <AdSenseSidebarUnit />
      </div>
    </div>
  );
}

interface SidebarLayoutProps {
  children: ReactNode;
}

export default function SidebarLayout({ children }: SidebarLayoutProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [latestOpen, setLatestOpen] = useState(true);
  const [basicOpen, setBasicOpen] = useState(true);
  const [soloMultiOpen, setSoloMultiOpen] = useState(true);
  const [newbieOpen, setNewbieOpen] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    const updateVisibility = () => {
      setShowScrollTop(window.scrollY > 200);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  const toggleTheme = () => {
    const nextDarkMode = !darkMode;

    setDarkMode(nextDarkMode);
    document.documentElement.classList.toggle("dark", nextDarkMode);
    localStorage.setItem("theme", nextDarkMode ? "dark" : "light");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sectionBtnBase =
    "w-full flex items-center justify-between font-semibold py-2 px-4 bg-black text-white transition-colors";
  const sectionBtnHover =
    "hover:text-blue-500 hover:underline focus:text-blue-500 focus:underline";

  const handleSearch = () => {
    if (searchTerm.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
      setSidebarOpen(false);
    }
  };

  const isActiveNavLink = (href: string) => {
    const pathname = router.pathname;
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  const getNavLinkClass = (href: string, inactiveClass: string) => {
    const baseClass = "block rounded border-l-4 px-2 py-1 transition-colors";

    return isActiveNavLink(href)
      ? `${baseClass} border-blue-500 bg-blue-100 font-semibold text-blue-900 dark:border-blue-300 dark:bg-slate-600 dark:text-blue-100`
      : `${baseClass} border-transparent ${inactiveClass}`;
  };

  const renderNavLinks = (links: typeof basicNavLinks) => (
    <ul className="space-y-1">
      {links.map(link =>
        !link.isCn ? (
          <li key={link.href}>
            <a
              href={link.href}
              className={getNavLinkClass(
                link.href,
                "text-content hover:text-blue-500 hover:underline"
              )}
            >
              {link.label}
            </a>
          </li>
        ) : (
          <li key={link.href} className="mt-3">
            <a
              href={link.href}
              className={getNavLinkClass(
                link.href,
                "font-bold text-red-700 hover:text-red-500"
              )}
            >
              {link.label}
              <span className="ml-1 text-xs text-gray-400 align-top">(CN、ネタバレ注意)</span>
            </a>
          </li>
        )
      )}
    </ul>
  );

  const renderSoloMultiLinks = () => (
    <ul className="space-y-1">
      {soloMultiPveLinks.map(link => (
        <li key={link.href}>
          <a
            href={link.href}
            className={getNavLinkClass(
              link.href,
              "text-content hover:text-blue-500 hover:underline"
            )}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );

  const renderLatestContentsLinks = () => (
    <ul className="space-y-1">
      {latestContentsLinks.map(link => (
        <li key={link.href}>
          <a
            href={link.href}
            className={getNavLinkClass(
              link.href,
              "text-content hover:text-blue-500 hover:underline"
            )}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );

  const renderNewbieLinks = () => (
    <ul className="space-y-1">
      {newbieLinks.map(link => (
        <li key={link.href}>
          <a
            href={link.href}
            className={getNavLinkClass(
              link.href,
              "text-content hover:text-green-600 hover:underline"
            )}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );

  const renderThemeButton = () => (
    <button
      type="button"
      onClick={toggleTheme}
      className="mb-3 flex w-full items-center justify-center gap-2 rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm transition hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:border-slate-500 dark:bg-slate-800 dark:text-gray-100 dark:hover:bg-slate-600"
      aria-label={darkMode ? "ライトモードに切り替え" : "ダークモードに切り替え"}
      aria-pressed={darkMode}
    >
      {darkMode ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{darkMode ? "ライトモードに切り替え" : "ダークモードに切り替え"}</span>
    </button>
  );

  return (
    <div className="flex flex-col min-h-screen bg-page text-content">
      <Header
        darkMode={darkMode}
        onThemeToggle={toggleTheme}
        onSidebarToggle={() => setSidebarOpen(true)}
      />
      {/* モバイルサイドバー */}
      <div>
        <div
          className={`fixed inset-0 z-[9998] bg-black bg-opacity-30 transition-opacity duration-200 ${
            sidebarOpen ? "block" : "hidden"
          } lg:hidden`}
          onClick={() => setSidebarOpen(false)}
        />
        <aside
          className={`
            fixed top-0 left-0 z-[9999] h-full w-64 bg-white dark:bg-slate-700 border-r border-gray-200 dark:border-slate-500 shadow-lg transform transition-transform duration-200 ease-in-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            lg:hidden
            overflow-y-auto
          `}
        >
          <div className="h-16 flex items-center justify-between px-4 border-b border-outline">
            <span className="font-bold text-lg">メニュー</span>
            <button onClick={() => setSidebarOpen(false)} aria-label="閉じる">
              ×
            </button>
          </div>
          <div className="p-4">
            {renderThemeButton()}
            {/* サイト内検索 */}
            <input
              type="text"
              placeholder="サイト内検索"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-2 py-1 border border-outline bg-surface text-content rounded text-sm mb-2"
            />
            <button
              onClick={handleSearch}
              className="w-full bg-blue-500 text-white text-sm py-1 rounded hover:bg-blue-600"
            >
              検索
            </button>
            {/* サイト内検索とNEWSの間に余白追加 */}
            <div className="my-5" />
            {/* ★ NEWSをここに追加 ★ */}
            <SidebarNewsBlock isMobile />
          </div>
          <nav className="pb-4">
            <button
              className={`${sectionBtnBase} ${sectionBtnHover}`}
              onClick={() => setLatestOpen(v => !v)}
              aria-expanded={latestOpen}
              aria-controls="latestNav"
              type="button"
              style={{ marginBottom: "2px" }}
            >
              <span>最新バージョンのコンテンツ</span>
              <span>{latestOpen ? "▲" : "▼"}</span>
            </button>
            <div id="latestNav" className={`${latestOpen ? "block" : "hidden"} pl-4`}>
              {renderLatestContentsLinks()}
            </div>
            <button
              className={`${sectionBtnBase} ${sectionBtnHover} mt-2`}
              onClick={() => setBasicOpen(v => !v)}
              aria-expanded={basicOpen}
              aria-controls="basicNav"
              type="button"
              style={{ marginBottom: "2px" }}
            >
              <span>基本データ</span>
              <span>{basicOpen ? "▲" : "▼"}</span>
            </button>
            <div id="basicNav" className={`${basicOpen ? "block" : "hidden"} pl-4`}>
              {renderNavLinks(basicNavLinks)}
            </div>
            {/* 新規・初心者向けセクション */}
            <button
              className={`${sectionBtnBase} ${sectionBtnHover} mt-2`}
              onClick={() => setNewbieOpen(v => !v)}
              aria-expanded={newbieOpen}
              aria-controls="newbieNav"
              type="button"
              style={{ marginBottom: "2px" }}
            >
              <span>新規・初心者向け</span>
              <span>{newbieOpen ? "▲" : "▼"}</span>
            </button>
            <div id="newbieNav" className={`${newbieOpen ? "block" : "hidden"} pl-4`}>
              {renderNewbieLinks()}
            </div>
            <button
              className={`${sectionBtnBase} ${sectionBtnHover} mt-2`}
              onClick={() => setSoloMultiOpen(v => !v)}
              aria-expanded={soloMultiOpen}
              aria-controls="soloMultiNav"
              type="button"
              style={{ marginBottom: "2px" }}
            >
              <span>ソロ・マルチPVE</span>
              <span>{soloMultiOpen ? "▲" : "▼"}</span>
            </button>
            <div id="soloMultiNav" className={`${soloMultiOpen ? "block" : "hidden"} pl-4`}>
              {renderSoloMultiLinks()}
            </div>
          </nav>
          <hr className="border-outline my-2" />
          <div className="px-4 pb-8 overflow-y-auto">
            <SidebarLinksAndAdBlock isMobile />
          </div>
        </aside>
      </div>
      <div className="flex flex-1 w-full">
        <aside className="hidden lg:block lg:w-60 bg-gray-100 dark:bg-slate-700 border-r border-gray-300 dark:border-slate-500 pt-16">
          <div className="p-4">
            <input
              type="text"
              placeholder="サイト内検索"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-2 py-1 border border-outline bg-surface text-content rounded text-sm mb-2"
            />
            <button
              onClick={handleSearch}
              className="w-full bg-blue-500 text-white text-sm py-1 rounded hover:bg-blue-600"
            >
              検索
            </button>
          </div>
          <nav className="pb-4">
            <button
              className={`${sectionBtnBase} ${sectionBtnHover}`}
              onClick={() => setLatestOpen(v => !v)}
              aria-expanded={latestOpen}
              aria-controls="latestNav"
              type="button"
              style={{ marginBottom: "2px" }}
            >
              <span>最新バージョンのコンテンツ</span>
              <span>{latestOpen ? "▲" : "▼"}</span>
            </button>
            <div id="latestNav" className={`${latestOpen ? "block" : "hidden"} pl-4`}>
              {renderLatestContentsLinks()}
            </div>
            <button
              className={`${sectionBtnBase} ${sectionBtnHover} mt-2`}
              onClick={() => setBasicOpen(v => !v)}
              aria-expanded={basicOpen}
              aria-controls="basicNav"
              type="button"
              style={{ marginBottom: "2px" }}
            >
              <span>基本データ</span>
              <span>{basicOpen ? "▲" : "▼"}</span>
            </button>
            <div id="basicNav" className={`${basicOpen ? "block" : "hidden"} pl-4`}>
              {renderNavLinks(basicNavLinks)}
            </div>
            {/* 新規・初心者向けセクション */}
            <button
              className={`${sectionBtnBase} ${sectionBtnHover} mt-2`}
              onClick={() => setNewbieOpen(v => !v)}
              aria-expanded={newbieOpen}
              aria-controls="newbieNav"
              type="button"
              style={{ marginBottom: "2px" }}
            >
              <span>新規・初心者向け</span>
              <span>{newbieOpen ? "▲" : "▼"}</span>
            </button>
            <div id="newbieNav" className={`${newbieOpen ? "block" : "hidden"} pl-4`}>
              {renderNewbieLinks()}
            </div>
            <button
              className={`${sectionBtnBase} ${sectionBtnHover} mt-2`}
              onClick={() => setSoloMultiOpen(v => !v)}
              aria-expanded={soloMultiOpen}
              aria-controls="soloMultiNav"
              type="button"
              style={{ marginBottom: "2px" }}
            >
              <span>ソロ・マルチPVE</span>
              <span>{soloMultiOpen ? "▲" : "▼"}</span>
            </button>
            <div id="soloMultiNav" className={`${soloMultiOpen ? "block" : "hidden"} pl-4`}>
              {renderSoloMultiLinks()}
            </div>
          </nav>
        </aside>
        {/* ここでpt-[56px]でヘッダー高さ分の余白を追加 */}
        <main className="flex-1 px-2 sm:px-4 md:px-8 py-6 max-w-4xl mx-auto bg-surface text-content shadow rounded pt-[60px]">
          <Breadcrumb />
          {children}
        </main>
        {/* PC表示の右側サイドバー上部にNEWSを追加 */}
        <aside className="hidden xl:block w-64 bg-gray-50 dark:bg-slate-700 p-0 border-l border-gray-300 dark:border-slate-500 pt-16">
          <div className="px-4 pt-2 pb-3">
            <SidebarNewsBlock />
          </div>
          <SidebarLinksAndAdBlock />
        </aside>
      </div>
      <Footer />
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="ページの先頭へ戻る"
          className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 text-white shadow-lg transition-colors hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
        >
          <ArrowUp size={22} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}