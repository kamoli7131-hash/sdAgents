import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Client, Product, OrderItem, PriceType, PaymentMethod, ClientVisit } from '../types';
import {
  Smartphone,
  MapPin,
  CheckCircle2,
  Clock,
  Play,
  Square,
  DollarSign,
  ShoppingCart,
  BatteryCharging,
  TrendingUp,
  Search,
  Plus,
  Minus,
  Trash2,
  Camera,
  ChevronRight,
  Sparkles,
  Award,
  CreditCard,
  Building,
  CheckSquare,
  Square as SquareIcon,
  X,
  Gift,
  Zap
} from 'lucide-react';

export const MobileAgentView: React.FC = () => {
  const {
    activeAgent,
    isAgentDayStarted,
    startAgentWorkDay,
    finishAgentWorkDay,
    clients,
    products,
    promotions,
    activeVisit,
    startVisit,
    updateVisitChecklist,
    finishVisit,
    addOrder,
    addCashTransaction,
    t
  } = useApp();

  // Active visit modal state
  const [selectedClientForVisit, setSelectedClientForVisit] = useState<Client | null>(null);
  const [visitStep, setVisitStep] = useState<number>(1); // 1: Info/GPS, 2: Checklist, 3: Order, 4: Payment, 5: Merch/Photo
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [productCategoryFilter, setProductCategoryFilter] = useState<string>('all');
  const [productSearch, setProductSearch] = useState<string>('');
  const [selectedPriceType, setSelectedPriceType] = useState<PriceType>('Асосий Нархи');
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Наличные');
  const [shelfFacing, setShelfFacing] = useState<number>(14);
  const [competitorNotes, setCompetitorNotes] = useState<string>('RC Cola 1.5L акция по 12 500 сум');
  const [visitComment, setVisitComment] = useState<string>('');

  // Today's Route points
  const todayClients = clients.filter((c) => c.assignedAgentId === activeAgent.id || true);

  // Order building helpers
  const handleAddProductToOrder = (prod: Product) => {
    const existingIndex = orderItems.findIndex((i) => i.productId === prod.id);
    let price = prod.basePrice;
    if (selectedPriceType === 'Улгуржи') price = prod.wholesalePrice;
    if (selectedPriceType === 'VIP / Дилер') price = prod.vipPrice;
    if (selectedPriceType === 'Насия (+5%)') price = prod.creditPrice;

    if (existingIndex > -1) {
      const updated = [...orderItems];
      const newQty = updated[existingIndex].qty + 6; // default 1 block
      // Check 10+1 promotion
      const promo = promotions.find((p) => p.productId === prod.id && p.type === 'buy_x_get_y');
      let bonusQty = 0;
      if (promo && promo.buyQty && promo.bonusQty && newQty >= promo.buyQty) {
        bonusQty = Math.floor(newQty / promo.buyQty) * promo.bonusQty;
      }

      updated[existingIndex] = {
        ...updated[existingIndex],
        qty: newQty,
        bonusQty,
        total: newQty * price
      };
      setOrderItems(updated);
    } else {
      const promo = promotions.find((p) => p.productId === prod.id && p.type === 'buy_x_get_y');
      const bonusQty = promo && promo.buyQty && promo.bonusQty && 6 >= promo.buyQty ? promo.bonusQty : 0;

      const newItem: OrderItem = {
        id: 'oi_' + Date.now() + '_' + prod.id,
        productId: prod.id,
        productName: prod.name,
        sku: prod.sku,
        barcode: prod.barcode,
        category: prod.category,
        unit: prod.unit,
        qty: 6,
        itemsPerBlock: prod.itemsPerBlock,
        price,
        discountPercent: 0,
        bonusQty,
        total: 6 * price,
        volume: (prod.volumeLiters || 0.1) * 6
      };
      setOrderItems([...orderItems, newItem]);
    }
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    const updated = orderItems
      .map((item) => {
        if (item.productId === productId) {
          const newQty = Math.max(0, item.qty + delta);
          const promo = promotions.find((p) => p.productId === productId && p.type === 'buy_x_get_y');
          let bonusQty = 0;
          if (promo && promo.buyQty && promo.bonusQty && newQty >= promo.buyQty) {
            bonusQty = Math.floor(newQty / promo.buyQty) * promo.bonusQty;
          }
          return {
            ...item,
            qty: newQty,
            bonusQty,
            total: newQty * item.price
          };
        }
        return item;
      })
      .filter((i) => i.qty > 0);
    setOrderItems(updated);
  };

  const handleAiAutoOrder = async () => {
    try {
      const response = await fetch('/api/ai/suggest-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client: selectedClientForVisit,
          products
        })
      });
      const data = await response.json();
      if (data.success && Array.isArray(data.items)) {
        const generatedItems: OrderItem[] = [];
        data.items.forEach((rec: any) => {
          const prod = products.find((p) => p.id === rec.productId) || products[0];
          if (prod) {
            let price = prod.basePrice;
            if (selectedPriceType === 'Улгуржи') price = prod.wholesalePrice;
            if (selectedPriceType === 'VIP / Дилер') price = prod.vipPrice;
            if (selectedPriceType === 'Насия (+5%)') price = prod.creditPrice;

            generatedItems.push({
              id: 'oi_' + Date.now() + '_' + prod.id,
              productId: prod.id,
              productName: prod.name,
              sku: prod.sku,
              barcode: prod.barcode,
              category: prod.category,
              unit: prod.unit,
              qty: rec.qty || 6,
              itemsPerBlock: prod.itemsPerBlock,
              price,
              discountPercent: 0,
              bonusQty: 0,
              total: (rec.qty || 6) * price,
              volume: (prod.volumeLiters || 0.1) * (rec.qty || 6)
            });
          }
        });
        setOrderItems(generatedItems);
      }
    } catch (e) {
      // Intelligent local fallback
      const sampleItems = products.slice(0, 3).map((prod) => ({
        id: 'oi_' + Date.now() + '_' + prod.id,
        productId: prod.id,
        productName: prod.name,
        sku: prod.sku,
        barcode: prod.barcode,
        category: prod.category,
        unit: prod.unit,
        qty: 6,
        itemsPerBlock: prod.itemsPerBlock,
        price: prod.basePrice,
        discountPercent: 0,
        bonusQty: 0,
        total: 6 * prod.basePrice,
        volume: (prod.volumeLiters || 0.1) * 6
      }));
      setOrderItems(sampleItems);
    }
  };

  const orderTotalSum = orderItems.reduce((acc, it) => acc + it.total, 0);

  const handleSaveOrder = () => {
    if (!selectedClientForVisit || orderItems.length === 0) return;
    addOrder({
      clientId: selectedClientForVisit.id,
      items: orderItems,
      priceType: selectedPriceType,
      notes: visitComment
    });
    setVisitStep(4); // proceed to payment / merch
  };

  const handleCollectPayment = () => {
    if (!selectedClientForVisit || paymentAmount <= 0) return;
    addCashTransaction({
      type: 'ПКО (Приход)',
      clientId: selectedClientForVisit.id,
      clientName: selectedClientForVisit.name,
      amount: paymentAmount,
      paymentMethod,
      docNumber: 'ПКО-ТП-' + Date.now().toString().slice(-4),
      comment: `Оплата торговым представителем ${activeAgent.name}`,
      cashier: activeAgent.name
    });
    setPaymentAmount(0);
    setVisitStep(5); // Merch
  };

  const handleCompleteFullVisit = () => {
    finishVisit(visitComment, 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=60');
    setSelectedClientForVisit(null);
    setVisitStep(1);
    setOrderItems([]);
  };

  const categories = ['all', 'Газированные напитки', 'Соки и нектары', 'Минеральная вода', 'Снеки и чипсы', 'Бытовая химия и гигиена'];

  const filteredProducts = products.filter((p) => {
    const matchesCat = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    const matchesSearch =
      productSearch === '' ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.barcode.includes(productSearch);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex-1 bg-slate-950 p-3 sm:p-6 flex flex-col items-center justify-start overflow-y-auto min-h-screen">
      {/* Mobile Device Frame Container */}
      <div className="w-full max-w-md bg-slate-900 rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden flex flex-col text-slate-100 pb-6 relative">
        {/* Phone Top Notch / Status Bar */}
        <div className="bg-slate-950 px-4 py-2 flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 font-mono">
          <div className="flex items-center gap-1 font-bold text-slate-200">
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            <span>SFA Mobile v4.8</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1 text-emerald-400 text-[10px] bg-emerald-950/70 border border-emerald-800/60 px-1.5 py-0.5 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              GPS OK (±3m)
            </span>
            <span className="text-[10px] bg-sky-950 text-sky-400 border border-sky-800 px-1.5 py-0.5 rounded flex items-center gap-1">
              <span>🛡️ Anti-Spoof</span>
            </span>
            <span className="flex items-center gap-1 text-slate-300">
              <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
              {activeAgent.batteryLevel}%
            </span>
          </div>
        </div>

        {/* Offline Cache Status Bar */}
        <div className="bg-slate-900/90 px-3 py-1 border-b border-slate-800 flex items-center justify-between text-[10px]">
          <div className="flex items-center gap-1.5 text-emerald-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Онлайн: 1С & Сервер соединены</span>
          </div>
          <div className="text-slate-400 flex items-center gap-1">
            <span>Буфер: 0 / 128 MB</span>
          </div>
        </div>

        {/* Agent Profile Header */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-4 border-b border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center shadow-lg border border-emerald-400">
                {activeAgent.code}
              </div>
              <div>
                <h2 className="text-sm font-bold text-white leading-tight">{activeAgent.name}</h2>
                <p className="text-[11px] text-emerald-400 font-medium">Маршрут: {activeAgent.cityRegion}</p>
              </div>
            </div>

            {/* Start / Stop Work Day Button */}
            <button
              onClick={isAgentDayStarted ? finishAgentWorkDay : startAgentWorkDay}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md transition-all ${
                isAgentDayStarted
                  ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {isAgentDayStarted ? (
                <>
                  <Square className="w-3.5 h-3.5" />
                  <span>Стоп День</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Старт День</span>
                </>
              )}
            </button>
          </div>

          {/* Today KPI Progress Bar */}
          <div className="mt-4 bg-slate-950/70 rounded-xl p-3 border border-slate-800">
            <div className="flex justify-between items-center text-xs mb-1.5 font-semibold">
              <span className="text-slate-400 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                Дневной План:
              </span>
              <span className="text-emerald-400 font-mono font-bold">
                {(activeAgent?.todayActualAmount || 0).toLocaleString()} / {(activeAgent?.todayPlanAmount || 0).toLocaleString()} сум (
                {activeAgent?.todayPlanAmount ? Math.round(((activeAgent?.todayActualAmount || 0) / activeAgent.todayPlanAmount) * 100) : 0}%)
              </span>
            </div>
            <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, activeAgent?.todayPlanAmount ? ((activeAgent.todayActualAmount || 0) / activeAgent.todayPlanAmount) * 100 : 0)}%` }}
              ></div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-2 border-t border-slate-800/80 text-center">
              <div className="bg-slate-900/80 p-1.5 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-400">Визиты</div>
                <div className="text-xs font-bold text-white font-mono">
                  {activeAgent.todayVisitedCount} / {activeAgent.totalPointsToday}
                </div>
              </div>
              <div className="bg-slate-900/80 p-1.5 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-400">Заказы</div>
                <div className="text-xs font-bold text-emerald-400 font-mono">{activeAgent.todayOrdersCount} шт</div>
              </div>
              <div className="bg-slate-900/80 p-1.5 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-400">Инкассация</div>
                <div className="text-xs font-bold text-amber-400 font-mono">3.5 млн</div>
              </div>
            </div>
          </div>
        </div>

        {/* Active Visit Alert Ribbon if visit in progress */}
        {activeVisit && (
          <div className="bg-emerald-950/90 border-b border-emerald-800 p-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <div>
                <div className="font-bold text-white">Визит в процессе: {activeVisit.clientName}</div>
                <div className="text-[10px] text-emerald-300">Начат в {activeVisit.startTime} • Координаты зафиксированы</div>
              </div>
            </div>
            <button
              onClick={() => {
                const cl = clients.find((c) => c.id === activeVisit.clientId);
                if (cl) setSelectedClientForVisit(cl);
              }}
              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold text-[11px]"
            >
              Продолжить
            </button>
          </div>
        )}

        {/* Main Route Section */}
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>Маршрут на сегодня (Суббота)</span>
            </h3>
            <span className="text-[11px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-bold">
              {todayClients.length} точек
            </span>
          </div>

          {/* Client Points List */}
          <div className="space-y-2.5">
            {todayClients.map((client, index) => {
              const isOverlimit = client.balance < -client.creditLimit;
              const hasDebt = client.balance < 0;

              return (
                <div
                  key={client.id}
                  className="bg-slate-800/80 hover:bg-slate-800 rounded-xl p-3.5 border border-slate-700/80 shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-2.5">
                      <div className="w-6 h-6 rounded-full bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-white flex items-center gap-1.5">
                          <span>{client.name}</span>
                          <span className="text-[9px] bg-slate-900 text-slate-400 px-1.5 py-0.2 rounded font-mono">
                            {client.uid}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                          <span className="truncate max-w-[210px]">{client.address}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                        client.segment === 'A (VIP)'
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {client.segment.split(' ')[0]}
                    </span>
                  </div>

                  {/* Financial status badges */}
                  <div className="mt-2.5 pt-2 border-t border-slate-700/60 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Баланс / Долг:</span>
                      <span
                        className={`font-bold font-mono ${
                          hasDebt ? 'text-rose-400' : 'text-emerald-400'
                        }`}
                      >
                        {(client.balance || 0).toLocaleString()} сум
                      </span>
                    </div>

                    {isOverlimit && (
                      <span className="text-[10px] bg-rose-950/90 text-rose-300 px-2 py-0.5 rounded border border-rose-800 font-bold">
                        Лимит превышен!
                      </span>
                    )}

                    {/* Start Visit Button */}
                    <button
                      onClick={() => {
                        setSelectedClientForVisit(client);
                        if (!activeVisit || activeVisit.clientId !== client.id) {
                          startVisit(client.id);
                        }
                      }}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs flex items-center gap-1 shadow-xs"
                    >
                      <span>Визит</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 7-STEP INTERACTIVE VISIT MODAL */}
      {selectedClientForVisit && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 z-50 animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-slate-200">
            {/* Modal Header */}
            <div className="bg-slate-950 p-3.5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Building className="w-4 h-4 text-emerald-400" />
                  <span>{selectedClientForVisit.name}</span>
                </h3>
                <p className="text-[11px] text-slate-400">Шаг {visitStep} из 5 • GPS активен</p>
              </div>
              <button
                onClick={() => setSelectedClientForVisit(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visit Progress Tabs */}
            <div className="grid grid-cols-5 bg-slate-950/60 p-1 border-b border-slate-800 text-[10px] font-bold text-center">
              <button
                onClick={() => setVisitStep(1)}
                className={`py-1.5 rounded ${visitStep === 1 ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                1. Инфо
              </button>
              <button
                onClick={() => setVisitStep(2)}
                className={`py-1.5 rounded ${visitStep === 2 ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                2. Чеклист
              </button>
              <button
                onClick={() => setVisitStep(3)}
                className={`py-1.5 rounded ${visitStep === 3 ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                3. Заказ ({orderItems.length})
              </button>
              <button
                onClick={() => setVisitStep(4)}
                className={`py-1.5 rounded ${visitStep === 4 ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                4. Оплата
              </button>
              <button
                onClick={() => setVisitStep(5)}
                className={`py-1.5 rounded ${visitStep === 5 ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
              >
                5. Фото/Финиш
              </button>
            </div>

            {/* STEP 1: CLIENT 360 & GPS CHECKIN */}
            {visitStep === 1 && (
              <div className="p-4 overflow-y-auto space-y-3 flex-1 text-xs">
                <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Юр. лицо:</span>
                    <span className="font-bold text-white">{selectedClientForVisit.legalName || 'ЧП'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Контактное лицо:</span>
                    <span className="font-bold text-white">{selectedClientForVisit.contactPerson}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Телефон:</span>
                    <span className="font-bold text-emerald-400 font-mono">{selectedClientForVisit.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Текущий долг:</span>
                    <span className="font-bold text-rose-400 font-mono">
                      {(selectedClientForVisit.balance || 0).toLocaleString()} сум
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Кредитный лимит:</span>
                    <span className="font-bold text-slate-200 font-mono">
                      {(selectedClientForVisit.creditLimit || 0).toLocaleString()} сум
                    </span>
                  </div>
                </div>

                <div className="bg-emerald-950/40 p-3 rounded-xl border border-emerald-800/60 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <div className="font-bold text-white text-xs">GPS Чек-ин зафиксирован</div>
                    <div className="text-[10px] text-emerald-300">
                      Координаты: {selectedClientForVisit.gps.lat}, {selectedClientForVisit.gps.lng} (Дистанция 2м)
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setVisitStep(2)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-md text-xs mt-2"
                >
                  Перейти к Чеклисту Визита →
                </button>
              </div>
            )}

            {/* STEP 2: VISIT CHECKLIST */}
            {visitStep === 2 && (
              <div className="p-4 overflow-y-auto space-y-3 flex-1 text-xs">
                <p className="text-slate-400 text-[11px]">Отметьте выполненные этапы визита в торговой точке:</p>

                <div className="space-y-2">
                  {[
                    { key: 'contactMade', label: 'Контакт с ЛПР (Директор / Завмаг)' },
                    { key: 'shelfChecked', label: 'Проверка товарных остатков и полок' },
                    { key: 'competitorsChecked', label: 'Анализ цен и акций конкурентов' },
                    { key: 'posPlaced', label: 'Размещение POS-материалов / Вобблеров' },
                    { key: 'photoTaken', label: 'Фотоотчет выкладки до/после' }
                  ].map((item) => {
                    const isChecked = activeVisit?.checklist[item.key as keyof ClientVisit['checklist']] || false;
                    return (
                      <div
                        key={item.key}
                        onClick={() =>
                          updateVisitChecklist(item.key as keyof ClientVisit['checklist'], !isChecked)
                        }
                        className="bg-slate-800 p-3 rounded-xl border border-slate-700 flex items-center justify-between cursor-pointer hover:bg-slate-750 transition-colors"
                      >
                        <span className="font-semibold text-slate-200">{item.label}</span>
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <SquareIcon className="w-5 h-5 text-slate-500" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => setVisitStep(3)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-md text-xs mt-2"
                >
                  Оформить Заказ Товаров →
                </button>
              </div>
            )}

            {/* STEP 3: FAST ORDER CREATOR */}
            {visitStep === 3 && (
              <div className="p-3 overflow-y-auto space-y-3 flex-1 text-xs flex flex-col">
                {/* Price Type & Search */}
                <div className="flex gap-2">
                  <select
                    value={selectedPriceType}
                    onChange={(e) => setSelectedPriceType(e.target.value as PriceType)}
                    className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2 py-1 text-xs font-bold"
                  >
                    <option value="Асосий Нархи">Асосий Нархи</option>
                    <option value="Улгуржи">Улгуржи</option>
                    <option value="VIP / Дилер">VIP / Дилер</option>
                    <option value="Насия (+5%)">Насия (+5%)</option>
                  </select>

                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Поиск товара / штрихкода..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-2 py-1 text-xs text-white"
                    />
                  </div>
                </div>

                {/* AI Smart Auto Order Prompt */}
                <div className="bg-indigo-950/70 border border-indigo-700/60 rounded-xl p-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-indigo-200">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span>AI Tavsiya etilgan zakaz</span>
                  </div>
                  <button
                    onClick={handleAiAutoOrder}
                    className="px-2 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-[10px] flex items-center gap-1 shadow-xs"
                  >
                    <Zap className="w-3 h-3 text-amber-300" />
                    <span>Avto-to'ldirish</span>
                  </button>
                </div>

                {/* Category Chips */}
                <div className="flex gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setProductCategoryFilter(c)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap ${
                        productCategoryFilter === c
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {c === 'all' ? 'Все' : c}
                    </button>
                  ))}
                </div>

                {/* Products List with Quick Add */}
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {filteredProducts.map((prod) => {
                    const cartItem = orderItems.find((i) => i.productId === prod.id);
                    let price = prod.basePrice;
                    if (selectedPriceType === 'Улгуржи') price = prod.wholesalePrice;
                    if (selectedPriceType === 'VIP / Дилер') price = prod.vipPrice;
                    if (selectedPriceType === 'Насия (+5%)') price = prod.creditPrice;

                    const promo = promotions.find((p) => p.productId === prod.id && p.active);

                    return (
                      <div
                        key={prod.id}
                        className="bg-slate-800/90 p-2.5 rounded-xl border border-slate-700/80 flex items-center justify-between"
                      >
                        <div className="min-w-0 flex-1 pr-2">
                          <div className="font-bold text-white text-xs truncate">{prod.name}</div>
                          <div className="text-[10px] text-slate-400 flex items-center gap-2">
                            <span>{(price || 0).toLocaleString()} сум</span>
                            <span>• Блок: {prod.itemsPerBlock || 1} шт</span>
                            <span className="text-emerald-400 font-mono">Остаток: {prod.stockQty || 0}</span>
                          </div>
                          {promo && (
                            <span className="inline-flex items-center gap-1 text-[9px] text-amber-300 font-bold bg-amber-950/80 px-1.5 py-0.2 rounded mt-0.5 border border-amber-800">
                              <Gift className="w-2.5 h-2.5" />
                              <span>{promo.name}</span>
                            </span>
                          )}
                        </div>

                        {cartItem ? (
                          <div className="flex items-center space-x-1.5 bg-slate-900 px-2 py-1 rounded-lg border border-slate-700">
                            <button
                              onClick={() => handleUpdateQty(prod.id, -prod.itemsPerBlock)}
                              className="p-1 hover:text-rose-400"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-bold text-white font-mono px-1">{cartItem.qty}</span>
                            <button
                              onClick={() => handleUpdateQty(prod.id, prod.itemsPerBlock)}
                              className="p-1 hover:text-emerald-400"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddProductToOrder(prod)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>1 Блок</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Cart Summary Bar */}
                <div className="mt-auto bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Позиций: {orderItems.length}</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono">
                      {(orderTotalSum || 0).toLocaleString()} сум
                    </span>
                  </div>
                  <button
                    disabled={orderItems.length === 0}
                    onClick={handleSaveOrder}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl font-bold text-xs"
                  >
                    Сохранить Заказ →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: PAYMENT COLLECTION */}
            {visitStep === 4 && (
              <div className="p-4 overflow-y-auto space-y-3 flex-1 text-xs">
                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <div className="text-slate-400 mb-1">Сумма к инкассации / оплате:</div>
                  <div className="text-lg font-black text-emerald-400 font-mono">
                    {orderTotalSum > 0 ? (orderTotalSum || 0).toLocaleString() : '0'} сум
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs mb-1 font-semibold">
                    Фактически принято денег (UZS):
                  </label>
                  <input
                    type="number"
                    value={paymentAmount || ''}
                    onChange={(e) => setPaymentAmount(Number(e.target.value))}
                    placeholder="Введите сумму наличных..."
                    className="w-full bg-slate-800 border border-slate-700 text-white font-mono font-bold text-sm rounded-xl p-2.5 focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-xs mb-1 font-semibold">Способ оплаты:</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Наличные', 'В долг / Насия', 'Payme / Click', 'Банковский перевод (РС)'] as PaymentMethod[]).map(
                      (pm) => (
                        <button
                          key={pm}
                          onClick={() => setPaymentMethod(pm)}
                          className={`p-2 rounded-xl text-[11px] font-bold border transition-colors ${
                            paymentMethod === pm
                              ? 'bg-emerald-600 text-white border-emerald-500'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                          }`}
                        >
                          {pm}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setVisitStep(5)}
                    className="flex-1 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-bold"
                  >
                    Пропустить оплату
                  </button>
                  <button
                    onClick={handleCollectPayment}
                    className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-md"
                  >
                    Принять оплату (ПКО) →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: MERCHANDISING PHOTO & FINISH VISIT */}
            {visitStep === 5 && (
              <div className="p-4 overflow-y-auto space-y-3 flex-1 text-xs">
                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <label className="block text-slate-300 font-bold mb-1">
                    Фейсинг на главной полке (шт):
                  </label>
                  <input
                    type="number"
                    value={shelfFacing}
                    onChange={(e) => setShelfFacing(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono font-bold"
                  />
                </div>

                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <label className="block text-slate-300 font-bold mb-1">
                    Акции и цены конкурентов:
                  </label>
                  <input
                    type="text"
                    value={competitorNotes}
                    onChange={(e) => setCompetitorNotes(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-xs"
                  />
                </div>

                {/* Simulated Photo upload */}
                <div className="border-2 border-dashed border-slate-700 rounded-xl p-4 text-center bg-slate-950/60">
                  <Camera className="w-8 h-8 text-emerald-400 mx-auto mb-1" />
                  <div className="font-bold text-white text-xs">Фотоотчет полки зафиксирован</div>
                  <div className="text-[10px] text-slate-400">Geo-tagging & Exif timestamp OK</div>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs mb-1 font-semibold">Итоговый комментарий:</label>
                  <textarea
                    rows={2}
                    value={visitComment}
                    onChange={(e) => setVisitComment(e.target.value)}
                    placeholder="Замечания к визиту, договоренности с клиентом..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2 text-white text-xs"
                  />
                </div>

                <button
                  onClick={handleCompleteFullVisit}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black rounded-xl shadow-lg text-sm"
                >
                  ✓ Завершить Визит в Торговую Точку
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
