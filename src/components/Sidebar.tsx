import { useEffect, useRef } from 'react';
import { Search, X, Calculator, Barcode, BarChart3, ArrowUpRight } from 'lucide-react';
import {
  ALL_TAGS,
  ARTICLES,
  CATEGORIES,
  type CategoryKey,
} from '../data/articles';
import type { ToolTab } from './InventoryToolkit';

interface SidebarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  onOpenTool: (tab: ToolTab) => void;
}

export function Sidebar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  selectedTag,
  onSelectTag,
  onOpenTool,
}: SidebarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getCategoryCount = (key: CategoryKey) => {
    if (key === 'all') return ARTICLES.length;
    return ARTICLES.filter((a) => a.category === key).length;
  };

  const getTagCount = (tag: string) => {
    return ARTICLES.filter((a) => a.tags.includes(tag)).length;
  };

  return (
    <aside className="space-y-8 lg:sticky lg:top-24" aria-label="侧边栏导航与筛选">
      {/* 搜索栏 */}
      <section className="bg-white border border-stone-200 rounded-lg p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-stone-900">站内搜索</h2>
          <span className="text-[11px] font-mono text-stone-400">快捷键 /</span>
        </div>
        <div className="relative">
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索标题、工具、标签..."
            aria-label="搜索知识库文章"
            className="w-full h-10 pl-9 pr-8 text-sm bg-[#FAFAF8] border border-stone-200 rounded-md text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#14532D] focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="清空搜索词"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* 分类目录 */}
      <section className="bg-white border border-stone-200 rounded-lg p-5">
        <h2 className="text-sm font-semibold text-stone-900 mb-3">笔记分类</h2>
        <nav aria-label="文章分类" className="space-y-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            const count = getCategoryCount(cat.key);
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => onSelectCategory(cat.key)}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                  active
                    ? 'bg-[#14532D] text-white font-medium'
                    : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <span className="truncate">{cat.label}</span>
                <span
                  className={`text-xs font-mono tabular-nums shrink-0 ml-2 ${
                    active ? 'text-white/85' : 'text-stone-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>
      </section>

      {/* 标签索引 */}
      <section className="bg-white border border-stone-200 rounded-lg p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-stone-900">主题标签</h2>
          {selectedTag && (
            <button
              type="button"
              onClick={() => onSelectTag(null)}
              className="text-xs text-[#14532D] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded"
            >
              清除筛选
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ALL_TAGS.map((tag) => {
            const active = selectedTag === tag;
            const count = getTagCount(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectTag(active ? null : tag)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                  active
                    ? 'bg-[#14532D]/10 border-[#14532D] text-[#14532D] font-medium'
                    : 'bg-[#FAFAF8] border-stone-200 text-stone-700 hover:border-stone-300 hover:text-stone-900'
                }`}
              >
                <span>{tag}</span>
                <span className="font-mono text-[11px] text-stone-400 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 实用小工具快捷入口 */}
      <section className="bg-white border border-stone-200 rounded-lg p-5">
        <h2 className="text-sm font-semibold text-stone-900 mb-1.5">本地小工具</h2>
        <p className="text-xs text-stone-500 leading-relaxed mb-3.5">
          基于笔记公式整理的纯前端轻量工具，无需登录即可本地测算。
        </p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onOpenTool('rop')}
            className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-medium text-stone-800 bg-[#FAFAF8] hover:bg-stone-100 border border-stone-200 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            <span className="flex items-center gap-2">
              <Calculator className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
              <span>安全库存与补货点计算器</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onOpenTool('sku')}
            className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-medium text-stone-800 bg-[#FAFAF8] hover:bg-stone-100 border border-stone-200 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            <span className="flex items-center gap-2">
              <Barcode className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
              <span>个人 SKU 编码与标签生成</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onOpenTool('abc')}
            className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-medium text-stone-800 bg-[#FAFAF8] hover:bg-stone-100 border border-stone-200 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            <span className="flex items-center gap-2">
              <BarChart3 className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
              <span>ABC 价值分类测算表</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
          </button>
        </div>
      </section>
    </aside>
  );
}
