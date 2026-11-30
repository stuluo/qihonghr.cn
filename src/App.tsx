import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Menu, X } from 'lucide-react';
import {
  ARTICLES,
  CATEGORIES,
  type Article,
  type CategoryKey,
} from './data/articles';
import { ArticleVisual } from './components/ArticleVisual';
import { Sidebar } from './components/Sidebar';
import { ArticleReader } from './components/ArticleReader';
import { InventoryToolkit, type ToolTab } from './components/InventoryToolkit';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [activeToolTab, setActiveToolTab] = useState<ToolTab>('rop');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchCategory =
        selectedCategory === 'all' || article.category === selectedCategory;
      const matchTag = !selectedTag || article.tags.includes(selectedTag);
      const matchSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchTag && matchSearch;
    });
  }, [selectedCategory, selectedTag, searchQuery]);

  const hasActiveFilter =
    selectedCategory !== 'all' || selectedTag !== null || searchQuery.trim() !== '';

  const leadArticle = useMemo(() => {
    if (hasActiveFilter) return null;
    return filteredArticles.find((a) => a.featured) || filteredArticles[0] || null;
  }, [filteredArticles, hasActiveFilter]);

  const listArticles = useMemo(() => {
    if (!leadArticle) return filteredArticles;
    return filteredArticles.filter((a) => a.id !== leadArticle.id);
  }, [filteredArticles, leadArticle]);

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.key === selectedCategory)?.label || '全部笔记';

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedTag(null);
    setSearchQuery('');
    setActiveArticle(null);
  };

  const handleSelectCategory = (cat: CategoryKey) => {
    setSelectedCategory(cat);
    setActiveArticle(null);
    setMobileMenuOpen(false);
    document.getElementById('notes-archive')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectTag = (tag: string | null) => {
    setSelectedTag(tag);
    setActiveArticle(null);
    document.getElementById('notes-archive')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (activeArticle) {
      setActiveArticle(null);
    }
  };

  const handleOpenArticle = (article: Article) => {
    setActiveArticle(article);
    document.getElementById('notes-archive')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenTool = (tab: ToolTab) => {
    setActiveToolTab(tab);
    setMobileMenuOpen(false);
    document.getElementById('inventory-tools')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentIndex = activeArticle
    ? ARTICLES.findIndex((a) => a.id === activeArticle.id)
    : -1;
  const prevArticle = currentIndex > 0 ? ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < ARTICLES.length - 1
      ? ARTICLES[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#1C1917]">
      {/* 顶部导航栏：严格遵循三区布局契约 */}
      <header className="sticky top-0 z-30 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* 区域 1：单行站点名称 */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleResetFilters();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-editorial text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded"
          >
            物序笔记
          </a>

          {/* 区域 2：4 个简洁单行导航链接 */}
          <nav
            aria-label="主导航"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
          >
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              className={`hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all' && !activeArticle ? 'text-stone-900' : ''
              }`}
            >
              全部笔记
            </button>
            <button
              type="button"
              onClick={() => handleSelectCategory('tools')}
              className={`hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'tools' ? 'text-stone-900' : ''
              }`}
            >
              工具心得
            </button>
            <button
              type="button"
              onClick={() => handleSelectCategory('practice')}
              className={`hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'practice' ? 'text-stone-900' : ''
              }`}
            >
              实践记录
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about-site')}
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              关于本站
            </button>
          </nav>

          {/* 区域 3：1 个主要操作按钮 + 移动端菜单开关 */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenTool('rop')}
              className="px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#114224] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
            >
              库存小工具
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 text-stone-700 hover:text-stone-900 border border-stone-200 rounded-md"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* 移动端折叠菜单 */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleSelectCategory(cat.key)}
                className="w-full text-left px-3 py-2 text-sm text-stone-700 hover:bg-stone-100 rounded-md"
              >
                {cat.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('about-site')}
              className="w-full text-left px-3 py-2 text-sm text-stone-700 hover:bg-stone-100 rounded-md"
            >
              关于本站
            </button>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 首屏导语与专题图区 */}
        <section className="border-b border-stone-200 bg-white">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-1">
                <div>
                  <p className="text-xs font-medium text-[#14532D] mb-3">
                    齐鸿的个人库存知识库 · qihonghr.cn
                  </p>
                  <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[40px] font-semibold text-stone-900 leading-[1.28] text-balance mb-5">
                    个人物品库存管理知识、工具心得与实践记录
                  </h1>
                  <p className="text-base text-stone-600 leading-[1.75] max-w-xl mb-8">
                    这里记录我把供应链与仓储管理方法拆解到日常生活的笔记——从 ABC 分类、安全库存计算、SKU 编码规范，到 HomeBox、Grocy、多维表格与热敏标签机的真实落地体验。希望物尽其序，减少找东西和重复购买的内耗。
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('notes-archive')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#114224] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>浏览全部笔记</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenTool('rop')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-stone-700 hover:text-[#14532D] border border-stone-200 hover:border-stone-300 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>使用库存计算小工具</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 min-h-[240px] rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
                  {!heroImgError ? (
                    <img
                      src="/src/assets/images/hero_inventory_desk_1796033240761.jpg"
                      alt="整理有序的个人物品归档架、热敏标签机与手写库存台账"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full lg:h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-sm text-stone-500">
                      个人工作室物料归档与热敏标签台账工作台
                    </div>
                  )}
                </div>
                <p className="text-xs text-stone-500 mt-2.5 font-editorial">
                  图 1 · 个人书房物料归档架、热敏标签机与纸质盘点台账
                </p>
              </div>
            </div>

            {/* 站点实况数据条（源自真实静态数据集） */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 mt-10 border-t border-stone-200">
              <div>
                <div className="text-2xl font-mono font-semibold text-stone-900 tabular-nums">
                  {ARTICLES.length}
                </div>
                <div className="text-xs text-stone-500 mt-1">篇整理完成的系统笔记</div>
              </div>
              <div>
                <div className="text-2xl font-mono font-semibold text-stone-900 tabular-nums">
                  {CATEGORIES.length - 1}
                </div>
                <div className="text-xs text-stone-500 mt-1">大知识分类体系</div>
              </div>
              <div>
                <div className="text-2xl font-mono font-semibold text-stone-900 tabular-nums">
                  4
                </div>
                <div className="text-xs text-stone-500 mt-1">款主流工具长期实测</div>
              </div>
              <div>
                <div className="text-2xl font-mono font-semibold text-stone-900 tabular-nums">
                  3
                </div>
                <div className="text-xs text-stone-500 mt-1">个纯前端实用计算器</div>
              </div>
            </div>
          </div>
        </section>

        {/* 主体双栏区：左侧文章阅读/列表 + 右侧搜索/分类/标签侧边栏 */}
        <section
          id="notes-archive"
          className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* 左侧主内容区 */}
            <div className="lg:col-span-8 space-y-8">
              {activeArticle ? (
                <ArticleReader
                  article={activeArticle}
                  prevArticle={prevArticle}
                  nextArticle={nextArticle}
                  onBack={() => setActiveArticle(null)}
                  onSelectArticle={handleOpenArticle}
                  onSelectTag={(tag) => handleSelectTag(tag)}
                />
              ) : (
                <>
                  {/* 筛选状态提示栏 */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-stone-600">
                      <h2 className="font-editorial text-xl font-semibold text-stone-900">
                        {activeCategoryLabel}
                      </h2>
                      <span aria-hidden="true" className="text-stone-300">
                        ·
                      </span>
                      <span className="text-xs font-mono tabular-nums text-stone-500">
                        共 {filteredArticles.length} 篇
                      </span>
                      {selectedTag && (
                        <>
                          <span aria-hidden="true" className="text-stone-300">
                            ·
                          </span>
                          <span className="text-xs text-[#14532D] font-medium">
                            标签：{selectedTag}
                          </span>
                        </>
                      )}
                      {searchQuery.trim() && (
                        <>
                          <span aria-hidden="true" className="text-stone-300">
                            ·
                          </span>
                          <span className="text-xs text-stone-600">
                            关键词：“{searchQuery.trim()}”
                          </span>
                        </>
                      )}
                    </div>

                    {hasActiveFilter && (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0"
                      >
                        重置全部筛选
                      </button>
                    )}
                  </div>

                  {/* 置顶推荐文章 */}
                  {leadArticle && (
                    <article
                      className="group bg-white border border-stone-200 rounded-lg overflow-hidden transition-colors hover:border-stone-300"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                        <div
                          className="md:col-span-5 p-4 md:p-5 flex flex-col justify-center cursor-pointer"
                          onClick={() => handleOpenArticle(leadArticle)}
                        >
                          <ArticleVisual
                            article={leadArticle}
                            aspectClass="aspect-[4/3]"
                          />
                        </div>
                        <div className="md:col-span-7 p-5 md:py-6 md:pr-6 md:pl-2 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-2">
                              <span className="font-medium text-[#14532D]">
                                {leadArticle.categoryLabel}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{leadArticle.date}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {leadArticle.readTime}
                              </span>
                            </div>

                            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-stone-900 leading-snug mb-2.5">
                              <button
                                type="button"
                                onClick={() => handleOpenArticle(leadArticle)}
                                className="text-left hover:text-[#14532D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded"
                              >
                                {leadArticle.title}
                              </button>
                            </h3>

                            <p className="text-sm text-stone-600 leading-relaxed line-clamp-3 mb-4">
                              {leadArticle.summary}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-100">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                              {leadArticle.tags.map((tag, i) => (
                                <span
                                  key={tag}
                                  className="inline-flex items-center gap-2"
                                >
                                  <button
                                    type="button"
                                    onClick={() => handleSelectTag(tag)}
                                    className="hover:text-[#14532D] transition-colors"
                                  >
                                    {tag}
                                  </button>
                                  {i < leadArticle.tags.length - 1 && (
                                    <span aria-hidden="true" className="text-stone-300">
                                      /
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOpenArticle(leadArticle)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0"
                            >
                              <span>阅读全文</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  )}

                  {/* 文章列表 */}
                  {listArticles.length > 0 ? (
                    <div className="space-y-5">
                      {listArticles.map((article) => (
                        <article
                          key={article.id}
                          className="group bg-white border border-stone-200 rounded-lg p-5 transition-colors hover:border-stone-300"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
                            <div
                              className="sm:col-span-4 cursor-pointer"
                              onClick={() => handleOpenArticle(article)}
                            >
                              <ArticleVisual
                                article={article}
                                aspectClass="aspect-[4/3]"
                              />
                            </div>

                            <div className="sm:col-span-8 flex flex-col justify-between">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-1.5">
                                  <span className="font-medium text-[#14532D]">
                                    {article.categoryLabel}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">{article.date}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {article.readTime}
                                  </span>
                                </div>

                                <h3 className="font-editorial text-lg sm:text-xl font-semibold text-stone-900 leading-snug mb-2">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenArticle(article)}
                                    className="text-left hover:text-[#14532D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded"
                                  >
                                    {article.title}
                                  </button>
                                </h3>

                                <p className="text-sm text-stone-600 leading-relaxed line-clamp-2 mb-3">
                                  {article.summary}
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-stone-100">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                                  {article.tags.map((tag, i) => (
                                    <span
                                      key={tag}
                                      className="inline-flex items-center gap-2"
                                    >
                                      <button
                                        type="button"
                                        onClick={() => handleSelectTag(tag)}
                                        className={`hover:text-[#14532D] transition-colors ${
                                          selectedTag === tag
                                            ? 'text-[#14532D] font-medium'
                                            : ''
                                        }`}
                                      >
                                        {tag}
                                      </button>
                                      {i < article.tags.length - 1 && (
                                        <span
                                          aria-hidden="true"
                                          className="text-stone-300"
                                        >
                                          /
                                        </span>
                                      )}
                                    </span>
                                  ))}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleOpenArticle(article)}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-stone-800 hover:text-[#14532D] whitespace-nowrap shrink-0"
                                >
                                  <span>查看笔记</span>
                                  <ArrowRight
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : !leadArticle ? (
                    <div className="bg-white border border-stone-200 rounded-lg p-12 text-center">
                      <p className="text-base font-medium text-stone-900 mb-2">
                        未找到匹配的笔记
                      </p>
                      <p className="text-sm text-stone-500 mb-5">
                        请尝试更换关键词，或清空当前的分类与标签筛选条件。
                      </p>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#114224] rounded-md transition-colors"
                      >
                        显示全部笔记
                      </button>
                    </div>
                  ) : null}
                </>
              )}
            </div>

            {/* 右侧边栏：搜索框 + 分类目录 + 标签筛选 + 工具入口 */}
            <div className="lg:col-span-4">
              <Sidebar
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
                selectedTag={selectedTag}
                onSelectTag={handleSelectTag}
                onOpenTool={handleOpenTool}
              />
            </div>
          </div>
        </section>

        {/* 个人库存实用小工具区 */}
        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <InventoryToolkit
            activeTab={activeToolTab}
            onTabChange={setActiveToolTab}
          />
        </section>

        {/* 关于本站 */}
        <section
          id="about-site"
          className="border-t border-stone-200 bg-white py-12"
        >
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4">
                <p className="text-xs font-medium text-[#14532D] mb-2">关于物序笔记</p>
                <h2 className="font-editorial text-2xl font-semibold text-stone-900 text-balance">
                  为什么搭建这样一个静态知识站？
                </h2>
              </div>
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-stone-600 leading-[1.8]">
                <p>
                  本站由齐鸿维护，构建为纯静态个人知识站，托管于 GitHub Pages 并绑定独立域名{' '}
                  <span className="font-mono text-stone-800">qihonghr.cn</span>
                  。最初只是为了把零散写在本地 Markdown 里的仓库理论笔记、家庭耗材台账模板和自部署软件踩坑过程系统化整理下来。
                </p>
                <p>
                  个人物品管理的核心从来不是追求复杂的 ERP 系统，而是用最低的录入摩擦，让常用物品随时可取、常备耗材不断档、低频备件不重复购买。欢迎把这里的编码思路或计算小工具直接应用到你的生活与工作室整理中。
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 底部版权与备案信息 */}
      <footer className="border-t border-stone-200 bg-[#F4F3EF] text-stone-600">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200/80">
            <div>
              <div className="font-editorial text-base font-semibold text-stone-900">
                物序笔记 · qihonghr.cn
              </div>
              <p className="text-xs text-stone-500 mt-1">
                个人物品库存管理知识整理、工具使用心得与实践记录
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-stone-600">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleSelectCategory(cat.key)}
                  className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  {cat.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleOpenTool('rop')}
                className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                实用小工具
              </button>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-500">
            <div>
              © 2026 齐鸿个人知识库（qihonghr.cn）· 版权所有
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-800 hover:underline underline-offset-4 transition-colors tabular-nums"
              >
                粤ICP备2026192983号
              </a>
              <span aria-hidden="true" className="text-stone-300">
                ·
              </span>
              <span>GitHub Pages 静态托管</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
