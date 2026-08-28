import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order, OrderStatus } from '../types';
import {
  X,
  Printer,
  FileSpreadsheet,
  Truck,
  Building,
  User,
  Phone,
  MapPin,
  Calendar,
  DollarSign,
  Tag,
  CheckCircle2,
  Trash2,
  ShieldCheck,
  Package,
  Receipt,
  FileText,
  Download,
  QrCode
} from 'lucide-react';

export const OrderDetailModal: React.FC = () => {
  const {
    selectedOrder,
    setSelectedOrder,
    updateOrderStatus,
    deleteOrder,
    showToast
  } = useApp();

  const [documentViewMode, setDocumentViewMode] = useState<'a4' | 'thermal'>('a4');

  if (!selectedOrder) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleStatusChange = (newStatus: OrderStatus) => {
    updateOrderStatus(selectedOrder.id, newStatus);
    setSelectedOrder({ ...selectedOrder, status: newStatus });
  };

  const handleDelete = () => {
    if (confirm(`Вы уверены, что хотите удалить заказ №${selectedOrder.id}?`)) {
      deleteOrder(selectedOrder.id);
      setSelectedOrder(null);
    }
  };

  const handleExportSingle1C = () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<КоммерческаяИнформация ВерсияСхемы="2.09" ДатаФормирования="${new Date().toISOString()}">
  <Документ>
    <Ид>${selectedOrder.id}</Ид>
    <Номер>${selectedOrder.uid}</Номер>
    <Дата>${selectedOrder.orderDate}</Дата>
    <Контрагент>
      <Наименование>${selectedOrder.clientName}</Наименование>
      <Адрес>${selectedOrder.clientAddress}</Адрес>
      <Телефон>${selectedOrder.phone}</Телефон>
    </Контрагент>
    <Агент>${selectedOrder.agent}</Агент>
    <Сумма>${selectedOrder.totalAmount}</Сумма>
    <Статус>${selectedOrder.status}</Статус>
    <Товары>
      ${selectedOrder.items.map((it) => `
      <Товар>
        <Ид>${it.productId}</Ид>
        <Наименование>${it.productName}</Наименование>
        <Артикул>${it.sku}</Артикул>
        <Количество>${it.qty}</Количество>
        <Цена>${it.price}</Цена>
        <Сумма>${it.total}</Сумма>
      </Товар>`).join('')}
    </Товары>
  </Документ>
</КоммерческаяИнформация>`;

    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `1C_order_${selectedOrder.uid}.xml`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('1C XML saqlandi', `Заказ #${selectedOrder.uid} CommerceML formatida yuklandi`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-4xl my-auto text-slate-800 text-xs animate-in zoom-in-95 duration-150 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#1e293b] text-white px-4 py-3 rounded-t-xl flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-[#22c55e] flex items-center justify-center font-black text-white text-xs shadow-xs">
              SD
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold tracking-tight">Заявка № {selectedOrder.id} ({selectedOrder.uid})</h2>
                <span className="text-[10px] uppercase font-bold bg-slate-700 px-2 py-0.5 rounded text-emerald-400">
                  {selectedOrder.type}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Дата: {selectedOrder.orderDate} | Склад: {selectedOrder.warehouse}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* View Mode Toggle */}
            <div className="bg-slate-800 rounded p-0.5 flex items-center border border-slate-700">
              <button
                onClick={() => setDocumentViewMode('a4')}
                className={`px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 transition-colors ${
                  documentViewMode === 'a4' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" /> A4 Накладная
              </button>
              <button
                onClick={() => setDocumentViewMode('thermal')}
                className={`px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1 transition-colors ${
                  documentViewMode === 'thermal' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Receipt className="w-3.5 h-3.5" /> 80мм Термочек
              </button>
            </div>

            <button
              onClick={handleExportSingle1C}
              className="bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 px-2.5 py-1.5 rounded flex items-center gap-1 font-bold text-xs transition-colors"
              title="1C CommerceML XML"
            >
              <Download className="w-3.5 h-3.5" />
              <span>1C XML</span>
            </button>

            <button
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded flex items-center gap-1.5 font-bold text-xs shadow-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Печать</span>
            </button>
            <button
              onClick={() => setSelectedOrder(null)}
              className="p-1 rounded hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 print:p-0">
          {/* Status & Action Bar */}
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">Текущий статус:</span>
              <select
                value={selectedOrder.status}
                onChange={(e) => handleStatusChange(e.target.value as OrderStatus)}
                className="bg-white border border-slate-300 font-bold rounded px-2.5 py-1 text-xs text-emerald-700 focus:ring-1 focus:ring-sky-500"
              >
                <option value="Новый">🏷️ Новый</option>
                <option value="В обработке">⏳ В обработке</option>
                <option value="Собран">📦 Собран</option>
                <option value="В доставке">🚚 В доставке</option>
                <option value="Доставлен">✅ Доставлен</option>
                <option value="Оплачен">💰 Оплачен</option>
                <option value="Отменен">✖️ Отменен</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDelete}
                className="text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 border border-rose-200 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Удалить заказ</span>
              </button>
            </div>
          </div>

          {/* 1. THERMAL POS RECEIPT (80mm / 58mm) */}
          {documentViewMode === 'thermal' && (
            <div className="flex justify-center p-4 bg-slate-100 rounded-lg">
              <div className="w-[340px] bg-white border border-slate-300 p-4 shadow-md font-mono text-[11px] text-slate-900 leading-tight space-y-3">
                <div className="text-center border-b border-dashed border-slate-400 pb-2">
                  <div className="font-black text-sm uppercase tracking-wider">ООО "NAM DISTRIBUTION"</div>
                  <div className="text-[10px] text-slate-600">ИНН: 308991204 | Тел: +998 71 200-00-00</div>
                  <div className="text-[10px] text-slate-600">г. Наманган, ул. Амира Темура, 45</div>
                  <div className="font-bold mt-1 text-xs">ТОВАРНЫЙ ЧЕК № {selectedOrder.uid}</div>
                  <div className="text-[10px] text-slate-500">{selectedOrder.orderDate}</div>
                </div>

                <div className="space-y-1 text-[10px] border-b border-dashed border-slate-400 pb-2">
                  <div><span className="font-bold">Клиент:</span> {selectedOrder.clientName}</div>
                  <div><span className="font-bold">Адрес:</span> {selectedOrder.clientAddress}</div>
                  <div><span className="font-bold">Агент:</span> {selectedOrder.agent}</div>
                  <div><span className="font-bold">Экспедитор:</span> {selectedOrder.expeditor || 'Не назначен'}</div>
                  <div><span className="font-bold">Оплата:</span> {selectedOrder.paymentType}</div>
                </div>

                {/* Items table */}
                <div className="border-b border-dashed border-slate-400 pb-2">
                  <div className="flex justify-between font-bold pb-1 text-[10px] border-b border-slate-200">
                    <span>Товар</span>
                    <span>Сумма</span>
                  </div>
                  <div className="space-y-1.5 pt-1.5">
                    {selectedOrder.items.map((it, idx) => (
                      <div key={idx} className="text-[10px]">
                        <div className="font-bold truncate">{idx + 1}. {it.productName}</div>
                        <div className="flex justify-between text-slate-600 pl-2">
                          <span>{it.qty} {it.unit} x {(it.price || 0).toLocaleString()}</span>
                          <span className="font-bold text-slate-900">{(it.total || 0).toLocaleString()} сум</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totals */}
                <div className="space-y-1 pt-1 text-xs">
                  <div className="flex justify-between font-bold text-sm">
                    <span>ИТОГО К ОПЛАТЕ:</span>
                    <span>{(selectedOrder.totalAmount || 0).toLocaleString()} сум</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-600">
                    <span>Количество позиций:</span>
                    <span>{selectedOrder.items.length} шт</span>
                  </div>
                </div>

                {/* Fiscal & QR Sign */}
                <div className="text-center pt-2 border-t border-dashed border-slate-400 space-y-1">
                  <div className="flex justify-center py-1">
                    <div className="w-20 h-20 bg-slate-100 border border-slate-300 rounded flex flex-col items-center justify-center text-slate-600">
                      <QrCode className="w-12 h-12 text-slate-800" />
                      <span className="text-[8px] font-mono">ASL BELGISI</span>
                    </div>
                  </div>
                  <div className="text-[9px] text-slate-500">ФП: 894310029310 | ФС: SD-2026-UZ</div>
                  <div className="text-[9px] font-bold">СПАСИБО ЗА ПОКУПКУ!</div>
                </div>
              </div>
            </div>
          )}

          {/* 2. OFFICIAL A4 INVOICE / TORG-12 */}
          {documentViewMode === 'a4' && (
            <div className="border border-slate-300 rounded-lg p-4 space-y-4 bg-white">
              {/* Nakladnaya Header */}
              <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-base font-black text-slate-900 tracking-tight">
                    РАСХОДНАЯ НАКЛАДНАЯ № {selectedOrder.id} ({selectedOrder.uid})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Дата: {selectedOrder.orderDate} | Поставщик: ООО "NAM DISTRIBUTION SFA"
                  </p>
                  <p className="text-[11px] text-slate-500">
                    г. Наманган | Тел: +998 71 200-00-00 | ИНН: 308991204
                  </p>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-slate-900">
                    Тип цены: {selectedOrder.priceType}
                  </div>
                  <div className="text-xs text-slate-600">
                    Оплата: {selectedOrder.paymentType}
                  </div>
                  <div className="text-xs font-semibold text-slate-700">
                    Экспедитор: {selectedOrder.expeditor || 'Не назначен'}
                  </div>
                </div>
              </div>

              {/* Client & Agent info cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-900 flex items-center gap-1">
                    <Building className="w-3.5 h-3.5 text-sky-600" />
                    <span>Покупатель (Торговая точка):</span>
                  </div>
                  <div className="font-bold text-slate-800 text-sm">{selectedOrder.clientName}</div>
                  <div className="text-slate-600">Адрес: {selectedOrder.clientAddress} ({selectedOrder.city})</div>
                  <div className="text-slate-600 font-mono">Тел: {selectedOrder.phone} | ИД: {selectedOrder.clientUid}</div>
                  <div className="pt-1 flex items-center justify-between text-[11px]">
                    <span>Баланс до заказа:</span>
                    <span className={(selectedOrder.clientBalance || 0) < 0 ? 'font-bold text-rose-600' : 'font-bold text-slate-800'}>
                      {(selectedOrder.clientBalance || 0).toLocaleString()} сум
                    </span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-900 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Торговый представитель (Агент):</span>
                  </div>
                  <div className="font-bold text-slate-800">{selectedOrder.agent}</div>
                  <div className="text-slate-600">День маршрута: {selectedOrder.visitDay}</div>
                  <div className="text-slate-600">Склад отгрузки: {selectedOrder.warehouse}</div>
                  {selectedOrder.notes && (
                    <div className="pt-1 text-[11px] text-amber-700 italic">
                      Примечание: {selectedOrder.notes}
                    </div>
                  )}
                </div>
              </div>

              {/* Line Items Table */}
              <div>
                <div className="font-bold text-xs text-slate-900 mb-1.5 flex items-center gap-1">
                  <Package className="w-4 h-4 text-indigo-600" />
                  <span>Товарные позиции:</span>
                </div>
                <table className="w-full text-left border-collapse border border-slate-300 text-[11px]">
                  <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-300">
                    <tr className="divide-x divide-slate-300">
                      <th className="p-1.5 w-8 text-center">№</th>
                      <th className="p-1.5">Наименование товара</th>
                      <th className="p-1.5">Артикул / Штрихкод</th>
                      <th className="p-1.5 text-center">Ед. изм.</th>
                      <th className="p-1.5 text-right w-20">Кол-во</th>
                      <th className="p-1.5 text-right w-24">Цена (сум)</th>
                      <th className="p-1.5 text-center w-16">Скидка</th>
                      <th className="p-1.5 text-center w-16">Бонус</th>
                      <th className="p-1.5 text-right w-28 font-bold">Сумма (сум)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={item.id || idx} className="divide-x divide-slate-200">
                        <td className="p-1.5 text-center font-mono">{idx + 1}</td>
                        <td className="p-1.5 font-bold text-slate-800">{item.productName}</td>
                        <td className="p-1.5 font-mono text-[10px] text-slate-500">
                          {item.sku} {item.barcode && `| ${item.barcode}`}
                        </td>
                        <td className="p-1.5 text-center text-slate-600">{item.unit}</td>
                        <td className="p-1.5 text-right font-bold text-slate-900">{item.qty}</td>
                        <td className="p-1.5 text-right text-slate-700">{(item.price || 0).toLocaleString()}</td>
                        <td className="p-1.5 text-center text-slate-600">
                          {item.discountPercent > 0 ? `${item.discountPercent}%` : '-'}
                        </td>
                        <td className="p-1.5 text-center font-bold text-emerald-600">
                          {item.bonusQty > 0 ? `+${item.bonusQty}` : '-'}
                        </td>
                        <td className="p-1.5 text-right font-bold text-slate-900">
                          {(item.total || 0).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 font-bold text-slate-900 border-t-2 border-slate-300">
                    <tr className="divide-x divide-slate-300">
                      <td colSpan={4} className="p-2 text-right">ИТОГО:</td>
                      <td className="p-2 text-right">{selectedOrder.itemsCount}</td>
                      <td colSpan={3}></td>
                      <td className="p-2 text-right text-sm text-emerald-800 font-black">
                        {(selectedOrder.totalAmount || 0).toLocaleString()} сум
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Signature and Stamps for legal document */}
              <div className="pt-6 grid grid-cols-2 gap-8 border-t border-slate-200 text-xs">
                <div className="space-y-6">
                  <div>
                    <span className="font-semibold text-slate-700">Отпустил (Экспедитор / Склад):</span>
                    <div className="border-b border-slate-400 mt-6 w-4/5 flex justify-between text-[10px] text-slate-400">
                      <span>(подпись)</span>
                      <span>{selectedOrder.expeditor || 'Экспедитор'}</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    М.П. (Печать предприятия)
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <span className="font-semibold text-slate-700">Принял (Торговая точка / Клиент):</span>
                    <div className="border-b border-slate-400 mt-6 w-4/5 flex justify-between text-[10px] text-slate-400">
                      <span>(подпись)</span>
                      <span>{selectedOrder.clientName}</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Претензий по количеству и качеству не имею.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 px-4 py-2.5 rounded-b-xl flex items-center justify-between border-t border-slate-200 print:hidden">
          <div className="text-xs text-slate-500">
            Идентификатор: <span className="font-mono">{selectedOrder.clientUid}</span> | Объем: {selectedOrder.volume} л
          </div>
          <button
            onClick={() => setSelectedOrder(null)}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded font-bold text-xs"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
};

