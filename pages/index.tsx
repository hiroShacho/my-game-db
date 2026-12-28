import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ReactElement } from "react";
import type { GetServerSideProps } from "next";
import SidebarLayout from "@/components/layout/SidebarLayout";
import { GanttCalendar, GanttEvent } from "@/components/GanttCalendar";
import { GiftCodeList } from "@/components/GiftCodeList";
import Head from "next/head";
import { getRaidCardsForDate, type RaidCard } from "../data/raidCards";
import {
  getFinalTrialWeeks,
  type WeaknessAttribute,
} from "../data/finalTrialRotation";
import weapons from "../data/weapons.json";
import { FeaturedCarousel, FeaturedCarouselSlide } from "@/components/FeaturedCarousel";

const pickupWeaponIds = [
  "w_77","w_73", "w_69", "w_64", "w_60",
];

function getWeaponDataById(id: string) {
  return weapons.find((w: any) => w.id === id);
}

function formatWeaponName(name: string, chunkSize = 5) {
  const arr = [];
  for (let i = 0; i < name.length; i += chunkSize) {
    arr.push(name.slice(i, i + chunkSize));
  }
  return arr.join("<br/>");
}

// 高さ指定（pxで数値調整可能）
const raidframeMinHeightPx = 150;
const weaponsframeMinHeightPx = 150;

type WeeklyRaidWeakness = {
  name: string;
  image: string;
};

const weeklyRaidWeaknessRotation: WeeklyRaidWeakness[] = [
  { name: "炎", image: "/images/炎.png" },
  { name: "弱点なし", image: "/images/異能.png" },
  { name: "雷", image: "/images/雷.png" },
  { name: "氷", image: "/images/氷.png" },
  { name: "物理", image: "/images/物理.png" },
];

const weeklyRaidWeaknessAnchorWeekStarting = "2026-12-28";
const weeklyRaidWeaknessAnchorIndex = 4;

function getTokyoCalendarDate(date: Date): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const day = Number(parts.find((part) => part.type === "day")?.value);

  if (!year || !month || !day) {
    throw new Error("日本時間の日付を取得できませんでした。");
  }

  return new Date(Date.UTC(year, month - 1, day));
}

function getMonday(date: Date): Date {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const daysSinceMonday = (date.getUTCDay() + 6) % 7;

  return new Date(date.getTime() - daysSinceMonday * millisecondsPerDay);
}

function getWeeklyRaidWeakness(date: Date): WeeklyRaidWeakness {
  const anchorDate = new Date(
    `${weeklyRaidWeaknessAnchorWeekStarting}T00:00:00Z`,
  );

  if (
    Number.isNaN(anchorDate.getTime()) ||
    anchorDate.getUTCDay() !== 1 ||
    weeklyRaidWeaknessAnchorIndex < 0 ||
    weeklyRaidWeaknessAnchorIndex >= weeklyRaidWeaknessRotation.length
  ) {
    throw new Error("週討伐の弱点ローテーション基準が不正です。");
  }

  const currentMonday = getMonday(getTokyoCalendarDate(date));
  const weeksFromAnchor =
    (currentMonday.getTime() - anchorDate.getTime()) /
    (7 * 24 * 60 * 60 * 1000);

  if (!Number.isInteger(weeksFromAnchor)) {
    throw new Error("弱点の基準週からの経過週数を計算できませんでした。");
  }

  const weaknessIndex =
    (((weeklyRaidWeaknessAnchorIndex + weeksFromAnchor) %
      weeklyRaidWeaknessRotation.length) +
      weeklyRaidWeaknessRotation.length) %
    weeklyRaidWeaknessRotation.length;

  return weeklyRaidWeaknessRotation[weaknessIndex];
}

