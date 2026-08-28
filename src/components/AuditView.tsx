import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ClipboardCheck,
  Camera,
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Building,
  Eye,
  Search,
  Filter,
  Plus,
  BarChart3,
  TrendingUp,
  Sliders,
  Award,
  AlertTriangle,
  Percent,
  Layers,
  FileSpreadsheet
} from 'lucide-react';

export const AuditView: React.FC = () => {
  const { showToast, activeSubTab, setActiveSubTab } = useApp();
  const currentTab = activeSubTab || 'daily-report';

  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  // Daily Merchandising Audits Log
  const [audits, setAudits] = useState([
    {
      id: 'aud_1',
      agentName: 'Bekzod Jo\'rayev',
      agentCode: 'ТП3',
      clientName: 'Zamin Bekat Supermarket',
      address: 'To\'raqo\'rg\'on',
      date: '15.08 12:05',
      type: 'Полка / Выкладка',
      status: 'Одобрено',
      comment: 'Планограмма соблюдена на 96%, золотая полка занята Coca-Cola',
      photo: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=60',
      score: 95
    },
    {
      id: 'aud_2',
      agentName: 'Bekzod Jo\'rayev',
      agentCode: 'ТП3',
      clientName: 'Oydina Market 6mikrayon',
      address: 'Elektraset Pasti',
      date: '15.08 11:56',
      type: 'Фасад магазина',
      status: 'Одобрено',
      comment: 'Брендированный лайтбокс чистый, вобблеры наклеены',
      photo: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=500&auto=format&fit=crop&q=60',
      score: 90
    },
    {
      id: 'aud_3',
      agentName: 'Jasurbek Usmonov',
      agentCode: 'ТП4',
      clientName: 'Shodlik Savdo',
      address: 'Pop tumani markaz',
      date: '15.08 11:42',
      type: 'Полка / Выкладка',
      status: 'На проверке',
      comment: 'Новый фейсинг соков Rich и Dena',
      photo: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=500&auto=format&fit=crop&q=60',
      score: 85
    }
  ]);

  // Share of Shelf State
  const [shelfShareData, setShelfShareData] = useState([
    { brand: 'Coca-Cola Company (Наш портфель)', facings: 142, sharePct: 48.5, targetPct: 45.0, status: 'Перевыполнение' },
    { brand: 'PepsiCo Uzbekistan', facings: 88, sharePct: 30.0, targetPct: 30.0, status: 'Паритет' },
    { brand: 'RC Cola / Family Group', facings: 42, sharePct: 14.3, targetPct: 15.0, status: 'В норме' },
    { brand: 'Локальные бренды (Mena, Bliss)', facings: 21, sharePct: 7.2, targetPct: 10.0, status: 'Ниже нормы' }
  ]);

  // Price Monitoring Data
  const [priceAudits, setPriceAudits] = useState([
    { sku: 'Coca-Cola 1.5L', ourRrp: 14500, avgShelfPrice: 15000, minPrice: 14000, maxPrice: 16000, competitorSku: 'Pepsi 1.5L (14,000 UZS)' },
    { sku: 'Сок Dena 1.0L', ourRrp: 12500, avgShelfPrice: 13000, minPrice: 12000, maxPrice: 14000, competitorSku: 'Bliss 1.0L (11,500 UZS Promo)' },
    { sku: 'Chortoq 0.5L Стекло', ourRrp: 6000, avgShelfPrice: 6500, minPrice: 6000, maxPrice: 7000, competitorSku: 'Borjomi 0.5L (14,000 UZS)' }
  ]);

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-[calc(100vh-2.75rem)] flex flex-col select-none text-slate-800 text-xs">
      {/* SUB-TABS HEADER matching SalesDoc Audit Menu */}
      <div className="bg-white border-b border-slate-200 px-3 py-1.5 flex items-center justify-between overflow-x-auto shrink-0 gap-2">
        <div className="flex items-center space-x-1">
          {[
            { id: 'daily-report', label: 'Дневной отчет (Фотоотчеты)' },
            { id: 'shelf-share', label: 'Доля полки (Share of Shelf)' },
            { id: 'price-analysis', label: 'Мониторинг цен конкурентов' },
            { id: 'surveys', label: 'Опросы и анкеты ТТ' },
            { id: 'inspections', label: 'Проверки супервайзеров' },
            { id: 'store-check', label: 'Сторчеки' },
            { id: 'ratings', label: 'Рейтинг торговых точек' }
          ].map((tab) => {
            const isSelected = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#0d9488] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            onClick={() => showToast('Аудит обновлен', 'Все 142 фотоотчета за сегодня проверены', 'success')}
            className="bg-[#0d9488] text-white font-bold px-3 py-1 rounded flex items-center gap-1 text-xs"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Проверить все фото</span>
          </button>
        </div>
      </div>

      {/* 1. VIEW: ФОТООТЧЕТЫ И ДНЕВНОЙ АУДИТ */}
      {currentTab === 'daily-report' && (
        <div className="flex-1 p-2 sm:p-3 space-y-2 flex flex-col">
          <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex-1">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead className="bg-[#f1f5f9] text-slate-700 font-bold border-b border-slate-200">
                  <tr className="divide-x divide-slate-200">
                    <th className="p-1.5 w-16 text-center">Фото</th>
                    <th className="p-1.5">Время</th>
                    <th className="p-1.5">Торговый представитель</th>
                    <th className="p-1.5">Торговая точка</th>
                    <th className="p-1.5">Тип проверки</th>
                    <th className="p-1.5">Комментарий мерчендайзера</th>
                    <th className="p-1.5 text-center">Оценка (Балл)</th>
                    <th className="p-1.5 text-center">Статус</th>
                    <th className="p-1.5 text-center">Действие</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {audits.map((aud) => (
                    <tr key={aud.id} className="divide-x divide-slate-100 hover:bg-slate-50">
                      <td className="p-1.5 text-center">
                        <img
                          src={aud.photo}
                          alt="Полка"
                          onClick={() => setSelectedPhoto(aud.photo)}
                          className="w-10 h-10 object-cover rounded cursor-pointer border border-slate-300 hover:scale-105 transition-transform mx-auto"
                        />
                      </td>
                      <td className="p-1.5 font-mono text-slate-500">{aud.date}</td>
                      <td className="p-1.5 font-bold text-slate-900">{aud.agentName} ({aud.agentCode})</td>
                      <td className="p-1.5">
                        <div className="font-semibold text-slate-800">{aud.clientName}</div>
                        <div className="text-[9px] text-slate-400">{aud.address}</div>
                      </td>
                      <td className="p-1.5">
                        <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px] font-bold">
                          {aud.type}
                        </span>
                      </td>
                      <td className="p-1.5 text-slate-700 max-w-xs">{aud.comment}</td>
                      <td className="p-1.5 text-center font-bold text-emerald-700 font-mono text-xs">{aud.score} / 100</td>
                      <td className="p-1.5 text-center">
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                          {aud.status}
                        </span>
                      </td>
                      <td className="p-1.5 text-center">
                        <button
                          onClick={() => showToast('Одобрено', `Аудит ${aud.id} одобрен супервайзером`, 'success')}
                          className="text-emerald-700 hover:text-emerald-800 font-bold p-1 hover:bg-emerald-50 rounded"
                        >
                          Одобрить
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. VIEW: ДОЛЯ ПОЛКИ (SHARE OF SHELF) */}
      {currentTab === 'shelf-share' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200">
            <h2 className="font-bold text-slate-900 text-sm">Доля полки по производителям (Share of Shelf - SOS)</h2>
            <p className="text-[11px] text-slate-500">Соотношение фейсингов на полках магазинов категории A и B по данным фото-распознавания</p>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Производитель / Бренд</th>
                  <th className="p-2.5 text-right">Фейсингов (шт)</th>
                  <th className="p-2.5 text-right font-black">Фактическая доля (%)</th>
                  <th className="p-2.5 text-right">Целевой норматив (%)</th>
                  <th className="p-2.5 text-center">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shelfShareData.map((s, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-900">{s.brand}</td>
                    <td className="p-2.5 text-right font-mono font-bold">{s.facings}</td>
                    <td className="p-2.5 text-right font-mono font-black text-teal-800 text-sm">{s.sharePct}%</td>
                    <td className="p-2.5 text-right font-mono text-slate-600">{s.targetPct}%</td>
                    <td className="p-2.5 text-center">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. VIEW: МОНИТОРИНГ ЦЕН (PRICE ANALYSIS) */}
      {currentTab === 'price-analysis' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200">
            <h2 className="font-bold text-slate-900 text-sm">Мониторинг цен на полке и сравнение с конкурентами</h2>
            <p className="text-[11px] text-slate-500">Соблюдение РРЦ (Рекомендованной розничной цены) и ценовое позиционирование</p>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Наша номенклатура (SKU)</th>
                  <th className="p-2.5 text-right">Установленная РРЦ</th>
                  <th className="p-2.5 text-right font-bold text-slate-900">Средняя цена на полке</th>
                  <th className="p-2.5 text-right">Мин / Макс цена</th>
                  <th className="p-2.5">Ближайший аналог конкурента</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {priceAudits.map((p, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-2.5 font-sans font-bold text-slate-900">{p.sku}</td>
                    <td className="p-2.5 text-right text-slate-600">{p.ourRrp.toLocaleString()} UZS</td>
                    <td className="p-2.5 text-right font-bold text-teal-800">{p.avgShelfPrice.toLocaleString()} UZS</td>
                    <td className="p-2.5 text-right text-slate-500">{p.minPrice.toLocaleString()} - {p.maxPrice.toLocaleString()}</td>
                    <td className="p-2.5 font-sans font-semibold text-slate-700">{p.competitorSku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FALLBACK FOR OTHER AUDIT SUBTABS */}
      {currentTab !== 'daily-report' && currentTab !== 'shelf-share' && currentTab !== 'price-analysis' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">
                {currentTab.toUpperCase().replace('-', ' ')}
              </h2>
              <p className="text-[11px] text-slate-500">Система полевого аудита и контроля торговых точек</p>
            </div>
            <button
              onClick={() => showToast('Обновлено', 'Данные аудита актуализированы', 'success')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs"
            >
              Обновить
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 p-6 text-center text-slate-600 space-y-2">
            <ClipboardCheck className="w-10 h-10 text-teal-600 mx-auto" />
            <div className="font-bold text-slate-800">Раздел торгового аудита активен</div>
          </div>
        </div>
      )}

      {/* PHOTO PREVIEW MODAL */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-50 p-4" onClick={() => setSelectedPhoto(null)}>
          <div className="bg-white rounded-lg p-2 max-w-2xl w-full border border-slate-300 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-2 right-2 bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold"
            >
              ✕
            </button>
            <img src={selectedPhoto} alt="Audit Zoom" className="w-full h-auto rounded" />
          </div>
        </div>
      )}
    </div>
  );
};
