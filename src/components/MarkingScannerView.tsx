import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { QrCode, CheckCircle2, AlertTriangle, ShieldCheck, Camera, FileText, Download } from 'lucide-react';

export const MarkingScannerView: React.FC = () => {
  const { markingScans, addMarkingScan, showToast } = useApp();
  const [scannedCode, setScannedCode] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('Coca-Cola Classic 1.5L');

  const handleManualScan = () => {
    if (!scannedCode.trim()) return;

    addMarkingScan({
      code: scannedCode,
      productName: selectedProduct,
      orderId: 'ORD-1042',
      clientName: 'Baraka Supermarket',
      status: 'Верифицирован'
    });

    showToast('Код маркировки Asl Belgisi подтвержден', `${scannedCode.slice(0, 20)}... добавлен в чек`, 'success');
    setScannedCode('');
  };

  const handleSimulateQuickScan = () => {
    const randomCode = `010460012345678921${Math.random().toString(36).substring(2, 9).toUpperCase()}93dGVz`;
    addMarkingScan({
      code: randomCode,
      productName: selectedProduct,
      orderId: 'ORD-1042',
      clientName: 'Baraka Supermarket',
      status: 'Верифицирован'
    });
    showToast('DataMatrix отсканирован', `Код: ${randomCode.slice(0, 24)}... (Статус: В обороте)`, 'success');
  };

  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-7xl mx-auto overflow-y-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <QrCode className="w-6 h-6 text-emerald-600" />
          <span>Цифровая Маркировка (Asl Belgisi / DataMatrix)</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Агрегация кодов, проверка легальности и передача в ГНК / E-Factura (Didox, Soliq)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: Interactive Scanner Terminal */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-sm">Сканер Asl Belgisi</span>
            </div>
            <span className="text-[10px] bg-emerald-950 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-800">
              API GS1 Online
            </span>
          </div>

          <div className="h-44 bg-slate-950 rounded-xl border-2 border-dashed border-slate-700 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
            {/* Animated Laser Scanning Line */}
            <div className="w-full h-0.5 bg-emerald-400 absolute top-1/2 -translate-y-1/2 shadow-[0_0_12px_#34d399] animate-pulse"></div>

            <QrCode className="w-12 h-12 text-slate-600 mb-2" />
            <div className="text-xs text-slate-300 font-bold">Наведите 2D сканер или камеру на DataMatrix</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Поддерживаются форматы GS1 DataMatrix и SSCC</div>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Товар:</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white font-bold"
              >
                <option value="Coca-Cola Classic 1.5L">Coca-Cola Classic 1.5L</option>
                <option value="Flash Up Energy 0.45L">Flash Up Energy 0.45L</option>
                <option value="Chortoq Mineral Water 0.5L">Chortoq Mineral Water 0.5L</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Ручной ввод кода маркировки:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="010460012345678921..."
                  value={scannedCode}
                  onChange={(e) => setScannedCode(e.target.value)}
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono text-xs"
                />
                <button
                  onClick={handleManualScan}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg font-bold"
                >
                  OK
                </button>
              </div>
            </div>

            <button
              onClick={handleSimulateQuickScan}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs mt-2 shadow"
            >
              + Симулировать считывание сканером
            </button>
          </div>
        </div>

        {/* Right 2 cols: Scanned Codes Register */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-3">
              <h3 className="font-bold text-sm text-slate-900">
                Журнал верифицированных кодов отгрузки (Сегодня: {markingScans.length})
              </h3>
              <button
                onClick={() => showToast('Выгрузка в Didox', 'Электронный акт с кодами маркировки отправлен в E-Factura', 'success')}
                className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <span>Отправить в Didox / Soliq</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Код DataMatrix (GS1)</th>
                    <th className="py-2.5 px-3">Товар</th>
                    <th className="py-2.5 px-3">ТТ / Клиент</th>
                    <th className="py-2.5 px-3">Время сканирования</th>
                    <th className="py-2.5 px-3 text-center">Статус Asl Belgisi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {markingScans.map((scan) => (
                    <tr key={scan.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-mono font-bold text-slate-900">
                        {scan.code.length > 25 ? `${scan.code.slice(0, 25)}...` : scan.code}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">{scan.productName}</td>
                      <td className="py-2.5 px-3 text-slate-500">{scan.clientName || 'Baraka Supermarket'}</td>
                      <td className="py-2.5 px-3 font-mono text-slate-500">{scan.scanTime}</td>
                      <td className="py-2.5 px-3 text-center">
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 font-bold px-2 py-0.5 rounded">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>{scan.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
