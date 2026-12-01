import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { useRouter } from "next/router";

export default function Header({
  onSidebarToggle,
}: {
  onSidebarToggle?: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const nextDarkMode = !darkMode;

    setDarkMode(nextDarkMode);
    document.documentElement.classList.toggle("dark", nextDarkMode);
    localStorage.setItem("theme", nextDarkMode ? "dark" : "light");
  };

  const handleSearch = (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (trimmed !== "") {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
      setMenuOpen(false);
    }
  };

  return (
    <header className="bg-gray-800 text-white fixed top-0 left-0 w-full z-50 shadow">
      <div
        className="flex flex-row items-center justify-between px-3 py-1 relative"
        style={{ minHeight: 50 }}
      >
        <div className="text-base sm:text-lg font-bold whitespace-nowrap mr-auto">
          <Link href="/">幻塔攻略データベース｜Tower of Fantasy</Link>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="mr-2 inline-flex items-center gap-1.5 rounded-md border border-gray-500 bg-gray-700 px-2 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label={darkMode ? "ライトモードに切り替え" : "ダークモードに切り替え"}
          aria-pressed={darkMode}
          title={darkMode ? "ライトモードに切り替え" : "ダークモードに切り替え"}
        >
          {darkMode ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{darkMode ? "ライト" : "ダーク"}</span>
        </button>

        <button
          className="lg:hidden flex flex-col items-center bg-blue-600 text-white font-bold py-0.5 px-1 shadow rounded-md mr-2"
          style={{ minWidth: 40 }}
          onClick={onSidebarToggle}
          aria-label="メニューを開く"
        >
          <Menu className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-semibold leading-none">メニュー</span>
        </button>

        <form onSubmit={handleSearch} className="hidden lg:flex items-center space-x-2 ml-6">
          <input
            name="q"
            type="text"
            placeholder="サイト内検索"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="px-2 py-0.5 rounded text-black w-48 text-sm"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-2 py-0.5 rounded hover:bg-blue-600 text-xs"
          >
            検索
          </button>
        </form>

        <nav className="hidden lg:flex space-x-3 text-xs ml-6">
          <Link href="/" className="hover:text-blue-400">トップ</Link>
          <Link href="/tag-search" className="hover:text-blue-400">タグ検索</Link>
          <Link href="/map" className="hover:text-blue-400">探索マップ</Link>
          <Link href="/weapons" className="hover:text-blue-400">武器一覧</Link>
          <Link href="/matrices" className="hover:text-blue-400">ボリション一覧</Link>
          <Link href="/trait" className="hover:text-blue-400">アバター特性一覧</Link>
          <Link href="/relics" className="hover:text-blue-400">アルケー一覧</Link>
        </nav>
      </div>
    </header>
  );
}