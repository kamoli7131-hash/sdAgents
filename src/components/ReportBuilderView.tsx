import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  TableProperties,
  Save,
  Eye,
  FileSpreadsheet,
  Printer,
  X,
  Plus,
  Filter,
  Check,
  RotateCcw,
  Sparkles,
  ChevronDown,
  Layers,
  ArrowUpDown
} from 'lucide-react';

interface PivotField {
  id: string;
  name: string;
  category: 'order' | 'client' | 'agent' | 'product' | 'logistics' | 'finance' | 'date';
}

const AVAILABLE_FIELDS: PivotField[] = [
  { id: 'order_id', name: 'Ид заказа', category: 'order' },
  { id: 'client_name', name: 'Клиент', category: 'client' },
  { id: 'client_company', name: 'Клиент Фирма', category: 'client' },
  { id: 'client_id', name: 'Клиент ID', category: 'client' },
  { id: 'client_category', name: 'Категория клиента', category: 'client' },
  { id: 'client_type', name: 'Тип клиента', category: 'client' },
  { id: 'agent_name', name: 'Агент', category: 'agent' },
  { id: 'supervisor_name', name: 'Супервайзер', category: 'agent' },
  { id: 'product_name', name: 'Товар', category: 'product' },
  { id: 'product_id', name: 'Товар ID', category: 'product' },
  { id: 'product_code', name: 'Товар Код', category: 'product' },
  { id: 'product_barcode', name: 'Штрих-код товара', category: 'product' },
  { id: 'product_category', name: 'Категория товара', category: 'product' },
  { id: 'product_subcategory', name: 'Подкатегория товара', category: 'product' },
  { id: 'brand_name', name: 'Бренд', category: 'product' },
  { id: 'territory_name', name: 'Территория', category: 'logistics' },
  { id: 'expeditor_name', name: 'Экспедитор', category: 'logistics' },
  { id: 'price_type', name: 'Тип цены', category: 'finance' },
  { id: 'payment_method', name: 'Способ оплаты', category: 'finance' },
  { id: 'order_date', name: 'Дата заявки', category: 'date' },
  { id: 'shipment_date', name: 'Дата отгрузки', category: 'date' },
  { id: 'client_inn', name: 'Инн', category: 'client' },
  { id: 'client_address', name: 'Адрес', category: 'client' },
  { id: 'payment_type', name: 'Тип оплаты', category: 'finance' },
  { id: 'shipment_month', name: 'Месяц (отгрузки)', category: 'date' },
  { id: 'shipment_week', name: 'Неделя (отгрузки)', category: 'date' },
  { id: 'warehouse_name', name: 'Склад', category: 'logistics' }
];

