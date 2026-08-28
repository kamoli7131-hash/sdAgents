import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order, OrderItem } from '../types';
import {
  Truck,
  MapPin,
  CheckCircle2,
  Clock,
  Phone,
  DollarSign,
  Package,
  Navigation,
  FileCheck,
  Camera,
  X,
  AlertCircle,
  RotateCcw,
  Scale,
  Box,
  Check,
  Minus,
  Plus
} from 'lucide-react';

export const MobileDriverView: React.FC = () => {
  const {
    orders,
    updateOrderStatus,
    handleDriverPartialDelivery,
    driverVehicle,
    addCashTransaction,
    showToast
  } = useApp();
  const [selectedOrderForDelivery, setSelectedOrderForDelivery] = useState<Order | null>(null);
  const [collectedCash, setCollectedCash] = useState<number>(0);
  const [signatureName, setSignatureName] = useState<string>('');
  const [isPartialReturnMode, setIsPartialReturnMode] = useState<boolean>(false);
  const [driverNotes, setDriverNotes] = useState<string>('');

  // Partial Delivery Item Quantities and Reasons
  const [deliveryItemState, setDeliveryItemState] = useState<
    {
      productId: string;
      productName: string;
      unit: string;
      price: number;
      originalQty: number;
      deliveredQty: number;
      returnQty: number;
      returnReason: string;
    }[]
  >([]);

  const deliveryOrders = orders.filter(
    (o) => o.status === 'Собран' || o.status === 'В пути' || o.status === 'Отгружен' || o.status === 'Доставлен'
  );

  const handleStartDelivery = (orderId: string) => {
    updateOrderStatus(orderId, 'В пути');
    showToast('Статус: В пути', 'Маршрут построен в навигаторе', 'info');
  };

  const handleOpenDeliveryModal = (order: Order) => {
    setSelectedOrderForDelivery(order);
    setCollectedCash(order.totalAmount);
    setIsPartialReturnMode(false);
    setSignatureName('');
    setDriverNotes('');

    // Initialize item states
    setDeliveryItemState(
      order.items.map((it) => ({
        productId: it.productId,
        productName: it.productName,
        unit: it.unit,
        price: it.price,
        originalQty: it.qty,
        deliveredQty: it.qty,
        returnQty: 0,
        returnReason: 'Повреждение упаковки / бой'
      }))
    );
  };

  const handleItemQtyChange = (index: number, newDeliveredQty: number) => {
    const updated = [...deliveryItemState];
    const item = updated[index];
    const validQty = Math.max(0, Math.min(item.originalQty, newDeliveredQty));
    item.deliveredQty = validQty;
    item.returnQty = item.originalQty - validQty;
    setDeliveryItemState(updated);

    // Auto recalculate expected cash
    const newTotal = updated.reduce((acc, it) => acc + it.deliveredQty * it.price, 0);
    setCollectedCash(newTotal);
  };

  const handleCompleteDelivery = () => {
    if (!selectedOrderForDelivery) return;

    const hasReturns = deliveryItemState.some((it) => it.returnQty > 0);

    if (hasReturns) {
      const deliveredItems: OrderItem[] = selectedOrderForDelivery.items.map((it, idx) => {
        const state = deliveryItemState[idx];
        return {
          ...it,
          qty: state.deliveredQty,
          total: state.deliveredQty * state.price
        };
      }).filter((it) => it.qty > 0);

      const returnedItems = deliveryItemState
        .filter((it) => it.returnQty > 0)
        .map((it) => ({
          productId: it.productId,
          productName: it.productName,
          qty: it.returnQty,
          unitPrice: it.price,
          reason: it.returnReason,
          returnSum: it.returnQty * it.price
        }));

      handleDriverPartialDelivery(
        selectedOrderForDelivery.id,
        deliveredItems,
        returnedItems,
        collectedCash,
        driverNotes
      );
    } else {
      updateOrderStatus(selectedOrderForDelivery.id, 'Доставлен');

      if (collectedCash > 0) {
        addCashTransaction({
          type: 'ПКО (Приход)',
          clientId: selectedOrderForDelivery.clientId,
          clientName: selectedOrderForDelivery.clientName,
          amount: collectedCash,
          paymentMethod: 'Наличные',
          docNumber: 'ПКО-ДОСТ-' + selectedOrderForDelivery.id,
          comment: `Оплата при доставке водителем/экспедитором (${signatureName || 'Клиент'})`,
          cashier: 'Экспедитор Илхом'
        });
      }

      showToast(
        `Заказ №${selectedOrderForDelivery.id} успешно доставлен!`,
        `${selectedOrderForDelivery.clientName}`,
        'success'
      );
    }

    setSelectedOrderForDelivery(null);
    setCollectedCash(0);
    setSignatureName('');
    setDeliveryItemState([]);
  };

  const weightPercent = Math.min(100, Math.round((driverVehicle.currentWeightKg / driverVehicle.maxWeightKg) * 100));
  const volumePercent = Math.min(100, Math.round((driverVehicle.currentVolumeM3 / driverVehicle.maxVolumeM3) * 100));

  return (
    <div className="flex-1 bg-slate-950 p-3 sm:p-6 flex flex-col items-center justify-start overflow-y-auto min-h-screen">
      <div className="w-full max-w-md bg-slate-900 rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden flex flex-col text-slate-100 pb-6">
        {/* Header */}
        <div className="bg-slate-950 px-4 py-2.5 flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 font-mono">
          <div className="flex items-center gap-1.5 font-bold text-amber-400">
            <Truck className="w-3.5 h-3.5" />
            <span>{driverVehicle.carModel} • {driverVehicle.carNumber}</span>
          </div>
          <span className="text-emerald-400 font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Рейс активен
          </span>
        </div>

        {/* Route & Vehicle Load Stats */}
        <div className="p-4 bg-gradient-to-r from-slate-900 to-amber-950/40 border-b border-slate-800">
          <h2 className="text-sm font-bold text-white flex items-center justify-between">
            <span>Экспедитор: {driverVehicle.driverName}</span>
            <span className="text-[11px] font-mono text-amber-400">TMS SmartRoute</span>
          </h2>
          <p className="text-[11px] text-slate-400">Маршрут: Туракурган - Наманган Центр ({deliveryOrders.length} точек)</p>

          {/* Load Capacity Gauges */}
          <div className="mt-3 p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
            <div>
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span className="flex items-center gap-1"><Scale className="w-3 h-3 text-sky-400" /> Вес загрузки:</span>
                <span className="font-mono text-slate-200 font-bold">{driverVehicle.currentWeightKg} кг / {driverVehicle.maxWeightKg} кг ({weightPercent}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${weightPercent > 90 ? 'bg-rose-500' : 'bg-sky-500'}`} style={{ width: `${weightPercent}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span className="flex items-center gap-1"><Box className="w-3 h-3 text-amber-400" /> Объём кузова:</span>
                <span className="font-mono text-slate-200 font-bold">{driverVehicle.currentVolumeM3} м³ / {driverVehicle.maxVolumeM3} м³ ({volumePercent}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${volumePercent > 90 ? 'bg-rose-500' : 'bg-amber-500'}`} style={{ width: `${volumePercent}%` }} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-3 text-center">
            <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400">Всего заявок</div>
              <div className="text-xs font-bold text-white font-mono">{deliveryOrders.length}</div>
            </div>
            <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400">Доставлено</div>
              <div className="text-xs font-bold text-emerald-400 font-mono">
                {deliveryOrders.filter((o) => o.status === 'Доставлен').length}
              </div>
            </div>
            <div className="bg-slate-950/70 p-2 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400">К инкассации</div>
              <div className="text-xs font-bold text-amber-400 font-mono">
                {(
                  deliveryOrders
                    .filter((o) => o.status === 'Доставлен')
                    .reduce((acc, o) => acc + (o.totalAmount || 0), 0) / 1000000
                ).toFixed(1)}M UZS
              </div>
            </div>
          </div>
        </div>

        {/* Orders Queue */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 text-amber-400" />
              <span>Очередь Доставки</span>
            </span>
            <span className="text-[10px] font-normal text-slate-400">По порядку выгрузки</span>
          </h3>

          {deliveryOrders.map((order, index) => {
            const isDelivered = order.status === 'Доставлен';
            const isInTransit = order.status === 'В пути';

            return (
              <div
                key={order.id}
                className={`bg-slate-800/80 rounded-2xl p-3.5 border transition-all ${
                  isDelivered
                    ? 'border-emerald-800/60 bg-emerald-950/20'
                    : isInTransit
                    ? 'border-amber-500 shadow-md'
                    : 'border-slate-700/80'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2">
                    <span className="w-5 h-5 rounded-full bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <div>
                      <div className="font-bold text-sm text-white flex items-center gap-1.5">
                        <span>{order.clientName}</span>
                        {order.isPartialReturn && (
                          <span className="text-[9px] bg-rose-950 text-rose-300 border border-rose-800 px-1.5 py-0.2 rounded">
                            Частичный возврат
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                        <span>{order.clientAddress}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isDelivered
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : isInTransit
                        ? 'bg-amber-950 text-amber-300 border border-amber-800 animate-pulse'
                        : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Items & Amount */}
                <div className="mt-3 pt-2 border-t border-slate-700/60 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">К оплате:</span>
                    <span className="font-bold text-amber-400 font-mono">
                      {(order.totalAmount || 0).toLocaleString()} сум
                    </span>
                  </div>

                  <div className="flex gap-1.5">
                    <a
                      href={`tel:${order.phone}`}
                      className="p-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg"
                      title="Позвонить клиенту"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>

                    {!isDelivered && (
                      <button
                        onClick={() => handleOpenDeliveryModal(order)}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs flex items-center gap-1 shadow-sm"
                      >
                        <FileCheck className="w-3.5 h-3.5" />
                        <span>Сдать товар</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* DELIVERY COMPLETION & PARTIAL RETURN MODAL */}
      {selectedOrderForDelivery && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 z-50 animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl p-4 text-slate-200 max-h-[92vh] flex flex-col">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800 shrink-0">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Сдача заказа #{selectedOrderForDelivery.id}</span>
              </h3>
              <button
                onClick={() => setSelectedOrderForDelivery(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="my-3 space-y-3 text-xs flex-1 overflow-y-auto pr-1">
              <div className="bg-slate-800 p-2.5 rounded-xl">
                <div className="font-bold text-white">{selectedOrderForDelivery.clientName}</div>
                <div className="text-slate-400 text-[11px]">{selectedOrderForDelivery.clientAddress}</div>
              </div>

              {/* Toggle Full Delivery vs Partial Return */}
              <div className="flex items-center justify-between bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-[11px] text-slate-300 font-bold flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
                  Частичный отказ / Возврат брака
                </span>
                <button
                  type="button"
                  onClick={() => setIsPartialReturnMode(!isPartialReturnMode)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors ${
                    isPartialReturnMode
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {isPartialReturnMode ? 'Включен' : 'Выключен'}
                </button>
              </div>

              {/* Order Items Check / Adjustment */}
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 space-y-2">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-1 flex justify-between">
                  <span>Состав отгрузки:</span>
                  <span>{isPartialReturnMode ? 'Принято / Возврат' : 'Количество'}</span>
                </div>

                {deliveryItemState.map((it, idx) => (
                  <div key={it.productId} className="p-2 rounded-lg bg-slate-900/90 border border-slate-800/80 space-y-1.5">
                    <div className="flex justify-between text-[11px] items-center">
                      <span className="text-slate-200 font-medium">{it.productName}</span>
                      <span className="font-mono text-slate-400">{it.price.toLocaleString()} сум</span>
                    </div>

                    {isPartialReturnMode ? (
                      <div className="space-y-1.5 pt-1 border-t border-slate-800">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-400">Принято точкой:</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleItemQtyChange(idx, it.deliveredQty - 1)}
                              className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center font-bold"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono font-bold text-white text-xs w-8 text-center">
                              {it.deliveredQty}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleItemQtyChange(idx, it.deliveredQty + 1)}
                              className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center font-bold"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <span className="text-[10px] text-slate-400 ml-1">{it.unit}</span>
                          </div>
                        </div>

                        {it.returnQty > 0 && (
                          <div className="flex items-center justify-between text-[10px] text-rose-400 bg-rose-950/30 p-1.5 rounded border border-rose-900/40">
                            <span>Возврат: {it.returnQty} {it.unit} ({(it.returnQty * it.price).toLocaleString()} сум)</span>
                            <select
                              value={it.returnReason}
                              onChange={(e) => {
                                const updated = [...deliveryItemState];
                                updated[idx].returnReason = e.target.value;
                                setDeliveryItemState(updated);
                              }}
                              className="bg-slate-900 border border-slate-700 text-slate-200 rounded text-[9px] px-1 py-0.5"
                            >
                              <option value="Повреждение упаковки / бой">Бой / Брак</option>
                              <option value="Отказ магазина по сумме">Отказ магазина</option>
                              <option value="Истёк срок годности">Срок годности</option>
                              <option value="Пересорт / Ошибка агента">Ошибка агента</option>
                            </select>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">По накладной:</span>
                        <span className="font-bold text-white font-mono">{it.deliveredQty} {it.unit}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Cash Collection */}
              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  Принято денег наличными (UZS):
                </label>
                <input
                  type="number"
                  value={collectedCash}
                  onChange={(e) => setCollectedCash(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white font-bold font-mono text-sm"
                />
              </div>

              {/* Client Receiver Signature */}
              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  Ф.И.О. принявшего товар:
                </label>
                <input
                  type="text"
                  placeholder="Например: Акмал ака (Завмаг)"
                  value={signatureName}
                  onChange={(e) => setSignatureName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white text-xs"
                />
              </div>

              {/* Photo Proof Box */}
              <div className="border-2 border-dashed border-slate-700 rounded-xl p-3 text-center bg-slate-950/40">
                <Camera className="w-5 h-5 text-amber-400 mx-auto mb-0.5" />
                <span className="text-[10px] text-slate-400">Фото накладной с печатью прикреплено</span>
              </div>
            </div>

            <button
              onClick={handleCompleteDelivery}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 font-black rounded-xl text-sm shadow-lg shrink-0 mt-2"
            >
              ✓ {deliveryItemState.some((it) => it.returnQty > 0) ? 'Оформить с актом возврата' : 'Подтвердить Доставку & Закрыть Заказ'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

