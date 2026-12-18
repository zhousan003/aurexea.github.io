import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import type { Locale } from "@/lib/site-data";
import type { ProductCard as ProductCardType } from "@/lib/site-data";
import type { PublicCategory, PublicPlatformCounts } from "@/lib/db-data";

export function HomePage({
  locale,
  products,
  categories,
  platformCounts,
}: {
  locale: Locale;
  products: ProductCardType[];
  categories: PublicCategory[];
  platformCounts: PublicPlatformCounts;
}) {
  const zh = locale === "zh";
  const featured = products[0];

  return (
    <>
      <div className="store-hero">
        <div className="hero-panel">
          <p className="eyebrow">{zh ? "免费智能交易工具" : "Free smart trading tools"}</p>
          <h1>{zh ? "共建共享的免费 EA 库" : "A Free EA Library Built by the Community"}</h1>
          <p>
            {zh
              ? "在曜汇 EA，你可以免费下载 MT4 和 MT5 的 EA 与 SetFiles 参数文件。欢迎把你开发的 EA 或有权分享的参数文件投稿给我们，让更多交易者可以下载、测试和交流。"
              : "Download free Expert Advisors and SetFiles for MT4 and MT5. Share an EA you built or a SetFile you have permission to distribute so fellow traders can try it and share feedback."}
          </p>
          <p>
            {zh ? "EA 投稿邮箱：" : "EA submissions: "}
            <a href="mailto:hello@aurexea.cc"><strong>hello@aurexea.cc</strong></a>
          </p>
        </div>
        <div className="hero-feature">
          <span className="sale-badge">{zh ? "最新发布" : "New Release"}</span>
          <h2>{featured ? (zh ? featured.titleZh : featured.titleEn) : zh ? "黄金量化剥头皮 EA MT5" : "Gold Quant Scalper MT5"}</h2>
          <p>
            {featured ? (zh ? featured.excerptZh : featured.excerptEn) : zh
              ? "适用于 XAUUSD 的短线量化模型，包含 EA 文件、SetFiles 和安装说明。"
              : "An XAUUSD short-term quant model with EA files, SetFiles and setup notes."}
          </p>
          <Link className="primary-button" href={`/${locale}/products/${featured?.slug || "gold-quant-scalper-mt5"}`}>
            {zh ? "查看详情" : "View Details"}
          </Link>
        </div>
      </div>

      <div className="shop-layout">
        <aside className="shop-sidebar">
          <div className="search-box">
            <input
              type="search"
              placeholder={zh ? "搜索 EA、品种或策略" : "Search EA, symbol or strategy"}
              aria-label={zh ? "搜索产品" : "Search products"}
            />
            <button type="button">{zh ? "搜索" : "Search"}</button>
          </div>
          <section className="side-section">
            <h2>{zh ? "热门分类" : "Popular Categories"}</h2>
            <Link href={`/${locale}/mt4ea`}>MT4EA <span>{platformCounts.mt4}</span></Link>
            <Link href={`/${locale}/mt5ea`}>MT5EA <span>{platformCounts.mt5}</span></Link>
            {categories.slice(0, 2).map((category) => (
              <Link key={category.id} href={`/${locale}/popular`}>
                {zh ? category.nameZh : category.nameEn} <span>{category.productCount}</span>
              </Link>
            ))}
          </section>
          <section className="risk-note">
            <strong>{zh ? "风险提示" : "Risk Notice"}</strong>
            <p>
              {zh
                ? "EA 仅为自动化交易工具，历史表现不代表未来结果。实盘前请先在模拟账户测试参数、点差和滑点。"
                : "EAs are automation tools. Past performance does not guarantee future results. Test on demo first."}
            </p>
            <Link href={`/${locale}/about`}>{zh ? "关于曜汇EA" : "About AurexEA"}</Link>
          </section>
        </aside>

        <section className="shop-main">
          <div className="section-bar">
            <div>
              <p className="eyebrow">{zh ? "最新产品" : "Latest Products"}</p>
              <h2>{zh ? "最新发布" : "Newest Releases"}</h2>
            </div>
            <Link className="text-button" href={`/${locale}/popular`}>
              {zh ? "更多产品" : "More Products"}
            </Link>
          </div>
          <div className="product-grid shop-products">
            {products.map((product) => (
              <ProductCard key={product.slug} locale={locale} product={product} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
