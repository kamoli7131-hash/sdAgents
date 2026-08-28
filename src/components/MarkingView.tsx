import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  QrCode,
  CheckCircle2,
  AlertCircle,
  Scan,
  RefreshCw,
  Search,
  Building,
  Package,
  ShieldCheck,
  Zap,
  Box,
  Layers,
  FileSpreadsheet,
  Download,
  Plus
} from 'lucide-react';

export const MarkingView: React.FC = () => {
  const { markings, showToast, activeSubTab, setActiveSubTab, exportToCsv } = useApp();
  const currentTab = activeSubTab || 'marking-codes';

  const [scanInput, setScanInput] = useState('');
  const [scannedCodesList, setScannedCodesList] = useState(markings);

  // Aggregation State (SSCC boxes & pallets)
  const [aggregatedBoxes, setAggregatedBoxes] = useState([
    {
      ssccBoxCode: '047800123456789012',
      productName: 'Coca-Cola 1.5L (Коробка 6 шт)',
      countInBox: 6,
      palletCode: 'SSCC-PLT-2026-0081',
      date: '15.08.2026',
      status: 'Агрегирован (Готов к отгрузке)'
    },
    {
      ssccBoxCode: '047800123456789013',
      productName: 'Сок Dena 1.0L (Коробка 12 шт)',
      countInBox: 12,
      palletCode: 'SSCC-PLT-2026-0081',
      date: '15.08.2026',
      status: 'Агрегирован (Готов к отгрузке)'
    }
  ]);

  const handleSimulateScan = () => {
    if (!scanInput.trim()) return;
    const newCode = {
      id: `mark_${Date.now()}`,
      code: scanInput.trim(),
      productName: 'Coca-Cola 1.5L',
      orderId: 'ORD-001',
      clientName: 'Megapolis Supermarket',
      dateScanned: new Date().toLocaleString(),
      status: 'valid' as const
    };
    setScannedCodesList([newCode, ...scannedCodesList]);
    showToast('Код Asl Belgisi проверен!', `DataMatrix: ${scanInput.slice(0, 15)}... - Статус: В обороте (Валиден в ГИС МТ)`, 'success');
    setScanInput('');
  };

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-[calc(100vh-2.75rem)] flex flex-col select-none text-slate-800 text-xs">
      {/* SUB-TABS HEADER matching SalesDoc Marking Menu */}
      <div className="bg-white border-b border-slate-200 px-3 py-1.5 flex items-center justify-between overflow-x-auto shrink-0 gap-2">
        <div className="flex items-center space-x-1">
          {[
            { id: 'marking-codes', label: 'Коды маркировки (Asl Belgisi)' },
            { id: 'scan', label: 'Сканирование DataMatrix' },
            { id: 'aggregation', label: 'Агрегация кодов (SSCC)' },
            { id: 'report', label: 'Отчет по выбытию из оборота (Didox)' }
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
          <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold text-[11px] border border-emerald-200 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Шлюз ГИС МТ: В сети</span>
          </span>
        </div>
      </div>

      {/* 1. VIEW: КОДЫ МАРКИРОВКИ (MARKING CODES & SCANNER) */}
      {(currentTab === 'marking-codes' || currentTab === 'scan') && (
        <div className="flex-1 p-2 sm:p-3 space-y-2 flex flex-col">
          {/* Scanner Input Bar */}
          <div className="bg-white p-2 rounded border border-slate-200 shadow-2xs flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 font-bold text-slate-700">
              <Scan className="w-4 h-4 text-teal-600" />
              <span>Сканировать DataMatrix:</span>
            </div>
            <div className="flex-1 max-w-lg relative">
              <input
                type="text"
                placeholder="Вставьте или отсканируйте 2D DataMatrix код (010478000...21...)"
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSimulateScan()}
                className="w-full bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs font-mono focus:bg-white"
              />
            </div>
            <button
              onClick={handleSimulateScan}
              className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Проверить код в ГИС МТ</span>
            </button>
          </div>

          {/* Scanned codes table */}
          <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex-1">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead className="bg-[#f1f5f9] text-slate-700 font-bold border-b border-slate-200">
                  <tr className="divide-x divide-slate-200">
                    <th className="p-1.5 w-8 text-center">№</th>
                    <th className="p-1.5">DataMatrix Код маркировки (GTIN + Serial + CryptoKey)</th>
                    <th className="p-1.5">Товар</th>
                    <th className="p-1.5">Заявка №</th>
                    <th className="p-1.5">Торговая точка (Получатель)</th>
                    <th className="p-1.5">Дата сканирования</th>
                    <th className="p-1.5 text-center">Статус Asl Belgisi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {scannedCodesList.map((m, idx) => (
                    <tr key={m.id} className="divide-x divide-slate-100 hover:bg-slate-50 font-mono">
                      <td className="p-1.5 text-center text-slate-400 font-sans">{idx + 1}</td>
                      <td className="p-1.5 font-bold text-teal-800 break-all">{m.code}</td>
                      <td className="p-1.5 font-sans font-bold text-slate-900">{m.productName}</td>
                      <td className="p-1.5 font-semibold text-slate-700">{m.orderId}</td>
                      <td className="p-1.5 font-sans text-slate-800">{m.clientName}</td>
                      <td className="p-1.5 text-slate-500">{m.dateScanned}</td>
                      <td className="p-1.5 text-center font-sans">
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                          В обороте (Валиден)
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. VIEW: АГРЕГАЦИЯ КОДОВ (AGGREGATION SSCC) */}
      {currentTab === 'aggregation' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Агрегация индивидуальных кодов в коробки и паллеты (SSCC)</h2>
              <p className="text-[11px] text-slate-500">Формирование мастер-коробок для ускоренной отгрузки и приемки без поштучного сканирования</p>
            </div>
            <button
              onClick={() => showToast('Новый SSCC', 'Сформирован новый код транспортной упаковки', 'success')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Создать мастер-коробку</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">SSCC Код транспортной тары</th>
                  <th className="p-2.5">Продукция</th>
                  <th className="p-2.5 text-center">Штук в упаковке</th>
                  <th className="p-2.5">Паллетный код</th>
                  <th className="p-2.5">Дата сборки</th>
                  <th className="p-2.5 text-center">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {aggregatedBoxes.map((b, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-teal-800">{b.ssccBoxCode}</td>
                    <td className="p-2.5 font-sans font-bold text-slate-900">{b.productName}</td>
                    <td className="p-2.5 text-center font-bold">{b.countInBox} шт</td>
                    <td className="p-2.5 text-slate-600">{b.palletCode}</td>
                    <td className="p-2.5 text-slate-500">{b.date}</td>
                    <td className="p-2.5 text-center font-sans">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. VIEW: ОТЧЕТ ПО ВЫБЫТИЮ И ЭСФ DIDOX */}
      {currentTab === 'report' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Передача кодов маркировки покупателю через ЭСФ Didox / Soliq</h2>
              <p className="text-[11px] text-slate-500">Автоматическое прикрепление DataMatrix кодов к электронным счетам-фактурам</p>
            </div>
            <button
              onClick={() => showToast('ЭСФ Сформирован', 'Пакет кодов маркировки успешно передан в систему Didox.uz', 'success')}
              className="bg-[#22c55e] hover:bg-emerald-600 text-white px-3 py-1.5 rounded font-bold text-xs shadow-2xs"
            >
              Отправить в Didox.uz
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 p-4 space-y-2 text-xs">
            <div className="font-bold text-slate-800">Статистика выбытия маркированной продукции за август 2026:</div>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 rounded border border-slate-200">
                <div className="text-[10px] text-slate-500">Всего отгружено кодов</div>
                <div className="text-base font-black text-slate-900 font-mono">1,480 шт</div>
              </div>
              <div className="p-3 bg-emerald-50 rounded border border-emerald-200">
                <div className="text-[10px] text-emerald-700">Успешно передано через ЭСФ</div>
                <div className="text-base font-black text-emerald-900 font-mono">1,480 шт (100%)</div>
              </div>
              <div className="p-3 bg-sky-50 rounded border border-sky-200">
                <div className="text-[10px] text-sky-700">Ошибок или отказов Didox</div>
                <div className="text-base font-black text-sky-900 font-mono">0</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