const GANTT_EVENTS: GanttEvent[] = [
  { label: "夜願のファントム", color: "#8eceed", labelColor: "#8ee2f8", labelFontColor: "#200", start: 1, end: 31, },
  { label: "【復刻】コスチュームセット・感謝祭", color: "#8eceed", labelColor: "#8ee2f8", labelFontColor: "#200", start: 1, end: 15, },
  { label: "【復刻】コスチュームセット・クリスマス", color: "#8eceed", labelColor: "#8ee2f8", labelFontColor: "#200", start: 15, end: 31, },
  { label: "【復刻】プレミアムガチャ", color: "#8eceed", labelColor: "#8ee2f8", labelFontColor: "#200", start: 15, end: 31, },
  { label: "プレアバ：ペインター", color: "#4fed2f", labelColor: "#e3a3f8", labelFontColor: "#200", start: 1, end: 31, },
  { label: "復刻プレアバ：炎", color: "#4fed2f", labelColor: "#e3a3f8", labelFontColor: "#200", start: 1, end: 31, },
];

const GANTT_MONTH = 12;
const GANTT_YEAR = 2026;
const GANTT_DAYS = 31;

const eventImages: (string | null)[] = [
  "/ver_event/Event_pre_img.png",
  "/ver_event/Event_pre_img.png",
  "/ver_event/Event_pre_img.png",
  "/ver_event/Event_pre_img.png",
  "/ver_event/Simulacrum_Painter.PNG",
  "/ver_event/Simulacrum_Flame.PNG",
];

const GIFT_CODES = [
  { code: "1124painter", desc: "（正式サーバー）Ver6.5バージョン引き換えコード", expire: "2027/1/5", },
  { code: "1124mmo", desc: "（Warpサーバー）Ver6.5バージョン引き換えコード", expire: "2027/1/5", },
];

const FEATURED_SLIDES: FeaturedCarouselSlide[] = [
  {
    href: "/event/ver6-5/New_ver_info",
    image: "/ver_event/New_ver_top.png",
    title: "アップデート情報まとめ",
    description: "新要素・イベント・追加内容をまとめてチェック！",
  },
  {
    href: "/event/ver6-5/WondrousNight",
    image: "/ver_event/New_Event_TOP.PNG",
    title: "ミステリー・オ－ルナイト",
    description: "イベントミニゲームの詳細をチェック！",
  },
];

type FinalTrialBossSummary = {
  bossName: string;
  bossSlug: string | null;
};

type HomeProps = {
  weeklyRaid: RaidCard | null;
  weeklyRaidWeakness: WeeklyRaidWeakness;
  finalTrialBosses?: FinalTrialBossSummary[];
  finalTrialWeakness?: WeaknessAttribute;
};

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  const now = new Date();
  const weeklyRaid =
    getRaidCardsForDate(now).find(
      (raid) => raid.category === "週討伐",
    ) ?? null;
  const weeklyRaidWeakness = getWeeklyRaidWeakness(now);
  const { currentWeek } = getFinalTrialWeeks(now);
  const finalTrialBosses = currentWeek.bosses.map(
    ({ requestedName, boss }) => ({
      bossName: boss?.bossName ?? requestedName,
      bossSlug: boss?.bossSlug ?? null,
    }),
  );

  return {
    props: {
      weeklyRaid,
      weeklyRaidWeakness,
      finalTrialBosses,
      finalTrialWeakness: currentWeek.weakness,
    },
  };
};

