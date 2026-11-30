import React from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { Language } from '../utils/translations';

interface MarketplaceDestinationsProps {
  language: Language;
  platformName: string;
  onNavigate?: (page: string) => void;
}

export const MarketplaceDestinations: React.FC<MarketplaceDestinationsProps> = ({
  language,
  platformName,
  onNavigate,
}) => {
  const prefix = language === 'ru' ? '/ru' : '';

  const destinations = [
    {
      id: 'usa',
      flag: '🇺🇸',
      nameEn: 'USA',
      nameRu: 'США',
      metaEn: 'Air 5–9d · Sea · DDP',
      metaRu: 'Авиа 5–9 дн. · Море · DDP',
    },
    {
      id: 'uae',
      flag: '🇦🇪',
      nameEn: 'UAE (Dubai)',
      nameRu: 'ОАЭ (Дубай)',
      metaEn: 'Air 5–9d · Sea · DDP',
      metaRu: 'Авиа 5–9 дн. · Море · DDP',
    },
    {
      id: 'eu',
      flag: '🇪🇺',
      nameEn: 'Europe',
      nameRu: 'Европа',
      metaEn: 'Air 6–10d · Rail · Sea',
      metaRu: 'Авиа 6–10 дн. · Ж/Д · Море',
    },
    {
      id: 'canada',
      flag: '🇨🇦',
      nameEn: 'Canada',
      nameRu: 'Канада',
      metaEn: 'Air 6–10d · Sea · DDP',
      metaRu: 'Авиа 6–10 дн. · Море · DDP',
    },
    {
      id: 'australia',
      flag: '🇦🇺',
      nameEn: 'Australia',
      nameRu: 'Австралия',
      metaEn: 'Air 5–9d · Sea · DDP',
      metaRu: 'Авиа 5–9 дн. · Море · DDP',
    },
    {
      id: 'russia',
      flag: '🇷🇺',
      nameEn: 'Russia',
      nameRu: 'Россия',
      metaEn: 'Cargo & White TIR',
      metaRu: 'Карго и «белое» TIR',
    },
  ];

  const handleClick = (e: React.MouseEvent, target: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  return (
    <div className="max-w-5xl mx-auto mb-12 bg-gray-50 border border-gray-200/80 rounded-[32px] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0 mt-0.5">
            <Globe size={20} />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-brand-dark leading-snug">
              {language === 'en'
                ? `Where We Deliver ${platformName} Orders`
                : `Куда доставляем заказы с ${platformName}`}
            </h3>
            <p className="text-sm text-gray-500 font-medium mt-0.5">
              {language === 'en'
                ? 'Door-to-door DDP shipping — choose your destination for rates and transit times'
                : 'Доставка DDP до двери — выберите направление, чтобы увидеть тарифы и сроки'}
            </p>
          </div>
        </div>

        <a
          href={`${prefix}/destinations`}
          onClick={(e) => handleClick(e, 'destinations')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-dark transition-colors shrink-0 self-start sm:self-center group pl-14 sm:pl-0"
        >
          <span>{language === 'ru' ? 'Все 12+ стран' : 'All 12+ Destinations'}</span>
          <ArrowRight
            size={15}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {destinations.map((dest) => {
          const href = `${prefix}/${dest.id}`;
          return (
            <a
              key={dest.id}
              href={href}
              onClick={(e) => handleClick(e, dest.id)}
              className="flex items-center justify-between gap-3 w-full bg-white border border-gray-200/90 hover:border-brand-blue rounded-2xl px-4 py-3.5 shadow-xs hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                  {dest.flag}
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base text-brand-dark group-hover:text-brand-blue transition-colors truncate">
                    {language === 'ru' ? dest.nameRu : dest.nameEn}
                  </div>
                  <div className="text-xs text-gray-500 font-medium truncate">
                    {language === 'ru' ? dest.metaRu : dest.metaEn}
                  </div>
                </div>
              </div>

              <div className="w-7 h-7 rounded-xl bg-gray-50 group-hover:bg-brand-blue text-gray-400 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight size={14} />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};
