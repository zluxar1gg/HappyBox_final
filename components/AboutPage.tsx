import React, { useEffect, useState } from 'react';
import { Header } from './Header';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { FloatingContact } from './FloatingContact';
import { Breadcrumbs } from './Breadcrumbs';
import { Language } from '../utils/translations';
import { pageFaqs } from '../utils/pageFaqs';
import {
  MapPin,
  Clock,
  ChevronDown,
  ArrowRight,
  Send,
  AlertCircle,
  Ban,
  CheckCircle2,
} from 'lucide-react';

interface AboutPageProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onBack?: () => void;
  onNavigate: (page: string, sectionId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  language,
  setLanguage,
  onBack,
  onNavigate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isRu = language === 'ru';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const renderLink = (target: string, label: string) => {
    const prefix = isRu ? '/ru' : '';
    const cleanTarget = target.replace(/^\/+/, '');
    const href = `${prefix}/${cleanTarget}`;
    return (
      <a
        href={href}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          onNavigate(cleanTarget);
        }}
        className="text-brand-blue underline underline-offset-4 decoration-brand-blue/40 hover:decoration-brand-blue font-semibold transition-colors"
      >
        {label}
      </a>
    );
  };

  const faqItems = pageFaqs.pages.about[language];

  const timeline = isRu
    ? [
        {
          period: '2016 - 2019',
          title: 'Первые выкупы и сборные посылки',
          text: 'Начинали с помощи частным покупателям на Taobao и локальных рынках юга Китая: проверяли размеры, переписывались с продавцами и объединяли разрозненные заказы в одну коробку.',
        },
        {
          period: '2020 - 2022',
          title: 'Свои склады в Шэньчжэне и Гуанчжоу',
          text: 'Открыли собственные площадки приёмки в районе Баоань (Шэньчжэнь) и Байюнь (Гуанчжоу). Выстроили штатный контроль качества с фотоотчётами, переупаковкой и прямыми отправками на Amazon FBA.',
        },
        {
          period: '2023 - 2026',
          title: 'От 0.1 кг до коммерческих партий под ключ',
          text: 'Сегодня команда работает сразу с двумя сценариями: посылки от 0.1 кг с маркетплейсов без комиссии и оптовый импорт с 1688 и фабрик, с оплатой инвойсов, маркировкой и доставкой DDP в 12+ стран.',
        },
      ]
    : [
        {
          period: '2016 - 2019',
          title: 'Early sourcing and consolidated parcels',
          text: 'We started by helping individual buyers order from Taobao and local South China markets: checking sizing, chatting with sellers in Chinese, and packing scattered orders into a single box.',
        },
        {
          period: '2020 - 2022',
          title: 'Dedicated hubs in Shenzhen and Guangzhou',
          text: 'We opened our own receiving and prep hubs in Bao\'an (Shenzhen) and Baiyun (Guangzhou), built an in-house QC photo team, and launched direct prep and forwarding for Amazon FBA.',
        },
        {
          period: '2023 - 2026',
          title: 'From 0.1 kg parcels to full commercial freight',
          text: 'Today our team supports both personal orders starting from 0.1 kg with 0% buying fee and wholesale sourcing from 1688 and direct factories, with supplier payment support and DDP freight to 12+ destinations.',
        },
      ];

  const departments = isRu
    ? [
        {
          num: '01',
          title: 'Отдел выкупа и переговоров',
          text: 'Проверяет рейтинг магазина, реальное наличие, сроки отгрузки и условия возврата до оплаты. Ведёт переписку с продавцами и фабриками на китайском языке и оформляет выкуп без наценки к цене площадки.',
        },
        {
          num: '02',
          title: 'Складская команда и QC',
          text: (
            <>
              Принимает входящие трек-номера, взвешивает груз, делает{' '}
              {renderLink('inspection', 'фото- и видеоотчёты проверки качества')}, убирает лишнюю заводскую тару и готовит маркировку (FNSKU, «Честный Знак», защитную обрешётку) на нашем{' '}
              {renderLink('warehousing', 'складе в Китае')}.
            </>
          ),
        },
        {
          num: '03',
          title: 'Логистика и таможенный комплаенс',
          text: 'Подбирает канал под категорию товара (авиа, море LCL, ЖД, авто TIR), готовит паспорта безопасности MSDS и UN38.3 для электроники с батареями, инвойсы и экспортные документы.',
        },
        {
          num: '04',
          title: 'Клиентская поддержка (5 языков)',
          text: 'Персональные менеджеры отвечают на русском, английском, китайском, испанском и немецком языках. Без автоответчиков и переключения на случайных операторов на каждом этапе заказа.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Sourcing and supplier negotiations',
          text: 'Checks store ratings, actual stock availability, dispatch timelines, and return terms before payment. Communicates with sellers and factories in Mandarin and places orders with zero markup.',
        },
        {
          num: '02',
          title: 'Warehouse and QC team',
          text: (
            <>
              Logs incoming tracking numbers, weighs cartons, runs{' '}
              {renderLink('inspection', 'photo and video quality inspections')}, removes bulky packaging, and applies FNSKU or custom compliance labels inside our{' '}
              {renderLink('warehousing', 'China consolidation warehouse')}.
            </>
          ),
        },
        {
          num: '03',
          title: 'Freight and customs compliance',
          text: 'Selects the right lane for your goods (Air, Sea LCL, Rail, or TIR Road), prepares MSDS and UN38.3 safety files for battery electronics, and manages export paperwork and DDP clearance.',
        },
        {
          num: '04',
          title: 'Human support in 5 languages',
          text: 'Dedicated managers assist you in English, Russian, Chinese, Spanish, and German. No chatbots and no ticket queues when you need a quick answer on an active shipment.',
        },
      ];

  const problemCases = isRu
    ? [
        {
          title: 'Продавец прислал брак или не тот размер/цвет',
          text: 'Мы замечаем несоответствие ещё на приёмке в Шэньчжэне или Гуанчжоу. Товар не уезжает за границу: менеджер открывает возврат или обмен внутри Китая бесплатно, вы оплачиваете только внутреннюю пересылку по Китаю по тарифу курьерской службы.',
        },
        {
          title: 'Поставщик тянет с отгрузкой или перестал отвечать',
          text: 'Отдел выкупа связывается с продавцом напрямую в WeChat или на площадке, уточняет реальную дату отправки или оформляет возврат средств, чтобы деньги не зависли в заказе.',
        },
        {
          title: 'Фабрика прислала огромную полупустую коробку',
          text: 'Перед расчётом международной доставки склад переупаковывает товар компактнее, убирает лишний картон и пустоты, чтобы вы не переплачивали за воздух по объёмному весу.',
        },
        {
          title: 'Повреждение или утеря груза в пути',
          text: 'На международный участок можно подключить страховку All-Risk, которая покрывает заявленную стоимость груза от подтверждённой утери или повреждения во время транспортировки.',
        },
      ]
    : [
        {
          title: 'Seller sends a defective item or wrong size/color',
          text: 'We catch mismatches at receiving in Shenzhen or Guangzhou before the box ever leaves China. Our team files the domestic return or exchange for free (you only cover local Chinese courier postage).',
        },
        {
          title: 'Supplier delays dispatch or stops replying',
          text: 'Our buyers follow up directly in Chinese via the marketplace or WeChat to confirm the real ship date or trigger a refund before your funds get stuck.',
        },
        {
          title: 'Factory ships oversized cartons full of empty air',
          text: 'Before international dispatch, our warehouse team removes bloated factory cartons and repacks items tightly so you do not overpay on volumetric weight.',
        },
        {
          title: 'Cargo is damaged or lost in international transit',
          text: 'Optional All-Risk cargo insurance covers your declared item value against verified loss or handling damage from our Chinese warehouse to final delivery.',
        },
      ];

  const locations = isRu
    ? [
        {
          role: 'Координация и офис',
          city: 'Главный офис в Шэньчжэне',
          address: '27B, Nanjinyuan Building, Shenzhen, Guangdong, China',
          desc: 'Здесь работают менеджеры выкупа, отдел логистики, расчёт тарифов и согласование коммерческих поставок. Удобная связь с Гонконгом и экспортными терминалами.',
        },
        {
          role: 'Основной хаб фулфилмента',
          city: 'Склад в Шэньчжэне (Bao\'an)',
          address: 'Yue Sheng 3rd Rd, Fuhai, Bao\'an District, Shenzhen, China',
          desc: 'Рядом с международным аэропортом Шэньчжэня, портами Shekou и Yantian и границей с Гонконгом. Быстрый старт для электроники, товаров с батареями, авиаотправок и препа Amazon FBA.',
        },
        {
          role: 'Близко к оптовым рынкам',
          city: 'Склад в Гуанчжоу (Baiyun)',
          address: 'Sanyuanli Ave & Xinshi Rd, Baiyun District, Guangzhou, China',
          desc: 'В центре оптовых рынков одежды, обуви, сумок и фурнитуры. Поставщики из Гуанчжоу и Фошаня доставляют сюда груз с минимальными расходами на локальную перевозку по Китаю.',
        },
      ]
    : [
        {
          role: 'Coordination & Desk',
          city: 'Shenzhen Head Office',
          address: '27B, Nanjinyuan Building, Shenzhen, Guangdong, China',
          desc: 'Home to our purchasing specialists, freight routing desk, and client managers. Direct coordination with suppliers and Hong Kong export corridors.',
        },
        {
          role: 'Primary Fulfillment Hub',
          city: 'Shenzhen Warehouse (Bao\'an)',
          address: 'Yue Sheng 3rd Rd, Fuhai, Bao\'an District, Shenzhen, China',
          desc: 'Close to Shenzhen airport, Shekou/Yantian ports, and Hong Kong access. Built for fast air dispatch, battery-safe electronics routing, QC inspection, and Amazon FBA prep.',
        },
        {
          role: 'Wholesale Market Hub',
          city: 'Guangzhou Warehouse (Baiyun)',
          address: 'Sanyuanli Ave & Xinshi Rd, Baiyun District, Guangzhou, China',
          desc: 'Positioned near major apparel, footwear, leather goods, and accessory wholesale markets so local suppliers and Foshan factories drop off goods quickly and cheaply.',
        },
      ];

  const boundaries = isRu
    ? [
        'Не ставим ботов в поддержку вместо живых менеджеров.',
        'Не прячем комиссию в курсе валют и не берём доплату за приём входящих коробок.',
        'Не обещаем «доставку за 3 дня» в пиковые периоды и китайские праздники, а заранее предупреждаем о графике.',
        'Не принимаем запрещённые к международной перевозке и нелегальные категории товаров.',
      ]
    : [
        'We do not put automated chatbots between you and an active order manager.',
        'We do not hide extra fees inside parcel receiving, basic repacking, or marketplace buying.',
        'We do not promise unrealistic transit times during peak seasons or factory closures without sharing real schedules.',
        'We do not accept prohibited, hazardous-unregulated, or illegal cargo categories.',
      ];

  const navigationPicks = isRu
    ? [
        { target: 'taobao', label: 'Выкуп с Taobao' },
        { target: '1688', label: 'Закупки на 1688' },
        { target: 'poizon', label: 'Оригиналы с Poizon' },
        { target: 'alibaba', label: 'Фабрики на Alibaba' },
        { target: 'warehousing', label: 'Склад и консолидация' },
        { target: 'inspection', label: 'Инспекция в Китае' },
        { target: 'amazon', label: 'Amazon FBA США' },
        { target: 'amazon-canada', label: 'Amazon FBA Канада' },
        { target: 'destinations', label: 'Все 12+ стран доставки' },
      ]
    : [
        { target: 'taobao', label: 'Taobao Buying Agent' },
        { target: '1688', label: '1688 Wholesale Sourcing' },
        { target: 'poizon', label: 'Poizon Authentication' },
        { target: 'alibaba', label: 'Alibaba Supplier Orders' },
        { target: 'warehousing', label: 'China Warehousing' },
        { target: 'inspection', label: 'Quality Inspection' },
        { target: 'amazon', label: 'Amazon FBA USA' },
        { target: 'amazon-canada', label: 'Amazon FBA Canada' },
        { target: 'destinations', label: 'All 12+ Shipping Routes' },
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
        {/* Hero Section */}
        <section className="py-12 lg:py-20 bg-cream">
          <div className="container mx-auto px-6 xl:px-0 max-w-6xl">
            <div className="mb-6">
              <Breadcrumbs
                language={language}
                onNavigate={onNavigate}
                items={[
                  {
                    label: isRu ? 'О компании' : 'About Us',
                  },
                ]}
              />
            </div>

            <div className="max-w-5xl">
              <p className="text-xs md:text-sm font-bold uppercase tracking-wider text-brand-blue mb-4">
                {isRu ? 'О команде HappyBox · С 2016 года' : 'About HappyBox Team · Since 2016'}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] text-brand-dark mb-6 tracking-tight text-balance">
                {isRu
                  ? 'Команда HappyBox в Китае: выкуп и доставка без лишних посредников'
                  : 'HappyBox in China: purchasing and freight managed by a live team'}
              </h1>

              <p className="text-lg md:text-xl text-gray-700 font-medium leading-relaxed mb-8">
                {isRu
                  ? 'Мы работаем в Шэньчжэне и Гуанчжоу с 2016 года. Помогаем частным покупателям, селлерам маркетплейсов и бизнесу общаться с китайскими поставщиками, проверять товар до отправки и доставлять грузы по всему миру с живой поддержкой без ботов.'
                  : 'Operating from Shenzhen and Guangzhou since 2016, we help individual shoppers, marketplace sellers, and commercial importers talk to Chinese suppliers, inspect cargo before dispatch, and ship worldwide with real human support.'}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-brand-blue text-white px-7 py-4 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-sm active:scale-95 inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <Send size={18} />
                  {isRu ? 'Связаться с командой' : 'Talk to Our Team'}
                </button>
                <button
                  onClick={() => document.getElementById('warehouses')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-brand-dark border border-gray-200 px-6 py-4 rounded-xl font-bold hover:border-brand-blue/40 hover:text-brand-blue transition-all inline-flex items-center gap-2 whitespace-nowrap"
                >
                  {isRu ? 'Адреса офиса и складов' : 'Office & Warehouse Hubs'}
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Main White Content Sheet */}
        <section className="py-14 lg:py-20 bg-white rounded-[44px] mb-10 container mx-auto shadow-sm px-6 lg:px-16 border border-gray-100">
          <div className="max-w-5xl mx-auto space-y-20">
            {/* 1. Evolution Timeline */}
            <div>
              <div className="max-w-3xl mb-10">
                <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-4 tracking-tight">
                  {isRu ? 'Как развивался HappyBox с 2016 года' : 'How HappyBox grew from 2016 to today'}
                </h2>
                <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
                  {isRu
                    ? 'Мы не начинали как агентство-посредник на удалёнке. Инфраструктура строилась прямо в провинции Гуандун под реальные запросы покупателей и импортёров.'
                    : 'We did not start as a remote broker. Our operations grew inside Guangdong Province around real day-to-day purchasing and freight challenges.'}
                </p>
              </div>

              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {timeline.map((step, idx) => (
                  <div
                    key={idx}
                    className="py-6 md:py-7 flex flex-col md:flex-row md:items-start gap-3 md:gap-10"
                  >
                    <div className="md:w-44 shrink-0">
                      <span className="inline-block text-sm md:text-base font-extrabold uppercase tracking-wider text-brand-blue tabular-nums">
                        {step.period}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-brand-dark mb-2 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-sm md:text-base text-gray-700 font-medium leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Team Under the Hood */}
            <div className="pt-8 border-t border-gray-100">
              <div className="max-w-3xl mb-8">
                <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-4 tracking-tight">
                  {isRu ? 'Как устроена команда изнутри' : 'How the team works behind every shipment'}
                </h2>
                <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
                  {isRu
                    ? 'Вместо одного универсального оператора заказ проходит через профильные отделы в Китае, чтобы каждый этап проверялся на месте.'
                    : 'Instead of passing tickets around call centers, every order moves through specialized teams working directly on the ground in China.'}
                </p>
              </div>

              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {departments.map((dept, idx) => (
                  <div
                    key={idx}
                    className="py-6 md:py-7 flex flex-col md:flex-row md:items-start gap-4 md:gap-10"
                  >
                    <div className="md:w-80 shrink-0">
                      <div className="text-xs font-bold text-brand-blue mb-1 tabular-nums">
                        {dept.num}.
                      </div>
                      <h3 className="text-lg font-bold text-brand-dark leading-snug">
                        {dept.title}
                      </h3>
                    </div>
                    <p className="flex-1 text-sm md:text-base text-gray-700 font-medium leading-relaxed">
                      {dept.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Problem Handling Protocol */}
            <div className="pt-8 border-t border-gray-100">
              <div className="max-w-3xl mb-8">
                <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-4 tracking-tight">
                  {isRu ? 'Что мы делаем, если что-то пошло не так' : 'What happens if something goes wrong'}
                </h2>
                <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
                  {isRu
                    ? 'При заказе из Китая важнее всего не обещания, а понятный порядок действий в спорной ситуации. Вот как мы решаем типовые проблемы.'
                    : 'When sourcing across borders, real trust comes from having a clear protocol before a box leaves China. Here is how we handle common issues.'}
                </p>
              </div>

              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {problemCases.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-6 md:py-7 flex flex-col md:flex-row md:items-start gap-3 md:gap-10"
                  >
                    <div className="md:w-80 shrink-0 flex items-start gap-3">
                      <AlertCircle size={20} className="text-brand-blue shrink-0 mt-1" />
                      <h3 className="text-lg font-bold text-brand-dark leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="flex-1 text-sm md:text-base text-gray-700 font-medium leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Office and Warehouses (E-E-A-T) */}
            <div id="warehouses" className="pt-8 border-t border-gray-100 scroll-mt-28">
              <div className="max-w-3xl mb-10">
                <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-4 tracking-tight">
                  {isRu
                    ? 'Наш офис и склады в Шэньчжэне и Гуанчжоу'
                    : 'Our office and warehouses in Shenzhen & Guangzhou'}
                </h2>
                <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
                  {isRu
                    ? 'Два разных города в дельте Жемчужной реки и прямая связка с Гонконгом закрывают и экспресс-отправки с электроникой, и оптовые закупки с фабрик.'
                    : 'Operating across both cities in the Pearl River Delta with Hong Kong access covers express electronics lanes as well as wholesale market drop-offs.'}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {locations.map((loc, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl p-6 md:p-7 border border-gray-200/80 flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
                        {loc.role}
                      </div>
                      <h3 className="text-lg font-bold text-brand-dark mb-3">
                        {loc.city}
                      </h3>
                      <div className="flex items-start gap-2 text-xs md:text-sm font-semibold text-brand-dark bg-cream/70 rounded-xl p-3 mb-4">
                        <MapPin size={16} className="text-brand-blue shrink-0 mt-0.5" />
                        <span>{loc.address}</span>
                      </div>
                      <p className="text-sm text-gray-700 font-medium leading-relaxed">
                        {loc.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Principles, Boundaries, Schedule & 3PL */}
            <div className="pt-8 border-t border-gray-100 space-y-6">
              <div className="bg-cream/60 rounded-3xl p-6 md:p-8 border border-gray-100">
                <h2 className="text-2xl font-extrabold text-brand-dark mb-5 tracking-tight">
                  {isRu ? 'Как мы НЕ работаем' : 'Clear rules we stick to'}
                </h2>
                <ul className="space-y-4">
                  {boundaries.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-gray-700 font-medium leading-relaxed">
                      <Ban size={18} className="text-gray-400 shrink-0 mt-1" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-gray-600 font-medium leading-relaxed">
                  {isRu ? (
                    <>
                      График фабрик и логистики в КНР зависит от национальных выходных, поэтому перед крупной закупкой мы советуем сверять сроки по нашему{' '}
                      {renderLink('blog/chinese-holidays-calendar-2026', 'календарю китайских праздников на 2026 год')}.
                    </>
                  ) : (
                    <>
                      Factory and carrier schedules in China shift around national breaks, so we recommend checking our{' '}
                      {renderLink('blog/chinese-holidays-calendar-2026', '2026 Chinese holidays calendar')} before planning peak-season runs.
                    </>
                  )}
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200/80 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-light text-brand-blue flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-brand-dark">
                    {isRu ? 'Режим работы и 3PL-приёмка' : 'Hours & self-shipped cargo'}
                  </h3>
                </div>

                <div className="space-y-3 text-sm md:text-base text-gray-700 font-medium leading-relaxed">
                  <p>
                    <strong className="text-brand-dark">
                      {isRu ? 'Часовой пояс: ' : 'Time zone: '}
                    </strong>
                    {isRu
                      ? 'команда и склады работают по времени Китая (UTC+8, CST) с понедельника по субботу.'
                      : 'managers and receiving hubs operate on China Standard Time (UTC+8), Monday through Saturday.'}
                  </p>
                  <p className="flex items-start gap-2.5">
                    <CheckCircle2 size={18} className="text-brand-blue shrink-0 mt-1" />
                    <span>
                      {isRu
                        ? 'На склады в Шэньчжэне и Гуанчжоу можно отправлять заказы не только через наш выкуп, но и напрямую от ваших собственных фабрик и продавцов (3PL / самовыкуп).'
                        : 'You do not have to buy through us to use our warehouses: you can ship inventory directly from your own factories or marketplace accounts to our hubs for QC and forwarding.'}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* 6. Key Services & Destinations Directory */}
            <div className="pt-8 border-t border-gray-100">
              <h2 className="text-2xl font-extrabold text-brand-dark mb-3 tracking-tight">
                {isRu ? 'Куда перейти дальше' : 'Explore our platforms and routes'}
              </h2>
              <p className="text-sm md:text-base text-gray-600 font-medium mb-6 max-w-2xl">
                {isRu
                  ? 'Подробные условия, формулы объёмного веса и тарифы собраны в профильных разделах сайта:'
                  : 'Detailed prep rules, platform guides, and transit rates are available in the dedicated sections below:'}
              </p>
              <div className="flex flex-wrap gap-3">
                {navigationPicks.map((item) => {
                  const prefix = isRu ? '/ru' : '';
                  const href = `${prefix}/${item.target}`;
                  return (
                    <a
                      key={item.target}
                      href={href}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                        e.preventDefault();
                        onNavigate(item.target);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-cream hover:bg-brand-light/60 text-brand-dark hover:text-brand-blue font-semibold text-sm transition-colors border border-gray-200/70 whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* 7. FAQ Section */}
            <div className="pt-8 border-t border-gray-100">
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-8 tracking-tight">
                {isRu ? 'Частые вопросы о команде и работе с нами' : 'Common questions about working with HappyBox'}
              </h2>
              <div className="space-y-3">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-gray-200/80 bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-cream/40 transition-colors"
                      >
                        <span className="font-bold text-base md:text-lg text-brand-dark leading-snug">
                          {item.question}
                        </span>
                        <ChevronDown
                          size={20}
                          className={`text-gray-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-brand-blue' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm md:text-base text-gray-700 font-medium leading-relaxed border-t border-gray-100 pt-4">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <div>
          <Contact language={language} currentPage="about" />
        </div>
      </main>

      <Footer language={language} />
      <FloatingContact />
    </div>
  );
};
