import fceBossData from "./fce.json";

type FceBoss = {
  bossName: string;
  bossSlug: string;
  bossLevel: string;
  steps: {
    step: string;
    gimmick: string;
    danger: boolean;
  }[];
};

export type FinalTrialBoss = {
  requestedName: string;
  boss: FceBoss | null;
};

export type WeaknessAttribute = {
  name: string;
  image: string;
};

export type FinalTrialWeek = {
  weekStarting: string;
  bosses: FinalTrialBoss[];
  weakness: WeaknessAttribute;
};

const bossesByWeek = [
  ["アブサント・ヨルムンガンド", "フレイヤ", "ルキア", "アブサント・ガイア", "妖鮫", "急凍メカ"],
  ["混乱メカ", "シンガー傀儡", "ランディル", "カルトン", "アポフィス", "ミノータ"],
  ["セラーフ", "ヴァルキリ", "セベク", "妖鮫", "鉄俑", "アブサント・ヨルムンガンド"],
  ["フレイヤ", "ルキア", "アブサント・ガイア", "アポフィス", "急凍メカ", "混乱メカ"],
  ["シンガー傀儡", "ランディル", "カルトン", "鉄俑", "ミノータ", "セラーフ"],
  ["ヴァルキリ", "セベク", "妖鮫", "急凍メカ", "アブサント・ヨルムンガンド", "フレイヤ"],
  ["ルキア", "アブサント・ガイア", "アポフィス", "ミノータ", "混乱メカ", "シンガー傀儡"],
  ["ランディル", "カルトン", "鉄俑", "アブサント・ヨルムンガンド", "セラーフ", "ヴァルキリ"],
  ["セベク", "妖鮫", "急凍メカ", "混乱メカ", "フレイヤ", "ルキア"],
  ["アブサント・ガイア", "アポフィス", "ミノータ", "セラーフ", "シンガー傀儡", "ランディル"],
  ["カルトン", "鉄俑", "アブサント・ヨルムンガンド", "フレイヤ", "ヴァルキリ", "セベク"],
  ["妖鮫", "急凍メカ", "混乱メカ", "シンガー傀儡", "ルキア", "アブサント・ガイア"],
  ["アポフィス", "ミノータ", "セラーフ", "ヴァルキリ", "ランディル", "カルトン"],
  ["鉄俑", "アブサント・ヨルムンガンド", "フレイヤ", "ルキア", "セベク", "妖鮫"],
  ["急凍メカ", "混乱メカ", "シンガー傀儡", "ランディル", "アブサント・ガイア", "アポフィス"],
  ["ミノータ", "セラーフ", "ヴァルキリ", "セベク", "カルトン", "鉄俑"],
] as const;

const weaknessRotation: WeaknessAttribute[] = [
  { name: "弱点なし", image: "/images/異能.png" },
  { name: "雷", image: "/images/雷.png" },
  { name: "氷", image: "/images/氷.png" },
  { name: "物理", image: "/images/物理.png" },
  { name: "炎", image: "/images/炎.png" },
];

// メンテナンス:
// ・通常の順番を変える場合は bossesByWeek を編集します。
// ・基準週を変える場合は anchorWeekStarting と anchorIndex を更新します。
// ・属性の順番を変える場合は weaknessRotation を編集します。
// ・属性の基準週・属性を変える場合は weaknessAnchorWeekStarting と
//   weaknessAnchorIndex を更新します。
// ・ボス名が fce.json と異なる場合は bossNameAliases に対応を追加します。
// ・fce.json に存在しないボスはページに「説明データがありません」と表示します。
const anchorWeekStarting = "2026-12-21";
const anchorIndex = 0;

const weaknessAnchorWeekStarting = "2026-12-28";
const weaknessAnchorIndex = 4;

const bossNameAliases: Record<string, string> = {
  ルキア: "スウィーティー",
};

const fceBosses = fceBossData as FceBoss[];

function getTokyoDate(date: Date): Date {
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

function getWeekStartingDate(weeksFromAnchor: number): Date {
  const anchorDate = new Date(`${anchorWeekStarting}T00:00:00Z`);

  return new Date(
    anchorDate.getTime() +
      weeksFromAnchor * 7 * 24 * 60 * 60 * 1000,
  );
}

function getWeek(weeksFromAnchor: number): FinalTrialWeek {
  const bossRotationIndex =
    (((anchorIndex + weeksFromAnchor) % bossesByWeek.length) +
      bossesByWeek.length) %
    bossesByWeek.length;
  const names = bossesByWeek[bossRotationIndex];
  const weekStartingDate = getWeekStartingDate(weeksFromAnchor);
  const weekStarting = weekStartingDate.toISOString().slice(0, 10);
  const weaknessAnchorDate = new Date(
    `${weaknessAnchorWeekStarting}T00:00:00Z`,
  );
  const weeksFromWeaknessAnchor =
    (weekStartingDate.getTime() - weaknessAnchorDate.getTime()) /
    (7 * 24 * 60 * 60 * 1000);
  const weaknessIndex =
    (((weaknessAnchorIndex + weeksFromWeaknessAnchor) %
      weaknessRotation.length) +
      weaknessRotation.length) %
    weaknessRotation.length;

  return {
    weekStarting,
    weakness: weaknessRotation[weaknessIndex],
    bosses: names.map((requestedName) => {
      const bossName = bossNameAliases[requestedName] ?? requestedName;
      const boss =
        fceBosses.find((entry) => entry.bossName === bossName) ?? null;

      return { requestedName, boss };
    }),
  };
}

export function getFinalTrialWeeks(date: Date): {
  currentWeek: FinalTrialWeek;
  nextWeek: FinalTrialWeek;
} {
  const anchorDate = new Date(`${anchorWeekStarting}T00:00:00Z`);
  const weaknessAnchorDate = new Date(
    `${weaknessAnchorWeekStarting}T00:00:00Z`,
  );

  if (
    Number.isNaN(anchorDate.getTime()) ||
    anchorDate.getUTCDay() !== 1 ||
    anchorIndex < 0 ||
    anchorIndex >= bossesByWeek.length ||
    Number.isNaN(weaknessAnchorDate.getTime()) ||
    weaknessAnchorDate.getUTCDay() !== 1 ||
    weaknessAnchorIndex < 0 ||
    weaknessAnchorIndex >= weaknessRotation.length
  ) {
    throw new Error("終焉試練の基準週または基準位置の設定が不正です。");
  }

  const currentMonday = getMonday(getTokyoDate(date));
  const weeksFromAnchor =
    (currentMonday.getTime() - anchorDate.getTime()) /
    (7 * 24 * 60 * 60 * 1000);

  if (!Number.isInteger(weeksFromAnchor)) {
    throw new Error("基準週からの経過週数を計算できませんでした。");
  }

  return {
    currentWeek: getWeek(weeksFromAnchor),
    nextWeek: getWeek(weeksFromAnchor + 1),
  };
}