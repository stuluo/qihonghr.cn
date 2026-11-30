import { useState } from 'react';
import { Package } from 'lucide-react';
import type { Article } from '../data/articles';

interface ArticleVisualProps {
  article: Article;
  aspectClass?: string;
}

export function ArticleVisual({
  article,
  aspectClass = 'aspect-[4/3]',
}: ArticleVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (article.coverImage && !imgError) {
    return (
      <div
        className={`relative overflow-hidden bg-stone-100 border border-stone-200 rounded-lg ${aspectClass}`}
      >
        <img
          src={article.coverImage}
          alt={article.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#F3F2EE] border border-stone-200 rounded-lg flex flex-col justify-between p-5 select-none ${aspectClass}`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 tabular-nums">
        <span>{article.categoryLabel}</span>
        <span>{article.date}</span>
      </div>

      <div className="my-auto py-3">
        {article.diagramType === 'abc' && <AbcDiagram />}
        {article.diagramType === 'sku' && <SkuDiagram />}
        {article.diagramType === 'table' && <TableCompareDiagram />}
        {article.diagramType === 'fifo' && <FifoDiagram />}
        {article.diagramType === 'medicine' && <MedicineDiagram />}
        {article.diagramType === 'audit' && <AuditDiagram />}
        {article.diagramType === 'notion' && <NotionSchemaDiagram />}
        {!article.diagramType && (
          <div className="flex flex-col items-center justify-center gap-2 text-stone-400 py-6">
            <Package className="w-7 h-7 stroke-[1.5]" />
            <span className="text-xs font-mono">{article.id.toUpperCase()}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-stone-500 border-t border-stone-200/80 pt-2.5">
        <span className="truncate max-w-[70%] font-medium text-stone-700">
          {article.tags[0] || '库存笔记'}
        </span>
        <span className="font-mono tabular-nums">{article.readTime}</span>
      </div>
    </div>
  );
}

function AbcDiagram() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-end gap-2 h-20 px-2">
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full bg-[#14532D] rounded-sm h-16" />
          <span className="text-[10px] font-mono text-stone-600 tabular-nums">A 75%</span>
        </div>
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full bg-stone-500 rounded-sm h-9" />
          <span className="text-[10px] font-mono text-stone-600 tabular-nums">B 18%</span>
        </div>
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full bg-stone-300 rounded-sm h-4" />
          <span className="text-[10px] font-mono text-stone-600 tabular-nums">C 7%</span>
        </div>
      </div>
      <div className="text-[11px] text-stone-500 text-center">
        价值占比与管理精力分配模型
      </div>
    </div>
  );
}

function SkuDiagram() {
  return (
    <div className="bg-white border border-stone-200 rounded-md p-3.5 space-y-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono">
        <span>SKU STRUCTURE</span>
        <span>3 SEGMENTS</span>
      </div>
      <div className="flex items-center justify-center gap-1.5 font-mono text-sm font-medium tracking-wide">
        <span className="px-2 py-1 bg-[#14532D]/10 text-[#14532D] rounded">DIG</span>
        <span className="text-stone-400">-</span>
        <span className="px-2 py-1 bg-stone-100 text-stone-800 rounded">A01</span>
        <span className="text-stone-400">-</span>
        <span className="px-2 py-1 bg-stone-100 text-stone-800 rounded tabular-nums">014</span>
      </div>
      <div className="grid grid-cols-3 text-center text-[10px] text-stone-500 pt-1">
        <span>大类前缀</span>
        <span>区位编码</span>
        <span>定长流水</span>
      </div>
    </div>
  );
}

function TableCompareDiagram() {
  return (
    <div className="bg-white border border-stone-200 rounded-md p-3 space-y-2">
      <div className="grid grid-cols-4 gap-1.5 text-[10px] font-medium text-stone-500 pb-1.5 border-b border-stone-100">
        <span>工具</span>
        <span>空间</span>
        <span>效期</span>
        <span>门槛</span>
      </div>
      {[
        ['HomeBox', '强', '弱', '中'],
        ['Grocy', '中', '强', '高'],
        ['多维表格', '强', '中', '低'],
      ].map((row) => (
        <div
          key={row[0]}
          className="grid grid-cols-4 gap-1.5 text-[11px] text-stone-700 items-center"
        >
          <span className="font-mono text-[10px] font-medium text-stone-900 truncate">
            {row[0]}
          </span>
          <span className="text-stone-600">{row[1]}</span>
          <span className="text-stone-600">{row[2]}</span>
          <span className="text-stone-600">{row[3]}</span>
        </div>
      ))}
    </div>
  );
}

function FifoDiagram() {
  return (
    <div className="flex items-center justify-between gap-2 bg-white border border-stone-200 rounded-md p-3">
      <div className="flex-1 text-center py-2 px-1.5 bg-stone-100 rounded text-[11px] font-mono text-stone-700">
        <div>批次 01</div>
        <div className="text-[10px] text-stone-500 mt-0.5">先入 · 先出</div>
      </div>
      <span className="text-stone-400 font-mono text-xs">→</span>
      <div className="flex-1 text-center py-2 px-1.5 bg-[#14532D]/10 rounded text-[11px] font-mono text-[#14532D]">
        <div>批次 02</div>
        <div className="text-[10px] text-[#14532D]/80 mt-0.5">待用顺位</div>
      </div>
    </div>
  );
}

function MedicineDiagram() {
  return (
    <div className="bg-white border border-stone-200 rounded-md p-3 space-y-2">
      <div className="flex items-center justify-between text-[10px] text-stone-500">
        <span>立式侧放 · 顶盖标注效期</span>
        <span className="font-mono">FIFO</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 h-14">
        {['26.12', '27.03', '27.08', '28.01'].map((exp, idx) => (
          <div
            key={exp}
            className={`rounded border flex flex-col items-center justify-center font-mono text-[10px] tabular-nums ${
              idx === 0
                ? 'bg-amber-50 border-amber-300 text-amber-900 font-medium'
                : 'bg-stone-50 border-stone-200 text-stone-600'
            }`}
          >
            <span>{exp}</span>
            <span className="text-[9px] opacity-75">{idx === 0 ? '优先' : '备存'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuditDiagram() {
  return (
    <div className="grid grid-cols-2 gap-2">
      {[
        ['Q1', '药箱与防潮柜'],
        ['Q2', '滤芯与工具箱'],
        ['Q3', '线材与电源库'],
        ['Q4', '证件与年总账'],
      ].map(([q, title]) => (
        <div
          key={q}
          className="bg-white border border-stone-200 rounded px-2.5 py-2 text-[11px]"
        >
          <div className="font-mono text-[10px] text-[#14532D] font-medium">{q}</div>
          <div className="text-stone-700 truncate mt-0.5">{title}</div>
        </div>
      ))}
    </div>
  );
}

function NotionSchemaDiagram() {
  return (
    <div className="bg-white border border-stone-200 rounded-md p-3 space-y-1.5">
      <div className="text-[10px] font-mono text-stone-400">7 CORE FIELDS</div>
      <div className="grid grid-cols-2 gap-1.5 text-[11px] text-stone-700">
        <div className="bg-stone-50 px-2 py-1 rounded border border-stone-100">01 编码</div>
        <div className="bg-stone-50 px-2 py-1 rounded border border-stone-100">02 名称规格</div>
        <div className="bg-stone-50 px-2 py-1 rounded border border-stone-100">03 存放位置</div>
        <div className="bg-[#14532D]/10 text-[#14532D] px-2 py-1 rounded border border-[#14532D]/20">
          04 警戒线 ROP
        </div>
      </div>
    </div>
  );
}
