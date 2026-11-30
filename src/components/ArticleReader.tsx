import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Article } from '../data/articles';
import { ArticleVisual } from './ArticleVisual';

interface ArticleReaderProps {
  article: Article;
  prevArticle: Article | null;
  nextArticle: Article | null;
  onBack: () => void;
  onSelectArticle: (article: Article) => void;
  onSelectTag: (tag: string) => void;
}

export function ArticleReader({
  article,
  prevArticle,
  nextArticle,
  onBack,
  onSelectArticle,
  onSelectTag,
}: ArticleReaderProps) {
  return (
    <article className="bg-white border border-stone-200 rounded-lg p-6 sm:p-10">
      {/* 返回按钮与面包屑 */}
      <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-stone-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-700 hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>返回笔记列表</span>
        </button>
        <div className="text-xs text-stone-500 font-mono tabular-nums truncate">
          {article.categoryLabel} · {article.date}
        </div>
      </div>

      {/* 文章头部 */}
      <header className="max-w-2xl mb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-3">
          <span className="font-medium text-[#14532D]">{article.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.date}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{article.readTime}</span>
        </div>

        <h1 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-stone-900 leading-[1.35] text-balance mb-3">
          {article.title}
        </h1>

        <p className="text-base text-stone-600 leading-relaxed">
          {article.subtitle}
        </p>
      </header>

      {/* 配图或图解 */}
      <figure className="mb-9">
        <ArticleVisual article={article} aspectClass="aspect-[16/9]" />
        {article.coverCaption && (
          <figcaption className="text-xs text-stone-500 mt-2.5 font-editorial">
            {article.coverCaption}
          </figcaption>
        )}
      </figure>

      {/* 核心要点摘要 */}
      <section className="max-w-2xl bg-[#FAFAF8] border border-stone-200 rounded-lg p-5 sm:p-6 mb-9">
        <h2 className="text-sm font-semibold text-stone-900 mb-3">核心要点速览</h2>
        <ul className="space-y-2 text-sm text-stone-700 leading-relaxed list-disc pl-5">
          {article.keyTakeaways.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      {/* 正文内容 */}
      <div className="max-w-2xl space-y-8">
        {article.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-stone-900 pt-2">
              {section.heading}
            </h2>

            {section.paragraphs.map((p, pIdx) => (
              <p
                key={pIdx}
                className="text-[15.5px] text-stone-700 leading-[1.8]"
              >
                {p}
              </p>
            ))}

            {section.bullets && (
              <ul className="space-y-2.5 text-[15px] text-stone-700 leading-[1.75] list-disc pl-5 pt-1">
                {section.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="overflow-x-auto border border-stone-200 rounded-lg my-4">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#FAFAF8] border-b border-stone-200">
                      {section.table.headers.map((header) => (
                        <th
                          key={header}
                          className="py-2.5 px-3.5 font-semibold text-stone-800 whitespace-nowrap"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-stone-50/70">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2.5 px-3.5 text-stone-700 align-top leading-relaxed ${
                              cIdx === 0 ? 'font-medium text-stone-900' : ''
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.callout && (
              <div className="border border-stone-200 bg-[#F4F6F4] rounded-lg p-5 mt-4">
                <div className="text-sm font-semibold text-[#14532D] mb-1.5">
                  {section.callout.title}
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {section.callout.content}
                </p>
              </div>
            )}
          </section>
        ))}

        {/* 文章底部标签 */}
        <div className="pt-6 border-t border-stone-200 flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span>本文标签：</span>
          {article.tags.map((tag, index) => (
            <span key={tag} className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectTag(tag)}
                className="text-stone-700 hover:text-[#14532D] underline underline-offset-4 decoration-stone-300 hover:decoration-[#14532D] transition-colors"
              >
                {tag}
              </button>
              {index < article.tags.length - 1 && (
                <span aria-hidden="true" className="text-stone-300">
                  /
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* 上一篇 / 下一篇导航 */}
      <nav
        aria-label="上下篇笔记"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 mt-10 border-t border-stone-200"
      >
        {prevArticle ? (
          <button
            type="button"
            onClick={() => onSelectArticle(prevArticle)}
            className="text-left p-4 rounded-lg border border-stone-200 hover:border-stone-300 hover:bg-[#FAFAF8] transition-colors group"
          >
            <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>上一篇</span>
            </div>
            <div className="text-sm font-medium text-stone-900 group-hover:text-[#14532D] line-clamp-1">
              {prevArticle.title}
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextArticle && (
          <button
            type="button"
            onClick={() => onSelectArticle(nextArticle)}
            className="text-left sm:text-right p-4 rounded-lg border border-stone-200 hover:border-stone-300 hover:bg-[#FAFAF8] transition-colors group"
          >
            <div className="flex items-center sm:justify-end gap-1.5 text-xs text-stone-500 mb-1">
              <span>下一篇</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <div className="text-sm font-medium text-stone-900 group-hover:text-[#14532D] line-clamp-1">
              {nextArticle.title}
            </div>
          </button>
        )}
      </nav>
    </article>
  );
}
