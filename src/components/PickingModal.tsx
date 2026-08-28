import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Printer,
  Package,
  Boxes,
  Truck,
  CheckCircle2,
  FileSpreadsheet,
  QrCode,
  Layers
} from 'lucide-react';

export const PickingModal: React.FC = () => {
  const {
    orders,
    selectedOrderIds,
    pickingModalType,
    setPickingModalType,
    batchUpdateOrderStatus,
    showToast
  } = useApp();

  if (!pickingModalType) return null;

  // Filter orders to be picked (either selected or all active)
  const targetOrders = useMemo(() => {
    if (selectedOrderIds.length > 0) {
      return orders.filter((o) => selectedOrderIds.includes(o.id));
    }
    return orders.filter((o) => o.status === 'Новый' || o.status === 'В обработке');
  }, [orders, selectedOrderIds]);

  // Aggregated Products Consolidation (for "Собрать заказы по товарам")
  const aggregatedProducts = useMemo(() => {
    const map = new Map<string, {
      name: string;
      sku: string;
      barcode: string;
      category: string;
      unit: string;
      totalQty: number;
      totalBonus: number;
      orderCount: number;
      blocks: number;
    }>();

    targetOrders.forEach((order) => {
      order.items.forEach((item) => {
        const existing = map.get(item.productId);
        if (existing) {
          existing.totalQty += item.qty;
          existing.totalBonus += item.bonusQty;
          existing.orderCount += 1;
        } else {
          map.set(item.productId, {
            name: item.productName,
            sku: item.sku,
            barcode: item.barcode || '478000123456',
            category: item.category,
            unit: item.unit,
            totalQty: item.qty,
            totalBonus: item.bonusQty,
            orderCount: 1,
            blocks: item.itemsPerBlock ? Math.ceil(item.qty / item.itemsPerBlock) : 0
          });
        }
      });
    });

    return Array.from(map.values()).sort((a, b) => b.totalQty - a.totalQty);
  }, [targetOrders]);

  const handlePrint = () => {
    window.print();
  };

  const handleConfirmAssemble = () => {
    const ids = targetOrders.map((o) => o.id);
    batchUpdateOrderStatus(ids, 'Собран');
    showToast(
      'Сборка завершена!',
      `${ids.length} заказов переведено в статус "Собран" и готово к отгрузке`,
      'success'
    );
    setPickingModalType(null);
  };

  const totalSum = targetOrders.reduce((acc, o) => acc + o.totalAmount, 0);
  const totalItemsCount = targetOrders.reduce((acc, o) => acc + o.itemsCount, 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-5xl my-auto text-slate-800 text-xs animate-in zoom-in-95 duration-150 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#1e293b] text-white px-4 py-3 rounded-t-xl flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-xs">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight">
                {pickingModalType === 'by-orders'
                  ? 'Сборочный лист на склад (по заявкам)'
                  : 'Сводная ведомость комплектации (по товарам)'}
              </h2>
              <p className="text-[11px] text-slate-400">
                Заявок к сборке: {targetOrders.length} | Позиций: {totalItemsCount} шт
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded flex items-center gap-1.5 font-semibold text-xs transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-indigo-400" />
              <span>Печать сборочного листа</span>
            </button>
            <button
              onClick={() => setPickingModalType(null)}
              className="p-1 rounded hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 print:p-0">
          {/* Mode 1: Собрать по товарам (Product aggregation) */}
          {pickingModalType === 'by-products' ? (
            <div className="space-y-4">
              <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-lg flex items-center justify-between text-xs print:hidden">
                <div className="text-indigo-950 font-medium">
                  Сводная выборка номенклатуры для склада. Выдайте эти позиции со стеллажей в зону комплектации.
                </div>
                <div className="font-bold text-indigo-900">
                  Всего наименований: {aggregatedProducts.length}
                </div>
              </div>

              <table className="w-full text-left border-collapse border border-slate-300 text-[11px]">
                <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-300">
                  <tr className="divide-x divide-slate-300">
                    <th className="p-2 w-8 text-center">№</th>
                    <th className="p-2">Артикул / Штрихкод</th>
                    <th className="p-2">Наименование номенклатуры</th>
                    <th className="p-2">Категория</th>
                    <th className="p-2 text-center">Ед.</th>
                    <th className="p-2 text-center">В скольких заявках</th>
                    <th className="p-2 text-right font-bold w-24">ИТОГО К ВЫДАЧЕ</th>
                    <th className="p-2 text-center w-20">Собрано [✓]</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {aggregatedProducts.map((p, idx) => (
                    <tr key={p.sku || idx} className="divide-x divide-slate-200 hover:bg-slate-50">
                      <td className="p-2 text-center font-mono text-slate-500">{idx + 1}</td>
                      <td className="p-2 font-mono text-[10px] text-slate-600">
                        {p.sku} <span className="text-slate-400">({p.barcode})</span>
                      </td>
                      <td className="p-2 font-bold text-slate-900">{p.name}</td>
                      <td className="p-2 text-slate-600">{p.category}</td>
                      <td className="p-2 text-center text-slate-600">{p.unit}</td>
                      <td className="p-2 text-center font-medium text-slate-700">
                        в {p.orderCount} заявках
                      </td>
                      <td className="p-2 text-right font-black text-indigo-700 text-sm">
                        {p.totalQty} {p.unit}
                        {p.totalBonus > 0 && (
                          <span className="text-[10px] text-emerald-600 block">
                            (+{p.totalBonus} бонус)
                          </span>
                        )}
                      </td>
                      <td className="p-2 text-center">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded text-indigo-600 cursor-pointer"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Mode 2: Собрать по заявкам (Order by Order packing cards) */
            <div className="space-y-4">
              {targetOrders.map((order, orderIdx) => (
                <div
                  key={order.id}
                  className="border border-slate-300 rounded-lg p-3 space-y-2 bg-white break-inside-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm bg-slate-800 text-white px-2 py-0.5 rounded">
                        #{order.id}
                      </span>
                      <span className="font-bold text-slate-900">{order.clientName}</span>
                      <span className="text-slate-500">({order.clientAddress}, {order.city})</span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px]">
                      <span className="text-slate-600">Экспедитор: <strong>{order.expeditor}</strong></span>
                      <span className="text-slate-600">Агент: <strong>{order.agentCode}</strong></span>
                      <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {(order.totalAmount || 0).toLocaleString()} сум
                      </span>
                    </div>
                  </div>

                  <table className="w-full text-left text-[11px] border border-slate-200">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr>
                        <th className="p-1 w-6 text-center">#</th>
                        <th className="p-1">Товар</th>
                        <th className="p-1">Штрихкод</th>
                        <th className="p-1 text-right w-16">Кол-во</th>
                        <th className="p-1 text-center w-14">Бонус</th>
                        <th className="p-1 text-right w-24">Сумма</th>
                        <th className="p-1 text-center w-12">Собрано</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {order.items.map((it, idx) => (
                        <tr key={it.id || idx}>
                          <td className="p-1 text-center text-slate-400">{idx + 1}</td>
                          <td className="p-1 font-semibold text-slate-800">{it.productName}</td>
                          <td className="p-1 font-mono text-[10px] text-slate-500">{it.barcode || it.sku}</td>
                          <td className="p-1 text-right font-bold text-slate-900">{it.qty} {it.unit}</td>
                          <td className="p-1 text-center text-emerald-600 font-bold">
                            {it.bonusQty > 0 ? `+${it.bonusQty}` : '-'}
                          </td>
                          <td className="p-1 text-right text-slate-700">{(it.total || 0).toLocaleString()}</td>
                          <td className="p-1 text-center">
                            <input type="checkbox" className="rounded text-indigo-600" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 px-4 py-3 rounded-b-xl flex flex-wrap items-center justify-between border-t border-slate-200 print:hidden gap-3">
          <div className="text-xs font-semibold text-slate-700">
            Итоговая стоимость выбранных партий: <strong className="text-emerald-700 text-sm">{(totalSum || 0).toLocaleString()} сум</strong>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPickingModalType(null)}
              className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded font-semibold text-xs"
            >
              Закрыть
            </button>
            <button
              onClick={handleConfirmAssemble}
              className="px-5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Подтвердить сборку всех {targetOrders.length} заявок</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
