export type RaidCard = {
  key: string;
  title: string;
  href: string;
  status: "開催中" | "限定討伐" | "未開催";
  img: string;
  borderColor?: string;
  badgeColor?: string;
  badgeTextColor?: string;
  category: "週討伐" | "限定討伐";
};

// メンテナンスガイド
// 1. 通常の巡回順を変えるときは weeklyRaidRotation を編集します。
// 2. 討伐の追加・順番変更時は weeklyRaidAnchor も確認します。
//    weekStarting は月曜日、raidKey はその週の週討伐です。
// 3. バージョン更新などで通常順と異なる週は weeklyRaidOverrides に追加します。
//    weekStarting は対象週の月曜日にします。
// 4. 限定討伐の開催状態は raidCards の status を手動で変更します。
//    週討伐の status は日付から自動で「開催中」になります。

const weeklyRaidRotation = [
  { key: "SwarmGuard", title: "ガードバグ陣" },
  { key: "GluttonousFeast", title: "暴食の饗宴" },
  { key: "AstralFavor", title: "神恩天象" },
  { key: "TrafficControl", title: "交通管制" },
  { key: "PrisonofExecution", title: "刑辟牢獄" },
  { key: "ScorchingNightmare", title: "燃え上がるナイトメア" },
  { key: "MechaSimulation", title: "機兵演習" },
  { key: "ElementAlart", title: "元素警戒" },
  { key: "RealmofPhantasm", title: "イリュージョンシフト" },
  { key: "MatrixHacking", title: "マトリックスハッキング" },
  { key: "CalamityNo5", title: "厄災5号" },
  { key: "PittingPredators", title: "駆虎呑狼の計" },
  { key: "EvolutionBeyond", title: "超越進化" },
  { key: "StellarManhunt", title: "星間包囲" },
  { key: "ManicGodFavored", title: "暴走する神眷" },
  { key: "BlackJadeWarrior", title: "玄玉凶兵" },
  { key: "OperationCodenameAnchorLift", title: "作戦コード：「抜錨」" },
] as const;

const weeklyRaidAnchor = {
  weekStarting: "2026-12-21",
  raidKey: "BlackJadeWarrior",
};

// 通常ローテーションと異なる週だけ記入します。
// 例: { weekStarting: "2027-01-04", raidKey: "MechaSimulation" }
const weeklyRaidOverrides: {
  weekStarting: string;
  raidKey: string;
}[] = [];

const weeklyRaidStyle = {
  borderColor: "border-emerald-400",
  badgeColor: "bg-emerald-100",
  badgeTextColor: "text-emerald-700",
};

export const raidCards: RaidCard[] = [
  {
    key: "AstralFavor",
    title: "神恩天象",
    href: "/raid/AstralFavor",
    status: "未開催",
    img: "/raid/AstralFavor.PNG",
    borderColor: "border-yellow-400",
    badgeColor: "bg-yellow-200",
    badgeTextColor: "text-yellow-900",
    category: "限定討伐",
  },
];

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

function getDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function getWeeklyRaidForDate(date: Date) {
  const anchorIndex = weeklyRaidRotation.findIndex(
    (raid) => raid.key === weeklyRaidAnchor.raidKey,
  );

  if (anchorIndex === -1) {
    throw new Error(
      `ローテーションに基準の週討伐がありません: ${weeklyRaidAnchor.raidKey}`,
    );
  }

  const anchorDate = new Date(`${weeklyRaidAnchor.weekStarting}T00:00:00Z`);

  if (
    Number.isNaN(anchorDate.getTime()) ||
    anchorDate.getUTCDay() !== 1 ||
    getDateKey(anchorDate) !== weeklyRaidAnchor.weekStarting
  ) {
    throw new Error("週討伐の基準日は YYYY-MM-DD 形式の月曜日にしてください。");
  }

  const currentMonday = getMonday(getTokyoCalendarDate(date));
  const weekStarting = getDateKey(currentMonday);

  const override = weeklyRaidOverrides.find(
    (entry) => entry.weekStarting === weekStarting,
  );

  let selectedRaid: (typeof weeklyRaidRotation)[number] | undefined;

  if (override) {
    selectedRaid = weeklyRaidRotation.find(
      (raid) => raid.key === override.raidKey,
    );

    if (!selectedRaid) {
      throw new Error(
        `例外設定に存在しない週討伐があります: ${override.raidKey}`,
      );
    }
  } else {
    const millisecondsPerWeek = 7 * 24 * 60 * 60 * 1000;
    const weeksFromAnchor =
      (currentMonday.getTime() - anchorDate.getTime()) /
      millisecondsPerWeek;

    if (!Number.isInteger(weeksFromAnchor)) {
      throw new Error("基準日からの経過週数を計算できませんでした。");
    }

    const rotationIndex =
      (((anchorIndex + weeksFromAnchor) % weeklyRaidRotation.length) +
        weeklyRaidRotation.length) %
      weeklyRaidRotation.length;

    selectedRaid = weeklyRaidRotation[rotationIndex];
  }

  if (!selectedRaid) {
    throw new Error("今週の週討伐を決定できませんでした。");
  }

  return {
    key: selectedRaid.key,
    title: selectedRaid.title,
    href: `/raid/${selectedRaid.key}`,
    status: "開催中" as const,
    img: `/raid/${selectedRaid.key}.PNG`,
    ...weeklyRaidStyle,
    category: "週討伐" as const,
  };
}

export function getRaidCardsForDate(date: Date): RaidCard[] {
  return [getWeeklyRaidForDate(date), ...raidCards];
}