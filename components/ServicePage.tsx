
import React, { useEffect } from 'react';
import { Header } from './Header';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { SeoBlock } from './SeoBlock';
import { Language, translations } from '../utils/translations';
import { FloatingContact } from './FloatingContact';
import { Breadcrumbs } from './Breadcrumbs';
import { MarketplaceDestinations } from './MarketplaceDestinations';
import { 
    CheckCircle2, 
    Search, 
    ClipboardCheck, 
    Send,
    Lightbulb,
    Package,
    Link,
    Globe,
    XCircle,
    ShieldCheck,
    ArrowRight,
    PackageCheck
} from 'lucide-react';
import { trackLead } from '../utils/analytics';

interface ServicePageProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  serviceId: 'inspection' | 'warehousing' | 'tmall';
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

const serviceImages: Record<string, string> = {
    'tmall': 'https://wsrv.nl/?url=i.ibb.co/6762BbbX/tmall.webp&w=400&output=webp'
};

export const ServicePage: React.FC<ServicePageProps> = ({ language, setLanguage, serviceId, onBack, onNavigate }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const t = translations[language].servicePages[serviceId];
    
    if (!t) {
        return (
            <div className="min-h-screen bg-cream pt-20 flex items-center justify-center">
                <div className="text-center p-8">
                    <h1 className="text-2xl font-bold mb-4 text-brand-dark">Service Not Found</h1>
                    <p className="text-gray-600 mb-6">Sorry, the requested service page "{serviceId}" could not be loaded.</p>
                    <p className="text-xs text-gray-400 mb-6">Debug: Language={language}, ServiceID={serviceId}</p>
                    <button 
                        onClick={onBack} 
                        className="bg-brand-blue text-white px-6 py-2 rounded-xl font-bold hover:bg-brand-dark transition-colors"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    // Helper to safely access potential new fields (they might be undefined on other service pages)
    const extraContent = t as any; 

    const handleAction = () => {
        trackLead('telegram', 'hero', 'click');
        const contactSection = document.getElementById('contacts');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleBeyondClick = (item: any) => {
        if (item.id && onNavigate) {
            onNavigate(item.id);
        } else {
            handleAction();
        }
    };

    // Helper for bold text parsing (**text**)
    const renderText = (text: string) => {
        const parts = text.split('**');
        return parts.map((part, index) => 
            index % 2 === 1 ? <span key={index} className="font-bold text-brand-dark">{part}</span> : part
        );
    };

    const breadcrumbItems = serviceId === 'tmall'
        ? [
            { label: language === 'ru' ? 'Выкуп с площадок' : 'Sourcing Services', path: 'home#services' },
            { label: language === 'ru' ? 'Посредник Tmall' : 'Tmall Agent' }
          ]
        : [
            { label: language === 'ru' ? 'Услуги и сервисы' : 'Services & Tools', path: 'home#services' },
            {
              label: serviceId === 'inspection'
                ? (language === 'ru' ? 'Инспекция и проверка качества' : 'Quality Control & Inspection')
                : (language === 'ru' ? 'Склад и консолидация в Китае' : 'Free China Warehousing')
            }
          ];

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
                                items={breadcrumbItems}
                            />
                         </div>
                         <div className="max-w-4xl mx-auto text-center">
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-brand-dark mb-8 tracking-tight">
                                    {t.title}
                                </h1>

                                {/* 0% Commission Badge ONLY for Tmall */}
                                {serviceId === 'tmall' && (
                                    <div className="mb-8 animate-fade-in">
                                         <div className="inline-block bg-brand-yellow px-6 py-2 rounded-full shadow-sm hover:shadow-md transition-all cursor-default">
                                            <span className="text-base font-bold text-brand-dark tracking-wide">
                                                {language === 'en' ? '0% Service Fee / Commission' : '0% Комиссия за выкуп'}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                <p className="text-lg md:text-xl text-gray-700 font-medium leading-relaxed max-w-2xl mx-auto mb-10">
                                    {t.desc}
                                </p>
                         </div>
                    </div>
                    {/* Background blob */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white rounded-full blur-3xl opacity-50 -z-0 pointer-events-none"></div>
                </section>

                <section className="py-12 bg-white rounded-[50px] mb-8 container mx-auto shadow-sm p-8 lg:p-20 max-w-5xl">
                    
                    {/* Why You Need (Supports both simple text and new 'Problems vs Solution' layout) */}
                    {extraContent.whyNeed && (
                        <div className="mb-16 max-w-4xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-10 text-center tracking-tight">{extraContent.whyNeed.title}</h2>
                            
                            {/* Check if we have the new 'problems' array */}
                            {extraContent.whyNeed.problems ? (
                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Problems Column */}
                                    <div className="bg-red-50/50 p-8 rounded-[30px] border border-red-100">
                                        <div className="flex items-center gap-2 mb-6 text-red-600 font-bold uppercase tracking-wider text-sm">
                                            <XCircle size={18} /> {language === 'en' ? 'The Problem' : 'Проблема'}
                                        </div>
                                        <ul className="space-y-4">
                                            {extraContent.whyNeed.problems.map((prob: string, idx: number) => (
                                                <li key={idx} className="flex gap-3 items-start">
                                                    <XCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                                                    <span className="text-base text-gray-700 font-medium leading-relaxed">{prob}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Solution Column */}
                                    <div className="bg-green-50/50 p-8 rounded-[30px] border border-green-100">
                                        <div className="flex items-center gap-2 mb-6 text-green-700 font-bold uppercase tracking-wider text-sm">
                                            <CheckCircle2 size={18} /> {extraContent.whyNeed.solutionTitle || (language === 'en' ? 'The Solution' : 'Наше решение')}
                                        </div>
                                        <p className="text-base text-gray-700 font-medium leading-relaxed">
                                            {extraContent.whyNeed.solution}
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                // Fallback for old simple text structure
                                <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed text-center max-w-3xl mx-auto">
                                    {extraContent.whyNeed.text}
                                </p>
                            )}
                        </div>
                    )}

                    {/* OPTIONAL: How It Works (Steps) - Compact Cards */}
                    {extraContent.howItWorks && (
                        <div className="mb-16">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-10 text-center tracking-tight">
                                {extraContent.howItWorks.title}
                            </h2>
                            
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                                {extraContent.howItWorks.steps.map((step: any, idx: number) => {
                                    // Icons mapping based on index
                                    const stepIcons = [Search, Link, ClipboardCheck, Package, Send];
                                    const StepIcon = stepIcons[idx] || CheckCircle2;
                                    
                                    return (
                                        <div key={idx} className="bg-white p-5 rounded-[25px] shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-all hover:border-brand-blue/20 group">
                                            {/* Header Row: Number, Title, Icon */}
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-white border-2 border-brand-light text-brand-blue flex items-center justify-center font-black text-base flex-shrink-0 shadow-sm group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-colors">
                                                        {idx + 1}
                                                    </div>
                                                    <h3 className="font-bold text-lg text-brand-dark leading-tight mt-1">
                                                        {step.title}
                                                    </h3>
                                                </div>
                                                <StepIcon className="w-5 h-5 text-gray-300 group-hover:text-brand-blue transition-colors flex-shrink-0" />
                                            </div>
                                            
                                            {/* Description Row - FULL WIDTH */}
                                            <p className="text-sm text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                                                {step.desc}
                                            </p>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}

                    {/* OPTIONAL: Pro Tip (Highlighted Box) */}
                    {extraContent.proTip && (
                        <div className="mb-16 bg-brand-yellow/10 border-2 border-brand-yellow/50 p-8 rounded-[30px] relative overflow-hidden">
                            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
                                <div className="w-16 h-16 rounded-full bg-brand-yellow flex-shrink-0 flex items-center justify-center text-brand-dark shadow-sm">
                                    <Lightbulb size={32} />
                                </div>
                                <div>
                                    <h2 className="text-xl md:text-2xl font-bold text-brand-dark mb-3 tracking-wide">
                                        {extraContent.proTip.title}
                                    </h2>
                                    <p className="text-base text-brand-dark/90 font-medium leading-relaxed whitespace-pre-line">
                                        {renderText(extraContent.proTip.text)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Features Grid (Updated to support rich descriptions) */}
                    <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-10 text-center tracking-tight mt-12">
                        {extraContent.benefitsTitle || (language === 'en' ? 'Key Benefits' : 'Ключевые преимущества')}
                    </h2>
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-12">
                        {t.features.map((feature, idx) => {
                            // Check if feature is string or object
                            const isString = typeof feature === 'string';
                            const title = isString ? feature : (feature as any).title;
                            const desc = isString ? null : (feature as any).desc;
                            
                            // Check for "Free" keyword for highlighting
                            const isFree = title.toLowerCase().includes('free') || title.toLowerCase().includes('бесплатн');

                            return (
                                <div key={idx} className={`flex gap-4 items-start p-6 rounded-[25px] border transition-colors ${
                                    isFree ? 'bg-green-50 border-green-100 hover:border-green-200' : 'bg-gray-50 border-gray-100 hover:border-brand-blue/20'
                                }`}>
                                    <div className={`mt-1 flex-shrink-0 ${isFree ? 'text-green-600' : 'text-brand-blue'}`}>
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <div>
                                        <h3 className={`text-lg font-bold leading-snug mb-1 ${isFree ? 'text-green-800' : 'text-brand-dark'}`}>
                                            {title}
                                        </h3>
                                        {desc && (
                                            <p className={`text-sm font-medium leading-relaxed ${isFree ? 'text-green-700/80' : 'text-gray-600'}`}>
                                                {desc}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* NEW Beyond Section Layout (Grid Buttons + Highlighted Box) */}
                    {extraContent.beyond && (
                        <div className="mb-12 pt-8 border-t border-gray-100">
                             <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-10 text-center tracking-tight">
                                {extraContent.beyond.title}
                            </h2>
                            
                            {/* 1. The Grid of Service Links */}
                            <div className="grid md:grid-cols-2 gap-4 mb-6">
                                {extraContent.beyond.items.filter((item: any) => item.id).map((item: any, idx: number) => {
                                    const imageUrl = serviceImages[item.id];
                                    const href = `${language === 'ru' ? '/ru' : ''}/${item.id}`;
                                    
                                    return (
                                        <a 
                                            key={idx}
                                            href={href}
                                            onClick={(e) => {
                                                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                                                e.preventDefault();
                                                handleBeyondClick(item);
                                            }}
                                            className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md cursor-pointer hover:border-brand-blue/20 transition-all group flex items-center justify-between text-left"
                                        >
                                            <div className="flex items-center gap-4 overflow-hidden">
                                                <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center bg-white border border-gray-50 overflow-hidden">
                                                    {imageUrl ? (
                                                        <img src={imageUrl} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <Globe className="text-brand-blue" size={24} />
                                                    )}
                                                </div>
                                                <div className="flex flex-col min-w-0">
                                                    <h3 className="font-bold text-lg text-brand-dark leading-tight group-hover:text-brand-blue transition-colors truncate">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-xs text-gray-500 font-medium leading-snug truncate pr-2">
                                                        {item.desc}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-gray-300 group-hover:text-brand-blue transition-colors flex-shrink-0">
                                                <ArrowRight size={20} />
                                            </div>
                                        </a>
                                    )
                                })}
                            </div>

                            {/* 2. The Highlighted Consolidation Info Box */}
                            {extraContent.beyond.items.filter((item: any) => !item.id).map((item: any, idx: number) => (
                                <div key={idx} className="bg-brand-blue/5 border border-brand-blue/10 p-6 rounded-[25px] flex flex-col md:flex-row items-center gap-6 text-center md:text-left relative overflow-hidden">
                                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-brand-blue shadow-sm flex-shrink-0 z-10">
                                        <PackageCheck size={28} />
                                    </div>
                                    <div className="z-10">
                                        <h3 className="font-bold text-xl text-brand-dark mb-2">{item.title}</h3>
                                        <p className="text-brand-dark/80 font-medium leading-relaxed text-sm md:text-base">
                                            {renderText(item.desc)}
                                        </p>
                                    </div>
                                    {/* Decorative background element */}
                                    <div className="absolute right-0 bottom-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl -mr-10 -mb-10"></div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* OPTIONAL: Shipping Info (Bottom Block) - ENHANCED FOR DDP */}
                    {extraContent.shippingInfo && (
                        <div className="mb-12 bg-green-50/50 p-8 rounded-[30px] border border-green-100 text-center md:text-left relative overflow-hidden mt-8">
                            {/* DDP Badge */}
                            {serviceId === 'tmall' && (
                                <div className="absolute top-0 right-0 bg-green-200 text-green-800 text-[10px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-widest">
                                    {language === 'en' ? '🛡️ NO Customs Fees' : '🛡️ Без доплат при получении'}
                                </div>
                            )}

                            <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
                                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-green-600 shadow-sm flex-shrink-0">
                                    {serviceId === 'tmall' ? <ShieldCheck size={32} /> : <Globe size={32} />}
                                </div>
                                <div>
                                    <h2 className="text-xl md:text-2xl font-bold text-brand-dark mb-2 leading-tight">
                                        {extraContent.shippingInfo.title}
                                    </h2>
                                    <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                                        {renderText(extraContent.shippingInfo.text)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* OPTIONAL: FAQ Section (synced with pageFaqs.ts FAQPage JSON-LD) */}
                    {extraContent.faq && extraContent.faq.items?.length > 0 && (
                        <div className="mt-12 mb-12 bg-brand-light/30 p-8 sm:p-10 rounded-[35px] border border-brand-blue/10 max-w-4xl mx-auto">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-8 text-center tracking-tight">
                                {extraContent.faq.title}
                            </h2>
                            <div className="space-y-6">
                                {extraContent.faq.items.map((item: { q: string; a: string }, idx: number) => (
                                    <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                                        <h3 className="font-bold text-lg text-brand-dark mb-2 leading-snug">
                                            {item.q}
                                        </h3>
                                        <p className="text-base text-gray-700 font-medium leading-relaxed">
                                            {item.a}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {serviceId === 'tmall' && (
                        <MarketplaceDestinations
                            language={language}
                            platformName="Tmall"
                            onNavigate={onNavigate}
                        />
                    )}

                    {(serviceId === 'inspection' || serviceId === 'warehousing') && (() => {
                        const prefix = language === 'ru' ? '/ru' : '';
                        const target = serviceId === 'inspection' ? 'warehousing' : 'inspection';
                        const href = `${prefix}/${target}`;
                        const isToWarehouse = serviceId === 'inspection';
                        const PromoIcon = isToWarehouse ? Package : ClipboardCheck;

                        const badge = isToWarehouse
                            ? (language === 'ru' ? 'Следующий шаг после проверки' : 'Next Step After QC')
                            : (language === 'ru' ? 'Выездной контроль на фабрике' : 'On-Site Factory QC');

                        const title = isToWarehouse
                            ? (language === 'ru'
                                ? 'Нужен склад и бесплатная консолидация в Китае?'
                                : 'Need Free Storage & Multi-Supplier Consolidation?')
                            : (language === 'ru'
                                ? 'Оптовая партия у нового поставщика? Проверьте её на фабрике'
                                : 'Bulk Order From a New Factory? Verify Before It Ships');

                        const desc = isToWarehouse
                            ? (language === 'ru'
                                ? 'После проверки партии мы примем груз в Шэньчжэне или Гуанчжоу, бесплатно сохраним до 30 дней, уберём лишнюю упаковку и объединим с заказами других фабрик.'
                                : 'Once your goods pass inspection, receive them at our Shenzhen or Guangzhou warehouses with 30 days free storage, repacking, and consolidation across suppliers.')
                            : (language === 'ru'
                                ? 'Входящий фотоотчёт на нашем складе бесплатен, а для крупных партий инспектор выезжает прямо на завод по всему Китаю за 24–48 часов (AQL, DUPRO, контроль погрузки).'
                                : 'Incoming warehouse photos are free, and for bulk factory runs our inspectors visit plants across China within 24–48 hours for AQL, DUPRO, and loading checks.');

                        const ctaLabel = isToWarehouse
                            ? (language === 'ru' ? 'Склад и консолидация' : 'Explore China Warehousing')
                            : (language === 'ru' ? 'Инспекция на фабрике' : 'Explore Factory Inspection');

                        return (
                            <div className="mb-12 bg-gray-50 border border-gray-200/80 rounded-[32px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-start gap-4 max-w-2xl">
                                    <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0 mt-0.5">
                                        <PromoIcon size={24} />
                                    </div>
                                    <div>
                                        <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-brand-blue mb-1">
                                            {badge}
                                        </span>
                                        <h3 className="text-lg sm:text-xl font-extrabold text-brand-dark leading-snug mb-1.5">
                                            {title}
                                        </h3>
                                        <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                                            {desc}
                                        </p>
                                    </div>
                                </div>

                                <a
                                    href={href}
                                    onClick={(e) => {
                                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                                        if (onNavigate) {
                                            e.preventDefault();
                                            onNavigate(target);
                                        }
                                    }}
                                    className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-brand-blue text-brand-dark hover:text-brand-blue font-bold text-sm sm:text-base px-5 py-3.5 rounded-2xl shadow-xs hover:shadow-md transition-all shrink-0 group"
                                >
                                    <span>{ctaLabel}</span>
                                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                                </a>
                            </div>
                        );
                    })()}

                    <div className="text-center mt-12">
                        <button 
                            onClick={handleAction}
                            className="bg-brand-dark text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-brand-blue transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98] inline-flex items-center gap-3"
                        >
                            <Send size={24} />
                            {t.startBtn}
                        </button>
                    </div>
                </section>

                <div className="scroll-mt-28">
                    <Contact language={language} currentPage={serviceId} />
                </div>
                
                <SeoBlock language={language} onNavigate={onNavigate} currentPage={serviceId as any} />
                <Footer language={language} />
                <FloatingContact />
            </main>
        </div>
    )
}