export default function Home({
  weeklyRaid,
  weeklyRaidWeakness,
  finalTrialBosses,
  finalTrialWeakness,
}: HomeProps) {
  const pickupWeapons = pickupWeaponIds
    .map(id => getWeaponDataById(id))
    .filter(w => !!w);
  const displayedFinalTrialBosses = Array.isArray(finalTrialBosses)
    ? finalTrialBosses
    : [];

  return (
    <>
      <Head>
        <title>【幻塔攻略】トップページ | 幻塔攻略データベース</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="幻塔（Tower of Fantasy）の攻略・データベースのトップページです。" />
        <link rel="canonical" href="https://tofguideanddb.vercel.app/" />
      </Head>
      <div className="relative w-full h-40 sm:h-64 rounded-lg overflow-hidden mb-6 shadow-lg">
        <Image
          src="/hero-banner.png"
          alt="幻塔メインビジュアル"
          className="object-cover w-full h-full"
          fill
          priority
          sizes="100vw"
          style={{ zIndex: 1, objectPosition: "center bottom" }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex flex-col justify-center p-6"
          style={{ zIndex: 2 }}
        >
          <h1 className="text-3xl sm:text-5xl font-bold text-white drop-shadow mb-2">
            幻塔攻略データベース
          </h1>
          <div className="text-lg sm:text-2xl text-orange-200 font-semibold drop-shadow">
            最新イベント・攻略・ガチャ情報をお届けする㌥！
          </div>
        </div>
      </div>
      <div className="w-full max-w-full min-h-screen space-y-6 px-2 sm:px-6 py-4 overflow-x-hidden">
        {/* サイト紹介 */}
        <section>
          <p className="text-sm sm:text-base text-muted">
            本サイトは、幻塔（Tower of Fantasy）の攻略サイトです。各種コンテンツの情報は徐々に更新していきます。
          </p>
        </section>

        {/* 今週の討伐作戦・終焉試練・ピックアップ中の武器 */}
        <section>
          <div className="flex flex-col items-stretch gap-6 sm:flex-row">
            {/* 左側：今週の討伐作戦と終焉試練 */}
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              {/* 今週の討伐作戦 */}
              <div className="flex flex-1 flex-col">
                <div className="font-bold text-white px-3 py-2 rounded-t-lg" style={{ background: "#222" }}>
                  今週の討伐作戦
                </div>
                <div
                  className="bg-surface text-content rounded-b-lg px-3 py-3 border-2 border-outline flex flex-col items-stretch justify-start flex-1"
                  style={{ minHeight: `${raidframeMinHeightPx}px` }}
                >
                  <div className="mb-3 flex items-center gap-2 self-start">
                    <Image
                      src={weeklyRaidWeakness.image}
                      alt={weeklyRaidWeakness.name}
                      width={32}
                      height={32}
                      className="shrink-0"
                    />
                    <div className="text-left">
                      <p className="text-xs text-muted">Warpサーバー弱点</p>
                      <p className="text-sm font-bold text-content">
                        {weeklyRaidWeakness.name}
                      </p>
                    </div>
                  </div>

                  {weeklyRaid ? (
                    <Link
                      href={weeklyRaid.href}
                      key={weeklyRaid.key}
                      className="self-center"
                    >
                      <div className={`rounded-xl shadow hover:scale-105 transition border-2 ${weeklyRaid.borderColor} cursor-pointer flex flex-col items-center bg-surface text-content`} style={{ width: 150 }}>
                        <Image
                          src={weeklyRaid.img.startsWith("/") ? weeklyRaid.img : `/raid/${weeklyRaid.key}.PNG`}
                          alt={weeklyRaid.title}
                          width={140}
                          height={90}
                          className="object-cover rounded-t-xl"
                        />
                        <div className="font-bold text-xs sm:text-sm py-2 text-center">{weeklyRaid.title}</div>
                      </div>
                    </Link>
                  ) : (
                    <div className="self-center py-4 text-muted">
                      現在表示する週討伐はありません。
                    </div>
                  )}
                </div>
              </div>

              {/* 今週の終焉試練 */}
              <div className="flex flex-1 flex-col">
                <div className="font-bold text-white px-3 py-2 rounded-t-lg" style={{ background: "#222" }}>
                  今週の終焉試練
                </div>
                <div
                  className="bg-surface text-content rounded-b-lg px-3 py-3 border-2 border-outline flex flex-1 flex-col"
                  style={{ minHeight: `${raidframeMinHeightPx}px` }}
                >
                  {finalTrialWeakness && (
                    <div className="mb-2 flex min-w-0 items-center gap-2">
                      <Image
                        src={finalTrialWeakness.image}
                        alt={finalTrialWeakness.name}
                        width={32}
                        height={32}
                      />
                      <div className="min-w-0">
                        <p className="text-xs text-muted">Warpサーバー弱点</p>
                        <p className="text-sm font-bold text-content">
                          {finalTrialWeakness.name}
                        </p>
                      </div>
                    </div>
                  )}

                  {displayedFinalTrialBosses.length > 0 ? (
                    <ul className="grid w-full min-w-0 grid-cols-6 items-start gap-1 pb-1 sm:gap-2">
                      {displayedFinalTrialBosses.map((boss, index) => (
                        <li
                          key={`${boss.bossName}-${index}`}
                          className="flex min-w-0 flex-col items-center text-center"
                        >
                          {boss.bossSlug ? (
                            <Image
                              src={`/fce/${boss.bossSlug}.PNG`}
                              alt={boss.bossName}
                              width={48}
                              height={48}
                              className="h-8 w-8 rounded bg-black object-contain sm:h-10 sm:w-10"
                            />
                          ) : (
                            <div className="flex h-8 w-8 items-center justify-center rounded bg-surface-muted text-[8px] text-muted sm:h-10 sm:w-10 sm:text-xs">
                              画像なし
                            </div>
                          )}
                          <span className="mt-1 w-full break-words text-[9px] leading-tight sm:text-[10px]">
                            {boss.bossName}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="flex-1 py-2 text-sm text-muted">
                      終焉試練の予想データを取得できませんでした。
                    </p>
                  )}
                  <Link
                    href="/finaltrial"
                    className="mt-2 text-sm text-cyan-700 underline dark:text-cyan-300"
                  >
                    ボスの説明・来週の予想を見る
                  </Link>
                </div>
              </div>
            </div>

            {/* ピックアップ中の武器 */}
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="font-bold text-white px-3 py-2 rounded-t-lg" style={{ background: "#222" }}>
                ピックアップ中の武器
              </div>
              <div
                className="bg-surface text-content rounded-b-lg px-3 py-3 border-2 border-outline flex flex-1 flex-row flex-wrap items-start justify-start"
                style={{ minHeight: `${weaponsframeMinHeightPx}px` }}
              >
                {pickupWeapons.length > 0 ? (
                  pickupWeapons.map((w: any) => (
                    <Link href={`/weapons/${w.slug}`} key={w.id}>
                      <div className="flex flex-col items-center cursor-pointer" style={{ width: 54 }}>
                        <Image
                          src={`/images/${w.id}_img.PNG`}
                          alt={w.name}
                          width={48}
                          height={48}
                          className="object-contain rounded shadow border border-outline bg-surface"
                        />
                        <span
                          className="text-xs mt-1 text-content text-center leading-tight"
                          style={{ width: "48px", wordBreak: "break-all" }}
                          dangerouslySetInnerHTML={{ __html: formatWeaponName(w.name, 5) }}
                        />
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="text-muted py-4">現在ピックアップ中の武器はありません。</div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 注目コンテンツ */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold mb-2">ver6.5の注目コンテンツ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* ver6.4アップデート情報まとめバナー */}
            <FeaturedCarousel slides={FEATURED_SLIDES} autoPlayMs={5000} />

            {/* ペインターの武器詳細（元のカード形式・CSSで横スクロール防止済み） */}
            <Link href="/weapons/ImperialStaff" className="block">
              <div
                className="
                  relative rounded shadow h-40 flex flex-col justify-end overflow-hidden group
                  transition-all duration-200
                  hover:scale-105
                  hover:shadow-2xl
                  hover:ring-2 hover:ring-sky-400
                  cursor-pointer
                "
                style={{
                  backgroundImage: "url('/ver_event/Simulacrum_Painter.PNG')",
                  backgroundSize: "cover",
                  backgroundPosition: "left"
                }}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/50 transition-all duration-200" />
                <div className="relative z-10 p-4">
                  <h3 className="font-semibold text-base sm:text-lg text-white drop-shadow">
                    ペインター武器：オラクルセプター
                  </h3>
                  <p className="text-sm sm:text-base text-white drop-shadow">
                    ペインターの武器詳細をチェック！
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/event/ver6-5/WondrousNight" className="block">
              <div
                className="
                  relative rounded shadow h-40 flex flex-col justify-end overflow-hidden group
                  transition-all duration-200
                  hover:scale-105
                  hover:shadow-2xl
                  hover:ring-2 hover:ring-sky-400
                  cursor-pointer
                "
                style={{
                  backgroundImage: "url('/ver_event/New_Event_TOP.PNG')",
                  backgroundSize: "cover",
                  backgroundPosition: "center top"
                }}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/50 transition-all duration-200" />
                <div className="relative z-10 p-4">
                  <h3 className="font-semibold text-base sm:text-lg text-white drop-shadow">
                    ミステリー・オールナイト
                  </h3>
                  <p className="text-sm sm:text-base text-white drop-shadow">
                    イベントミニゲームの詳細をチェック！
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/event/ver6-5/ver6-6_testserver" className="block">
              <div
                className="
                  relative rounded shadow h-40 flex flex-col justify-end overflow-hidden group
                  transition-all duration-200
                  hover:scale-105
                  hover:shadow-2xl
                  hover:ring-2 hover:ring-sky-400
                  cursor-pointer
                "
                style={{
                  backgroundImage: "url('/ver_event/New_Event_6.PNG')",
                  backgroundSize: "cover",
                  backgroundPosition: "center top"
                }}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/50 transition-all duration-200" />
                <div className="relative z-10 p-4">
                  <h3 className="font-semibold text-base sm:text-lg text-white drop-shadow">
                    Ver6.6テストサーバー
                  </h3>
                  <p className="text-sm sm:text-base text-white drop-shadow">
                    テストサーバーの詳細をチェック！
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/map/Lockhart_EverspringIsland" className="block">
              <div
                className="
                  relative rounded shadow h-40 flex flex-col justify-end overflow-hidden group
                  transition-all duration-200
                  hover:scale-105 hover:shadow-2xl hover:ring-4 hover:ring-pink-400
                  cursor-pointer
                "
                style={{
                  backgroundImage: "url('/ver_event/New_Map.PNG')",
                  backgroundSize: "cover",
                  backgroundPosition: "center top"
                }}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-200" />
                <div className="relative z-10 p-4">
                  <h3 className="font-semibold text-base sm:text-lg text-white drop-shadow">
                    ロックハート
                  </h3>
                  <p className="text-sm sm:text-base text-white drop-shadow">
                    ロックハート-リヴィタ探索攻略の詳細をチェック！
                  </p>
                </div>
              </div>
            </Link>

            <div className="w-full sm:col-span-2">
              <GiftCodeList codes={GIFT_CODES} />
            </div>
          </div>
          <div className="mt-8 space-y-6">
            <div>
              <h3 className="text-md sm:text-lg font-semibold mb-2">2026年12月 衣装・プレアバ ガチャスケジュール</h3>
              <GanttCalendar
                events={GANTT_EVENTS}
                images={eventImages}
                year={GANTT_YEAR}
                month={GANTT_MONTH}
                days={GANTT_DAYS}
              />
            </div>
            <div>
              <h3 className="text-md sm:text-lg font-semibold mb-2">公式イベントカレンダー</h3>
              <Image
                src="/official-calendar.png"
                alt="公式カレンダー"
                width={800}
                height={400}
                className="w-full h-auto rounded shadow max-w-full"
                sizes="100vw"
                style={{ maxWidth: "100%" }}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

Home.getLayout = function getLayout(page: ReactElement) {
  return <SidebarLayout>{page}</SidebarLayout>;
};