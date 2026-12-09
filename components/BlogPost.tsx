import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Language } from "../utils/translations";
import { getBlogPostBySlug, BlogBlock, blogPosts } from "../utils/blogData";
import { ArrowLeft, Clock, Calendar, Send, ListChecks } from "lucide-react";
import { trackLead } from "../utils/analytics";
import { Contact } from "./Contact";
import { Breadcrumbs } from "./Breadcrumbs";

interface BlogPostProps {
  language: Language;
  onNavigate?: (page: string) => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ language, onNavigate }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = getBlogPostBySlug(slug || "", language);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-cream pt-32 pb-20 px-6 flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-brand-dark mb-6">
          {language === "en" ? "Post not found" : "Статья не найдена"}
        </h1>
        <a
          href={language === "ru" ? "/ru/blog" : "/blog"}
          onClick={(e) => {
            e.preventDefault();
            navigate(language === "ru" ? "/ru/blog" : "/blog");
          }}
          className="bg-brand-blue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors inline-block"
        >
          {language === "en" ? "Back to Blog" : "Вернуться в блог"}
        </a>
      </div>
    );
  }

  const renderBlock = (block: BlogBlock, index: number) => {
    switch (block.type) {
      case "paragraph":
        return (
          <p
            key={index}
            className="text-base md:text-lg text-gray-700 leading-relaxed mb-6"
            dangerouslySetInnerHTML={{ __html: block.content as string }}
          ></p>
        );
      case "h2":
        return (
          <h2
            key={index}
            className="text-3xl md:text-4xl font-extrabold text-brand-dark mt-12 mb-6 tracking-tight leading-tight"
          >
            {block.content}
          </h2>
        );
      case "h3":
        return (
          <h3
            key={index}
            className="text-2xl font-bold text-brand-dark mt-8 mb-4 tracking-tight leading-tight"
          >
            {block.content}
          </h3>
        );
      case "list":
        if (Array.isArray(block.content)) {
          return (
            <ul
              key={index}
              className="list-disc pl-6 text-base md:text-lg text-gray-700 leading-relaxed mb-6 space-y-2.5"
            >
              {block.content.map((item, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          );
        }
        return null;
      case "cta":
        return (
          <div
            key={index}
            className="bg-blue-50 border border-blue-100 rounded-2xl p-6 my-8 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex-1">
              <p className="text-xl font-bold text-brand-dark mb-2">
                {block.content}
              </p>
              {block.alt && (
                <p className="text-gray-600 text-base">{block.alt}</p>
              )}
            </div>
            {block.url && (
              <a
                href={block.url}
                target={block.url.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                onClick={() => {
                  if (block.url?.includes("wa.me"))
                    trackLead("whatsapp", "blog_inline_cta", "click");
                }}
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md flex-shrink-0"
              >
                {block.linkText || "Contact Us"}
              </a>
            )}
          </div>
        );
      case "table":
        return (
          <div key={index} className="overflow-x-auto w-full my-8 pb-4">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr>
                  {block.tableHeaders?.map((header, i) => (
                    <th
                      key={i}
                      className="pb-4 font-normal text-gray-500 border-b border-gray-200 text-sm md:text-base"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.tableRows?.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-200 last:border-0"
                  >
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="py-5 pr-4 align-top text-gray-800 text-base md:text-lg font-medium"
                        dangerouslySetInnerHTML={{ __html: cell }}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "image":
        return (
          <figure key={index} className="my-10">
            <img
              src={block.url}
              alt={block.alt || ""}
              className="w-full rounded-[20px] shadow-md"
              loading="lazy"
            />
            {block.alt && (
              <figcaption className="text-center text-gray-500 text-sm mt-3">
                {block.alt}
              </figcaption>
            )}
          </figure>
        );
      case "youtube":
        return (
          <div
            key={index}
            className="my-10 aspect-video w-full rounded-[20px] overflow-hidden shadow-lg"
          >
            <iframe
              width="100%"
              height="100%"
              src={block.url}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        );
      default:
        return null;
    }
  };

  const handleArticleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const anchor = (e.target as HTMLElement | null)?.closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || !href.startsWith("/") || href.startsWith("//")) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <div className="min-h-screen bg-cream pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Breadcrumbs */}
        <Breadcrumbs
          language={language}
          onNavigate={onNavigate}
          items={[
            { label: language === "ru" ? "Блог" : "Blog", path: "blog" },
            { label: post.title },
          ]}
          className="mb-6"
        />

        {/* Article Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 font-medium">
            <span className="bg-brand-blue/10 text-brand-blue px-4 py-1 rounded-full uppercase tracking-wider text-xs">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={16} /> {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={16} /> {post.readTime}{" "}
              {language === "en" ? "min read" : "мин чтения"}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-brand-dark mb-8 tracking-tight">
            {post.title}
          </h1>
          <img
            src={post.imageUrl}
            alt={post.title}
            fetchPriority="high"
            className="w-full aspect-[21/9] object-cover rounded-[30px] shadow-xl"
          />
        </header>

        {/* TL;DR Summary Card */}
        {post.tldr && post.tldr.length > 0 && (
          <aside
            aria-label={language === "en" ? "Key takeaways" : "Коротко о главном"}
            onClick={handleArticleClick}
            className="mb-10 bg-white border border-brand-blue/20 border-l-4 border-l-brand-blue rounded-[24px] p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
                <ListChecks size={18} />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-brand-dark uppercase tracking-wide">
                {language === "en" ? "TL;DR — Key Takeaways" : "Коротко о главном"}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm sm:text-base text-gray-700 leading-relaxed">
              {post.tldr.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span dangerouslySetInnerHTML={{ __html: point }} />
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Article Content */}
        <article
          onClick={handleArticleClick}
          className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-brand-blue prose-strong:text-brand-dark prose-strong:font-bold"
        >
          {post.content.map((block, index) => renderBlock(block, index))}
        </article>

        {/* SEO Enhancement: Tags & Keywords */}
        <div className="mt-12 flex flex-wrap gap-2">
          {language === "en" ? (
            <>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">Shipping from China</span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">Freight Forwarding</span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">DDP Delivery</span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">Logistics Provider</span>
            </>
          ) : (
            <>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">Доставка из Китая</span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">Карго доставка</span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">Выкуп товаров</span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">DDP Логистика</span>
            </>
          )}
        </div>

        {/* SEO Enhancement: Author/Company Bio */}
        <div className="mt-8 mb-4 bg-white p-8 rounded-[20px] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-center md:items-start">
          <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-brand-blue font-bold text-xl">HB</span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-dark mb-2">
              {language === "en" ? "About HappyBox Logistics" : "О компании HappyBox Logistics"}
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              {language === "en" 
                ? "HappyBox is your trusted logistics partner for shipping goods from China to the UAE, USA, Europe, and worldwide. We specialize in DDP (Delivery Duty Paid) freight forwarding, parcel consolidation from Taobao, 1688, and Pinduoduo, and professional quality inspection. Maximize your business margins with our reliable air and sea cargo solutions."
                : "HappyBox — ваш надежный логистический партнер по доставке грузов из Китая в ОАЭ, страны СНГ, Европу и США. Мы специализируемся на DDP доставке (под ключ), бесплатной консолидации посылок с Taobao, 1688 и Pinduoduo, а также профессиональной проверке качества на складе в Гуанчжоу и Шэньчжэне."}
            </p>
          </div>
        </div>

        {/* CTA Block */}
        <div className="mt-12 -mx-6">
          <Contact language={language} currentPage="blogPost" />
        </div>

        {/* Related Posts (Deterministic Circular Rotation) */}
        {(() => {
          const langPosts = blogPosts.filter((p) => p.language === language);
          const currentIndex = langPosts.findIndex((p) => p.slug === post.slug);
          const takeCount = Math.min(2, Math.max(0, langPosts.length - 1));
          const relatedPosts =
            currentIndex === -1
              ? langPosts.slice(0, 2)
              : Array.from(
                  { length: takeCount },
                  (_, offset) =>
                    langPosts[(currentIndex + 1 + offset) % langPosts.length]
                );

          if (relatedPosts.length === 0) return null;

          return (
            <div className="mt-20 border-t border-gray-200 pt-16">
              <h2 className="text-2xl font-extrabold text-brand-dark mb-8">
                {language === "en" ? "Read Also" : "Читайте также"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPosts.map((related) => {
                  const relatedUrl = (language === "ru" ? "/ru/blog/" : "/blog/") + related.slug;
                  return (
                    <a
                      key={related.id}
                      href={relatedUrl}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                        e.preventDefault();
                        navigate(relatedUrl);
                      }}
                      className="bg-white rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer group flex flex-col h-full border border-gray-100"
                    >
                      <div className="overflow-hidden aspect-video relative">
                        <img
                          src={related.imageUrl}
                          alt={related.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-brand-yellow text-brand-dark px-3 py-1 rounded-full text-xs font-bold shadow-md">
                            {related.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-brand-dark group-hover:text-brand-blue transition-colors mb-3 leading-tight line-clamp-2">
                          {related.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                          {related.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-400 font-medium mt-auto pt-4 border-t border-gray-50">
                          <div className="flex flex-col gap-1">
                            <span className="flex items-center gap-1">
                              <Calendar size={12} /> {related.date}
                            </span>
                          </div>
                          <span className="flex items-center gap-1">
                            <Clock size={12} /> {related.readTime}{" "}
                            {language === "en" ? "min" : "мин"}
                          </span>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};
