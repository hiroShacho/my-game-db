import React, { useState } from "react";

type GiftCode = { code: string; desc: string; expire: string };

export const GiftCodeList: React.FC<{ codes: GiftCode[] }> = ({ codes }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1200);
    } catch {}
  };

  return (
    <div className="w-full rounded bg-white p-4 shadow ring-1 ring-gray-300 dark:bg-slate-800 dark:ring-slate-600">
      <h3 className="mb-3 text-md font-semibold text-gray-800 dark:text-gray-100 sm:text-lg">
        ギフトコード一覧
      </h3>
      <div className="space-y-3">
        {codes.length === 0 && (
          <div className="text-sm text-gray-500 dark:text-gray-400">
            現在利用可能なギフトコードはありません。
          </div>
        )}
        {codes.map((g, i) => (
          <div
            key={g.code}
            className="flex flex-col border-b border-gray-200 pb-2 last:border-b-0 last:pb-0 dark:border-slate-700 sm:flex-row sm:items-center sm:space-x-4"
          >
            <div className="flex flex-1 flex-col sm:flex-row sm:items-center sm:space-x-4">
              <span className="select-all rounded bg-gray-100 px-2 py-1 font-mono text-sm text-blue-800 dark:bg-slate-700 dark:text-blue-300 sm:text-base">
                {g.code}
              </span>
              <span
                className="ml-0 text-xs text-gray-600 dark:text-gray-300 sm:ml-2 sm:text-sm"
                style={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "100%",
                  display: "inline-block",
                }}
              >
                {g.desc}
              </span>
            </div>
            <div className="mt-1 flex shrink-0 items-center space-x-2 sm:mt-0">
              <span className="whitespace-nowrap text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                期限: {g.expire}
              </span>
              <button
                className="whitespace-nowrap rounded border border-blue-300 bg-blue-100 px-2 py-1 text-xs text-blue-700 transition hover:bg-blue-200 active:bg-blue-300 dark:border-blue-700 dark:bg-blue-950 dark:text-blue-200 dark:hover:bg-blue-900 dark:active:bg-blue-800 sm:text-sm"
                onClick={() => handleCopy(g.code, i)}
                tabIndex={0}
                type="button"
              >
                {copiedIndex === i ? "コピー済" : "コピー"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 text-xs text-gray-400 dark:text-gray-500">
        ※ コードはゲーム内の特典⇒引き換えから入力してください。期限切れにご注意ください。
      </div>
    </div>
  );
};