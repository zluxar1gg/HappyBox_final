import React, { useEffect } from 'react';
import { Header } from './Header';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { SeoBlock } from './SeoBlock';
import { Language } from '../utils/translations';
import { FloatingContact } from './FloatingContact';
import { P1688AdvancedGuide } from './P1688AdvancedGuide';
import { Breadcrumbs } from './Breadcrumbs';
import { MarketplaceDestinations } from './MarketplaceDestinations';
import { Search, CreditCard, ClipboardCheck, Package, Send, ShieldCheck, Percent, AlertTriangle, BadgeCheck, Factory, ShieldAlert } from 'lucide-react';

interface P1688PageProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

export const P1688Page: React.FC<P1688PageProps> = ({ language, setLanguage, onBack, onNavigate }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const renderLink = (target: string, label: string) => {
        const prefix = language === 'ru' ? '/ru' : '';
        const cleanTarget = target.replace(/^\/+/, '');
        const href = `${prefix}/${cleanTarget}`;
        return (
            <a
                href={href}
                onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    if (onNavigate) {
                        e.preventDefault();
                        onNavigate(cleanTarget);
                    }
                }}
                className="text-brand-blue underline underline-offset-4 decoration-brand-blue/40 hover:decoration-brand-blue font-semibold transition-colors"
            >
                {label}
            </a>
        );
    };

    const content = {
        en: {
            badge: "Sourcing & Purchasing",
            titlePrefix: "1688 Sourcing Agent:",
            titleHighlight: "Direct Wholesale Prices Without Markups",
            subtitle: <>Access true factory prices. We source, negotiate, purchase, and consolidate wholesale orders from 1688.com directly at our Shenzhen and Guangzhou warehouses, with no Chinese bank account, no language barrier, and no middleman markup.</>,
            whyTitle: "1688 vs Alibaba: Which Platform is Better for Sourcing?",
            whyText1: "Most international buyers default to Alibaba. That's exactly why Alibaba prices are higher: the platform is built for export, with margins baked in at every level. 1688.com is China's domestic wholesale marketplace where the same factories sell to Chinese businesses at local prices.",
            whyText2: "The difference is significant. The same item is often 20-40% cheaper on 1688 (for example, $8 on Alibaba vs $3-5 on 1688). The catch: the platform is entirely in Chinese, sellers only accept Chinese payment methods (Alipay, domestic bank transfer), and most only ship within Mainland China.",
            whyText3: "HappyBox bridges that gap. As your 1688 sourcing agent, we handle supplier checks, Chinese negotiation, local RMB payment, QC inspection, and consolidation in Shenzhen and Guangzhou before international shipping.",
            factsTitle: "1688 in Numbers: How to Spot Real Factories and Avoid Costly Traps",
            factsSubtitle: "Key facts most first-time overseas buyers miss when switching from Alibaba to 1688.com.",
            stats: [
                { value: "~1.07M", label: "Active merchants", note: "Over 1M paying corporate members" },
                { value: "600,000+", label: "Registered factories", note: "Roughly 10% of all factories in China and 1/3 of large-scale manufacturers" },
                { value: "20-40%", label: "Typical price gap", note: "Lower domestic pricing compared with matching Alibaba listings" }
            ],
            badgesTitle: "3 Supplier Badges on 1688 (Don't Confuse Them)",
            badges: [
                {
                    icon: BadgeCheck,
                    zh: "诚信通",
                    name: "Chengxin Tong (Basic)",
                    desc: "Paid entry membership that confirms a registered Chinese business license only. It does not prove the seller is a factory; many are small trading offices.",
                    tone: "border-gray-200 bg-gray-50 text-gray-700"
                },
                {
                    icon: ShieldCheck,
                    zh: "实力商家",
                    name: "Power Merchant",
                    desc: "Higher vetting tier checking annual turnover, warehouse stock, fulfillment speed, and repeat buyer metrics.",
                    tone: "border-brand-blue/25 bg-brand-light/40 text-brand-dark"
                },
                {
                    icon: Factory,
                    zh: "超级工厂",
                    name: "Super Factory",
                    desc: "Top tier with on-site third-party audits (such as SGS) covering machinery, production capacity, and revenue. Best fit for OEM/ODM and bulk orders.",
                    tone: "border-brand-yellow/60 bg-brand-yellow/15 text-brand-dark"
                }
            ],
            trapsTitle: "3 Real Risks When Buying Overseas Without a Local Agent",
            traps: [
                {
                    icon: AlertTriangle,
                    title: "The ¥1 SKU Bait-and-Switch",
                    desc: "A listing headline shows ¥1, but that price only applies to a tiny accessory or spare part. Selecting the actual product SKU can cost 4x more."
                },
                {
                    icon: ShieldAlert,
                    title: "Golden Sample vs. Mass Batch",
                    desc: "A sample can arrive in thick fabric or clean plastic while bulk production drops to cheaper materials. Physical inspection in China before dispatch is the only practical safeguard."
                },
                {
                    icon: ShieldCheck,
                    title: "No International Buyer Protection",
                    desc: "Unlike Alibaba Trade Assurance, 1688 disputes operate strictly in Chinese under domestic law for local entities. Overseas buyers without an agent have no escrow safety net."
                }
            ],
            processTitle: "How It Works: 5 Steps from Factory Sourcing to Final Delivery",
            process: [
                {
                    icon: Search,
                    title: "Sourcing",
                    desc: "Send us links, photos, or a product description. We find the right factory, verify real stock availability, and confirm actual dimensions and weight before you pay.",
                },
                {
                    icon: CreditCard,
                    title: "Purchasing",
                    desc: "We pay suppliers using our local corporate accounts and Alipay. You transfer funds to us — no Chinese bank account or payment platform needed.",
                },
                {
                    icon: ClipboardCheck,
                    title: "Quality Inspection",
                    desc: <>Goods arrive at our Shenzhen and Guangzhou warehouses. We {renderLink('inspection', 'inspect for defects')}, verify quantities against your order, and send you photos before anything is packed for shipping.</>,
                },
                {
                    icon: Package,
                    title: "Storage & Consolidation",
                    desc: <>1688 suppliers ship fast but separately. We {renderLink('warehousing', 'hold all your orders at our warehouse for up to 30 days at no cost')}, then consolidate everything into one shipment — regardless of how many suppliers you ordered from.</>,
                },
                {
                    icon: Send,
                    title: "International Shipping",
                    desc: "Once consolidated and inspected, your cargo ships on DDP terms to your destination. See our shipping pages for rates and transit times by country.",
                }
            ],
            fearsTitle: "Addressing Common Risks and FAQs for 1688 Sourcing",
            fearsList: [
                { q: "What if the supplier ships defective goods?", a: "We inspect everything at our Shenzhen and Guangzhou warehouses before it goes international. Photos and videos sent to you for confirmation. Defective items go back to the factory — not across an ocean." },
                { q: "What if I don't know which supplier to choose?", a: "Send us a photo or description. Our team finds verified suppliers, compares prices across multiple factories, and recommends the most reliable option. Full hands-off sourcing available." },
                { q: "What if the stock listed isn't actually available?", a: "Stock numbers on 1688 are frequently inaccurate. We verify real availability with the supplier before you pay — not after." },
                { q: "What if I need to combine 1688 orders with other platforms?", a: "We consolidate 1688 wholesale orders with purchases from Taobao, Tmall, Poizon, and Pinduoduo into one shipment." }
            ],
            feeTitle: "Our Pricing: Commission-Free Purchasing and Logistics Rates",
            feeText: "Purchasing commission: 0%. You pay exactly the manufacturer's price. We earn revenue exclusively on international shipping.",
            cta: "Start Sourcing",
        },
        ru: {
            badge: "Сорсинг и Выкуп",
            titlePrefix: "Посредник 1688:",
            titleHighlight: "оптовые закупки с фабрик Китая без наценки",
            subtitle: <>Получите доступ к реальным заводским ценам. Мы находим товары, ведем переговоры, выкупаем и консолидируем ваши оптовые заказы с 1688.com на складе в Шэньчжэне и Гуанчжоу. Вам не нужны китайский банковский счет, знание языка или переплаты посредникам.</>,
            whyTitle: "1688 или Alibaba: где выгоднее заказывать товар для бизнеса?",
            whyText1: "Большинство международных покупателей по привычке идут на Alibaba. Именно поэтому цены там выше: платформа создана для экспорта, и в стоимость каждого товара уже заложены наценки на всех уровнях. 1688.com это внутренний оптовый маркетплейс Китая, где те же заводы продают товары китайским компаниям по локальным ценам.",
            whyText2: "Разница заметная: те же позиции на 1688 обычно на 20-40% дешевле (например, товар за $8 на Alibaba часто стоит $3-5 на 1688). Единственная сложность: платформа полностью на китайском, продавцы принимают только внутренние способы оплаты (Alipay, китайские карты) и отправляют товары только внутри страны.",
            whyText3: "HappyBox убирает эти барьеры. Как ваш посредник 1688, мы берем на себя проверку поставщика, переговоры, оплату, контроль качества и консолидацию на складе в Шэньчжэне и Гуанчжоу перед международной отправкой.",
            factsTitle: "1688 в цифрах: как отличить настоящую фабрику от перекупа",
            factsSubtitle: "Детали, на которые редко обращают внимание при первом переходе с Alibaba на 1688.com.",
            stats: [
                { value: "~1,07 млн", label: "Активных продавцов", note: "Более 1 млн платящих корпоративных участников" },
                { value: "600 000+", label: "Фабрик на площадке", note: "Примерно 10% всех фабрик Китая и около трети крупных производств" },
                { value: "20-40%", label: "Разница в цене", note: "Ниже внутренних цен по сравнению с похожими карточками на Alibaba" }
            ],
            badgesTitle: "3 значка проверки продавца на 1688 (важно не путать)",
            badges: [
                {
                    icon: BadgeCheck,
                    zh: "诚信通",
                    name: "Chengxin Tong (базовый)",
                    desc: "Базовая платная подписка: подтверждает только наличие китайской лицензии. Это не гарантия, что перед вами фабрика; часто это обычный торговый посредник.",
                    tone: "border-gray-200 bg-gray-50 text-gray-700"
                },
                {
                    icon: ShieldCheck,
                    zh: "实力商家",
                    name: "Power Merchant",
                    desc: "Усиленная проверка оборота, реальных остатков на складе, скорости отгрузки и репутации среди повторных покупателей.",
                    tone: "border-brand-blue/25 bg-brand-light/40 text-brand-dark"
                },
                {
                    icon: Factory,
                    zh: "超级工厂",
                    name: "Super Factory",
                    desc: "Высший уровень с выездным аудитом (например, SGS) оборудования, мощностей и выручки. Лучший выбор под OEM/ODM и крупные партии.",
                    tone: "border-brand-yellow/60 bg-brand-yellow/15 text-brand-dark"
                }
            ],
            trapsTitle: "3 реальные ловушки при закупке на 1688 без агента в Китае",
            traps: [
                {
                    icon: AlertTriangle,
                    title: "Ловушка «¥1 на обложке»",
                    desc: "В карточке показана минимальная цена ¥1, но она относится к мелкому аксессуару или запчасти. Нужный вариант в списке SKU часто стоит в 4 раза дороже."
                },
                {
                    icon: ShieldAlert,
                    title: "Образец против серийной партии",
                    desc: "Образец приезжает из плотного материала, а в массовой партии качество заметно падает. Защищает только физическая проверка на складе в Китае до вывоза."
                },
                {
                    icon: ShieldCheck,
                    title: "Нет международной защиты сделки",
                    desc: "В отличие от Trade Assurance на Alibaba, споры на 1688 идут только на китайском и только для локальных юрлиц. Для иностранного покупателя без агента защиты нет."
                }
            ],
            processTitle: "5 этапов поставки: как мы ведем ваш заказ от завода до склада",
            process: [
                {
                    icon: Search,
                    title: "Поиск (Sourcing)",
                    desc: "Пришлите нам ссылки, фото или описание. Мы найдем нужный завод, проверим наличие товара и уточним реальный вес и габариты до того, как вы оплатите заказ.",
                },
                {
                    icon: CreditCard,
                    title: "Выкуп",
                    desc: "Мы оплачиваем счета поставщиков через наши корпоративные счета и Alipay. Вы переводите деньги нам — вам не нужно регистрировать китайские кошельки.",
                },
                {
                    icon: ClipboardCheck,
                    title: "Инспекция качества",
                    desc: <>Как только товар поступает на наш склад в Шэньчжэне и Гуанчжоу, мы {renderLink('inspection', 'проверяем его на брак')}, сверяем количество и присылаем вам фотоотчет до финальной упаковки.</>,
                },
                {
                    icon: Package,
                    title: "Хранение и консолидация",
                    desc: <>Поставщики с 1688 доставляют быстро, но каждый — своей посылкой. Мы {renderLink('warehousing', 'бесплатно храним ваши заказы до 30 дней')} и объединяем их в одну общую партию, сколько бы поставщиков у вас ни было.</>,
                },
                {
                    icon: Send,
                    title: "Международная доставка",
                    desc: "После проверки и упаковки ваш груз отправляется на условиях DDP. Все тарифы и сроки указаны в соответствующих разделах по странам.",
                }
            ],
            fearsTitle: "Частые вопросы и риски при закупках на 1688",
            fearsList: [
                { q: "Что если пришлют брак?", a: "Мы проверяем всё в Шэньчжэне и Гуанчжоу. Вы получаете фото и видео для подтверждения. Бракованный товар возвращается на завод в Китае, а не едет к вам через океан." },
                { q: "Я не знаю, какого поставщика выбрать.", a: "Просто пришлите фото. Наша команда найдет верифицированных производителей, сравнит цены на разных заводах и порекомендует самый надежный вариант." },
                { q: "А если товара нет в наличии?", a: "Цифры остатков на 1688 часто не соответствуют реальности. Мы уточняем фактическое наличие у продавца до того, как вы переведете деньги." },
                { q: "Можно ли объединить заказы с разных площадок?", a: "Да. Мы соберем в одну посылку опт с 1688, покупки с Taobao, Tmall, Poizon и Pinduoduo." }
            ],
            feeTitle: "Условия и тарифы: сколько стоит выкуп и за что вы платите",
            feeText: "Комиссия за выкуп — 0%. Вы платите ровно ту цену, которую установил завод-изготовитель на 1688.com. Мы зарабатываем исключительно на международной логистике.",
            cta: "Начать поиск товара",
        }
    };

    const t = content[language];

    return (
        <div className="min-h-screen bg-cream font-sans text-brand-dark overflow-x-hidden pt-20">
            <Header
                language={language}
                setLanguage={setLanguage} 
                isDashboard={false}
                onBack={onBack}
                onNavigate={onNavigate}
            />

            <main>
                <section className="py-12 lg:py-24 bg-cream relative overflow-hidden">
                    <div className="container mx-auto px-6 xl:px-0 relative z-10">
                         <div className="max-w-5xl mx-auto mb-4">
                            <Breadcrumbs 
                                language={language}
                                onNavigate={onNavigate}
                                items={[
                                    { label: language === 'ru' ? 'Выкуп с площадок' : 'Sourcing Services', path: 'home#services' },
                                    { label: language === 'ru' ? 'Посредник 1688' : '1688 Sourcing Agent' }
                                ]}
                            />
                         </div>
                         <div className="max-w-5xl mx-auto text-center">
                                <span className="inline-flex items-center justify-center bg-brand-blue/10 text-brand-blue px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider mb-8">
                                    {t.badge}
                                </span>
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-brand-dark mb-8 tracking-tight">
                                    {t.titlePrefix} {t.titleHighlight && <span className="text-brand-blue block mt-2">{t.titleHighlight}</span>}
                                </h1>

                                <p className="text-lg md:text-xl text-gray-700 font-medium leading-relaxed max-w-4xl mx-auto mb-10">
                                    {t.subtitle}
                                </p>
                         </div>
                    </div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white rounded-full blur-3xl opacity-50 -z-0 pointer-events-none"></div>
                </section>

                <section id="details" className="py-16 bg-white rounded-[50px] mb-8 container mx-auto shadow-sm px-6 lg:px-20 border border-gray-100">
                    
                    <div className="max-w-5xl mx-auto text-gray-800 leading-relaxed mb-20">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-6 tracking-tight">{t.whyTitle}</h2>
                        <div className="space-y-6 text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                            <p>{t.whyText1}</p>
                            <p>{t.whyText2}</p>
                            <p className="font-bold text-brand-dark text-xl mt-8">{t.whyText3}</p>
                        </div>
                    </div>

                    <div className="max-w-6xl mx-auto mb-20">
                        <div className="text-center max-w-3xl mx-auto mb-10">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-3 tracking-tight">
                                {t.factsTitle}
                            </h2>
                            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
                                {t.factsSubtitle}
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-5 mb-12">
                            {t.stats.map((stat, idx) => (
                                <div key={idx} className="bg-cream/60 border border-gray-200/80 rounded-[28px] p-6 text-center">
                                    <div className="text-3xl md:text-4xl font-black text-brand-blue tracking-tight mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="font-bold text-brand-dark text-base mb-1.5">
                                        {stat.label}
                                    </div>
                                    <p className="text-sm text-gray-600 font-medium leading-snug">
                                        {stat.note}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mb-12">
                            <h3 className="text-xl md:text-2xl font-extrabold text-brand-dark mb-6 text-center tracking-tight">
                                {t.badgesTitle}
                            </h3>
                            <div className="grid md:grid-cols-3 gap-5">
                                {t.badges.map((badge, idx) => (
                                    <div key={idx} className={`rounded-[28px] border p-6 flex flex-col ${badge.tone}`}>
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center text-brand-blue shrink-0">
                                                <badge.icon size={20} />
                                            </div>
                                            <div>
                                                <div className="text-xs font-black tracking-wider text-brand-blue">{badge.zh}</div>
                                                <div className="font-extrabold text-base text-brand-dark leading-tight">{badge.name}</div>
                                            </div>
                                        </div>
                                        <p className="text-sm md:text-base text-gray-700 font-medium leading-relaxed">
                                            {badge.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gray-50 border border-gray-200/80 rounded-[32px] p-6 md:p-8">
                            <h3 className="text-xl md:text-2xl font-extrabold text-brand-dark mb-6 text-center tracking-tight">
                                {t.trapsTitle}
                            </h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                {t.traps.map((trap, idx) => (
                                    <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs">
                                        <div className="w-10 h-10 rounded-xl bg-brand-yellow/25 text-brand-dark flex items-center justify-center mb-3">
                                            <trap.icon size={20} />
                                        </div>
                                        <h4 className="font-bold text-base text-brand-dark mb-2 leading-snug">
                                            {trap.title}
                                        </h4>
                                        <p className="text-sm text-gray-600 font-medium leading-relaxed">
                                            {trap.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-12 text-center uppercase tracking-widest opacity-80">
                        {t.processTitle}
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 max-w-6xl mx-auto">
                        {t.process.map((step, idx) => (
                            <div key={idx} className="bg-white rounded-[30px] p-8 border-2 border-gray-50 hover:border-brand-blue/30 transition-all shadow-sm flex flex-col group relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-brand-dark text-white shadow-xl shadow-brand-dark/20 text-2xl font-extrabold relative">
                                    {idx + 1}
                                    <div className="absolute -bottom-2 -right-2 bg-brand-yellow text-brand-dark w-8 h-8 rounded-full flex items-center justify-center shadow-md">
                                        <step.icon size={16} />
                                    </div>
                                </div>
                                <h3 className="font-bold text-xl text-brand-dark mb-3">{step.title}</h3>
                                <p className="text-sm text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mb-20 bg-brand-dark rounded-[40px] p-8 lg:p-12 text-white overflow-hidden relative">
                        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
                            <ShieldCheck size={400} className="translate-x-1/3 -translate-y-1/4" />
                        </div>
                         <h2 className="text-2xl md:text-3xl font-extrabold mb-10 text-center relative z-10">{t.fearsTitle}</h2>
                         <div className="grid md:grid-cols-2 gap-8 relative z-10">
                            {t.fearsList.map((fear, idx) => (
                                <div key={idx} className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-[30px] border border-white/20">
                                    <h3 className="font-bold text-lg text-brand-yellow mb-3 leading-snug">{fear.q}</h3>
                                    <p className="text-white/90 font-medium leading-relaxed">{fear.a}</p>
                                </div>
                            ))}
                         </div>
                    </div>
                    
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
                        <div className="w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center shrink-0">
                            <Percent size={40} className="text-brand-dark" />
                        </div>
                        <div className="text-center md:text-left">
                            <h2 className="text-xl md:text-2xl font-bold text-brand-dark mb-2">{t.feeTitle}</h2>
                            <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">{t.feeText}</p>
                        </div>
                    </div>

                    <MarketplaceDestinations
                        language={language}
                        platformName="1688"
                        onNavigate={onNavigate}
                    />

                    <div className="text-center pb-8">
                        <button
                            onClick={() => {
                                document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="bg-brand-dark text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-brand-blue transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98] inline-flex items-center gap-3"
                        >
                            <Send size={24} />
                            {t.cta}
                        </button>
                    </div>
                </section>

                <P1688AdvancedGuide language={language} onNavigate={onNavigate} />

                <div>
                    <Contact language={language} currentPage="1688" />
                </div>
                
                <SeoBlock language={language} onNavigate={onNavigate} currentPage="1688" /> 
                <Footer language={language} />
                <FloatingContact />
            </main>
        </div>
    )
}
