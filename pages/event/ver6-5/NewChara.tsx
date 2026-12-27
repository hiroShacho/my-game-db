import { useState } from "react";
import Head from "next/head";
import SidebarLayout from "@/components/layout/SidebarLayout";
import Image from "next/image";
import Link from "next/link";

// --- Ver6.6新武器・ボリション・アバター特性データ ---
const weapon = {
  id: "w_78",
  slug: "ThornedCanopy",
  name: "荊棘の天蓋",
  avatar: "ネメシス・ルミナスシャドウ",
  description: "天穹を滅ぼすほどの鋭き利器であり、同時にあなたを激しい風雨から守る傘でもある",
  strategy: "スキルを撃つと裏ダメージを発生させるフィールドを展開でき、炎・異能以外はこのスキルを撃つだけでOKとなっている。連携スキルはスキルでスキップできるのでラナと同じように基本的にスキップでOK。炎はスキル使用後も表アタッカーとして通常攻撃と派生の回避追撃で攻撃する。異能は表殴りこそしないが異能武器3本を持つと連携スキルの威力が上がるので連携は撃ち切りたい。",
  ratingScore: 5,
  ratingAttacker: 2.5,
  ratingSupporter: 5,
  ratingReroll: 4,
  ratingExplore: 4,
  ratingText: "異能のサポーター。基本的にはスキルのフィールドを展開したら後は裏ダメージで火力を出してくれるサポーターとなっている。ノーラやラナと同様に戦闘外で属性を切り替え可能。",
  videoUrls: ["https://youtu.be/NFTsBYcf6Ck"],
  tags: ["限定","SSR","異能","強攻","サポーター/アタッカー"],
  skillIds: [
    "s_7801",
    "s_7802",
    "s_7803",
    "s_7804",
    "s_7805",
    "s_7806",
    "s_7807",
    "s_7808",
    "s_7809",
    "s_7810",
    "s_7811"
  ],
  constellations: [
    {
      level: "1凸",
      description: "最終ダメージ+10%。\nネメシス・ルミナスシャドウのスキル持続時間中、毎秒自身に最大HPの5%のHPシールドを付与する（最大HP100%まで）。",
      tags: ["最終ダメージUP"]
    },
    {
      level: "2凸",
      description: "現在の武器の攻撃力基本成長率+16%。",
      tags: ["基本成長率UP"]
    },
    {
      level: "3凸",
      description: "全属性耐性を30%無視する。特殊モジュールによる最終ダメージ+2%、チーム内のネメシス・ルミナスシャドウ1つにつき、当該ダメージUPがさらに2%UPする（最大8スタック）。（同一エリアにいない場合は無効）",
      tags: ["耐性無視","全属性耐性無視","最終ダメージUP"]
    },
    {
      level: "4凸",
      description: "現在の武器の攻撃力基本成長率+32%。",
      tags: ["基本成長率UP"]
    },
    {
      level: "5凸",
      description: "全属性ダメージ+9%。\nネメシス・ルミナスシャドウのスキル持続時間中、ダメージを受けるたびにそのダメージを無効化し、0.5秒間無敵になる。2秒ごとに最大1回発動可能。",
      tags: ["全属性ダメージUP","無敵"]
    },
    {
      level: "6凸",
      description: "最終ダメージ+20%、全属性ダメージ+13%。\nターゲットのシールドダメージ軽減を70%無視する（PvPモードでは無効）。",
      tags: ["最終ダメージUP","全属性ダメージUP","シールド無視"]
    }
  ]
};

const matrix = {
  id: "m_74",
  name: "強靭な心",
  avatar: "ネメシス・ルミナスシャドウ",
  description: "ネメシス・ルミナスシャドウのボリション（テストサーバー）",
  effects: [
    {
      set: "2セット効果",
      effect: "全属性攻撃力+28%/30%/32%/34%。\nネメシス・ルミナスシャドウを装備して任意の割合のHPシールドを獲得した時、自身の最大HP×当該割合分のHPを回復する。（HPシールドが上限に達した場合、上限を超えた分のHPは回復しない）。装備すると常時有効。複数セット装着している場合は★ランクが一番高いセットのみ有効。",
      tags: ["全属性攻撃力UP","回復","常時有効"]
    },
    {
      set: "4セット効果",
      effect: "最終ダメージと全属性ダメージ+5%/9%/13%/17%。ネメシス・ルミナスシャドウ装備時、会心ダメージ+18%。装備すると常時有効。複数セット装着している場合は★ランクが一番高いセットのみ有効。",
      tags: ["最終ダメージUP","全属性ダメージUP","会心ダメージUP","常時有効"]
    }
  ],
  ratingComment: "武器に足りない回復を補えて各種バフもモリモリの汎用的な性能となっている。（4セット効果は最終ダメージと全属性ダメージがそれぞれ5～17%UPする効果なのでバフ量は十分。）",
  ratingStars: "5"
};