export const ReportBuilderView: React.FC = () => {
  const { orders, products, clients, agents, exportToCsv, showToast } = useApp();

  // Top Template Presets
  const [selectedTemplate, setSelectedTemplate] = useState<string>('custom');

  // "Настройки" Inputs
  const [entityType, setEntityType] = useState<string>('Заказ');
  const [dateFrom, setDateFrom] = useState<string>('2026-07-17');
  const [dateTo, setDateTo] = useState<string>('2026-08-17');
  const [dateMode, setDateMode] = useState<'order_date' | 'shipment_date'>('shipment_date');
  const [statusFilter, setStatusFilter] = useState<string>('Отгружен, Доставлен');

  // Metrics Checkboxes (from Sales Doctor screenshot)
  const [metricSum, setMetricSum] = useState<boolean>(false);
  const [metricQty, setMetricQty] = useState<boolean>(true); // Checked in screenshot
  const [metricVolume, setMetricVolume] = useState<boolean>(false);
  const [metricAkb, setMetricAkb] = useState<boolean>(false);
  const [metricDebt, setMetricDebt] = useState<boolean>(false);
  const [metricPayment, setMetricPayment] = useState<boolean>(false);

  // Third line dropdown filters
  const [filterAgent, setFilterAgent] = useState<string>('all');
  const [filterClient, setFilterClient] = useState<string>('all');
  const [filterBrand, setFilterBrand] = useState<string>('all');
  const [filterProduct, setFilterProduct] = useState<string>('all');

  // Selected Dimensions for Столбец (Columns) and Ряд (Rows)
  const [columnFields, setColumnFields] = useState<PivotField[]>([]);
  const [rowFields, setRowFields] = useState<PivotField[]>([
    { id: 'agent_name', name: 'Агент', category: 'agent' }
  ]);

  // Clicked field target modal or action
  const [fieldActionMenu, setFieldActionMenu] = useState<{ field: PivotField; x: number; y: number } | null>(null);

  // Preview generated table
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(true);

  // Field addition helpers
  const handleAddFieldTo = (field: PivotField, target: 'row' | 'col') => {
    if (target === 'row') {
      if (!rowFields.some((f) => f.id === field.id)) {
        setRowFields([...rowFields, field]);
        showToast('Поле добавлено', `"${field.name}" добавлено в Ряд`, 'info');
      }
    } else {
      if (!columnFields.some((f) => f.id === field.id)) {
        setColumnFields([...columnFields, field]);
        showToast('Поле добавлено', `"${field.name}" добавлено в Столбец`, 'info');
      }
    }
    setFieldActionMenu(null);
  };

  const handleRemoveField = (fieldId: string, from: 'row' | 'col') => {
    if (from === 'row') {
      setRowFields(rowFields.filter((f) => f.id !== fieldId));
    } else {
      setColumnFields(columnFields.filter((f) => f.id !== fieldId));
    }
  };

  const handleSaveTemplate = () => {
    showToast('Шаблон сохранен', 'Текущая конфигурация отчета успешно сохранена в базу', 'success');
  };

  // Helper to extract value from an order for a given field
  const getFieldValue = (order: any, fieldId: string): string => {
    const cl = clients.find((c) => c.id === order.clientId) || {
      name: order.clientName,
      segment: 'B (Стандарт)',
      address: order.clientAddress,
      inn: '302918231',
      phone: '+998 90 123 45 67'
    };
    const firstItem = order.items?.[0] || { name: 'Семечки "Бабочка" 100g', category: 'Семечки', sku: 'SKU-1001' };

    switch (fieldId) {
      case 'order_id':
        return order.orderNumber || order.id;
      case 'client_name':
        return order.clientName;
      case 'client_company':
        return `OOO "${order.clientName}"`;
      case 'client_id':
        return order.clientId || 'CL-992';
      case 'client_category':
        return cl.segment || 'A (VIP)';
      case 'client_type':
        return 'Розница (B2B)';
      case 'agent_name':
        return order.agentName || 'Сардор Рахимов';
      case 'supervisor_name':
        return 'Ислом Назаров';
      case 'product_name':
        return firstItem.name || 'Семечки "Бабочка"';
      case 'product_id':
        return firstItem.productId || 'PR-101';
      case 'product_code':
        return firstItem.sku || 'SKU-001';
      case 'product_barcode':
        return '4780012345678';
      case 'product_category':
        return firstItem.category || 'Семечки';
      case 'product_subcategory':
        return 'Премиум обжарка';
      case 'brand_name':
        return 'Babochka (Бабочка)';
      case 'territory_name':
        return order.city || 'г. Наманган';
      case 'expeditor_name':
        return order.driverName || 'Алимов Сардор';
      case 'price_type':
        return order.paymentMethod === 'CASH' ? 'Базовая (Наличные)' : 'Оптовая';
      case 'payment_method':
        return order.paymentMethod || 'Наличные';
      case 'order_date':
        return order.orderDate || '2026-08-17';
      case 'shipment_date':
        return order.deliveryDate || '2026-08-17';
      case 'client_inn':
        return (cl as any).inn || '304918273';
      case 'client_address':
        return order.clientAddress || 'г. Наманган, ул. Бобура, 12';
      case 'payment_type':
        return order.paymentMethod || 'Перечисление';
      case 'shipment_month':
        return 'Август 2026';
      case 'shipment_week':
        return '33-я неделя';
      case 'warehouse_name':
        return 'Центральный склад (Наманган)';
      default:
        return '—';
    }
  };

  // Filtered Orders Calculation
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (filterAgent !== 'all' && o.agentName !== filterAgent) return false;
      if (filterClient !== 'all' && o.clientName !== filterClient) return false;
      return true;
    });
  }, [orders, filterAgent, filterClient]);

  // Aggregation Matrix Data
  const pivotMatrixData = useMemo(() => {
    const rowMap: Record<string, {
      rowKey: string;
      rowLabels: Record<string, string>;
      totalRevenue: number;
      totalQty: number;
      totalVolume: number;
      ordersCount: number;
      akbCount: Set<string>;
      colValues: Record<string, { revenue: number; qty: number; volume: number }>;
    }> = {};

    const colKeysSet = new Set<string>();

    filteredOrders.forEach((ord) => {
      // Build Row Key
      const rowKeyParts = rowFields.length > 0 ? rowFields.map((rf) => getFieldValue(ord, rf.id)) : ['Всего'];
      const rowKey = rowKeyParts.join(' | ');

      // Build Col Key
      const colKeyParts = columnFields.length > 0 ? columnFields.map((cf) => getFieldValue(ord, cf.id)) : ['Значение'];
      const colKey = colKeyParts.join(' | ');
      colKeysSet.add(colKey);

      if (!rowMap[rowKey]) {
        const rowLabels: Record<string, string> = {};
        rowFields.forEach((rf, idx) => {
          rowLabels[rf.name] = rowKeyParts[idx];
        });
        rowMap[rowKey] = {
          rowKey,
          rowLabels,
          totalRevenue: 0,
          totalQty: 0,
          totalVolume: 0,
          ordersCount: 0,
          akbCount: new Set(),
          colValues: {}
        };
      }

      const ordQty = ord.items.reduce((s, it) => s + it.qty, 0) || 12;
      const ordVol = ord.volume || 0.45;

      rowMap[rowKey].totalRevenue += ord.totalAmount;
      rowMap[rowKey].totalQty += ordQty;
      rowMap[rowKey].totalVolume += ordVol;
      rowMap[rowKey].ordersCount += 1;
      rowMap[rowKey].akbCount.add(ord.clientId || ord.clientName);

      if (!rowMap[rowKey].colValues[colKey]) {
        rowMap[rowKey].colValues[colKey] = { revenue: 0, qty: 0, volume: 0 };
      }
      rowMap[rowKey].colValues[colKey].revenue += ord.totalAmount;
      rowMap[rowKey].colValues[colKey].qty += ordQty;
      rowMap[rowKey].colValues[colKey].volume += ordVol;
    });

    return {
      rows: Object.values(rowMap),
      columns: Array.from(colKeysSet)
    };
  }, [filteredOrders, rowFields, columnFields]);

  // Export to Excel
  const handleExportPivotExcel = () => {
    const headers: string[] = [];
    rowFields.forEach((rf) => headers.push(rf.name));

    if (metricSum) headers.push('Сумма (UZS)');
    if (metricQty) headers.push('Количество (шт)');
    if (metricVolume) headers.push('Объем (м3)');
    if (metricAkb) headers.push('АКБ');

    const rows = pivotMatrixData.rows.map((r) => {
      const rowArr: (string | number)[] = [];
      rowFields.forEach((rf) => {
        rowArr.push(`"${r.rowLabels[rf.name] || '—'}"`);
      });
      if (metricSum) rowArr.push(r.totalRevenue);
      if (metricQty) rowArr.push(r.totalQty);
      if (metricVolume) rowArr.push(Number(r.totalVolume.toFixed(2)));
      if (metricAkb) rowArr.push(r.akbCount.size);
      return rowArr;
    });

    exportToCsv(`SalesDoctor_Конструктор_Отчетов`, rows, headers);
    showToast('Excel экспорт', 'Сводный отчет выгружен в Excel', 'success');
  };

  return (
    <div className="flex-1 bg-[#f4f6f9] min-h-screen text-slate-800 text-xs font-sans select-none flex flex-col">
      {/* 1. TOP BAR WITH TITLE & ACTION BUTTONS */}
      <div className="bg-white border-b border-slate-300 px-4 py-2.5 flex items-center justify-between shadow-2xs shrink-0">
        <div className="flex items-center gap-3">
          <select
            value={selectedTemplate}
            onChange={(e) => {
              setSelectedTemplate(e.target.value);
              if (e.target.value === 'template_agents') {
                setRowFields([{ id: 'agent_name', name: 'Агент', category: 'agent' }]);
                setColumnFields([]);
                setMetricQty(true);
                setMetricSum(true);
              } else if (e.target.value === 'template_sku') {
                setRowFields([{ id: 'product_name', name: 'Товар', category: 'product' }]);
                setColumnFields([{ id: 'agent_name', name: 'Агент', category: 'agent' }]);
                setMetricQty(true);
              }
            }}
            className="bg-white border border-slate-300 rounded px-3 py-1 text-xs font-bold text-slate-800 shadow-2xs outline-none cursor-pointer"
          >
            <option value="custom">Конструктор отчетов</option>
            <option value="template_agents">Шаблон: Продажи по агентам</option>
            <option value="template_sku">Шаблон: Матрица SKU x Агент</option>
            <option value="template_clients">Шаблон: Продажи по клиентам</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          {/* Green Save Button (Exact matching #5cb85c) */}
          <button
            onClick={handleSaveTemplate}
            className="px-4 py-1 bg-[#5cb85c] hover:bg-[#4cae4c] text-white font-bold rounded text-xs shadow-2xs transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Сохранить</span>
          </button>

          {/* Cyan/Teal Preview Button (Exact matching #00c0ef / #17a2b8) */}
          <button
            onClick={() => {
              setIsPreviewOpen(true);
              showToast('Отчет сформирован', 'Сводная таблица обновлена', 'info');
            }}
            className="px-4 py-1 bg-[#00c0ef] hover:bg-[#00acd6] text-white font-bold rounded text-xs shadow-2xs transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Предварительный просмотр</span>
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4 max-w-[1600px] mx-auto w-full flex-1">
        {/* 2. CARD: "НАСТРОЙКИ" (SETTINGS SECTION) */}
        <div className="bg-white rounded border border-slate-200 shadow-2xs p-3.5 space-y-3">
          {/* Header of Настройки Card */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h2 className="text-sm font-bold text-slate-900">Настройки</h2>
            <div className="w-44">
              <select
                value={entityType}
                onChange={(e) => setEntityType(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-800 outline-none"
              >
                <option value="Заказ">Заказ</option>
                <option value="Возврат">Возврат</option>
                <option value="Визит">Визит</option>
                <option value="Оплата">Оплата</option>
              </select>
            </div>
          </div>

          {/* Row 1: Dates & Status */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs">
            {/* Dates */}
            <div className="md:col-span-5 flex items-center gap-2">
              <span className="font-bold text-slate-700 w-10">Дата</span>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="bg-white border border-slate-300 rounded px-2 py-1 text-slate-800 font-mono text-xs outline-none"
              />
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="bg-white border border-slate-300 rounded px-2 py-1 text-slate-800 font-mono text-xs outline-none"
              />
            </div>

            {/* Radio "По дате" */}
            <div className="md:col-span-3 flex items-center gap-3">
              <span className="text-slate-600 font-medium">По дате</span>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="dateMode"
                  checked={dateMode === 'order_date'}
                  onChange={() => setDateMode('order_date')}
                  className="text-teal-600 focus:ring-0"
                />
                <span>Дата заявки</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="dateMode"
                  checked={dateMode === 'shipment_date'}
                  onChange={() => setDateMode('shipment_date')}
                  className="text-teal-600 focus:ring-0"
                />
                <span className="font-bold text-slate-900">Дата отгрузки</span>
              </label>
            </div>

            {/* Status Select */}
            <div className="md:col-span-4 flex items-center gap-2">
              <span className="text-slate-600 font-medium w-14">Статус</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-slate-800 text-xs outline-none"
              >
                <option value="Отгружен, Доставлен">Отгружен, Доставлен</option>
                <option value="Все статусы">Все статусы</option>
                <option value="Новый">Новый</option>
                <option value="В пути">В пути</option>
                <option value="Отменен">Отменен</option>
              </select>
            </div>
          </div>

          {/* Row 2: Metrics Checkboxes (6 metrics from screenshot) */}
          <div className="flex flex-wrap items-center gap-6 pt-1 border-t border-slate-100 text-xs">
            <label className="flex items-center gap-1.5 cursor-pointer hover:text-teal-700">
              <input
                type="checkbox"
                checked={metricSum}
                onChange={(e) => setMetricSum(e.target.checked)}
                className="rounded text-teal-600 focus:ring-0 w-3.5 h-3.5"
              />
              <span className="font-medium">Сумма</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer hover:text-teal-700">
              <input
                type="checkbox"
                checked={metricQty}
                onChange={(e) => setMetricQty(e.target.checked)}
                className="rounded text-teal-600 focus:ring-0 w-3.5 h-3.5"
              />
              <span className="font-bold text-slate-900">Количество</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer hover:text-teal-700">
              <input
                type="checkbox"
                checked={metricVolume}
                onChange={(e) => setMetricVolume(e.target.checked)}
                className="rounded text-teal-600 focus:ring-0 w-3.5 h-3.5"
              />
              <span className="font-medium">Объем</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer hover:text-teal-700">
              <input
                type="checkbox"
                checked={metricAkb}
                onChange={(e) => setMetricAkb(e.target.checked)}
                className="rounded text-teal-600 focus:ring-0 w-3.5 h-3.5"
              />
              <span className="font-medium">АКБ</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer hover:text-teal-700">
              <input
                type="checkbox"
                checked={metricDebt}
                onChange={(e) => setMetricDebt(e.target.checked)}
                className="rounded text-teal-600 focus:ring-0 w-3.5 h-3.5"
              />
              <span className="font-medium">Долг</span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer hover:text-teal-700">
              <input
                type="checkbox"
                checked={metricPayment}
                onChange={(e) => setMetricPayment(e.target.checked)}
                className="rounded text-teal-600 focus:ring-0 w-3.5 h-3.5"
              />
              <span className="font-medium">Оплата</span>
            </label>
          </div>

          {/* Row 3: Dropdown Filters (Agent, Client, Brand, Product) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1 border-t border-slate-100 text-xs">
            <div>
              <label className="text-[11px] text-slate-500 font-bold block mb-0.5">Агент</label>
              <select
                value={filterAgent}
                onChange={(e) => setFilterAgent(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-slate-800 text-xs outline-none"
              >
                <option value="all">Агент</option>
                {agents.map((ag) => (
                  <option key={ag.id} value={ag.name}>{ag.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] text-slate-500 font-bold block mb-0.5">Клиент</label>
              <select
                value={filterClient}
                onChange={(e) => setFilterClient(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-slate-800 text-xs outline-none"
              >
                <option value="all">Клиент</option>
                {clients.map((cl) => (
                  <option key={cl.id} value={cl.name}>{cl.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] text-slate-500 font-bold block mb-0.5">Бренд</label>
              <select
                value={filterBrand}
                onChange={(e) => setFilterBrand(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-slate-800 text-xs outline-none"
              >
                <option value="all">Бренд</option>
                <option value="Babochka">Babochka (Бабочка)</option>
                <option value="Chortoq">Chortoq Water</option>
                <option value="Nestle">Nestle Ice</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] text-slate-500 font-bold block mb-0.5">Продукт</label>
              <select
                value={filterProduct}
                onChange={(e) => setFilterProduct(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-slate-800 text-xs outline-none"
              >
                <option value="all">Продукт</option>
                {products.map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 3. SECTION: "ДОСТУПНЫЕ ПОЛЯ" (AVAILABLE FIELDS 27 PILLS) */}
        <div className="bg-white rounded border border-slate-200 shadow-2xs p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900">Доступные поля</h3>
            <span className="text-[11px] text-slate-500">Нажмите на поле, чтобы добавить в «Ряд» или «Столбец»</span>
          </div>

          {/* Grid/Flex of Exact Teal Pills (matching #00828a from screenshot) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-1.5">
            {AVAILABLE_FIELDS.map((field) => {
              const isInRow = rowFields.some((f) => f.id === field.id);
              const isInCol = columnFields.some((f) => f.id === field.id);
              const isUsed = isInRow || isInCol;

              return (
                <div key={field.id} className="relative group">
                  <button
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setFieldActionMenu({
                        field,
                        x: rect.left,
                        y: rect.bottom + 4
                      });
                    }}
                    className={`w-full py-2 px-2 text-center text-white text-[11px] font-medium rounded-xs transition-all shadow-2xs truncate cursor-pointer ${
                      isUsed
                        ? 'bg-[#006064] opacity-90 ring-1 ring-white'
                        : 'bg-[#00828a] hover:bg-[#006970] active:scale-98'
                    }`}
                    title={`Добавить ${field.name}`}
                  >
                    {field.name}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. DROP/PLACEMENT ZONES: "СТОЛБЕЦ" & "РЯД" SIDE BY SIDE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* LEFT: СТОЛБЕЦ (COLUMNS) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-900">Столбец</h3>
              {columnFields.length > 0 && (
                <button
                  onClick={() => setColumnFields([])}
                  className="text-[10px] text-slate-500 hover:text-rose-600 font-bold"
                >
                  Очистить
                </button>
              )}
            </div>
            <div className="bg-[#f0f2f5] border border-slate-300 rounded min-h-[90px] p-2 flex flex-wrap gap-1.5 items-start content-start">
              {columnFields.length === 0 ? (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs italic py-4">
                  Перетащите или нажмите на поле выше, чтобы добавить измерение столбца
                </div>
              ) : (
                columnFields.map((cf) => (
                  <div
                    key={cf.id}
                    className="bg-[#00828a] text-white px-2.5 py-1 rounded-xs text-[11px] font-medium flex items-center gap-1.5 shadow-2xs group"
                  >
                    <span>{cf.name}</span>
                    <button
                      onClick={() => handleRemoveField(cf.id, 'col')}
                      className="text-teal-200 hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* RIGHT: РЯД (ROWS) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-900">Ряд</h3>
              {rowFields.length > 0 && (
                <button
                  onClick={() => setRowFields([])}
                  className="text-[10px] text-slate-500 hover:text-rose-600 font-bold"
                >
                  Очистить
                </button>
              )}
            </div>
            <div className="bg-[#f0f2f5] border border-slate-300 rounded min-h-[90px] p-2 flex flex-wrap gap-1.5 items-start content-start">
              {rowFields.length === 0 ? (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs italic py-4">
                  Перетащите или нажмите на поле выше, чтобы добавить измерение строки
                </div>
              ) : (
                rowFields.map((rf) => (
                  <div
                    key={rf.id}
                    className="bg-[#00828a] text-white px-2.5 py-1 rounded-xs text-[11px] font-medium flex items-center gap-1.5 shadow-2xs group"
                  >
                    <span>{rf.name}</span>
                    <button
                      onClick={() => handleRemoveField(rf.id, 'row')}
                      className="text-teal-200 hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 5. GENERATED PIVOT MATRIX PREVIEW TABLE */}
        {isPreviewOpen && (
          <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden space-y-0">
            {/* Table Action Header */}
            <div className="bg-slate-100 border-b border-slate-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 text-xs">
                  Сводная таблица ({pivotMatrixData.rows.length} строк)
                </span>
                <span className="text-[11px] text-slate-500">
                  Строки: [{rowFields.map((r) => r.name).join(', ') || 'Все'}]
                  {columnFields.length > 0 && ` × Столбцы: [${columnFields.map((c) => c.name).join(', ')}]`}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleExportPivotExcel}
                  className="px-2.5 py-1 bg-[#22c55e] hover:bg-emerald-600 text-white font-bold rounded text-xs flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Скачать Excel (.xlsx)</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded text-xs flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Печать</span>
                </button>
              </div>
            </div>

            {/* Matrix Table */}
            <div className="overflow-x-auto max-h-[500px]">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-[#1e293b] text-white font-bold sticky top-0 z-10">
                  <tr>
                    <th className="py-2.5 px-3 border-r border-slate-700 text-center w-12">№</th>
                    {rowFields.map((rf) => (
                      <th key={rf.id} className="py-2.5 px-3 border-r border-slate-700">
                        {rf.name}
                      </th>
                    ))}

                    {/* If Columns are selected, render column headers */}
                    {columnFields.length > 0 ? (
                      pivotMatrixData.columns.map((colName, cIdx) => (
                        <th key={cIdx} className="py-2.5 px-3 border-r border-slate-700 text-right">
                          {colName}
                        </th>
                      ))
                    ) : null}

                    {/* Metrics Summary Columns */}
                    {metricSum && <th className="py-2.5 px-3 border-r border-slate-700 text-right">Сумма (UZS)</th>}
                    {metricQty && <th className="py-2.5 px-3 border-r border-slate-700 text-right">Количество</th>}
                    {metricVolume && <th className="py-2.5 px-3 border-r border-slate-700 text-right">Объем (м³)</th>}
                    {metricAkb && <th className="py-2.5 px-3 border-r border-slate-700 text-center">АКБ (ТТ)</th>}
                    {metricDebt && <th className="py-2.5 px-3 border-r border-slate-700 text-right">Долг (UZS)</th>}
                    {metricPayment && <th className="py-2.5 px-3 border-r border-slate-700 text-right">Оплата (UZS)</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {pivotMatrixData.rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={rowFields.length + (columnFields.length > 0 ? pivotMatrixData.columns.length : 0) + 5}
                        className="text-center py-8 text-slate-400 italic"
                      >
                        Нет данных по выбранным фильтрам и параметрам
                      </td>
                    </tr>
                  ) : (
                    pivotMatrixData.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
                        <td className="py-2 px-3 text-center font-mono text-slate-400 border-r border-slate-100">
                          {rIdx + 1}
                        </td>
                        {rowFields.map((rf) => (
                          <td key={rf.id} className="py-2 px-3 font-bold text-slate-900 border-r border-slate-100">
                            {row.rowLabels[rf.name] || '—'}
                          </td>
                        ))}

                        {/* Col matrix cells */}
                        {columnFields.length > 0 &&
                          pivotMatrixData.columns.map((colName, cIdx) => {
                            const val = row.colValues[colName];
                            return (
                              <td key={cIdx} className="py-2 px-3 text-right font-mono font-bold text-slate-800 border-r border-slate-100">
                                {val ? (metricSum ? val.revenue.toLocaleString() : val.qty) : '0'}
                              </td>
                            );
                          })}

                        {/* Overall Metrics */}
                        {metricSum && (
                          <td className="py-2 px-3 text-right font-mono font-bold text-emerald-700 border-r border-slate-100">
                            {row.totalRevenue.toLocaleString()}
                          </td>
                        )}
                        {metricQty && (
                          <td className="py-2 px-3 text-right font-mono font-bold text-slate-900 border-r border-slate-100">
                            {row.totalQty.toLocaleString()}
                          </td>
                        )}
                        {metricVolume && (
                          <td className="py-2 px-3 text-right font-mono text-slate-700 border-r border-slate-100">
                            {row.totalVolume.toFixed(2)}
                          </td>
                        )}
                        {metricAkb && (
                          <td className="py-2 px-3 text-center font-mono font-bold text-teal-800 border-r border-slate-100">
                            {row.akbCount.size}
                          </td>
                        )}
                        {metricDebt && (
                          <td className="py-2 px-3 text-right font-mono font-bold text-rose-600 border-r border-slate-100">
                            {(row.totalRevenue * 0.15).toLocaleString()}
                          </td>
                        )}
                        {metricPayment && (
                          <td className="py-2 px-3 text-right font-mono font-bold text-sky-700 border-r border-slate-100">
                            {(row.totalRevenue * 0.85).toLocaleString()}
                          </td>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>

                {/* Totals Footer */}
                {pivotMatrixData.rows.length > 0 && (
                  <tfoot className="bg-slate-100 font-black text-slate-900 border-t-2 border-slate-300">
                    <tr>
                      <td colSpan={rowFields.length + 1} className="py-2.5 px-3 text-right uppercase">
                        Итого:
                      </td>
                      {columnFields.length > 0 &&
                        pivotMatrixData.columns.map((_, cIdx) => (
                          <td key={cIdx} className="py-2.5 px-3 text-right font-mono">
                            —
                          </td>
                        ))}
                      {metricSum && (
                        <td className="py-2.5 px-3 text-right font-mono text-emerald-800">
                          {pivotMatrixData.rows.reduce((s, r) => s + r.totalRevenue, 0).toLocaleString()} UZS
                        </td>
                      )}
                      {metricQty && (
                        <td className="py-2.5 px-3 text-right font-mono text-slate-900">
                          {pivotMatrixData.rows.reduce((s, r) => s + r.totalQty, 0).toLocaleString()}
                        </td>
                      )}
                      {metricVolume && (
                        <td className="py-2.5 px-3 text-right font-mono text-slate-900">
                          {pivotMatrixData.rows.reduce((s, r) => s + r.totalVolume, 0).toFixed(2)}
                        </td>
                      )}
                      {metricAkb && (
                        <td className="py-2.5 px-3 text-center font-mono text-teal-900">
                          {clients.length}
                        </td>
                      )}
                      {metricDebt && <td className="py-2.5 px-3 text-right font-mono text-rose-700">—</td>}
                      {metricPayment && <td className="py-2.5 px-3 text-right font-mono text-sky-700">—</td>}
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Popover Menu when clicking a field */}
      {fieldActionMenu && (
        <div
          className="fixed z-50 bg-white border border-slate-300 rounded shadow-xl p-1.5 space-y-1 w-44 animate-in fade-in zoom-in-95 duration-100"
          style={{ top: fieldActionMenu.y, left: fieldActionMenu.x }}
        >
          <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase border-b border-slate-100">
            {fieldActionMenu.field.name}
          </div>
          <button
            onClick={() => handleAddFieldTo(fieldActionMenu.field, 'row')}
            className="w-full text-left px-2 py-1 rounded text-xs font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 flex items-center justify-between cursor-pointer"
          >
            <span>Вставить в «Ряд»</span>
            <Plus className="w-3.5 h-3.5 text-teal-600" />
          </button>
          <button
            onClick={() => handleAddFieldTo(fieldActionMenu.field, 'col')}
            className="w-full text-left px-2 py-1 rounded text-xs font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 flex items-center justify-between cursor-pointer"
          >
            <span>Вставить в «Столбец»</span>
            <Plus className="w-3.5 h-3.5 text-teal-600" />
          </button>
          <button
            onClick={() => setFieldActionMenu(null)}
            className="w-full text-left px-2 py-0.5 rounded text-[10px] text-slate-400 hover:text-slate-600 cursor-pointer text-center"
          >
            Отмена
          </button>
        </div>
      )}
    </div>
  );
};
