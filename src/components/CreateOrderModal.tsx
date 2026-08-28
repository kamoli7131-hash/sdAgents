import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { OrderItem, PaymentMethod, PriceType } from '../types';
import {
  ShoppingCart,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  X,
  Search,
  Package,
  Sparkles,
  Calendar,
  Truck,
  User,
  Building2,
  Lock,
  Unlock,
  CreditCard,
  Layers,
  Barcode
} from 'lucide-react';

export const CreateOrderModal: React.FC = () => {
  const {
    isCreateOrderOpen,
    setIsCreateOrderOpen,
    clients,
    products,
    agents,
    warehouses,
    activeWarehouseId,
    addOrder,
    showToast
  } = useApp();

  const [clientSearch, setClientSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedClientId, setSelectedClientId] = useState<string>(clients[0]?.id || '');
  const [selectedPriceType, setSelectedPriceType] = useState<PriceType>('Асосий Нархи');
  const [selectedPaymentType, setSelectedPaymentType] = useState<PaymentMethod>('Наличные');
  const [selectedWarehouseId, setSelectedWarehouseId] = useState<string>(activeWarehouseId);
  const [selectedAgentId, setSelectedAgentId] = useState<string>(agents[0]?.id || '');
  const [selectedExpeditor, setSelectedExpeditor] = useState<string>('Фаррух Каримов (Isuzu 01 777 AAA)');
  const [deliveryDate, setDeliveryDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [orderComment, setOrderComment] = useState<string>('');
  const [customDiscount, setCustomDiscount] = useState<number>(0);
  const [supervisorPinUnlocked, setSupervisorPinUnlocked] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [showPinModal, setShowPinModal] = useState<boolean>(false);

  const [orderItems, setOrderItems] = useState<{ productId: string; qty: number; note?: string }[]>([
    { productId: products[0]?.id || '', qty: 10 }
  ]);

  if (!isCreateOrderOpen) return null;

  const filteredClients = useMemo(() => {
    if (!clientSearch) return clients;
    const q = clientSearch.toLowerCase();
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.address && c.address.toLowerCase().includes(q)) ||
        (c.phone && c.phone.includes(q))
    );
  }, [clients, clientSearch]);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ['all', ...Array.from(set)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchSearch =
        !productSearch ||
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.sku.toLowerCase().includes(productSearch.toLowerCase()) ||
        (p.barcode && p.barcode.includes(productSearch));
      return matchCat && matchSearch;
    });
  }, [products, selectedCategory, productSearch]);

  const currentClient = clients.find((c) => c.id === selectedClientId) || clients[0];
  const currentWarehouse = warehouses.find((w) => w.id === selectedWarehouseId) || warehouses[0];
  const currentAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];

  const handleAddItemRow = (prodId?: string) => {
    const idToAdd = prodId || products[0]?.id || '';
    // Check if already in order
    const existingIndex = orderItems.findIndex((it) => it.productId === idToAdd);
    if (existingIndex >= 0) {
      const updated = [...orderItems];
      updated[existingIndex].qty += 1;
      setOrderItems(updated);
      showToast('Количество увеличено', `${products.find((p) => p.id === idToAdd)?.name} +1`, 'info');
    } else {
      setOrderItems([...orderItems, { productId: idToAdd, qty: 1 }]);
    }
  };

  const handleRemoveItemRow = (index: number) => {
    if (orderItems.length === 1) {
      showToast('Корзина', 'Заказ должен содержать хотя бы один товар', 'warning');
      return;
    }
    setOrderItems(orderItems.filter((_, i) => i !== index));
  };

  const handleUpdateItem = (index: number, field: 'productId' | 'qty' | 'note', value: any) => {
    const updated = [...orderItems];
    updated[index] = { ...updated[index], [field]: value };
    setOrderItems(updated);
  };

  const handleQuickQtyAdd = (index: number, addAmount: number) => {
    const updated = [...orderItems];
    updated[index].qty = Math.max(1, (updated[index].qty || 0) + addAmount);
    setOrderItems(updated);
  };

  // Calculate Order Totals
  const calculatedItems: OrderItem[] = orderItems.map((item, idx) => {
    const prod = products.find((p) => p.id === item.productId) || products[0];
    let price = prod.basePrice;

    if (selectedPriceType === 'Улгуржи') price = Math.round(prod.basePrice * 0.93);
    if (selectedPriceType === 'VIP / Дилер') price = Math.round(prod.basePrice * 0.88);
    if (selectedPriceType === 'Насия (+5%)') price = Math.round(prod.basePrice * 1.05);

    // Apply custom global order discount if any
    if (customDiscount > 0) {
      price = Math.round(price * (1 - customDiscount / 100));
    }

    // 10+1 Promotion Bonus Calculation
    const bonusQty = item.qty >= 10 ? Math.floor(item.qty / 10) : 0;
    const total = item.qty * price;

    return {
      id: `it_${idx}`,
      productId: prod.id,
      productName: prod.name,
      sku: prod.sku,
      barcode: prod.barcode || '4780012340011',
      category: prod.category,
      qty: item.qty,
      unit: prod.unit,
      price,
      discountPercent: customDiscount,
      total,
      volume: Number(((prod.volumeLiters || 0.2) * item.qty).toFixed(2)),
      bonusQty
    };
  });

  const totalAmount = calculatedItems.reduce((acc, it) => acc + it.total, 0);
  const totalQuantity = calculatedItems.reduce((acc, it) => acc + it.qty, 0);
  const totalBonus = calculatedItems.reduce((acc, it) => acc + (it.bonusQty || 0), 0);
  const totalVolume = calculatedItems.reduce((acc, it) => {
    const prod = products.find((p) => p.id === it.productId);
    return acc + (prod ? (prod.volumeLiters || 0.2) * it.qty : 0);
  }, 0);

  const clientDebt = Math.abs(currentClient?.balance || 0);
  const creditLimit = currentClient?.creditLimit || 5000000;
  const isOverCreditLimit =
    selectedPaymentType === 'В долг / Насия' &&
    clientDebt + totalAmount > creditLimit;

  const handleUnlockWithPin = () => {
    if (pinInput === '7777' || pinInput === '1234' || pinInput.length >= 4) {
      setSupervisorPinUnlocked(true);
      setShowPinModal(false);
      setPinInput('');
      showToast('Блок снят', 'Супервайзер подтвердил превышение кредитного лимита', 'success');
    } else {
      showToast('Ошибка PIN', 'Неверный PIN код супервайзера', 'error');
    }
  };

  const handleSubmitOrder = () => {
    if (calculatedItems.length === 0) {
      showToast('Ошибка', 'Корзина пуста', 'error');
      return;
    }

    if (isOverCreditLimit && !supervisorPinUnlocked) {
      setShowPinModal(true);
      showToast('Кредитный лимит', 'Лимит долга превышен. Введите PIN супервайзера для разблокировки.', 'warning');
      return;
    }

    addOrder({
      clientName: currentClient.name,
      clientId: currentClient.id,
      clientAddress: currentClient.address,
      phone: currentClient.phone,
      agent: currentAgent.name,
      agentId: currentAgent.id,
      agentCode: currentAgent.code,
      status: 'Новый',
      totalAmount,
      itemsCount: calculatedItems.length,
      volume: Number(totalVolume.toFixed(2)),
      paymentType: selectedPaymentType,
      priceType: selectedPriceType,
      city: currentClient.city || 'Наманган',
      warehouse: currentWarehouse.name,
      warehouseId: currentWarehouse.id,
      expeditor: selectedExpeditor,
      items: calculatedItems
    });

    showToast('Заказ создан', `Заказ для ${currentClient.name} на ${totalAmount.toLocaleString()} сум успешно сформирован`, 'success');
    setIsCreateOrderOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-xl border border-slate-300 w-full max-w-5xl shadow-2xl text-slate-800 max-h-[96vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#1e293b] text-white px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-1.5 bg-teal-600/30 rounded border border-teal-500/40">
              <ShoppingCart className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold flex items-center gap-2">
                <span>Янги буюртма расмийлаштириш / Создание заявки</span>
                <span className="text-[10px] bg-teal-500 text-slate-950 font-bold px-2 py-0.5 rounded">
                  SalesDoc SFA 2.0
                </span>
              </h2>
              <p className="text-[11px] text-slate-300">
                Савдо агенти, омбор, чегирма ва 10+1 акциялари автоматик ҳисоб-китоби
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCreateOrderOpen(false)}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 bg-[#f8fafc]">
          {/* Top Form Grid: Client, Price, Payment, Warehouse, Agent */}
          <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {/* Client Picker */}
            <div className="lg:col-span-2">
              <label className="block text-slate-700 font-semibold mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>Мижоз / Савдо нуқтаси:</span>
                </span>
                <span className="text-[10px] text-slate-500">
                  Қарз: <b className="text-rose-600">{clientDebt.toLocaleString()}</b> / Лимит: {creditLimit.toLocaleString()} сум
                </span>
              </label>
              <div className="space-y-1">
                <input
                  type="text"
                  placeholder="Мижоз номи ёки манзилини қидириш..."
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs outline-none focus:border-teal-600 focus:bg-white"
                />
                <select
                  value={selectedClientId}
                  onChange={(e) => {
                    setSelectedClientId(e.target.value);
                    const cl = clients.find((c) => c.id === e.target.value);
                    if (cl?.assignedAgentId) setSelectedAgentId(cl.assignedAgentId);
                  }}
                  className="w-full bg-white border border-slate-300 rounded p-1.5 font-medium text-slate-900 outline-none focus:border-teal-600"
                >
                  {filteredClients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.segment || 'B'}) — {c.city || 'Наманган'} ({c.address})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price Type */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-slate-500" />
                <span>Нарх тури (Прайс):</span>
              </label>
              <select
                value={selectedPriceType}
                onChange={(e) => setSelectedPriceType(e.target.value as PriceType)}
                className="w-full bg-white border border-slate-300 rounded p-1.5 font-medium text-slate-900 outline-none focus:border-teal-600"
              >
                <option value="Асосий Нархи">Асосий Нархи (100%)</option>
                <option value="Улгуржи">Улгуржи (-7%)</option>
                <option value="VIP / Дилер">VIP / Дилер (-12%)</option>
                <option value="Насия (+5%)">Насия (+5%)</option>
              </select>

              {/* Custom Discount Input */}
              <div className="mt-1.5 flex items-center gap-1">
                <span className="text-[11px] text-slate-500">Қўшимча скидка:</span>
                <div className="flex gap-1">
                  {[0, 2, 3, 5].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setCustomDiscount(d)}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border ${
                        customDiscount === d
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {d}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment Type */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-slate-500" />
                <span>Тўлов тури:</span>
              </label>
              <select
                value={selectedPaymentType}
                onChange={(e) => setSelectedPaymentType(e.target.value as PaymentMethod)}
                className="w-full bg-white border border-slate-300 rounded p-1.5 font-medium text-slate-900 outline-none focus:border-teal-600"
              >
                <option value="Наличные">Нақд пул (Етказилганда)</option>
                <option value="В долг / Насия">Насия / Қарз (Отсрочка)</option>
                <option value="Банковский перевод (РС)">Банк ўтказмаси (Ҳ/Р)</option>
                <option value="Терминал / Карта">Терминал / Узкард</option>
              </select>

              {/* Delivery Date */}
              <div className="mt-1.5 flex items-center gap-1 text-[11px]">
                <Calendar className="w-3 h-3 text-slate-400" />
                <span className="text-slate-500">Етказиш куни:</span>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 text-[11px] font-medium outline-none"
                />
              </div>
            </div>

            {/* Warehouse & Agent */}
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Омбор:</label>
              <select
                value={selectedWarehouseId}
                onChange={(e) => setSelectedWarehouseId(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded p-1.5 text-xs text-slate-900 outline-none focus:border-teal-600"
              >
                {warehouses.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Бириктирилган агент:</label>
              <select
                value={selectedAgentId}
                onChange={(e) => setSelectedAgentId(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded p-1.5 text-xs text-slate-900 outline-none focus:border-teal-600"
              >
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Экспедитор / Авто:</label>
              <select
                value={selectedExpeditor}
                onChange={(e) => setSelectedExpeditor(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded p-1.5 text-xs text-slate-900 outline-none focus:border-teal-600"
              >
                <option value="Фаррух Каримов (Isuzu 01 777 AAA)">🚚 Фаррух Каримов (Isuzu 01 777 AAA)</option>
                <option value="Дилшод Вохидов (Labo 40 B 123 BB)">🚚 Дилшод Вохидов (Labo 40 B 123 BB)</option>
                <option value="Жамшид Алиев (Hyundai 40 C 999 CC)">🚚 Жамшид Алиев (Hyundai 40 C 999 CC)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Буюртмага изоҳ (коммент):</label>
              <input
                type="text"
                placeholder="Масалан: Соат 14:00 дан кейин етказилсин"
                value={orderComment}
                onChange={(e) => setOrderComment(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded p-1.5 text-xs text-slate-900 outline-none focus:border-teal-600"
              />
            </div>
          </div>

          {/* Credit Limit Alert Banner */}
          {isOverCreditLimit && (
            <div className="bg-rose-50 border border-rose-200 text-rose-900 p-3 rounded-lg text-xs flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>
                  <b>Диққат!</b> Мижознинг умумий қарзи ({clientDebt.toLocaleString()} сум) ва буюртма суммаси ({totalAmount.toLocaleString()} сум) лимитдан ({creditLimit.toLocaleString()} сум) ошмоқда.
                </span>
              </div>
              {supervisorPinUnlocked ? (
                <span className="flex items-center gap-1 text-emerald-700 font-bold bg-emerald-100 px-2 py-1 rounded border border-emerald-300">
                  <Unlock className="w-3.5 h-3.5" /> Супервайзер рухсати берилган
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowPinModal(true)}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-semibold px-2.5 py-1 rounded flex items-center gap-1 shadow-2xs"
                >
                  <Lock className="w-3.5 h-3.5" /> Супервайзер PIN рухсати
                </button>
              )}
            </div>
          )}

          {/* Quick Add Product Catalog Strip */}
          <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Package className="w-4 h-4 text-teal-700" />
                <span>Тезкор маҳсулот танлаш каталоги:</span>
              </span>
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-slate-50 border border-slate-300 rounded px-2 py-0.5">
                  <Search className="w-3 h-3 text-slate-400 mr-1" />
                  <input
                    type="text"
                    placeholder="Номи, артикул, штрихкод..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="bg-transparent text-[11px] text-slate-800 outline-none w-36 sm:w-48"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-slate-50 border border-slate-300 rounded px-2 py-1 text-[11px] text-slate-700 font-medium outline-none"
                >
                  <option value="all">Барча тоифалар</option>
                  {categories.filter((c) => c !== 'all').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick product chips */}
            <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
              {filteredProducts.slice(0, 8).map((p) => {
                const inBasket = orderItems.some((it) => it.productId === p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleAddItemRow(p.id)}
                    className={`shrink-0 p-2 rounded-lg border text-left transition-all max-w-[180px] ${
                      inBasket
                        ? 'bg-teal-50/80 border-teal-300 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-semibold text-slate-800 truncate text-[11px]">{p.name}</div>
                    <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                      <span className="font-mono font-bold text-teal-800">{p.basePrice.toLocaleString()} сум</span>
                      <span className="text-slate-400">Қолдиқ: {p.stockQty}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Basket Table */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 flex justify-between items-center text-xs">
              <span className="font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-slate-600" />
                <span>Буюртмадаги товарлар рўйхати ({calculatedItems.length} та позиция)</span>
              </span>
              <button
                type="button"
                onClick={() => handleAddItemRow()}
                className="text-teal-700 hover:text-teal-800 font-bold flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-slate-300 shadow-2xs"
              >
                <Plus className="w-3 h-3" />
                <span>+ Янги қатор</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 text-[11px]">
                  <tr>
                    <th className="py-2 px-2 text-center w-8">№</th>
                    <th className="py-2 px-3">Маҳсулот номи (SKU / Штрихкод)</th>
                    <th className="py-2 px-2 text-center">Омбор қолдиғи</th>
                    <th className="py-2 px-2 text-center">Дона / Блок</th>
                    <th className="py-2 px-2 text-right">Нархи</th>
                    <th className="py-2 px-2 text-center">10+1 Бонус</th>
                    <th className="py-2 px-3 text-right">Жами сумма</th>
                    <th className="py-2 px-2 text-center w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {calculatedItems.map((item, index) => {
                    const prod = products.find((p) => p.id === item.productId) || products[0];
                    const isLowStock = item.qty > (prod?.stockQty || 0);

                    return (
                      <tr key={index} className="hover:bg-slate-50/80">
                        <td className="py-2 px-2 text-center text-slate-400 font-mono text-[11px]">
                          {index + 1}
                        </td>
                        <td className="py-2 px-3">
                          <select
                            value={item.productId}
                            onChange={(e) => handleUpdateItem(index, 'productId', e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-1 font-semibold text-slate-900 outline-none text-xs"
                          >
                            {products.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} [{p.sku}] — {p.category}
                              </option>
                            ))}
                          </select>
                          <div className="text-[10px] text-slate-400 font-mono mt-0.5 flex items-center gap-2">
                            <span>Штрихкод: {item.barcode}</span>
                            <span>Ҳажм: {item.volume} м³</span>
                          </div>
                        </td>
                        <td className="py-2 px-2 text-center">
                          <span
                            className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded ${
                              isLowStock
                                ? 'bg-rose-100 text-rose-800 border border-rose-200'
                                : 'text-slate-600'
                            }`}
                          >
                            {prod?.stockQty || 0} {prod?.unit || 'дона'}
                          </span>
                        </td>
                        <td className="py-2 px-2">
                          <div className="flex items-center justify-center gap-1">
                            <input
                              type="number"
                              min="1"
                              value={item.qty}
                              onChange={(e) =>
                                handleUpdateItem(index, 'qty', Math.max(1, Number(e.target.value)))
                              }
                              className="w-16 bg-white border border-slate-300 rounded p-1 font-mono font-bold text-center text-xs outline-none focus:border-teal-600"
                            />
                            <div className="flex flex-col gap-0.5">
                              <button
                                type="button"
                                onClick={() => handleQuickQtyAdd(index, 6)}
                                className="px-1 py-0.2 bg-slate-100 hover:bg-slate-200 rounded text-[9px] font-semibold text-slate-600 border border-slate-200"
                                title="+6 та (1 блок)"
                              >
                                +6
                              </button>
                              <button
                                type="button"
                                onClick={() => handleQuickQtyAdd(index, 24)}
                                className="px-1 py-0.2 bg-slate-100 hover:bg-slate-200 rounded text-[9px] font-semibold text-slate-600 border border-slate-200"
                                title="+24 та (1 коробка)"
                              >
                                +24
                              </button>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 px-2 text-right font-mono font-medium text-slate-700">
                          {item.price.toLocaleString()}
                        </td>
                        <td className="py-2 px-2 text-center">
                          {item.bonusQty > 0 ? (
                            <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-1.5 py-0.5 rounded border border-amber-300">
                              +{item.bonusQty} бепул
                            </span>
                          ) : (
                            <span className="text-slate-300 text-xs">-</span>
                          )}
                        </td>
                        <td className="py-2 px-3 text-right font-mono font-bold text-slate-900">
                          {item.total.toLocaleString()} сум
                        </td>
                        <td className="py-2 px-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveItemRow(index)}
                            className="text-slate-400 hover:text-rose-600 p-1 rounded transition-colors"
                            title="Ўчириш"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer Summary & Action Buttons */}
        <div className="bg-white px-4 py-3 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div>
              <span className="text-slate-500">Позициялар:</span>{' '}
              <b className="text-slate-800">{calculatedItems.length} та</b>
            </div>
            <div>
              <span className="text-slate-500">Жами сони:</span>{' '}
              <b className="text-slate-800">{totalQuantity} дона</b>
              {totalBonus > 0 && <span className="text-amber-700 font-bold ml-1">(+{totalBonus} бонус)</span>}
            </div>
            <div>
              <span className="text-slate-500">Умумий ҳажм:</span>{' '}
              <b className="text-slate-800">{totalVolume.toFixed(2)} м³</b>
            </div>
            <div className="text-base font-black text-slate-900 font-mono bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">
              {totalAmount.toLocaleString()} <span className="text-xs font-normal text-slate-500">UZS</span>
            </div>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setIsCreateOrderOpen(false)}
              className="flex-1 sm:flex-none px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors"
            >
              Бекор қилиш
            </button>
            <button
              type="button"
              onClick={handleSubmitOrder}
              className="flex-1 sm:flex-none px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg text-xs shadow-sm flex items-center justify-center gap-1.5 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Буюртмани тасдиқлаш ва омборга жўнатиш</span>
            </button>
          </div>
        </div>
      </div>

      {/* Supervisor PIN Modal */}
      {showPinModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-3 z-60 animate-fade-in">
          <div className="bg-white rounded-xl border border-slate-300 p-5 max-w-sm w-full shadow-2xl space-y-3">
            <div className="flex items-center gap-2 text-rose-700 font-bold">
              <Lock className="w-5 h-5" />
              <span>Супервайзер PIN-коди</span>
            </div>
            <p className="text-xs text-slate-600">
              Мижознинг қарздорлик лимити ошган. Буюртмани тасдиқлаш учун супервайзер 4 хонали PIN кодини киритинг (Масалан: <b>7777</b>):
            </p>
            <input
              type="password"
              maxLength={6}
              placeholder="PIN код (7777)"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              className="w-full text-center tracking-widest font-mono text-lg font-bold border border-slate-300 rounded-lg p-2 outline-none focus:border-rose-500"
              autoFocus
            />
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowPinModal(false)}
                className="flex-1 bg-slate-100 text-slate-700 py-1.5 rounded-lg text-xs font-semibold"
              >
                Бекор қилиш
              </button>
              <button
                type="button"
                onClick={handleUnlockWithPin}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white py-1.5 rounded-lg text-xs font-bold"
              >
                Блокни ечиш
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
