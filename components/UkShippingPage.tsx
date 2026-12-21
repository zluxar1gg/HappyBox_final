import React, { useEffect } from 'react';
import { ShieldCheck, Plane, Truck, Anchor, Zap, Box, MapPin } from 'lucide-react';
import { Language } from '../utils/translations';
import { DestinationTemplate, DestinationContent } from './DestinationTemplate';

interface UkShippingPageProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onBack?: () => void;
  onNavigate?: (page: string) => void;
}

export const UkShippingPage: React.FC<UkShippingPageProps> = ({
  language,
  setLanguage,
  onBack,
  onNavigate,
}) => {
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

  const fullContent: Record<'en' | 'ru', DestinationContent> = {
    en: {
      badge: 'UK Direct Line',
      titlePrefix: 'Shipping from China to the UK:',
      titleHighlight: 'DDP Air, Rail & Sea Freight with VAT Paid from 0.1 kg',
      subtitle: (
        <>
          Skip HMRC paperwork, surprise import VAT bills, and UK courier holds. We move your cargo from Chinese suppliers directly to addresses across England, Scotland, Wales, and Northern Ireland on a fixed DDP rate, starting from{' '}
          <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">
            0.1 kg
          </span>
          .
        </>
      ),
      introTitle: 'Post-Brexit UK Customs Made Simple: GB EORI, HMRC CDS, and Import VAT Included',
      introText: (
        <>
          Since the UK left the EU customs union, freight into Britain requires separate clearance from continental{' '}
          {renderLink('eu', 'Europe')}. An EU EORI number no longer covers British ports, and shipments valued above £135 trigger standard 20% UK import VAT plus UK Global Tariff duties. With HappyBox DDP shipping, our team clears your goods into the UK under our own import setup and settles duties and VAT before final delivery. You get one final quote before dispatch, whether you are sending a personal parcel to London or restocking a warehouse in Birmingham or Manchester.
        </>
      ),
      methodsTitle: 'China to UK Shipping Rates & Transit Times (Same DDP Rates as EU)',
      methods: [
        {
          icon: Plane,
          title: 'Air Freight',
          tag: 'Priority',
          desc: 'Best for electronics, apparel, samples, and urgent stock going to LHR, EMA, or MAN.',
          price: 'From €9/kg',
          speed: '6-10 days',
          color: 'bg-blue-50 text-brand-blue',
        },
        {
          icon: Truck,
          title: 'Rail + Road Freight',
          tag: 'Best Value',
          desc: 'China-Europe rail into continental hubs with final truck transfer across the Channel.',
          price: 'From €2.5/kg',
          speed: '20-28 days',
          color: 'bg-orange-50 text-orange-600',
        },
        {
          icon: Anchor,
          title: 'Sea Freight',
          tag: 'Economy',
          desc: 'Lowest cost per kilo for furniture, heavy cartons, and wholesale LCL or bulk orders.',
          price: 'From €1.1/kg',
          speed: '35-45 days',
          color: 'bg-teal-50 text-teal-600',
        },
      ],
      whyTitle: 'How We Handle UK Orders from Our Shenzhen & Guangzhou Warehouses',
      whyIntro:
        'Everything that usually goes wrong on UK imports (bad labeling, damaged boxes, missing test reports) gets caught before your shipment leaves China.',
      benefits: [
        {
          icon: Box,
          title: 'Multi-Supplier Consolidation',
          desc: (
            <>
              We receive orders from {renderLink('1688', '1688')}, {renderLink('alibaba', 'Alibaba')}, {renderLink('taobao', 'Taobao')}, and independent factories at our{' '}
              {renderLink('warehousing', 'free Shenzhen warehouse')} (up to 30 days storage), remove wasted outer cartons, and ship everything together as one UK entry.
            </>
          ),
        },
        {
          icon: ShieldCheck,
          title: 'Pre-Shipment QC & Repacking',
          desc: (
            <>
              Before booking space to Britain, we run{' '}
              {renderLink('inspection', 'photo, video, and count checks')}. If a supplier ships the wrong size, faulty units, or poor packaging, it gets returned inside China instead of costing you a return freight bill from the UK.
            </>
          ),
        },
        {
          icon: Zap,
          title: 'GB Customs & VAT Handled Under DDP',
          desc: 'We manage export filing in China, UK Customs Declaration Service (CDS) entry, tariff classification, and 20% VAT settlement. If you run a UK VAT-registered company and prefer self-clearance with Postponed VAT Accounting (PVA), we can ship DAP/CIF with clean documents instead.',
        },
        {
          icon: MapPin,
          title: 'Nationwide UK Final-Mile Delivery',
          desc: 'After clearing Heathrow, Felixstowe, or Southampton, parcels and pallets go straight to your door or business address via DPD UK, Royal Mail, Evri, UPS, DHL, or UK pallet networks.',
        },
      ],
      fearsTitle: 'Common Questions About Shipping from China to the UK',
      fearsList: [
        {
          q: 'Do I need a GB EORI number or UK VAT registration to ship with you?',
          a: 'Not on our DDP service. We handle HMRC clearance and pay import duties and 20% VAT upfront on your behalf. If you are a UK business that wants to reclaim import VAT through Postponed VAT Accounting (PVA), we can clear under your own GB EORI and VAT number instead.',
        },
        {
          q: 'How does the £135 import threshold work in the UK?',
          a: 'Orders under £135 are subject to UK VAT at checkout rather than standard customs duty at the border. For commercial orders and consolidated shipments above £135, both UK Global Tariff duty (depends on HS code) and 20% import VAT apply. Under DDP, we calculate and include all of it in your quote.',
        },
        {
          q: 'What is the minimum weight or volume for UK shipping?',
          a: (
            <>
              Air shipping starts from{' '}
              <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">
                0.1 kg
              </span>
              , so private orders from {renderLink('poizon', 'Poizon')}, {renderLink('pinduoduo', 'Pinduoduo')}, or {renderLink('weidian', 'Weidian')} are welcome alongside commercial stock. Sea LCL typically starts from 1 CBM (around 50-100 kg depending on density).
            </>
          ),
        },
        {
          q: 'What if goods arrive damaged or go missing in transit?',
          a: 'We offer optional All-Risk transit insurance covering 100% of declared value from our Shenzhen warehouse to your UK delivery address. Checking goods before dispatch with QC photos also catches factory defects while they can still be refunded locally.',
        },
        {
          q: 'How do Chinese holidays or Channel delays affect UK delivery?',
          a: (
            <>
              {renderLink('blog/chinese-holidays-calendar-2026', 'Chinese New Year and Golden Week')} pause factory production and tighten air and sea capacity. On rail + road routes, EU-to-UK border checks at Dover or Eurotunnel can add 1-2 days during peak weeks, so we build buffer time into every schedule.
            </>
          ),
        },
      ],
      stepsTitle: 'How UK Delivery Works in 4 Steps',
      steps: [
        'Get your Shenzhen warehouse address',
        'Send goods from factories or marketplaces',
        'We inspect, weigh, and quote one DDP rate',
        'Track your cargo to your UK address',
      ],
      cta: 'Get a Free UK Shipping Quote',
      back: 'Back to Home',
      crossPromo: [
        {
          title: 'Need free storage to combine multiple Chinese suppliers?',
          desc: 'Hold parcels free for up to 30 days in Shenzhen or Guangzhou, cut extra box volume, and ship one consolidated UK order.',
          link: 'warehousing',
          action: 'Explore Warehousing',
          isPrimary: true,
        },
        {
          title: 'Ordering wholesale from a new 1688 or Alibaba factory?',
          desc: 'Book a factory or warehouse QC check with detailed photos and defect counts before your stock boards a plane or ship to Britain.',
          link: 'inspection',
          action: 'Explore Inspection',
          isPrimary: false,
        },
      ],
      guide: {
        title: 'China to UK Shipping Reference: Customs, Duties, Ports & Compliance',
        subtitle: 'Practical details British importers and private buyers check before dispatching cargo from China.',
        jumpTo: 'Jump to section:',
        nav: {
          'uk-sec1': 'Air vs Rail vs Sea',
          'uk-sec2': 'UK Customs & VAT',
          'uk-sec3': 'Duties & HS Codes',
          'uk-sec4': 'Product Rules (UKCA/CE)',
          'uk-sec5': 'UK Ports & Hubs',
          'uk-sec6': 'Parcel Sizing & Insurance',
        },
        sections: [
          {
            id: 'uk-sec1',
            title: '1. Choosing the Right Route: Air, Rail + Road, or Sea',
            desc: 'All three lanes share our European tariff baseline, so choosing depends on weight, urgency, and product size.',
            items: [
              {
                label: 'Air Freight (from €9/kg, 6-10 days)',
                text: 'Direct or transit cargo flights out of Shenzhen, Guangzhou, or Hong Kong into London Heathrow (LHR), East Midlands (EMA), or Manchester (MAN). Ideal for under 100 kg, apparel drops, tech, and urgent stockouts.',
              },
              {
                label: 'Rail + Road (from €2.5/kg, 20-28 days)',
                text: 'Cargo rides the China-Europe rail corridor to Germany/Poland, clears into road transit, and crosses into the UK by ferry or Eurotunnel. Good middle ground for 100-1,500 kg commercial batches.',
              },
              {
                label: 'Sea Freight (from €1.1/kg, 35-45 days)',
                text: 'Best unit economics for heavy goods, furniture, packaging materials, and replenishment stock over 1 CBM. Routed mainly via Felixstowe, Southampton, or London Gateway.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec2',
            title: '2. Post-Brexit UK Customs: GB EORI, CDS, and PVA',
            desc: 'A common mistake for first-time buyers shipping into both Europe and Britain is assuming one customs setup covers both.',
            items: [
              {
                label: 'GB EORI is separate from EU EORI',
                text: 'Goods moving from China directly into England, Scotland, or Wales must clear HMRC using a GB-prefixed EORI number (or XI EORI for specific Northern Ireland flows).',
              },
              {
                label: 'UK Import VAT (20%)',
                text: 'Standard import VAT applies to most commercial goods at 20% of the customs value (cost of goods + international freight + insurance + import duty). Certain categories such as children’s clothing or books may be zero-rated.',
              },
              {
                label: 'Postponed VAT Accounting (PVA)',
                text: 'UK VAT-registered businesses shipping under their own GB EORI can account for import VAT on their quarterly VAT return instead of paying cash at the port. Ask our manager if you prefer DAP with PVA documents.',
              },
              {
                label: 'DDP vs self-clearance',
                text: 'On DDP, you avoid broker fees and surprise storage charges at Felixstowe or Heathrow. One invoice covers freight, clearance, duty, and VAT.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec3',
            title: '3. UK Import Duty Formula & £135 Threshold',
            desc: 'UK customs duties are determined by the UK Global Tariff based on the 10-digit commodity code.',
            items: [
              {
                label: 'Landed tax formula',
                text: 'Customs Value (CIF) = Goods Value + Freight + Insurance. Import Duty = CIF × Duty Rate. Import VAT = (CIF + Duty) × 20%.',
              },
              {
                label: 'Shipments under £135',
                text: 'Usually exempt from standard customs duty (except excise items such as alcohol or tobacco), though VAT rules still apply. For small personal parcels under DDP, taxes are factored straight into our door-to-door rate.',
              },
              {
                label: 'Commercial shipments over £135',
                text: 'Subject to both UK tariff duty (often 0% to 12% depending on category) and 20% VAT. Sending us your product link or HS code lets us lock the right rate before pickup.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec4',
            title: '4. Product Compliance: UKCA, CE, Batteries & Labeling',
            items: [
              {
                label: 'Electronics & toys',
                text: 'The UK has extended recognition of CE marking indefinitely for many product categories alongside UKCA. Products containing lithium batteries still require UN38.3 and MSDS documentation before boarding cargo flights.',
              },
              {
                label: 'Apparel & textiles',
                text: 'Labels should show accurate fiber composition and care instructions in English. Avoid brand logo infringements, as UK Border Force actively inspects replica apparel.',
              },
              {
                label: 'Furniture & wooden packaging',
                text: 'Solid wood pallets and crates must be ISPM-15 heat-treated and stamped. We verify crate compliance during consolidation.',
              },
              {
                label: 'Cosmetics & plugs',
                text: 'Mains-powered items sold commercially in Britain need UK Type G (3-pin) plugs or compliant adapters. Cosmetics placed on the UK market require SCPN notification.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec5',
            title: '5. Main UK Ports, Airports & Courier Partners',
            items: [
              {
                label: 'Sea gateways',
                text: 'Felixstowe (largest UK container port, ideal for Midlands and East), Southampton (strong China direct loops), and London Gateway (fast access to London and South East warehouses).',
              },
              {
                label: 'Air cargo hubs',
                text: 'London Heathrow (LHR) handles the bulk of commercial air freight; East Midlands (EMA) and Manchester (MAN) help speed up central and northern UK distribution.',
              },
              {
                label: 'Final-mile carriers',
                text: 'Parcels ship via DPD UK, Royal Mail, Evri, DHL, or UPS. Heavy palletized stock goes on booked tail-lift trucks or national pallet networks, including UK Amazon fulfillment centres when requested.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec6',
            title: '6. Volumetric Weight & Risk Protection',
            desc: 'Air and courier pricing compares actual weight against volumetric weight: Length × Width × Height (cm) / 6000 (or 5000 on express courier lanes). Our warehouse team removes oversized factory boxes and compresses bulky textiles to keep billable weight down. Optional All-Risk insurance protects 100% of declared cargo value against loss or damage from Shenzhen to your UK door.',
          },
        ],
        verdict: {
          title: 'Key Takeaway for UK Buyers',
          desc: 'Post-Brexit clearance adds extra paperwork if you ship directly from Chinese sellers without preparation. Consolidating in Shenzhen with one clear DDP rate (€9/kg air, €2.5/kg rail + road, €1.1/kg sea) keeps duties, VAT, and delivery timelines predictable from the start.',
        },
      },
    },
    ru: {
      badge: 'Прямая линия в Великобританию',
      titlePrefix: 'Доставка из Китая в Великобританию:',
      titleHighlight: 'Авиа, ж/д и море DDP с оплатой VAT от 0.1 кг',
      subtitle: (
        <>
          Без переписки с британской таможней HMRC, неожиданных счетов за 20% VAT и задержек на границе. Доставляем посылки и коммерческие партии в Лондон, Манчестер, Бирмингем, Шотландию и по всей Великобритании по фиксированному тарифу DDP от{' '}
          <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">
            0.1 кг
          </span>
          .
        </>
      ),
      introTitle: 'Британская таможня после Brexit: GB EORI, система HMRC CDS и VAT 20% под ключ',
      introText: (
        <>
          После выхода Великобритании из ЕС грузы в Британию проходят отдельное таможенное оформление, отличное от континентальной{' '}
          {renderLink('eu', 'Европы')}. Европейский EORI для британских портов больше не подходит, а для отправок дороже £135 начисляются пошлина UK Global Tariff и импортный НДС (VAT) 20%. На доставке DDP от HappyBox мы заранее считаем и оплачиваем растаможку, пошлины и VAT. Вы получаете одну итоговую цену до отправки из Китая, без доплат курьеру при получении.
        </>
      ),
      methodsTitle: 'Тарифы и сроки доставки в Великобританию (цены как в ЕС)',
      methods: [
        {
          icon: Plane,
          title: 'Авиадоставка',
          tag: 'Быстро',
          desc: 'Одежда, электроника, образцы и срочный сток с прилётом в LHR, EMA или MAN.',
          price: 'От €9/кг',
          speed: '6-10 дней',
          color: 'bg-blue-50 text-brand-blue',
        },
        {
          icon: Truck,
          title: 'Ж/Д + Авто',
          tag: 'Оптимально',
          desc: 'Поезд Китай-Европа до хабов ЕС и финальный автопереезд через Ла-Манш в Британию.',
          price: 'От €2.5/кг',
          speed: '20-28 дней',
          color: 'bg-orange-50 text-orange-600',
        },
        {
          icon: Anchor,
          title: 'Морская доставка',
          tag: 'Эконом',
          desc: 'Самая выгодная цена за кг для мебели, тяжёлых коробок и оптовых партий LCL.',
          price: 'От €1.1/кг',
          speed: '35-45 дней',
          color: 'bg-teal-50 text-teal-600',
        },
      ],
      whyTitle: 'Как мы отправляем заказы в Великобританию со складов в Шэньчжэне и Гуанчжоу',
      whyIntro:
        'Большинство проблем на британской границе (неверная маркировка, брак, лишний объём коробок) решается ещё в Китае, до бронирования рейса или контейнера.',
      benefits: [
        {
          icon: Box,
          title: 'Консолидация от разных продавцов',
          desc: (
            <>
              Собираем ваши заказы с {renderLink('1688', '1688')}, {renderLink('alibaba', 'Alibaba')}, {renderLink('taobao', 'Taobao')} и напрямую с фабрик на{' '}
              {renderLink('warehousing', 'бесплатном складе в Шэньчжэне')} (хранение до 30 дней). Убираем лишние коробки и отправляем одной партией.
            </>
          ),
        },
        {
          icon: ShieldCheck,
          title: 'Проверка качества до вылета',
          desc: (
            <>
              Делаем{' '}
              {renderLink('inspection', 'фото- и видеоотчёт, пересчёт и проверку на брак')} до отправки в Британию. Если поставщик ошибся с размером или прислал некондицию, мы возвращаем товар по Китаю, а не платим за дорогую обратную доставку из UK.
            </>
          ),
        },
        {
          icon: Zap,
          title: 'Таможня GB и VAT 20% без головной боли',
          desc: 'Берём на себя экспортную декларацию в Китае, подачу в HMRC CDS, подбор кода ТН ВЭД и уплату VAT. Если у вашей компании есть британский VAT-номер и вам нужен вычет через Postponed VAT Accounting (PVA), можем оформить отправку на ваш GB EORI.',
        },
        {
          icon: MapPin,
          title: 'Доставка до двери по всей Британии',
          desc: 'После выпуска груза в Хитроу, Феликстоу или Саутгемптоне посылки и палеты доставляют DPD UK, Royal Mail, Evri, DHL, UPS или локальные палетные перевозчики.',
        },
      ],
      fearsTitle: 'Частые вопросы о доставке из Китая в Великобританию',
      fearsList: [
        {
          q: 'Нужен ли мне номер GB EORI или регистрация VAT для отправки?',
          a: 'Для доставки DDP не нужны. Мы проводим очистку в HMRC и оплачиваем пошлины и VAT 20% заранее. Если вы британское юрлицо и хотите учитывать НДС через Postponed VAT Accounting (PVA), можем оформить партию на ваш собственный GB EORI.',
        },
        {
          q: 'Как работает порог £135 в Великобритании?',
          a: 'Для заказов стоимостью до £135 обычно не начисляется стандартная таможенная пошлина, но действует VAT. Для коммерческих и консолидированных партий свыше £135 применяются и пошлина UK Global Tariff (зависит от кода товара), и VAT 20%. На тарифе DDP всё это уже посчитано в итоговой цене.',
        },
        {
          q: 'Какой минимальный вес или объём для отправки в Британию?',
          a: (
            <>
              Авиа отправляем от{' '}
              <span className="bg-brand-yellow px-1.5 py-0.5 rounded text-brand-dark font-bold whitespace-nowrap">
                0.1 кг
              </span>
              , поэтому принимаем и личные заказы с {renderLink('poizon', 'Poizon')}, {renderLink('pinduoduo', 'Pinduoduo')} или {renderLink('weidian', 'Weidian')}, и оптовые партии. Сборное море LCL обычно считается от 1 CBM (примерно 50-100 кг в зависимости от плотности).
            </>
          ),
        },
        {
          q: 'Что если груз повредится или потеряется в пути?',
          a: 'Доступна страховка All-Risk на 100% заявленной стоимости груза от нашего склада в Шэньчжэне до двери в Великобритании. А предварительный фотоотчёт помогает отсеять фабричный брак ещё до вылета.',
        },
        {
          q: 'Влияют ли китайские праздники и пробки в Дувре на сроки?',
          a: (
            <>
              Во время{' '}
              {renderLink('blog/chinese-holidays-calendar-2026', 'Китайского Нового года и Золотой недели')} фабрики останавливают отгрузки, а ставки на авиа и море растут. На комбинированном маршруте ж/д + авто в пиковые недели переправа через Ла-Манш может добавить 1-2 дня, и мы заранее закладываем это в расчёт.
            </>
          ),
        },
      ],
      stepsTitle: 'Как проходит доставка в Великобританию за 4 шага',
      steps: [
        'Получите адрес склада в Шэньчжэне',
        'Отправьте заказы с фабрик или площадок',
        'Мы проверяем, взвешиваем и считаем DDP',
        'Отслеживайте груз до двери в UK',
      ],
      cta: 'Рассчитать доставку в UK',
      back: 'На главную',
      crossPromo: [
        {
          title: 'Нужен бесплатный склад, чтобы объединить несколько продавцов?',
          desc: 'Бесплатное хранение до 30 дней в Шэньчжэне и Гуанчжоу, удаление лишних коробок и отправка одной посылкой в Великобританию.',
          link: 'warehousing',
          action: 'О складе',
          isPrimary: true,
        },
        {
          title: 'Закупаете опт у нового поставщика с 1688 или Alibaba?',
          desc: 'Закажите проверку качества на складе или с выездом на фабрику с фото и пересчётом до отправки груза в Британию.',
          link: 'inspection',
          action: 'Об инспекции',
          isPrimary: false,
        },
      ],
      guide: {
        title: 'Справочник по доставке в Великобританию: таможня, налоги, порты и требования',
        subtitle: 'Практические детали, которые стоит проверить перед отправкой посылки или оптовой партии из Китая в UK.',
        jumpTo: 'Перейти к разделу:',
        nav: {
          'uk-sec1': 'Авиа, ж/д и море',
          'uk-sec2': 'Таможня GB и VAT',
          'uk-sec3': 'Пошлины и порог £135',
          'uk-sec4': 'Маркировка (UKCA/CE)',
          'uk-sec5': 'Порты и курьеры UK',
          'uk-sec6': 'Объёмный вес и страховка',
        },
        sections: [
          {
            id: 'uk-sec1',
            title: '1. Выбор маршрута: авиа, ж/д + авто или море',
            desc: 'Базовые тарифы в Великобританию совпадают с нашими ставками в ЕС, поэтому выбор зависит от веса, срочности и габаритов груза.',
            items: [
              {
                label: 'Авиафрахт (от €9/кг, 6-10 дней)',
                text: 'Вылеты из Шэньчжэня, Гуанчжоу и Гонконга в Лондон Хитроу (LHR), Ист-Мидлендс (EMA) или Манчестер (MAN). Подходит для посылок до 100 кг, одежды, электроники и срочного пополнения стока.',
              },
              {
                label: 'Ж/Д + Авто (от €2.5/кг, 20-28 дней)',
                text: 'Поезд следует по коридору Китай-Европа до хабов в Германии или Польше, после чего груз едет фурой через паром или Евротоннель. Удобный баланс цены и срока для партий 100-1500 кг.',
              },
              {
                label: 'Море (от €1.1/кг, 35-45 дней)',
                text: 'Минимальная цена за килограмм для мебели, тяжёлых партий, упаковки и регулярного опта от 1 CBM. Основные порты входа: Феликстоу, Саутгемптон и London Gateway.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec2',
            title: '2. Таможня Великобритании после Brexit: GB EORI, CDS и PVA',
            desc: 'Главная ошибка при первой отправке в Британию состоит в попытке применить европейские правила и документы напрямую.',
            items: [
              {
                label: 'GB EORI вместо европейского EORI',
                text: 'Для коммерческого импорта в Англию, Шотландию и Уэльс требуется отдельный номер с префиксом GB (для отдельных потоков в Северную Ирландию действует префикс XI).',
              },
              {
                label: 'Импортный VAT 20%',
                text: 'Стандартная ставка в Великобритании составляет 20% от таможенной стоимости (товар + фрахт + страховка + пошлина). Для отдельных категорий вроде детской одежды или книг ставка может быть 0%.',
              },
              {
                label: 'Postponed VAT Accounting (PVA)',
                text: 'Если у вас есть британский номер VAT и вы импортируете на свой GB EORI, можно не платить 20% живыми деньгами на таможне, а отразить сумму в квартальной декларации. Для этого доступен формат DAP.',
              },
              {
                label: 'DDP под ключ',
                text: 'На доставке DDP не нужно нанимать отдельного брокера и бояться платного хранения в порту Феликстоу или аэропорту Хитроу: все платежи фиксируются заранее.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec3',
            title: '3. Формула расчёта пошлин и порог £135',
            desc: 'Импортная пошлина определяется по тарифной сетке UK Global Tariff на основании 10-значного кода товара.',
            items: [
              {
                label: 'Формула начисления налогов',
                text: 'Таможенная стоимость (CIF) = Цена товара + Фрахт + Страховка. Пошлина = CIF × ставка. VAT = (CIF + Пошлина) × 20%.',
              },
              {
                label: 'Посылки до £135',
                text: 'Обычно освобождены от стандартной ввозной пошлины (кроме подакцизных товаров), но облагаются VAT. Для личных посылок на DDP все налоги уже заложены в тариф.',
              },
              {
                label: 'Партии свыше £135',
                text: 'Начисляются пошлина (часто 0-12% в зависимости от категории) и VAT 20%. Пришлите ссылку на товар или HS-код, чтобы мы заранее подтвердили точную ставку.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec4',
            title: '4. Требования к товарам: UKCA, CE, батареи и маркировка',
            items: [
              {
                label: 'Электроника и игрушки',
                text: 'Великобритания бессрочно продлила признание маркировки CE для большинства категорий наряду с UKCA. Для товаров с литиевыми батареями на авиадоставку по-прежнему нужны UN38.3 и MSDS.',
              },
              {
                label: 'Одежда и текстиль',
                text: 'На бирках должен быть указан состав ткани и рекомендации по уходу на английском языке. Пограничная служба UK Border Force строго проверяет партии на подделки брендов.',
              },
              {
                label: 'Мебель и деревянная тара',
                text: 'Ящики и палеты из цельного дерева должны проходить термообработку ISPM-15 со штампом. Мы проверяем тару при консолидации.',
              },
              {
                label: 'Косметика и розетки',
                text: 'Для коммерческой продажи электроприборов в Британии нужны вилки стандарта Type G (3-контактные) или сертифицированные переходники. Косметика требует регистрации в системе SCPN.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec5',
            title: '5. Основные порты, аэропорты и курьерские службы UK',
            items: [
              {
                label: 'Морские порты',
                text: 'Феликстоу (крупнейший контейнерный порт страны), Саутгемптон (прямые заходы судов из Китая) и London Gateway (удобный подъезд к складам Лондона и юго-востока Англии).',
              },
              {
                label: 'Авиахабы',
                text: 'Лондон Хитроу (LHR) принимает основной объём коммерческого авиагруза; Ист-Мидлендс (EMA) и Манчестер (MAN) ускоряют доставку в центральные и северные регионы.',
              },
              {
                label: 'Последняя миля',
                text: 'Посылки доставляют DPD UK, Royal Mail, Evri, DHL и UPS. Крупные палеты уходят на машинах с гидробортом через национальные палетные сети, при необходимости с доставкой на склады Amazon UK.',
              },
            ],
            listStyle: 'bullets',
          },
          {
            id: 'uk-sec6',
            title: '6. Объёмный вес и страхование груза',
            desc: 'На авиа и курьерских каналах сравнивается фактический и объёмный вес: Длина × Ширина × Высота (см) / 6000 (на экспресс-курьерах бывает делитель 5000). На складе в Шэньчжэне мы убираем лишние коробки и уплотняем лёгкие вещи, чтобы не платить за воздух. По желанию оформляется страховка All-Risk на 100% заявленной стоимости.',
          },
        ],
        verdict: {
          title: 'Главный вывод для отправок в Британию',
          desc: 'После Brexit самостоятельная доставка из Китая часто упирается в доплаты брокеру и задержки из-за EORI и VAT. Консолидация на нашем складе в Шэньчжэне с фиксированной ставкой DDP (€9/кг авиа, €2.5/кг ж/д + авто, €1.1/кг море) заранее снимает все вопросы с налогами и сроками.',
        },
      },
    },
  };

  return (
    <DestinationTemplate
      language={language}
      setLanguage={setLanguage}
      onBack={onBack}
      onNavigate={onNavigate}
      pageId="uk"
      content={fullContent}
    />
  );
};