const trait = {
  id: "t_74",
  name: "涅槃の境地",
  avatar: "ネメシス・ルミナスシャドウ",
  description: "最終ダメージ+18%。\nヴォイドとネメシス・ルミナスシャドウ装備時、異能ダメージ+50%。",
  rating: "異能編成では強力なバフ特性。基本は各属性の最新特性を使うかヴォイドの特性にしておこう。",
  tags: ["最終ダメージUP","異能ダメージUP"]
};

type TabType = "weapon" | "matrix" | "trait";

// YouTube埋め込みURL変換関数
const getEmbedUrl = (url: string): string => {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([a-zA-Z0-9_-]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
};

export default function Ver52NewCharaPage() {
  const [tab, setTab] = useState<TabType>("weapon");

  return (
    <>
      <Head>
        <title>【幻塔攻略】Ver6.5新武器・ボリション・アバター特性まとめ | 幻塔攻略データベース</title>
        <meta name="description" content="幻塔（Tower of Fantasy）Ver6.6新武器・ボリション・アバター特性のテストサーバー先行情報まとめページ。" />
      </Head>
      <SidebarLayout>
        <div className="max-w-3xl mx-auto space-y-8 px-2 sm:px-6 py-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">Ver6.6 新武器・ボリション・アバター特性まとめ</h1>
          <div className="mb-4 flex gap-2">
            <button
              className={`px-4 py-2 rounded font-bold ${tab === "weapon" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200"}`}
              onClick={() => setTab("weapon")}
            >
              武器
            </button>
            <button
              className={`px-4 py-2 rounded font-bold ${tab === "matrix" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200"}`}
              onClick={() => setTab("matrix")}
            >
              ボリション
            </button>
            <button
              className={`px-4 py-2 rounded font-bold ${tab === "trait" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200"}`}
              onClick={() => setTab("trait")}
            >
              アバター特性
            </button>
          </div>

          {/* 武器 */}
          {tab === "weapon" && (
            <section>
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                <Image
                  src={`/images/${weapon.id}_img.PNG`}
                  alt={weapon.name}
                  width={96}
                  height={96}
                  className="rounded shadow"
                />
                <div className="space-y-2 w-full">
                  <h2 className="text-xl sm:text-2xl font-semibold">
                    {weapon.name}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {weapon.tags.map(tag => (
                      <span key={tag} className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs sm:text-sm px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line mt-2">
                    {weapon.description}
                  </div>
                </div>
              </div>

              {/* 評価テーブル */}
              <div className="overflow-x-auto mb-4">
                <table className="w-full border border-gray-300 dark:border-slate-600 text-center bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                  <thead>
                    <tr>
                      <th className="border-b border-r border-gray-300 dark:border-slate-600 px-2 py-2 bg-yellow-100 dark:bg-yellow-900/50 font-semibold">
                        総合評価
                      </th>
                      <th className="border-b border-r border-gray-300 dark:border-slate-600 px-2 py-2 bg-red-100 dark:bg-red-900/50 font-semibold">
                        アタッカー
                      </th>
                      <th className="border-b border-r border-gray-300 dark:border-slate-600 px-2 py-2 bg-blue-100 dark:bg-blue-900/50 font-semibold">
                        サポーター
                      </th>
                      <th className="border-b border-r border-gray-300 dark:border-slate-600 px-2 py-2 bg-green-100 dark:bg-green-900/50 font-semibold">
                        リセマラ
                      </th>
                      <th className="border-b border-gray-300 dark:border-slate-600 px-2 py-2 bg-gray-100 dark:bg-slate-700 font-semibold">
                        探索
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-2 py-4 border-r border-b border-gray-200 dark:border-slate-600 align-top font-bold text-lg">{weapon.ratingScore}</td>
                      <td className="px-2 py-4 border-r border-b border-gray-200 dark:border-slate-600 align-top">{weapon.ratingAttacker}</td>
                      <td className="px-2 py-4 border-r border-b border-gray-200 dark:border-slate-600 align-top">{weapon.ratingSupporter}</td>
                      <td className="px-2 py-4 border-r border-b border-gray-200 dark:border-slate-600 align-top">{weapon.ratingReroll}</td>
                      <td className="px-2 py-4 border-b border-gray-200 dark:border-slate-600 align-top">{weapon.ratingExplore}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* 評価コメント */}
              <div className="mb-4 text-sm whitespace-pre-wrap">{weapon.ratingText}</div>
              {/* 解説動画（埋め込み） */}
              {Array.isArray(weapon.videoUrls) && weapon.videoUrls.length > 0 && weapon.videoUrls[0] && (
                <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg shadow mb-4">
                  <iframe
                    src={getEmbedUrl(weapon.videoUrls[0])}
                    title="性能解説動画"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full rounded"
                  ></iframe>
                </div>
              )}
              {/* 運用方法 */}
              <section className="mb-4">
                <h3 className="font-bold text-base mb-1">運用方法</h3>
                <div className="text-xs sm:text-sm whitespace-pre-wrap">{weapon.strategy}</div>
              </section>
              {/* 凸効果 */}
              <section>
                <h3 className="font-bold text-base mb-1">凸効果</h3>
                {Array.isArray(weapon.constellations) && weapon.constellations.length > 0 ? (
                  <ul className="list-disc list-inside text-xs sm:text-sm mt-1 space-y-1">
                    {weapon.constellations.map((e, i) => (
                      <li key={i}>
                        <strong>{e.level}</strong>: {e.description}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-500 dark:text-gray-400">この武器には凸効果が存在しません。</p>
                )}
              </section>
            </section>
          )}

          {/* ボリション */}
          {tab === "matrix" && (
            <section>
              <div className="flex flex-col sm:flex-row gap-4 items-center mb-4">
                <Image
                  src={`/images/${matrix.id}_img.PNG`}
                  alt={matrix.name}
                  width={96}
                  height={96}
                  className="rounded shadow"
                />
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold mb-1">{matrix.name}</h2>
                  <div className="text-xs sm:text-sm mb-2">{matrix.description}</div>
                </div>
              </div>
              <div className="space-y-3 mb-4">
                {matrix.effects.map((eff, idx) => (
                  <div key={idx} className="bg-gray-100 dark:bg-slate-800 p-3 sm:p-4 rounded shadow">
                    <div className="font-semibold text-sm sm:text-base text-gray-700 dark:text-gray-300 whitespace-pre-line">{eff.set}</div>
                    <div className="text-sm sm:text-base text-gray-800 dark:text-gray-200 whitespace-pre-line">{eff.effect}</div>
                    {eff.tags && eff.tags.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-2">
                        {eff.tags.map((tag, i) => (
                          <span key={i} className="text-xs sm:text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {/* 評価 */}
              <div className="bg-gray-100 dark:bg-slate-800 p-3 rounded space-y-1 mb-4">
                <div className="font-semibold text-sm text-gray-700 dark:text-gray-300">評価</div>
                <div className="text-yellow-700 dark:text-yellow-300 font-bold">{matrix.ratingStars}</div>
                <div className="text-sm text-gray-800 dark:text-gray-200">
                  {matrix.ratingComment || "評価コメントは準備中です。"}
                </div>
              </div>
            </section>
          )}

          {/* アバター特性 */}
          {tab === "trait" && (
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">{trait.name}（{trait.avatar}）</h2>
              <div className="flex flex-col sm:flex-row gap-4 items-stretch mb-4">
                <div className="flex-shrink-0 flex items-center sm:items-start justify-center sm:justify-center sm:h-full">
                  <div className="w-32 h-32 sm:w-48 sm:h-[250px] flex items-center justify-center">
                    <Image
                      src={`/images/${trait.id}_img.PNG`}
                      alt={`${trait.name}の画像`}
                      width={160}
                      height={160}
                      className="object-contain rounded"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-3 flex-1 justify-center">
                  <div className="border rounded-md p-2 sm:p-4 bg-gray-50 dark:bg-slate-800 shadow-sm">
                    <h2 className="text-base sm:text-lg font-semibold mb-1">効果</h2>
                    <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line font-mono">{trait.description}</div>
                  </div>
                  <div className="border rounded-md p-2 sm:p-4 bg-gray-50 dark:bg-slate-800 shadow-sm">
                    <h2 className="text-base sm:text-lg font-semibold mb-1">評価</h2>
                    <p className="text-sm sm:text-base">{trait.rating || '評価は未設定です。'}</p>
                  </div>
                  {trait.tags && trait.tags.length > 0 && (
                    <div className="border rounded-md p-2 sm:p-4 bg-gray-50 dark:bg-slate-800 shadow-sm">
                      <h2 className="text-base sm:text-lg font-semibold mb-1">タグ</h2>
                      <div className="flex flex-wrap gap-2">
                        {trait.tags.map((tag) => (
                          <span key={tag} className="text-xs sm:text-sm bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-200 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      </SidebarLayout>
    </>
  );
}