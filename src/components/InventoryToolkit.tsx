import { useMemo, useState } from 'react';
import {
  Calculator,
  Barcode,
  BarChart3,
  Copy,
  Check,
  Plus,
  Trash2,
  RotateCcw,
} from 'lucide-react';

export type ToolTab = 'rop' | 'sku' | 'abc';

interface InventoryToolkitProps {
  activeTab: ToolTab;
  onTabChange: (tab: ToolTab) => void;
}

export function InventoryToolkit({
  activeTab,
  onTabChange,
}: InventoryToolkitProps) {
  return (
    <section
      id="inventory-tools"
      className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8"
      aria-label="个人库存实用小工具"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200 mb-6">
        <div>
          <p className="text-xs font-medium text-[#14532D] mb-1.5">
            纯本地计算 · 无需登录
          </p>
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 text-balance">
            个人库存实用小工具箱
          </h2>
          <p className="text-sm text-stone-600 mt-1">
            把笔记中整理的公式与编码规范做成可交互测算工具，数据仅在当前浏览器运行。
          </p>
        </div>

        {/* 选项卡 */}
        <div
          className="inline-flex items-center gap-1 p-1 bg-[#FAFAF8] border border-stone-200 rounded-lg self-start md:self-auto"
          role="tablist"
          aria-label="库存小工具切换"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rop'}
            onClick={() => onTabChange('rop')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
              activeTab === 'rop'
                ? 'bg-[#14532D] text-white'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
            <span>补货点计算</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'sku'}
            onClick={() => onTabChange('sku')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
              activeTab === 'sku'
                ? 'bg-[#14532D] text-white'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Barcode className="w-3.5 h-3.5" aria-hidden="true" />
            <span>SKU 编码器</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'abc'}
            onClick={() => onTabChange('abc')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
              activeTab === 'abc'
                ? 'bg-[#14532D] text-white'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ABC 分类表</span>
          </button>
        </div>
      </div>

      {activeTab === 'rop' && <RopCalculator />}
      {activeTab === 'sku' && <SkuGenerator />}
      {activeTab === 'abc' && <AbcClassifier />}
    </section>
  );
}

/* 1. 安全库存与再订货点计算器 */
interface RopPreset {
  name: string;
  unit: string;
  dailyUsage: number;
  leadTime: number;
  bufferDays: number;
  cycleDays: number;
}

const ROP_PRESETS: RopPreset[] = [
  {
    name: '手冲咖啡豆',
    unit: '克',
    dailyUsage: 20,
    leadTime: 4,
    bufferDays: 3,
    cycleDays: 21,
  },
  {
    name: '热敏标签纸',
    unit: '张',
    dailyUsage: 8,
    leadTime: 3,
    bufferDays: 5,
    cycleDays: 60,
  },
  {
    name: '净水器 PP 棉滤芯',
    unit: '支',
    dailyUsage: 0.012,
    leadTime: 5,
    bufferDays: 15,
    cycleDays: 180,
  },
  {
    name: '无菌酒精棉片',
    unit: '片',
    dailyUsage: 2,
    leadTime: 3,
    bufferDays: 7,
    cycleDays: 45,
  },
];

function RopCalculator() {
  const [itemName, setItemName] = useState('手冲咖啡豆');
  const [unit, setUnit] = useState('克');
  const [dailyUsage, setDailyUsage] = useState('20');
  const [leadTime, setLeadTime] = useState('4');
  const [bufferDays, setBufferDays] = useState('3');
  const [cycleDays, setCycleDays] = useState('21');

  const applyPreset = (p: RopPreset) => {
    setItemName(p.name);
    setUnit(p.unit);
    setDailyUsage(String(p.dailyUsage));
    setLeadTime(String(p.leadTime));
    setBufferDays(String(p.bufferDays));
    setCycleDays(String(p.cycleDays));
  };

  const results = useMemo(() => {
    const d = Math.max(0, Number(dailyUsage) || 0);
    const l = Math.max(0, Number(leadTime) || 0);
    const b = Math.max(0, Number(bufferDays) || 0);
    const c = Math.max(1, Number(cycleDays) || 1);

    const leadConsumption = d * l;
    const safetyStock = Math.ceil(d * b);
    const rop = Math.ceil(leadConsumption + safetyStock);
    const orderQty = Math.max(1, Math.ceil(d * c));

    return {
      leadConsumption: Number(leadConsumption.toFixed(1)),
      safetyStock,
      rop,
      orderQty,
    };
  }, [dailyUsage, leadTime, bufferDays, cycleDays]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-stone-500">快速载入示例：</span>
        {ROP_PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => applyPreset(preset)}
            className="px-2.5 py-1.5 bg-[#FAFAF8] hover:bg-stone-100 border border-stone-200 rounded text-stone-700 transition-colors whitespace-nowrap shrink-0"
          >
            {preset.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 输入面板 */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs font-medium text-stone-700 mb-1.5">
              物品名称
            </span>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-stone-700 mb-1.5">
              计量单位
            </span>
            <input
              type="text"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder="克 / 支 / 张 / 瓶"
              className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-stone-700 mb-1.5">
              日均消耗量（{unit || '单位'}/天）
            </span>
            <input
              type="number"
              min="0"
              step="0.1"
              value={dailyUsage}
              onChange={(e) => setDailyUsage(e.target.value)}
              className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-stone-700 mb-1.5">
              采购/物流提前期（天）
            </span>
            <input
              type="number"
              min="0"
              step="1"
              value={leadTime}
              onChange={(e) => setLeadTime(e.target.value)}
              className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-stone-700 mb-1.5">
              波动缓冲天数（安全系数）
            </span>
            <input
              type="number"
              min="0"
              step="1"
              value={bufferDays}
              onChange={(e) => setBufferDays(e.target.value)}
              className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-medium text-stone-700 mb-1.5">
              期望补货周期（天）
            </span>
            <input
              type="number"
              min="1"
              step="1"
              value={cycleDays}
              onChange={(e) => setCycleDays(e.target.value)}
              className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
            />
          </label>
        </div>

        {/* 输出面板 */}
        <div className="lg:col-span-5 bg-[#FAFAF8] border border-stone-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-medium text-stone-500 mb-4">
              测算结果 · {itemName || '未命名物品'}
            </div>
            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-stone-200">
              <div>
                <div className="text-xs text-stone-500">再订货点（ROP）</div>
                <div className="text-2xl font-mono font-semibold text-[#14532D] tabular-nums mt-1">
                  {results.rop}{' '}
                  <span className="text-xs font-sans font-normal text-stone-600">
                    {unit}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-xs text-stone-500">安全库存底线</div>
                <div className="text-2xl font-mono font-semibold text-stone-900 tabular-nums mt-1">
                  {results.safetyStock}{' '}
                  <span className="text-xs font-sans font-normal text-stone-600">
                    {unit}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 space-y-2 text-sm text-stone-700">
              <div className="flex justify-between">
                <span className="text-stone-500">在途等待期消耗</span>
                <span className="font-mono tabular-nums">
                  {results.leadConsumption} {unit}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">建议单次采购量</span>
                <span className="font-mono font-medium text-stone-900 tabular-nums">
                  {results.orderQty} {unit}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-5 pt-4 border-t border-stone-200 text-xs text-stone-600 leading-relaxed">
            执行建议：当「{itemName || '该物品'}」剩余量降至{' '}
            <strong className="text-stone-900 font-mono tabular-nums">
              {results.rop} {unit}
            </strong>{' '}
            时下单补货{' '}
            <strong className="text-stone-900 font-mono tabular-nums">
              {results.orderQty} {unit}
            </strong>
            ，收货前可保持不断档且不积压。
          </p>
        </div>
      </div>
    </div>
  );
}

/* 2. 个人 SKU 编码与标签生成器 */
const SKU_CATEGORIES = [
  { code: 'DIG', label: 'DIG · 数码与线材配件' },
  { code: 'HDW', label: 'HDW · 五金与电子元件' },
  { code: 'HOM', label: 'HOM · 居家日用耗材' },
  { code: 'MED', label: 'MED · 医药与应急物资' },
  { code: 'DOC', label: 'DOC · 证件与纸质档案' },
];

const SKU_LOCATIONS = [
  { code: 'A01', label: 'A01 · 书房一号置物架' },
  { code: 'A02', label: 'A02 · 书房抽屉整理盒' },
  { code: 'B01', label: 'B01 · 客厅常备储物柜' },
  { code: 'C02', label: 'C02 · 阳台工具五金柜' },
  { code: 'M01', label: 'M01 · 家庭医药收纳箱' },
];

function SkuGenerator() {
  const [catCode, setCatCode] = useState('DIG');
  const [locCode, setLocCode] = useState('A01');
  const [serial, setSerial] = useState('14');
  const [itemTitle, setItemTitle] = useState('绿联 100W Type-C 编织线');
  const [specNote, setSpecNote] = useState('2米 / 黑色 / 书房线材盒');
  const [copied, setCopied] = useState(false);

  const paddedSerial = useMemo(() => {
    const n = Math.max(1, Math.min(999, parseInt(serial, 10) || 1));
    return String(n).padStart(3, '0');
  }, [serial]);

  const skuCode = `${catCode}-${locCode}-${paddedSerial}`;

  // Deterministic pseudo-barcode widths from SKU string
  const barPattern = useMemo(() => {
    const bars: number[] = [];
    for (let i = 0; i < skuCode.length; i++) {
      const charCode = skuCode.charCodeAt(i);
      bars.push((charCode % 3) + 1);
      bars.push(((charCode >> 1) % 2) + 1);
      bars.push(((charCode >> 2) % 3) + 1);
    }
    return bars;
  }, [skuCode]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${skuCode} | ${itemTitle}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-medium text-stone-700 mb-1.5">
            大类前缀（3位）
          </span>
          <select
            value={catCode}
            onChange={(e) => setCatCode(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
          >
            {SKU_CATEGORIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-xs font-medium text-stone-700 mb-1.5">
            库位编码（3位）
          </span>
          <select
            value={locCode}
            onChange={(e) => setLocCode(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
          >
            {SKU_LOCATIONS.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-xs font-medium text-stone-700 mb-1.5">
            顺序流水号（1 - 999）
          </span>
          <input
            type="number"
            min="1"
            max="999"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
          />
        </label>

        <label className="block">
          <span className="block text-xs font-medium text-stone-700 mb-1.5">
            物品名称
          </span>
          <input
            type="text"
            value={itemTitle}
            onChange={(e) => setItemTitle(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="block text-xs font-medium text-stone-700 mb-1.5">
            标签辅助备注（规格 / 位置提示）
          </span>
          <input
            type="text"
            value={specNote}
            onChange={(e) => setSpecNote(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-stone-200 rounded-md focus:outline-none focus:border-[#14532D] focus:bg-white"
          />
        </label>
      </div>

      {/* 热敏标签预览 */}
      <div className="lg:col-span-5 bg-[#FAFAF8] border border-stone-200 rounded-lg p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-stone-500">
              40×30mm 热敏标签排版预览
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#14532D] bg-white border border-stone-200 hover:border-[#14532D] rounded transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>已复制</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>复制编码</span>
                </>
              )}
            </button>
          </div>

          {/* 模拟实体贴纸 */}
          <div className="bg-white border border-stone-300 rounded-md p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="flex items-baseline justify-between border-b border-stone-200 pb-2 mb-2.5">
              <span className="font-mono text-lg font-semibold tracking-wider text-stone-900 tabular-nums">
                {skuCode}
              </span>
              <span className="text-[11px] font-mono text-stone-500">
                qihonghr.cn
              </span>
            </div>
            <div className="text-sm font-medium text-stone-900 truncate">
              {itemTitle || '未命名物品'}
            </div>
            <div className="text-xs text-stone-500 truncate mt-0.5 mb-3">
              {specNote || '无辅助备注'}
            </div>

            {/* 矢量条码示意图 */}
            <svg
              viewBox="0 0 180 28"
              className="w-full h-7 text-stone-900"
              aria-label={`编码 ${skuCode} 条码预览`}
            >
              {(() => {
                let x = 2;
                return barPattern.map((w, idx) => {
                  const isBar = idx % 2 === 0;
                  const width = w * 2.1;
                  const rect = isBar ? (
                    <rect
                      key={idx}
                      x={x}
                      y={0}
                      width={width}
                      height={26}
                      fill="currentColor"
                    />
                  ) : null;
                  x += width + 1.4;
                  return rect;
                });
              })()}
            </svg>
          </div>
        </div>

        <p className="mt-4 text-xs text-stone-500 leading-relaxed">
          提示：将热敏标签贴在透明整理盒正面左上角同一高度，检索效率最高。
        </p>
      </div>
    </div>
  );
}

/* 3. ABC 价值分类测算表 */
interface AbcItem {
  id: string;
  name: string;
  unitPrice: number;
  annualQty: number;
}

const INITIAL_ABC_ITEMS: AbcItem[] = [
  { id: '1', name: 'NAS 备份机械硬盘 (8TB)', unitPrice: 1180, annualQty: 1 },
  { id: '2', name: '手冲精品咖啡豆 (250g/袋)', unitPrice: 88, annualQty: 18 },
  { id: '3', name: '净水器复合滤芯套装', unitPrice: 320, annualQty: 2 },
  { id: '4', name: '100W Type-C 编织快充线', unitPrice: 45, annualQty: 4 },
  { id: '5', name: '热敏打印纸卷 (500张/卷)', unitPrice: 18, annualQty: 4 },
  { id: '6', name: 'M3 不锈钢内六角螺丝 (100颗)', unitPrice: 12, annualQty: 2 },
];

function AbcClassifier() {
  const [items, setItems] = useState<AbcItem[]>(INITIAL_ABC_ITEMS);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newQty, setNewQty] = useState('');

  const computed = useMemo(() => {
    const withSpend = items
      .map((item) => ({
        ...item,
        annualSpend: item.unitPrice * item.annualQty,
      }))
      .sort((a, b) => b.annualSpend - a.annualSpend);

    const totalSpend = withSpend.reduce((acc, cur) => acc + cur.annualSpend, 0);
    let running = 0;

    return {
      totalSpend,
      rows: withSpend.map((row) => {
        running += row.annualSpend;
        const share = totalSpend > 0 ? (row.annualSpend / totalSpend) * 100 : 0;
        const cumShare = totalSpend > 0 ? (running / totalSpend) * 100 : 0;

        let grade: 'A' | 'B' | 'C' = 'C';
        let strategy = '只管容器位置，粗放补货';
        if (cumShare <= 75 || (withSpend[0]?.id === row.id && share > 0)) {
          grade = 'A';
          strategy = '重点单品建档，每季核验状态';
        } else if (cumShare <= 92) {
          grade = 'B';
          strategy = '设定安全库存线，按月/双箱补货';
        }

        return {
          ...row,
          share,
          cumShare,
          grade,
          strategy,
        };
      }),
    };
  }, [items]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(newPrice);
    const qty = parseFloat(newQty);
    if (!newName.trim() || isNaN(price) || isNaN(qty) || price < 0 || qty < 0) {
      return;
    }
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: newName.trim(),
        unitPrice: price,
        annualQty: qty,
      },
    ]);
    setNewName('');
    setNewPrice('');
    setNewQty('');
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setItems(INITIAL_ABC_ITEMS);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-stone-600">
          当前清单年度总消耗：
          <strong className="font-mono text-stone-900 tabular-nums ml-1">
            ¥{computed.totalSpend.toFixed(0)}
          </strong>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 bg-[#FAFAF8] hover:bg-stone-100 border border-stone-200 rounded transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>恢复示例数据</span>
        </button>
      </div>

      {/* 添加新条目表单 */}
      <form
        onSubmit={handleAdd}
        className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 bg-[#FAFAF8] p-3.5 border border-stone-200 rounded-lg"
      >
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="新增物品名称（如：打印墨盒）"
          aria-label="新增物品名称"
          className="sm:col-span-5 h-9 px-3 text-sm bg-white border border-stone-200 rounded focus:outline-none focus:border-[#14532D]"
        />
        <input
          type="number"
          min="0"
          step="0.1"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
          placeholder="单价（元）"
          aria-label="单价"
          className="sm:col-span-2 h-9 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded focus:outline-none focus:border-[#14532D]"
        />
        <input
          type="number"
          min="0"
          step="1"
          value={newQty}
          onChange={(e) => setNewQty(e.target.value)}
          placeholder="年用量"
          aria-label="年用量"
          className="sm:col-span-2 h-9 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded focus:outline-none focus:border-[#14532D]"
        />
        <button
          type="submit"
          className="sm:col-span-3 h-9 inline-flex items-center justify-center gap-1.5 px-4 text-xs font-medium text-white bg-[#14532D] hover:bg-[#114224] rounded transition-colors whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>加入测算</span>
        </button>
      </form>

      {/* 结果表格 */}
      <div className="overflow-x-auto border border-stone-200 rounded-lg">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#FAFAF8] border-b border-stone-200 text-xs text-stone-600">
              <th className="py-2.5 px-3 font-medium">物品名称</th>
              <th className="py-2.5 px-3 font-medium text-right">单价</th>
              <th className="py-2.5 px-3 font-medium text-right">年用量</th>
              <th className="py-2.5 px-3 font-medium text-right">年消耗额</th>
              <th className="py-2.5 px-3 font-medium text-right">累计占比</th>
              <th className="py-2.5 px-3 font-medium">分类级别</th>
              <th className="py-2.5 px-3 font-medium">建议策略</th>
              <th className="py-2.5 px-3 font-medium text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {computed.rows.map((row) => (
              <tr key={row.id} className="hover:bg-stone-50/70">
                <td className="py-2.5 px-3 font-medium text-stone-900">
                  {row.name}
                </td>
                <td className="py-2.5 px-3 text-right font-mono tabular-nums text-stone-600">
                  ¥{row.unitPrice}
                </td>
                <td className="py-2.5 px-3 text-right font-mono tabular-nums text-stone-600">
                  {row.annualQty}
                </td>
                <td className="py-2.5 px-3 text-right font-mono tabular-nums font-medium text-stone-900">
                  ¥{row.annualSpend.toFixed(0)}
                </td>
                <td className="py-2.5 px-3 text-right font-mono tabular-nums text-stone-600">
                  {row.cumShare.toFixed(1)}%
                </td>
                <td className="py-2.5 px-3 whitespace-nowrap">
                  <span
                    className={`text-xs font-medium ${
                      row.grade === 'A'
                        ? 'text-[#14532D]'
                        : row.grade === 'B'
                        ? 'text-[#1E3A5F]'
                        : 'text-stone-500'
                    }`}
                  >
                    {row.grade} 类重点度
                  </span>
                </td>
                <td className="py-2.5 px-3 text-xs text-stone-600">
                  {row.strategy}
                </td>
                <td className="py-2.5 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(row.id)}
                    aria-label={`删除 ${row.name}`}
                    className="p-1 text-stone-400 hover:text-red-700 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
            {computed.rows.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="py-8 text-center text-sm text-stone-500"
                >
                  暂无测算条目，请上方添加物品或点击“恢复示例数据”。
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
