
import React, { useEffect } from 'react';
import { Header } from './Header';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { SeoBlock } from './SeoBlock';
import { Language } from '../utils/translations';
import { FloatingContact } from './FloatingContact';
import { UsaAdvancedLogisticsGuide } from './UsaAdvancedLogisticsGuide';
import { Breadcrumbs } from './Breadcrumbs';
import { Check, ShieldCheck, Plane, Anchor, ShoppingBag, Box, Send, FileCheck, Layers, ArrowRight } from 'lucide-react';

interface UsaShippingPageProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onBack?: () => void;
  onNavigate: (page: string) => void;
}

export const UsaShippingPage: React.FC<UsaShippingPageProps> = ({ language, setLanguage, onBack, onNavigate }) => {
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
                    e.preventDefault();
                    onNavigate(cleanTarget);
                }}
                className="text-brand-blue underline underline-offset-4 decoration-brand-blue/40 hover:decoration-brand-blue font-semibold transition-colors"
            >
                {label}
            </a>
        );
    };

    const content = {
        en: {
            badge: "USA Direct Line",
            titlePrefix: "Shipping from China to",
            titleHighlight: "USA: Door-to-Door DDP Air & Ocean Freight from 0.1 kg",
            subtitle: <>Stop worrying about customs, taxes, and supplier mistakes. We provide a secure bridge between your Chinese manufacturers and your US destination with 100% transparent pricing. No minimum weight requirement — we ship from <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">0.1 kg</span>.</>,
            introTitle: "Complete US Customs Clearance: ISF (10+2) Filing, CBP Duty Payment, and Nationwide Delivery",
            introText: "Whether you are shipping to California, New York, Texas, Florida, or any other state, HappyBox provides a streamlined logistics experience. We cover the entire country, from the West Coast to the East Coast. We specialize in DDP (Delivered Duty Paid) shipping. This means the price you pay includes all ocean/air freight, customs clearance, and import duties. No hidden fees, no surprise bills from Customs and Border Protection (CBP).",
            methodsTitle: "China to US Shipping Rates & Transit Times: Express Air (5–9 Days) & Ocean LCL/FCL (25–35 Days)",
            methods: [
                {
                    icon: Plane,
                    title: "Air Freight",
                    tag: "Express Delivery",
                    desc: "The best choice for high-value goods, electronics, or urgent restocks.",
                    price: "From $10/kg",
                    speed: "5–9 days",
                    color: "bg-blue-50 text-brand-blue"
                },
                {
                    icon: Anchor,
                    title: "Sea Freight",
                    tag: "Economy & Bulk",
                    desc: "The most cost-effective way to ship large volumes, heavy machinery, or furniture. LCL & FCL available.",
                    price: "From $1.2/kg",
                    speed: "25–35 days",
                    color: "bg-teal-50 text-teal-600"
                }
            ],
            fbaTitle: "Shenzhen Fulfillment Hub: Multi-Supplier Consolidation & Pre-Shipment Quality Control",
            fbaText: "We act as your local office in Shenzhen, ensuring your business runs smoothly without you ever needing to fly to China. We handle the \"heavy lifting\" so you can focus on your sales:",
            fbaItems: [
                { title: "Order Consolidation", desc: <>We collect goods from multiple suppliers ({renderLink('1688', '1688')}, {renderLink('alibaba', 'Alibaba')}, {renderLink('taobao', 'Taobao')}) at our Shenzhen warehouse and ship them as one single cargo to significantly reduce your shipping costs.</> },
                { title: "Strict Quality Inspection", desc: <>Don't find out your products are defective when they are already in the US. We provide {renderLink('inspection', 'photos, videos, and detailed QC checks')} before your cargo leaves China.</> },
                { title: "Total Customs Management (DDP)", desc: "We handle the ISF filing, customs bonds, and all import duties. You don't need to worry about complex US Customs and Border Protection (CBP) paperwork." },
                { title: "Nationwide Door-to-Door Delivery", desc: "Whether it’s a residential address or a commercial warehouse, we provide \"last-mile\" delivery to any US state via trusted partners like UPS, FedEx, or local trucking." }
            ],
            fearsTitle: "US Cargo Protection: All-Risk Transit Insurance and Defect Screening in China",
            fearsList: [
                { q: "What if my supplier sends junk?", a: "Our Shenzhen Warehouse acts as your quality buffer. We provide photos, videos, and technical checks before the cargo leaves China. If it's broken, we return it to the factory immediately." },
                { q: "What if the cargo is lost or damaged?", a: "We offer Zero-Risk Insurance. Unlike others who hide this in the fine print, we offer \"All-Risk\" coverage for a small fee. If your goods are lost during transit, you receive a 100% refund of the declared value." },
                { q: "Am I too small for you?", a: <>We work with growing businesses. Our minimums are realistic: starting from <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">0.1 kg</span> for Air and 51 kg for Sea Freight. Whether you are a private shopper ordering from {renderLink('poizon', 'Poizon')} or {renderLink('pinduoduo', 'Pinduoduo')}, a startup, or an established brand, you get the same level of expertise.</> },
                { q: "What about holidays and delays?", a: "Logistics isn't always perfect. We provide a Realistic Shipping Calendar, accounting for Chinese New Year, Golden Week, and US port congestion (like LAX or Long Beach) to ensure you never run out of stock." }
            ],
            whyTitle: "Why Importers Choose HappyBox for US Freight",
            benefits: [
                {
                    icon: FileCheck,
                    title: "Hassle-Free Customs",
                    desc: "We handle all the paperwork, including ISF (10+2) filings and Customs Bonds."
                },
                {
                    icon: Box,
                    title: "Free Consolidation",
                    desc: "Shop from Taobao, 1688, or factories. We combine your items into one shipment to save you money."
                },
                {
                    icon: Plane,
                    title: "Real-Time Tracking",
                    desc: "Stay updated with end-to-end tracking from our warehouse in Guangdong to your US address."
                },
                {
                    icon: Layers,
                    title: "Secure Warehousing",
                    desc: <>{renderLink('warehousing', 'Free storage in Shenzhen')} and professional repacking to protect your goods during the long journey.</>
                }
            ],
            stepsTitle: "Step-by-Step Delivery: 4 Simple Steps from Guangdong Warehouse to US Handover",
            steps: [
                "Get Your Address",
                "Order Your Goods",
                "Review Photos",
                "Ship to USA"
            ],
            cta: "Get a Shipping Quote",
            back: "Back to Home"
        },
        ru: {
            badge: "Прямая линия в США",
            titlePrefix: "Доставка из Китая в США под ключ:",
            titleHighlight: "Авиа и морской фрахт DDP с таможенной очисткой от 0.1 кг",
            subtitle: <>Забудьте о сложностях с таможней, налогами и ошибками поставщиков. Мы обеспечиваем надежный мост между вашими китайскими производителями и пунктом назначения в США со 100% прозрачным ценообразованием. Никаких ограничений по минимальному весу — отправляем от <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">0.1 кг</span>.</>,
            introTitle: "Таможенное оформление DDP в США: подача ISF (10+2), уплата пошлин CBP и доставка до двери",
            introText: "Калифорния, Нью-Йорк, Техас или Флорида — HappyBox обеспечивает четкую логистику в любой штат, от Западного до Восточного побережья. Мы специализируемся на доставке DDP (Delivered Duty Paid). Это значит, что в цену уже включены авиа или морской фрахт, растаможка и все импортные пошлины. Никаких скрытых сборов и внезапных счетов от Таможенно-пограничной службы США (CBP).",
            methodsTitle: "Тарифы и сроки доставки в США: экспресс-авиа (5–9 дней) и сборные контейнеры морем (25–35 дней)",
            methods: [
                {
                    icon: Plane,
                    title: "Авиафрахт",
                    tag: "Экспресс-доставка",
                    desc: "Лучший выбор для дорогостоящих товаров, электроники или срочного пополнения стока.",
                    price: "От $10/кг",
                    speed: "5–9 дней",
                    color: "bg-blue-50 text-brand-blue"
                },
                {
                    icon: Anchor,
                    title: "Морские перевозки",
                    tag: "Экономия и опт",
                    desc: "Самый выгодный способ перевозки больших объемов, оборудования или мебели. Доступны варианты LCL (сборный груз) и FCL (целый контейнер).",
                    price: "От $1.2/кг",
                    speed: "25–35 дней",
                    color: "bg-teal-50 text-teal-600"
                }
            ],
            fbaTitle: "Складской хаб в Шэньчжэне: консолидация заказов с фабрик и контроль качества перед экспортом",
            fbaText: "Мы работаем как ваш локальный офис в Шэньчжэне. Пока вы фокусируетесь на продажах, мы берем на себя всю «грязную работу»:",
            fbaItems: [
                { title: "Консолидация заказов", desc: <>Соберем товары от разных поставщиков ({renderLink('1688', '1688')}, {renderLink('alibaba', 'Alibaba')}, {renderLink('taobao', 'Taobao')}) на нашем складе и отправим единым грузом, чтобы максимально снизить стоимость доставки.</> },
                { title: "Строгий контроль качества", desc: <>Не ждите, пока брак приедет в США. Мы проводим {renderLink('inspection', 'проверку качества с фото и видео')} еще в Китае.</> },
                { title: "Полное управление таможней (DDP)", desc: "Мы берем на себя подачу формы ISF, оформление таможенных бондов и оплату пошлин. Вам не нужно возиться со сложной документацией CBP." },
                { title: "Доставка «до двери» по всей стране", desc: "Привезем груз на любой адрес — будь то частный дом или коммерческий склад — через проверенных партнеров (UPS, FedEx или локальные траковые компании)." }
            ],
            fearsTitle: "Защита грузов при перевозке в США: страхование от всех рисков и отбраковка партий в Китае",
            fearsList: [
                { q: "Что если поставщик пришлет мусор?", a: "Наш склад в Шэньчжэне — это ваш фильтр качества. Мы проверяем всё до отправки. Если нашли брак — сразу возвращаем товар на завод." },
                { q: "Что если груз потеряют или повредят?", a: "Мы предлагаем страховку «от всех рисков» (All-Risk). В случае утери или повреждения вы получаете 100% возврат заявленной стоимости. Никакого мелкого шрифта." },
                { q: "У меня небольшой заказ, вы со мной работаете?", a: <>Да. Наши лимиты: от <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">0.1 кг</span> для авиа и от 51 кг для моря. Мы даем одинаковый уровень экспертизы частным покупателям с {renderLink('poizon', 'Poizon')} или {renderLink('pinduoduo', 'Pinduoduo')}, стартапам и крупным брендам.</> },
                { q: "Как быть с праздниками и задержками?", a: "Мы предоставляем реалистичный календарь отгрузок с учетом китайского Нового года и заторов в портах (LAX или Long Beach), чтобы ваш бизнес работал без пауз." }
            ],
            whyTitle: "Преимущества логистики с HappyBox",
            benefits: [
                {
                    icon: FileCheck,
                    title: "Таможня без проблем",
                    desc: "Мы берем на себя все бумаги, включая ISF (10+2) и Customs Bonds."
                },
                {
                    icon: Box,
                    title: "Бесплатная консолидация",
                    desc: "Покупайте на Taobao, 1688. Мы объединим все в одну посылку для экономии."
                },
                {
                    icon: Plane,
                    title: "Трекинг",
                    desc: "Отслеживание на всем пути: от нашего склада в Гуандуне до вашей двери в США."
                },
                {
                    icon: Layers,
                    title: "Бесплатное хранение",
                    desc: <>{renderLink('warehousing', 'Бесплатный склад в Шэньчжэне')} и профессиональная переупаковка для защиты груза в пути.</>
                }
            ],
            stepsTitle: "Пошаговый процесс доставки: 4 простых шага от склада в Гуандуне до вручения в США",
            steps: [
                "Получите адрес склада в Шэньчжэне",
                "Закажите товар у поставщиков",
                "Проверьте фото и отчеты",
                "Получите груз в США"
            ],
            cta: "Узнать стоимость доставки",
            back: "На главную"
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
                <section className="py-12 lg:py-24 bg-cream">
                    <div className="container mx-auto px-6 xl:px-0">
                         <div className="max-w-5xl mx-auto mb-4">
                            <Breadcrumbs 
                                language={language}
                                onNavigate={onNavigate}
                                items={[
                                    { label: language === 'ru' ? 'Все направления' : 'All Destinations', path: 'destinations' },
                                    { label: language === 'ru' ? 'Доставка в США' : 'USA Shipping' }
                                ]}
                            />
                         </div>
                         <div className="max-w-5xl mx-auto text-center">
                            <span className="inline-flex items-center justify-center bg-brand-blue/10 text-brand-blue px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider mb-8">
                                {language === 'en' ? 'USA-Direct Line' : 'Прямая линия в США'}
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-brand-dark mb-8 tracking-tight">
                                {t.titlePrefix} <span className="text-brand-blue relative inline-block">
                                    {t.titleHighlight}
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-yellow z-[-1]" viewBox="0 0 100 10" preserveAspectRatio="none">
                                       <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" opacity="0.6" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-700 mb-10 font-medium leading-relaxed max-w-3xl mx-auto">
                                {t.subtitle}
                            </p>
                         </div>
                    </div>
                </section>



                <section id="details" className="py-16 bg-white rounded-[50px] mb-8 container mx-auto shadow-sm px-6 lg:px-20 border border-gray-100">
                    <div className="max-w-4xl mx-auto text-gray-800 text-lg leading-relaxed">
                            
                            {/* Intro Section */}
                            <div className="mb-24">
                                <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-6 tracking-tight">{t.introTitle}</h2>
                                <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                                    {t.introText}
                                </p>
                            </div>

                            {/* Rates and Methods */}
                            <div id="rates" className="mb-24 scroll-mt-32">
                                <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-8 tracking-tight">
                                    {t.methodsTitle}
                                </h2>
                                <div className="grid md:grid-cols-2 gap-8">
                                    {t.methods.map((method, idx) => (
                                    <div key={idx} className="bg-white rounded-[30px] p-6 border-2 border-gray-100 hover:border-brand-blue/30 transition-all hover:-translate-y-1 shadow-sm flex flex-col">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${method.color}`}>
                                            <method.icon size={28} />
                                        </div>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-bold text-xl text-brand-dark">{method.title}</h3>
                                            <span className="text-[10px] font-extrabold uppercase bg-gray-100 px-2 py-1 rounded-md text-gray-500 tracking-wider">{method.tag}</span>
                                        </div>
                                        <p className="text-sm text-gray-500 font-medium mb-6 flex-grow leading-relaxed">
                                            {method.desc}
                                        </p>
                                        <div className="mt-auto pt-6 border-t border-gray-50">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-gray-400 text-xs font-bold uppercase">{language === 'en' ? 'Price' : 'Цена'}</span>
                                                <span className="text-xl md:text-2xl font-bold text-brand-dark">{method.price}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-400 text-xs font-bold uppercase">{language === 'en' ? 'Time' : 'Срок'}</span>
                                                <span className="font-bold text-brand-blue">{method.speed}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                </div>
                            </div>

                            {/* FBA Section */}
                            <div id="features" className="mb-24 scroll-mt-32">
                                <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-8 tracking-tight">{t.fbaTitle}</h3>
                                <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed mb-12">{t.fbaText}</p>
                                <div className="space-y-8">
                                    {t.fbaItems.map((item, idx) => (
                                        <div key={idx}>
                                            <h4 className="font-bold text-xl text-brand-dark mb-2">{item.title}</h4>
                                            <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Fears Container */}
                            <div className="mb-24 bg-brand-light/30 p-8 sm:p-12 rounded-[40px] border border-brand-blue/10">
                                 <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-12 tracking-tight">{t.fearsTitle}</h3>
                                 <div className="space-y-8">
                                    {t.fearsList.map((f, idx) => (
                                        <div key={idx}>
                                            <h4 className="font-bold text-xl text-brand-dark mb-2">Q: {f.q}</h4>
                                            <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed"><strong>A:</strong> {f.a}</p>
                                        </div>
                                    ))}
                                 </div>
                            </div>

                            {/* Why Choose Us */}
                            <div className="mb-24">
                                 <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-8 tracking-tight">{t.whyTitle}</h3>
                                 <div className="space-y-8">
                                    {t.benefits.map((benefit, idx) => (
                                        <div key={idx} className="flex gap-5 items-start">
                                            <div className="w-12 h-12 rounded-full bg-brand-light flex-shrink-0 flex items-center justify-center text-brand-blue shadow-sm mt-1">
                                                <benefit.icon size={24} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-lg text-brand-dark mb-2">{benefit.title}</h4>
                                                <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">{benefit.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                 </div>
                            </div>

                            {/* Steps Container */}
                            <div className="mb-24">
                                <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark opacity-80 mb-16 text-center uppercase tracking-widest">
                                    {t.stepsTitle}
                                </h3>
                                <div className="relative">
                                    <div className="hidden md:block absolute top-6 left-[12%] right-[12%] h-[2px] bg-gray-200 z-0" />
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                                        {t.steps.map((step, idx) => (
                                            <div key={idx} className="text-center">
                                                <div className="w-12 h-12 bg-[#1a1a1a] text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 relative z-10">
                                                    {idx + 1}
                                                </div>
                                                <p className="font-bold text-brand-dark text-base md:text-lg px-2 leading-tight max-w-[200px] mx-auto">
                                                    {step}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="text-center mt-12">
                                    <button
                                        onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
                                        className="bg-[#2B9BCB] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#2080A8] transition-all shadow-lg active:scale-95 inline-flex items-center gap-3"
                                    >
                                        <Send size={24} />
                                        {t.cta}
                                    </button>
                                </div>
                            </div>

                            {/* Banners */}
                            <div className="pt-12 border-t border-gray-100 mb-24 space-y-6">
                                <a
                                    href={language === 'ru' ? '/ru/amazon' : '/amazon'}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('amazon');
                                    }}
                                    className="block w-full bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8 hover:bg-orange-50 hover:border-orange-200 transition-colors group cursor-pointer"
                                >
                                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                                        <div className="text-center sm:text-left">
                                            <h3 className="text-2xl sm:text-3xl font-extrabold font-sans text-brand-dark mb-2 leading-tight">
                                                {language === 'ru' ? 'Вам нужна доставка на ' : 'Shipping to '} 
                                                <span className="text-[#FF9900] block sm:inline">Amazon FBA</span>?
                                            </h3>
                                            <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                                                {language === 'ru' ? 'Специальные условия, маркировка и доставка напрямую на склады FBA.' : 'Specialized rates, prep services, and direct delivery to FBA warehouses.'}
                                            </p>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <span className="inline-flex items-center gap-2 bg-[#FF9900] text-white font-bold py-3 px-6 rounded-2xl group-hover:bg-[#e68a00] transition-colors shadow-sm">
                                                {language === 'ru' ? 'Подробнее' : 'Learn More'}
                                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                            </span>
                                        </div>
                                    </div>
                                </a>

                                <a
                                    href={language === 'ru' ? '/ru/blog/chinese-holidays-calendar-2026' : '/blog/chinese-holidays-calendar-2026'}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('blog/chinese-holidays-calendar-2026');
                                    }}
                                    className="block w-full bg-brand-dark border border-gray-800 rounded-3xl p-6 sm:p-8 hover:border-brand-blue transition-colors group cursor-pointer"
                                >
                                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                                        <div className="text-center sm:text-left">
                                            <h3 className="text-2xl sm:text-3xl font-extrabold font-sans text-white mb-2 leading-tight">
                                                {language === 'ru' ? 'Календарь Китайских Праздников 2026' : 'Chinese Holidays Calendar 2026'} 
                                            </h3>
                                            <p className="text-gray-400 font-medium">
                                                {language === 'ru' ? 'Узнайте точные даты, когда останавливается логистика, и как заранее отправить груз.' : 'Find out exact dates when logistics stop and how to ship your cargo ahead of time.'}
                                            </p>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <span className="inline-flex items-center gap-2 bg-brand-blue text-white font-bold py-3 px-6 rounded-2xl group-hover:bg-blue-600 transition-colors shadow-sm">
                                                {language === 'ru' ? 'Читать Гайд' : 'Read Guide'}
                                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                            </span>
                                        </div>
                                    </div>
                                </a>
                            </div>

                            <div id="guide" className="pt-10 border-t border-gray-100 scroll-mt-32">
                                <UsaAdvancedLogisticsGuide language={language} simplified onNavigate={onNavigate} />
                            </div>

                        </div>
                </section>

                <div className="scroll-mt-32">
                    <Contact language={language} currentPage="usa" />
                </div>
                
                <SeoBlock language={language} onNavigate={onNavigate} currentPage="usa" /> 
                <Footer language={language} />
                <FloatingContact />
            </main>
        </div>
    )
}
