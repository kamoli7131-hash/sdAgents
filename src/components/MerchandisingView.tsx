import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Camera, CheckCircle2, AlertTriangle, Eye, Image as ImageIcon, Sparkles, Filter } from 'lucide-react';

export const MerchandisingView: React.FC = () => {
  const { visits, clients, products } = useApp();
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const completedVisitsWithPhotos = visits.filter((v) => v.status === 'Завершен');

  const MERCH_AUDITS = [
    {
      id: 'm_aud_1',
      clientName: 'Megapolis Supermarket',
      agentName: 'Alisher Qodirov (ТП1)',
      date: '15.08.2026 10:15',
      facingCount: 32,
      planogramCompliance: '96%',
      competitorPrice: 'RC Cola: 12 000 UZS (Promo)',
      shelfPhoto: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=60',
      status: 'Соответствует золотой полке'
    },
    {
      id: 'm_aud_2',
      clientName: 'Zamin Bekat Supermarket',
      agentName: 'Bekzod Jo\'rayev (ТП3)',
      date: '15.08.2026 12:04',
      facingCount: 18,
      planogramCompliance: '88%',
      competitorPrice: 'Pepsi 1.5L: 14 000 UZS',
      shelfPhoto: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=500&auto=format&fit=crop&q=60',
      status: 'Выставлены промо-вобблеры'
    },
    {
      id: 'm_aud_3',
      clientName: 'Oydina Market 6-микрорайон',
      agentName: 'Bekzod Jo\'rayev (ТП3)',
      date: '15.08.2026 11:35',
      facingCount: 12,
      planogramCompliance: '74%',
      competitorPrice: 'Dena vs Bliss: Bliss 11 000 UZS',
      shelfPhoto: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=500&auto=format&fit=crop&q=60',
      status: 'OOS по сокам устранено'
    }
  ];

  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-7xl mx-auto overflow-y-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Camera className="w-6 h-6 text-emerald-600" />
          <span>Мерчендайзинг, Полка & Фотоотчеты</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Аудит стандартов выкладки (Планограмма, Доля полки SOS, Фейсинги и Конкуренты)
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Средняя доля полки (SOS)</span>
          <div className="text-2xl font-black text-emerald-600 font-mono mt-1">42.8%</div>
          <p className="text-[11px] text-slate-500 mt-0.5">Лидер категории в напитках</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Соблюдение планограммы</span>
          <div className="text-2xl font-black text-slate-900 font-mono mt-1">89.4%</div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">По 42 проверенным ТТ</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Фотоотчетов сегодня</span>
          <div className="text-2xl font-black text-indigo-600 font-mono mt-1">
            {MERCH_AUDITS.length} фото
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">Все с GPS геопривязкой</p>
        </div>
      </div>

      {/* Photo Audits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {MERCH_AUDITS.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div className="relative h-48 bg-slate-900 overflow-hidden group">
              <img
                src={item.shelfPhoto}
                alt="Shelf audit"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-700">
                {item.date}
              </div>
              <div className="absolute bottom-2 right-2 bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded shadow">
                Планограмма: {item.planogramCompliance}
              </div>
            </div>

            <div className="p-4 space-y-2 text-xs">
              <div className="font-bold text-sm text-slate-900">{item.clientName}</div>
              <div className="text-slate-500 text-[11px]">Агент: {item.agentName}</div>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-1 mt-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Фейсинги на полке:</span>
                  <span className="font-bold font-mono text-slate-900">{item.facingCount} шт</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Мониторинг конкурента:</span>
                  <span className="font-bold text-slate-700">{item.competitorPrice}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold pt-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{item.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
