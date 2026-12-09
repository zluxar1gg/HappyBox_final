
import React, { useEffect } from 'react';
import { Header } from './Header';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { SeoBlock } from './SeoBlock';
import { Language } from '../utils/translations';
import { FloatingContact } from './FloatingContact';
import { Breadcrumbs } from './Breadcrumbs';
import { Truck, FileCheck, Lock, CreditCard, ShieldCheck, Send, Check } from 'lucide-react';

interface RuShippingPageProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

export const RuShippingPage: React.FC<RuShippingPageProps> = ({ language, setLanguage, onBack, onNavigate }) => {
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
            badge: "Russia-Direct Line",
            titlePrefix: "Freight Shipping from China to Russia:",
            titleHighlight: "Simplified Cargo Without Contracts & TIR Auto",
            subtitle: <>Direct Cargo & TIR Shipping from China: Fast delivery with insurance included or full "White" Import documents. No minimum weight requirement — we ship from <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">0.1 kg</span>.</>,
            introTitle: "TIR Customs Transit System: Sealed in China with Zero Border Inspection Delays",
            introText: "TIR (Transports Internationaux Routiers) is an international customs transit system. The cargo is sealed in China and travels to the customs post in Russia under a single document (TIR Carnet). The Key Benefit: Your cargo is NOT opened or inspected at transit borders (e.g., Kazakhstan), eliminating the risk of damage or theft.",
            methodsTitle: "Turnkey Shipping Rates to Russia: Standard Cargo (15–25 Days) & White TIR Truck",
            methods: [
                {
                    icon: ShieldCheck,
                    title: "Standard Cargo",
                    tag: "Simplified",
                    desc: "Classic simplified route for hassle-free delivery without complex paperwork. Insurance included.",
                    price: "From $2.5/kg",
                    speed: "15–25 days",
                    color: "bg-gray-50 text-gray-600"
                },
                {
                    icon: Truck,
                    title: "TIR Auto (White)",
                    tag: "Official Import",
                    desc: "Full 'White' customs clearance. No inspections at transit borders. VAT deduction available.",
                    price: "From $1.6/kg",
                    speed: "12–18 days",
                    color: "bg-blue-50 text-brand-blue"
                }
            ],
            whiteTitle: "Turnkey Logistics & Import Services: Supplier Payments, Chestny Znak & Customs Docs",
            whiteText: "Whether you ship via simplified Cargo or need closing documents, VAT deduction, and full legality, HappyBox handles every stage in China.",
            benefits: [
                {
                    icon: FileCheck,
                    title: "Full Document Package",
                    desc: "Customs Declaration (DT), Contract, Invoice, Packing List, and Torg-12/UPD for your accounting."
                },
                {
                    icon: CreditCard,
                    title: "Payment Assistance",
                    desc: <>We help with official payments to Chinese suppliers ({renderLink('1688', '1688')}, {renderLink('alibaba', 'Alibaba')}) via trusted payment agents. 2026 Compliance.</>
                },
                {
                    icon: Check,
                    title: "Chestny Znak Labeling",
                    desc: <>We perform mandatory labeling (Data Matrix) directly at our {renderLink('warehousing', 'warehouse in China')} before shipping.</>
                },
                {
                    icon: Lock,
                    title: "Safety & Security",
                    desc: "The seal is set in China and removed only at the destination customs. Zero transit interference."
                }
            ],
            fearsTitle: "Russia Cargo Guarantees: Simplified Clearance from 0.1 kg, Included Insurance & Sealed Transit",
            fearsList: [
                {
                    q: "How does simplified Cargo shipping work and is insurance included?",
                    a: <>Under Standard Cargo (from $2.5/kg, 15–25 days), your shipment travels via our classic simplified route without complex foreign-trade contracts — with optional {renderLink('inspection', 'pre-shipment quality inspection')} in China — and cargo insurance is already included.</>
                },
                {
                    q: "What is the minimum weight and can you help pay Chinese suppliers?",
                    a: <>There is no minimum weight requirement — we ship everything from personal {renderLink('taobao', 'Taobao')} parcels starting at 0.1 kg to wholesale batches. We also assist with invoice payments to Chinese suppliers via trusted agents and apply mandatory Chestny Znak (Data Matrix) labeling at our warehouse in China before dispatch.</>
                },
                {
                    q: "When should I choose White TIR Auto from $1.6/kg?",
                    a: "Choose TIR Auto when your business needs closing accounting documents (Customs Declaration DT, Contract, Invoice, Torg-12/UPD) and VAT deduction. Cargo is sealed in China and travels under a TIR Carnet with zero inspections at Kazakhstan transit borders."
                }
            ],
            stepsTitle: "How to Ship Cargo to Russia: 4 Steps from 2-Hour Quote to Delivery",
            steps: [
                "Send Application (Invoice)",
                "Get Calculation (2 hours)",
                "Loading & Sealing",
                "Customs & Delivery"
            ],
            cta: "Request Cargo or TIR Quote",
            back: "Back to Home"
        },
        ru: {
            badge: "Прямая линия в Россию",
            titlePrefix: "Доставка грузов из Китая в Россию:",
            titleHighlight: "Упрощенное карго без контрактов и автодоставка TIR",
            subtitle: <>Надежное карго со страховкой и официальный «белый» импорт TIR с полным пакетом документов. Нет минимального веса — доставляем от <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">0.1 кг</span>.</>,
            introTitle: "Международный транзит по системе TIR: пломбирование в Китае и границы без досмотра",
            introText: "TIR (Transports Internationaux Routiers) - это международная система таможенного транзита. Груз пломбируется в Китае и следует до таможенного поста в РФ по единому документу (книжке МДП). Главное преимущество: Ваш груз не вскрывают и не досматривают на транзитных границах (например, в Казахстане). Это исключает риск повреждения или кражи товара в пути.",
            methodsTitle: "Тарифы и сроки доставки в Россию: Карго со страховкой (15–25 дней) и «белое» авто TIR",
            methods: [
                {
                    icon: ShieldCheck,
                    title: "Стандарт Карго",
                    tag: "Упрощенно",
                    desc: "Классический маршрут для упрощенной доставки без сложных контрактов. Страховка включена.",
                    price: "От $2.5/кг",
                    speed: "15–25 дней",
                    color: "bg-gray-50 text-gray-600"
                },
                {
                    icon: Truck,
                    title: "TIR Авто (Белая)",
                    tag: "Официально",
                    desc: "Полная «белая» таможня. Без досмотров на транзите. Полный вычет НДС для вашего бизнеса.",
                    price: "От $1.6/кг",
                    speed: "12–18 дней",
                    color: "bg-blue-50 text-brand-blue"
                }
            ],
            whiteTitle: "Сервис под ключ для карго и импорта: оплата поставщикам, «Честный Знак» и закрывающие документы",
            whiteText: "Отправляете ли вы упрощенным карго или вашему бизнесу нужны закрывающие документы, вычет НДС и полная легальность — мы берем все задачи на себя.",
            benefits: [
                {
                    icon: FileCheck,
                    title: "Полный пакет документов",
                    desc: "ДТ (таможенная декларация), договор, инвойс, упаковочный лист и Торг-12/УПД."
                },
                {
                    icon: CreditCard,
                    title: "Валютный контроль",
                    desc: <>Помогаем с официальной оплатой инвойсов китайским поставщикам ({renderLink('1688', '1688')}, {renderLink('alibaba', 'Alibaba')}) через проверенных агентов.</>
                },
                {
                    icon: Check,
                    title: "Честный Знак",
                    desc: <>Осуществляем маркировку товара непосредственно на {renderLink('warehousing', 'складе в Китае')} перед отправкой.</>
                },
                {
                    icon: Lock,
                    title: "Безопасность",
                    desc: "Пломба устанавливается при отправке и снимается только на таможне назначения."
                }
            ],
            fearsTitle: "Гарантии карго-доставки в РФ: упрощенное оформление от 0.1 кг, страховка и транзит под пломбой",
            fearsList: [
                {
                    q: "Как работает упрощенная доставка карго и включена ли страховка?",
                    a: <>В формате «Стандарт Карго» (от $2.5/кг, срок 15–25 дней) груз идет по классическому упрощенному маршруту без сложных внешнеторговых контрактов (при необходимости проводим {renderLink('inspection', 'предварительную проверку товара')} в Китае), а страховка уже включена.</>
                },
                {
                    q: "От какого веса вы возите и помогаете ли с оплатой фабрикам?",
                    a: <>Минимального порога по весу нет — отправляем от 0.1 кг (от посылок с {renderLink('taobao', 'Taobao')} до коммерческих партий). Помогаем с оплатой инвойсов поставщикам через проверенных агентов и наносим маркировку «Честный Знак» прямо на складе в Китае.</>
                },
                {
                    q: "В каких случаях выбрать «белое» авто TIR от $1.6/кг?",
                    a: "Если вашему бизнесу нужны закрывающие документы (ДТ, договор, инвойс, Торг-12/УПД) и вычет НДС. Груз пломбируется в Китае и следует по книжке МДП без досмотров на транзитных границах Казахстана."
                }
            ],
            stepsTitle: "Как отправить карго из Китая в Россию: 4 этапа от заявки и расчета за 2 часа до получения",
            steps: [
                "Заявка (Инвойс)",
                "Расчет (за 2 часа)",
                "Загрузка и Пломба",
                "Таможня и Доставка"
            ],
            cta: "Рассчитать Карго или TIR",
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
                                    { label: language === 'ru' ? 'Доставка в Россию' : 'Russia Shipping' }
                                ]}
                            />
                         </div>
                         <div className="max-w-5xl mx-auto text-center">
                            <span className="inline-flex items-center justify-center bg-brand-blue/10 text-brand-blue px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider mb-8">
                                {language === 'en' ? 'Russia-Direct Line' : 'Прямая линия в Россию'}
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-brand-dark mb-8 tracking-tight">
                                {t.titlePrefix} <span className="text-brand-blue relative inline-block">
                                    {t.titleHighlight}
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-yellow z-[-1]" viewBox="0 0 100 10" preserveAspectRatio="none">
                                       <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" opacity="0.6" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-10 font-medium leading-relaxed max-w-3xl mx-auto">
                                {t.subtitle}
                            </p>
                         </div>
                    </div>
                </section>

                <section id="details" className="py-16 bg-white rounded-[50px] mb-8 container mx-auto shadow-sm px-6 lg:px-20 border border-gray-100">
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-brand-dark mb-6">{t.introTitle}</h2>
                        <p className="text-lg md:text-xl text-gray-700 font-medium leading-relaxed">
                            {t.introText}
                        </p>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-10 text-center tracking-tight">
                        {t.methodsTitle}
                    </h2>

                    {/* Rate Cards */}
                    <div className="grid md:grid-cols-2 gap-6 mb-20 max-w-4xl mx-auto">
                        {t.methods.map((method, idx) => (
                            <div key={idx} className="bg-white rounded-[30px] p-8 border-2 border-gray-100 hover:border-brand-blue/30 transition-all hover:-translate-y-1 shadow-sm flex flex-col">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${method.color}`}>
                                    <method.icon size={28} />
                                </div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-xl text-brand-dark">{method.title}</h3>
                                    <span className="text-[10px] font-black uppercase bg-gray-100 px-2 py-1 rounded-md text-gray-500 tracking-wider">{method.tag}</span>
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

                    {/* White Delivery Benefits Grid */}
                    <div className="mb-20">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-extrabold text-brand-dark mb-4">{t.whiteTitle}</h3>
                            <p className="text-lg text-gray-600">{t.whiteText}</p>
                        </div>
                         
                         <div className="grid md:grid-cols-2 gap-8">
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

                    {/* Fears / Guarantees */}
                    <div className="mb-20 bg-brand-light/30 p-8 sm:p-12 rounded-[40px] border border-brand-blue/10 max-w-4xl mx-auto">
                        <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-10 tracking-tight">{t.fearsTitle}</h3>
                        <div className="space-y-8">
                            {t.fearsList.map((f, idx) => (
                                <div key={idx}>
                                    <h4 className="font-bold text-xl text-brand-dark mb-2">{f.q}</h4>
                                    <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* How to Start (Steps) */}
                    <div className="bg-gray-50 rounded-[40px] p-8 lg:p-12 border border-gray-100">
                        <h3 className="text-2xl font-extrabold text-brand-dark mb-10 text-center uppercase tracking-widest opacity-80">
                            {t.stepsTitle}
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {t.steps.map((step, idx) => (
                                <div key={idx} className="text-center relative">
                                    {idx < 3 && (
                                        <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-gray-200 -z-0" />
                                    )}
                                    <div className="w-12 h-12 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 relative z-10 shadow-lg">
                                        {idx + 1}
                                    </div>
                                    <p className="font-bold text-brand-dark text-sm md:text-base px-2 leading-tight">
                                        {step}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="text-center mt-10">
                            <button 
                                onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
                                className="bg-brand-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95 inline-flex items-center gap-2"
                            >
                                <Send size={20} />
                                {t.cta}
                            </button>
                        </div>
                    </div>

                </section>

                <div>
                    <Contact language={language} currentPage="russia" />
                </div>

                <SeoBlock language={language} onNavigate={onNavigate || (() => {})} currentPage="russia" />
                <Footer language={language} />
                <FloatingContact />
            </main>
        </div>
    )
}
