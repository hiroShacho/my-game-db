import { ReactElement } from "react";
import type { GetServerSideProps } from "next";
import SidebarLayout from "@/components/layout/SidebarLayout";
import Link from "next/link";
import Head from "next/head";
import Image from "next/image";
import {
  getRaidCardsForDate,
  type RaidCard,
} from "../../data/raidCards";

type RaidIndexPageProps = {
  weeklyRaid: RaidCard | null;
  limitedRaid: RaidCard | null;
};

export const getServerSideProps: GetServerSideProps<
  RaidIndexPageProps
> = async () => {
  const cards = getRaidCardsForDate(new Date());

  return {
    props: {
      weeklyRaid:
        cards.find((raid) => raid.category === "週討伐") ?? null,
      limitedRaid:
        cards.find((raid) => raid.category === "限定討伐") ?? null,
    },
  };
};

export default function RaidIndexPage({
  weeklyRaid,
  limitedRaid,
}: RaidIndexPageProps) {
  const archiveRaids = [
    { key: "BlackJadeWarrior", title: "玄玉凶兵", href: "/raid/BlackJadeWarrior", img: "/raid/BlackJadeWarrior.PNG" },
    { key: "GluttonousFeast", title: "暴食の饗宴", href: "/raid/GluttonousFeast", img: "/raid/GluttonousFeast.PNG" },
    { key: "PrisonofExecution", title: "刑辟牢獄", href: "/raid/PrisonofExecution", img: "/raid/PrisonofExecution.PNG" },
    { key: "MechaSimulation", title: "機兵演習", href: "/raid/MechaSimulation", img: "/raid/MechaSimulation.PNG" },
    { key: "ElementAlart", title: "元素警戒", href: "/raid/ElementAlart", img: "/raid/ElementAlart.PNG" },
    { key: "MatrixHacking", title: "マトリックスハッキング", href: "/raid/MatrixHacking", img: "/raid/MatrixHacking.PNG" },
    { key: "RealmofPhantasm", title: "イリュージョンシフト", href: "/raid/RealmofPhantasm", img: "/raid/RealmofPhantasm.PNG" },
    { key: "PittingPredators", title: "駆虎呑狼の計", href: "/raid/PittingPredators", img: "/raid/PittingPredators.PNG" },
    { key: "ScorchingNightmare", title: "燃え上がるナイトメア", href: "/raid/ScorchingNightmare", img: "/raid/ScorchingNightmare.PNG" },
    { key: "TrafficControl", title: "交通管制", href: "/raid/TrafficControl", img: "/raid/TrafficControl.PNG" },
    { key: "SwarmGuard", title: "ガードバグ陣", href: "/raid/SwarmGuard", img: "/raid/SwarmGuard.PNG" },
    { key: "StellarManhunt", title: "星間包囲", href: "/raid/StellarManhunt", img: "/raid/StellarManhunt.PNG" },
    { key: "CalamityNo5", title: "厄災5号", href: "/raid/CalamityNo5", img: "/raid/CalamityNo5.PNG" },
    { key: "OperationCodenameAnchorLift", title: "作戦コード：「抜錨」", href: "/raid/OperationCodenameAnchorLift", img: "/raid/OperationCodenameAnchorLift.PNG" },
    { key: "EvolutionBeyond", title: "超越進化", href: "/raid/EvolutionBeyond", img: "/raid/EvolutionBeyond.PNG" },
    { key: "ManicGodFavored", title: "暴走する神眷", href: "/raid/ManicGodFavored", img: "/raid/ManicGodFavored.PNG" },
    { key: "AstralFavor", title: "神恩天象", href: "/raid/AstralFavor", img: "/raid/AstralFavor.PNG" },
  ];

  return (
    <>
      <Head>
        <title>討伐作戦ポータル | 幻塔攻略データベース</title>
      </Head>
      <div className="relative w-full h-48 sm:h-64 overflow-hidden rounded-lg shadow mb-6 flex items-center justify-center bg-gradient-to-r from-emerald-500 to-blue-400">
        <Image
          src="/raid/portal_main.PNG"
          alt="討伐作戦イメージ"
          fill
          style={{ objectFit: "cover", opacity: 0.5 }}
          className="pointer-events-none select-none"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white drop-shadow mb-2">討伐作戦</h1>
          <p className="text-white text-base sm:text-lg font-semibold bg-emerald-700/60 px-4 py-1 rounded">
            討伐作戦一覧・攻略ページ
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          {weeklyRaid ? (
            <Link
              key={weeklyRaid.key}
              href={weeklyRaid.href}
              className="group bg-surface text-content rounded-lg shadow-lg p-4 hover:-translate-y-1 hover:shadow-2xl transition flex flex-col items-center border-2 border-emerald-400"
            >
              <Image
                src={weeklyRaid.img}
                alt={weeklyRaid.title}
                width={200}
                height={112}
                className="rounded mb-2"
              />
              <span className="text-lg font-bold text-emerald-800 dark:text-emerald-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-200">
                {weeklyRaid.title}
              </span>
              <span className="text-xs text-emerald-700 dark:text-emerald-200 mt-2 bg-emerald-100 dark:bg-emerald-900 rounded px-2 py-1">
                {weeklyRaid.status}
              </span>
            </Link>
          ) : (
            <div className="flex flex-col items-center justify-center bg-surface-muted text-content border-2 border-emerald-400 rounded-lg shadow-lg h-[184px]">
              <span className="text-sm font-bold text-emerald-900 dark:text-emerald-300 mb-2">
                週討伐は未設定です
              </span>
            </div>
          )}

          {limitedRaid?.status === "開催中" ? (
            <Link
              key={limitedRaid.key}
              href={limitedRaid.href}
              className="group bg-surface text-content rounded-lg shadow-lg p-4 hover:-translate-y-1 hover:shadow-2xl transition flex flex-col items-center border-2 border-yellow-400"
            >
              <Image
                src={limitedRaid.img}
                alt={limitedRaid.title}
                width={200}
                height={112}
                className="rounded mb-2"
              />
              <span className="text-lg font-bold text-yellow-900 dark:text-yellow-300 group-hover:text-yellow-700 dark:group-hover:text-yellow-200">
                {limitedRaid.title}
              </span>
              <span className="text-xs text-yellow-900 dark:text-yellow-200 mt-2 bg-yellow-200 dark:bg-yellow-900 rounded px-2 py-1">
                {limitedRaid.status}
              </span>
            </Link>
          ) : (
            <div className="flex flex-col items-center justify-center bg-surface-muted text-content border-2 border-yellow-400 rounded-lg shadow-lg h-[184px]">
              <span className="text-sm font-bold text-yellow-900 dark:text-yellow-300 mb-2">
                限定討伐
              </span>
              <span className="text-sm font-bold text-yellow-900 dark:text-yellow-300 mb-2">
                {limitedRaid?.status ?? "未開催"}
              </span>
            </div>
          )}
        </div>

        <section>
          <h2 className="text-lg font-semibold text-emerald-700 dark:text-emerald-300 mb-2">
            過去の討伐作戦アーカイブ
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {archiveRaids.map((raid) => (
              <Link
                key={raid.key}
                href={raid.href}
                className="group bg-surface text-content border-2 border-emerald-400 rounded flex flex-col items-center justify-center h-28 hover:-translate-y-1 hover:shadow-xl transition"
              >
                <Image
                  src={raid.img}
                  alt={raid.title}
                  width={120}
                  height={68}
                  className="rounded mb-1"
                  style={{ objectFit: "contain", maxHeight: "60px" }}
                />
                <span className="text-sm font-bold text-emerald-800 dark:text-emerald-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-200">
                  {raid.title}
                  <br />
                  <span className="text-xs text-emerald-500 dark:text-emerald-400">
                    (詳細ページへ)
                  </span>
                </span>
              </Link>
            ))}
            <div className="bg-surface-muted border-2 border-dashed border-outline rounded flex items-center justify-center h-28 text-muted font-bold">
              随時追加予定
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

RaidIndexPage.getLayout = function getLayout(page: ReactElement) {
  return <SidebarLayout>{page}</SidebarLayout>;
};