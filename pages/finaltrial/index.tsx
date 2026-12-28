import { ReactElement, useState } from "react";
import type { GetServerSideProps } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import SidebarLayout from "@/components/layout/SidebarLayout";
import {
  getFinalTrialWeeks,
  type FinalTrialWeek,
} from "@/data/finalTrialRotation";

type FinalTrialPageProps = {
  currentWeek: FinalTrialWeek;
  nextWeek: FinalTrialWeek;
};

export const getServerSideProps: GetServerSideProps<
  FinalTrialPageProps
> = async () => {
  const { currentWeek, nextWeek } = getFinalTrialWeeks(new Date());

  return {
    props: { currentWeek, nextWeek },
  };
};

function formatWeekStarting(date: string): string {
  const [year, month, day] = date.split("-");
  return `${year}年${Number(month)}月${Number(day)}日週`;
}

export default function FinalTrialPage({
  currentWeek,
  nextWeek,
}: FinalTrialPageProps) {
  const [showAllGimmicks, setShowAllGimmicks] = useState(false);

  return (
    <>
      <Head>
        <title>終焉試練 | 幻塔攻略データベース</title>
        <meta
          name="description"
          content="終焉試練の今週の対象ボスとギミック、来週の予想を掲載しています。"
        />
      </Head>

      <div className="mx-auto max-w-3xl px-2 py-6 sm:px-4">
        <header className="relative mb-6 flex h-40 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-cyan-600 to-blue-500 text-white shadow sm:h-64">
          <Image
            src="/finaltrial/finaltrial_top.PNG"
            alt="終焉試練"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 768px"
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <h1 className="text-2xl font-extrabold drop-shadow sm:text-4xl">
              終焉試練
            </h1>
            <p className="mt-2 text-sm font-semibold drop-shadow sm:text-base">
              過去データを基にしたローテーション予想です。実際の開催順と異なる場合があります。
            </p>
          </div>
        </header>

        <section className="mb-10">
          <h2 className="mb-1 text-xl font-bold sm:text-2xl">
            今週の対象ボス
          </h2>
          <p className="mb-4 text-sm text-muted">
            {formatWeekStarting(currentWeek.weekStarting)}
          </p>

          <div className="mb-4 flex items-center gap-3 rounded-lg border border-outline bg-surface p-3">
            <Image
              src={currentWeek.weakness.image}
              alt={currentWeek.weakness.name}
              width={40}
              height={40}
              className="shrink-0"
            />
            <div>
              <p className="text-sm text-muted">Warpサーバー弱点</p>
              <p className="font-bold text-content">
                {currentWeek.weakness.name}
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-6 gap-1 sm:gap-3">
            {currentWeek.bosses.map(({ requestedName, boss }, index) => (
              <li
                key={`${requestedName}-${index}`}
                className="flex min-w-0 flex-col items-center rounded-lg border border-outline bg-surface p-1 text-center sm:p-2"
              >
                {boss ? (
                  <Image
                    src={`/fce/${boss.bossSlug}.PNG`}
                    alt={boss.bossName}
                    width={72}
                    height={72}
                    className="h-10 w-10 rounded bg-black object-contain sm:h-[72px] sm:w-[72px]"
                  />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded bg-surface-muted text-[9px] text-muted sm:h-[72px] sm:w-[72px] sm:text-xs">
                    画像なし
                  </span>
                )}
                <span className="mt-1 w-full break-words text-[9px] font-semibold leading-tight text-content sm:mt-2 sm:text-sm">
                  {boss?.bossName ?? requestedName}
                </span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setShowAllGimmicks((visible) => !visible)}
            aria-expanded={showAllGimmicks}
            aria-controls="all-boss-gimmicks"
            className="mt-4 w-full rounded bg-cyan-700 px-4 py-2 font-semibold text-white hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
          >
            {showAllGimmicks
              ? "全ボスのギミック説明を閉じる"
              : "全ボスのギミック説明を表示"}
          </button>

          {showAllGimmicks && (
            <div id="all-boss-gimmicks" className="mt-4 space-y-4">
              {currentWeek.bosses.map(({ requestedName, boss }, index) => (
                <article
                  key={`${requestedName}-${index}`}
                  className="overflow-hidden rounded-lg border border-outline bg-surface"
                >
                  <h3 className="break-words bg-cyan-100 px-3 py-3 text-lg font-bold text-cyan-950 dark:bg-cyan-950 dark:text-cyan-100 sm:px-4">
                    {boss?.bossName ?? requestedName}
                    {boss && (
                      <span className="ml-2 text-sm font-normal text-content">
                        Lv.{boss.bossLevel}
                      </span>
                    )}
                  </h3>

                  {boss ? (
                    <ol className="divide-y divide-outline">
                      {boss.steps.map((step) => (
                        <li
                          key={step.step}
                          className="flex flex-col gap-2 px-3 py-3 sm:flex-row sm:items-start sm:gap-3 sm:px-4"
                        >
                          <span className="shrink-0 font-semibold text-cyan-700 dark:text-cyan-300">
                            ステップ{step.step}
                          </span>
                          <span className="min-w-0 flex-1 break-words text-content">
                            {step.gimmick}
                          </span>
                          {step.danger && (
                            <span className="shrink-0 self-start rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
                              注意
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="px-3 py-3 text-sm text-amber-700 dark:text-amber-300 sm:px-4">
                      fce.json に説明データがありません。
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="mb-8 rounded-lg border-2 border-dashed border-cyan-500 bg-surface p-3 sm:p-4">
          <h2 className="text-xl font-bold">来週の予想モンスター</h2>
          <p className="mt-1 text-sm text-muted">
            {formatWeekStarting(nextWeek.weekStarting)}（過去開催データに基づいた予想㌥）
          </p>

          <div className="mt-3 flex items-center gap-3 rounded-lg border border-outline bg-surface p-3">
            <Image
              src={nextWeek.weakness.image}
              alt={nextWeek.weakness.name}
              width={40}
              height={40}
              className="shrink-0"
            />
            <div>
              <p className="text-sm text-muted">来週のWarpサーバー弱点</p>
              <p className="font-bold text-content">
                {nextWeek.weakness.name}
              </p>
            </div>
          </div>

          <ul className="mt-3 grid grid-cols-6 gap-1 sm:gap-3">
            {nextWeek.bosses.map(({ requestedName, boss }, index) => (
              <li
                key={`${requestedName}-${index}`}
                className="flex min-w-0 flex-col items-center rounded-lg bg-surface-muted p-1 text-center sm:p-2"
              >
                {boss ? (
                  <Image
                    src={`/fce/${boss.bossSlug}.PNG`}
                    alt={boss.bossName}
                    width={72}
                    height={72}
                    className="h-10 w-10 rounded bg-black object-contain sm:h-[72px] sm:w-[72px]"
                  />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded bg-surface text-[9px] text-muted sm:h-[72px] sm:w-[72px] sm:text-xs">
                    画像なし
                  </span>
                )}
                <span className="mt-1 w-full break-words text-[9px] font-semibold leading-tight text-content sm:mt-2 sm:text-sm">
                  {boss?.bossName ?? requestedName}
                </span>
                {!boss && (
                  <span className="mt-1 text-[8px] text-amber-700 dark:text-amber-300 sm:text-xs">
                    説明データなし
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <p className="text-sm text-muted">
          ボスの詳細は
          <Link
            className="ml-1 text-cyan-700 underline dark:text-cyan-300"
            href="/fce"
          >
            進化辺境のボス解説
          </Link>
          も参照してください。
        </p>
      </div>
    </>
  );
}

FinalTrialPage.getLayout = function getLayout(page: ReactElement) {
  return <SidebarLayout>{page}</SidebarLayout>;
};