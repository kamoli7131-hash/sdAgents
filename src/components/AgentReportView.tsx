import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  Filter,
  RotateCcw,
  FileSpreadsheet,
  Columns,
  Search,
  ChevronDown,
  ArrowUpDown,
  Layers,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface AgentRow {
  agentName: string;
  totalOrdersAmount: number;
  shippedAmount: number;
  deliveredAmount: number;
  volume: number;
  akb: number;
  qty: number;
  categories: Record<string, number>;
}

export const AgentReportView: React.FC = () => {
  const { agents, exportToCsv, showToast } = useApp();

  // Filters State matching Screenshot
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterProduct, setFilterProduct] = useState('all');
  const [filterStatus, setFilterStatus] = useState('Отгружен, Доставлен');
  const [filterPriceType, setFilterPriceType] = useState('all');
  const [dateType, setDateType] = useState('Дата отгрузки');
  const [dateRangeLabel, setDateRangeLabel] = useState('авг 1 - авг 31');

  const [filterAgent, setFilterAgent] = useState('all');
  const [filterTerritory, setFilterTerritory] = useState('all');
  const [filterClientSegment, setFilterClientSegment] = useState('all');
  const [filterPaymentType, setFilterPaymentType] = useState('all');
  const [filterProductGroup, setFilterProductGroup] = useState('all');

  // Search in tables
  const [searchTable1, setSearchTable1] = useState('');
  const [searchTable2, setSearchTable2] = useState('');

  // Tabs for Table 1 (Торговые агенты)
  const [table1Tab, setTable1Tab] = useState<'akb' | 'weight' | 'volume' | 'sum'>('sum');

  // Tabs for Table 2 (По категории продуктов)
  const [table2Tab, setTable2Tab] = useState<'akb' | 'qty' | 'weight' | 'volume' | 'sum'>('sum');

  // Items per page
  const [rowsPerPage1, setRowsPerPage1] = useState(20);
  const [rowsPerPage2, setRowsPerPage2] = useState(20);

  // Exact Data from the Sales Doctor Screenshot
  const agentRowsData: AgentRow[] = useMemo(
    () => [
      {
        agentName: 'ТП5 (Супервайзер 99-362-31-33)',
        totalOrdersAmount: 69864225,
        shippedAmount: 69864225,
        deliveredAmount: 0,
        volume: 68420.5,
        akb: 142,
        qty: 3200,
        categories: {
          'Семечка': 32223000,
          'TikToke': 6641000,
          'TikToke (Доналик)': 15488000,
          'Coffee': 40000,
          'Сырная Соломка': 1744000,
          'Сладуница (РОССИЯ)': 403000,
          'Nutella': 0,
          'ROLLY': 0,
          'Чучвара Абубакр': 399000,
          'BRANDO (Акция Товарлар)': 6498725,
          'Lacooil (РОССИЯ)': 733000,
          'Machos': 337000,
          'Sweet Life': 232500,
          'Вафли': 1511000,
          'ANATA': 878000,
          'M&M (Янгилик)': 70000,
          'KZ ПРОДУКТ': 1704000,
          'Ichimlik Suv': 962000,
          'Акция': 0
        }
      },
      {
        agentName: 'ТП1(Супервайзер 99-362-31-33)',
        totalOrdersAmount: 162032105,
        shippedAmount: 160051105,
        deliveredAmount: 1981000,
        volume: 154800.2,
        akb: 310,
        qty: 6850,
        categories: {
          'Семечка': 62040250,
          'TikToke': 17770000,
          'TikToke (Доналик)': 11895000,
          'Coffee': 897000,
          'Сырная Соломка': 5335000,
          'Сладуница (РОССИЯ)': 6628150,
          'Nutella': 0,
          'ROLLY': 0,
          'Чучвара Абубакр': 291500,
          'BRANDO (Акция Товарлар)': 14074040,
          'Lacooil (РОССИЯ)': 7178015,
          'Machos': 1409200,
          'Sweet Life': 3232300,
          'Вафли': 19774650,
          'ANATA': 1590000,
          'M&M (Янгилик)': 70000,
          'KZ ПРОДУКТ': 4297000,
          'Ichimlik Suv': 5550000,
          'Акция': 0
        }
      },
      {
        agentName: 'ТП6 (Супервайзер 99-362-31-33)',
        totalOrdersAmount: 95459175,
        shippedAmount: 95259175,
        deliveredAmount: 200000,
        volume: 89400.1,
        akb: 195,
        qty: 4100,
        categories: {
          'Семечка': 34209500,
          'TikToke': 7692000,
          'TikToke (Доналик)': 14491000,
          'Coffee': 0,
          'Сырная Соломка': 2295000,
          'Сладуница (РОССИЯ)': 4691500,
          'Nutella': 0,
          'ROLLY': 65000,
          'Чучвара Абубакр': 412000,
          'BRANDO (Акция Товарлар)': 11107275,
          'Lacooil (РОССИЯ)': 3926400,
          'Machos': 0,
          'Sweet Life': 1885000,
          'Вафли': 3613000,
          'ANATA': 4277000,
          'M&M (Янгилик)': 52500,
          'KZ ПРОДУКТ': 4596000,
          'Ichimlik Suv': 2146000,
          'Акция': 0
        }
      },
      {
        agentName: 'ТП2 (Супервайзер 99-362-31-33)',
        totalOrdersAmount: 130592250,
        shippedAmount: 130592250,
        deliveredAmount: 0,
        volume: 122900.8,
        akb: 240,
        qty: 5400,
        categories: {
          'Семечка': 28156750,
          'TikToke': 17683500,
          'TikToke (Доналик)': 19743000,
          'Coffee': 80000,
          'Сырная Соломка': 3860000,
          'Сладуница (РОССИЯ)': 16447700,
          'Nutella': 0,
          'ROLLY': 52000,
          'Чучвара Абубакр': 0,
          'BRANDO (Акция Товарлар)': 12666000,
          'Lacooil (РОССИЯ)': 9000800,
          'Machos': 1298000,
          'Sweet Life': 4307500,
          'Вафли': 9342000,
          'ANATA': 1545000,
          'M&M (Янгилик)': 140000,
          'KZ ПРОДУКТ': 4494000,
          'Ichimlik Suv': 1776000,
          'Акция': 0
        }
      },
      {
        agentName: 'ТП4 (Супервайзер 99-362-31-33)',
        totalOrdersAmount: 86642085,
        shippedAmount: 85388685,
        deliveredAmount: 1253400,
        volume: 81500.4,
        akb: 160,
        qty: 3600,
        categories: {
          'Семечка': 46878650,
          'TikToke': 4408000,
          'TikToke (Доналик)': 20239000,
          'Coffee': 152000,
          'Сырная Соломка': 1565000,
          'Сладуница (РОССИЯ)': 4348100,
          'Nutella': 120000,
          'ROLLY': 0,
          'Чучвара Абубакр': 0,
          'BRANDO (Акция Товарлар)': 4070060,
          'Lacooil (РОССИЯ)': 897275,
          'Machos': 144000,
          'Sweet Life': 0,
          'Вафли': 87000,
          'ANATA': 0,
          'M&M (Янгилик)': 0,
          'KZ ПРОДУКТ': 181000,
          'Ichimlik Suv': 3552000,
          'Акция': 0
        }
      },
      {
        agentName: 'ТП3(Супервайзер 99-362-31-33)',
        totalOrdersAmount: 82494110,
        shippedAmount: 82404110,
        deliveredAmount: 90000,
        volume: 74399.0,
        akb: 155,
        qty: 3450,
        categories: {
          'Семечка': 24591000,
          'TikToke': 11707000,
          'TikToke (Доналик)': 13885000,
          'Coffee': 120000,
          'Сырная Соломка': 2430000,
          'Сладуница (РОССИЯ)': 3340400,
          'Nutella': 240000,
          'ROLLY': 0,
          'Чучвара Абубакр': 250000,
          'BRANDO (Акция Товарлар)': 8608240,
          'Lacooil (РОССИЯ)': 3783970,
          'Machos': 884000,
          'Sweet Life': 545000,
          'Вафли': 4712000,
          'ANATA': 3445000,
          'M&M (Янгилик)': 17500,
          'KZ ПРОДУКТ': 3491000,
          'Ichimlik Suv': 444000,
          'Акция': 0
        }
      }
    ],
    []
  );

  // Category columns list exactly as in the screenshot
  const productCategoriesList = [
    'Семечка',
    'TikToke',
    'TikToke (Доналик)',
    'Coffee',
    'Сырная Соломка',
    'Сладуница (РОССИЯ)',
    'Nutella',
    'ROLLY',
    'Чучвара Абубакр',
    'BRANDO (Акция Товарлар)',
    'Lacooil (РОССИЯ)',
    'Machos',
    'Sweet Life',
    'Вафли',
    'ANATA',
    'M&M (Янгилик)',
    'KZ ПРОДУКТ',
    'Ichimlik Suv',
    'Акция'
  ];

  // Export handlers
  const handleExportTable1 = () => {
    const headers = ['Агент', 'Общие заказы', 'Отгруженные', 'Доставленные'];
    const rows = agentRowsData.map((r) => [
      `"${r.agentName}"`,
      r.totalOrdersAmount,
      r.shippedAmount,
      r.deliveredAmount
    ]);
    exportToCsv('Отчет_Заказы_по_агентам_Сводный', rows, headers);
    showToast('Excel', 'Таблица Торговые агенты выгружена', 'success');
  };

  const handleExportTable2 = () => {
    const headers = ['Агент', 'Сумма', ...productCategoriesList];
    const rows = agentRowsData.map((r) => [
      `"${r.agentName}"`,
      r.totalOrdersAmount,
      ...productCategoriesList.map((cat) => r.categories[cat] || 0)
    ]);
    exportToCsv('Отчет_Заказы_по_агентам_По_категориям', rows, headers);
    showToast('Excel', 'Таблица По категории продуктов выгружена', 'success');
  };

  return (
    <div className="flex-1 bg-[#f4f6f9] min-h-screen text-slate-800 text-xs font-sans select-none flex flex-col p-3 space-y-3">
      {/* 1. TOP FILTER BAR (White Card with 2 Rows of Controls) */}
      <div className="bg-white rounded border border-slate-200 shadow-2xs p-3 space-y-2.5">
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-2 items-center text-xs">
          <div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="all">Категории продуктов</option>
              <option value="semechki">Семечки</option>
              <option value="konditerka">Кондитерские изделия</option>
              <option value="napitki">Напитки & Соки</option>
            </select>
          </div>

          <div>
            <select
              value={filterProduct}
              onChange={(e) => setFilterProduct(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="all">Продукт</option>
              <option value="babochka">Семечки Бабочка 100g</option>
              <option value="tiktoke">TikToke Snack</option>
            </select>
          </div>

          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="Отгружен, Доставлен">Отгружен, Доставлен</option>
              <option value="Все">Все статусы</option>
              <option value="Новый">Новый</option>
            </select>
          </div>

          <div>
            <select
              value={filterPriceType}
              onChange={(e) => setFilterPriceType(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="all">Тип цены</option>
              <option value="base">Базовая (Розница)</option>
              <option value="wholesale">Оптовая</option>
            </select>
          </div>

          <div>
            <div className="relative">
              <button
                type="button"
                className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs flex items-center justify-between"
              >
                <span>{dateType}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>

          <div>
            {/* Green Date Range Button from screenshot */}
            <button
              onClick={() => showToast('Период', 'Период: 1 Августа - 31 Августа 2026', 'info')}
              className="w-full bg-[#28a745] hover:bg-[#218838] text-white font-bold py-1.5 px-3 rounded flex items-center justify-center gap-1.5 text-xs shadow-2xs transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{dateRangeLabel}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-7 gap-2 items-center text-xs">
          <div>
            <select
              value={filterAgent}
              onChange={(e) => setFilterAgent(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="all">Агент</option>
              {agents.map((ag) => (
                <option key={ag.id} value={ag.name}>{ag.name}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={filterTerritory}
              onChange={(e) => setFilterTerritory(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="all">Территория</option>
              <option value="namangan">г. Наманган</option>
              <option value="chust">Чуст</option>
              <option value="pop">Пап</option>
            </select>
          </div>

          <div>
            <select
              value={filterClientSegment}
              onChange={(e) => setFilterClientSegment(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="all">Сегменты клиентов</option>
              <option value="a">A (VIP Сети)</option>
              <option value="b">B (Супермаркеты)</option>
              <option value="c">C (Розница)</option>
            </select>
          </div>

          <div>
            <select
              value={filterPaymentType}
              onChange={(e) => setFilterPaymentType(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="all">Тип оплаты</option>
              <option value="cash">Наличные</option>
              <option value="bank">Перечисление</option>
            </select>
          </div>

          <div>
            <select
              value={filterProductGroup}
              onChange={(e) => setFilterProductGroup(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs outline-none"
            >
              <option value="all">Группа товаров</option>
              <option value="main">Основная группа</option>
              <option value="promo">Акционная группа</option>
            </select>
          </div>

          <div>
            {/* Teal "Фильтр" button */}
            <button
              onClick={() => showToast('Фильтр применен', 'Данные отчета успешно отфильтрованы', 'info')}
              className="w-full bg-[#00828a] hover:bg-[#006970] text-white font-bold py-1.5 px-3 rounded text-xs shadow-2xs transition-colors cursor-pointer"
            >
              Фильтр
            </button>
          </div>

          <div>
            {/* White "Сбросить" button with border */}
            <button
              onClick={() => {
                setFilterCategory('all');
                setFilterProduct('all');
                setFilterAgent('all');
                showToast('Сброс', 'Фильтры сброшены по умолчанию', 'info');
              }}
              className="w-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold py-1.5 px-3 rounded text-xs shadow-2xs transition-colors cursor-pointer"
            >
              Сбросить
            </button>
          </div>
        </div>
      </div>

      {/* 2. FIVE METRIC KPI CARDS FROM SCREENSHOT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Card 1: Общие заказы (Cyan Header) */}
        <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
          <div className="bg-[#00c0ef] text-white px-3 py-1 text-xs font-bold">
            Общие заказы
          </div>
          <div className="p-3 flex-1 flex flex-col justify-between">
            <div className="text-xl font-bold font-mono text-slate-900 text-right">
              627,083,950
            </div>
            <div className="text-right text-[11px] text-slate-600 space-y-0.5 pt-2">
              <div>Объем: <span className="font-bold text-slate-800">591,420.98</span></div>
              <div>АКБ: <span className="font-bold text-slate-800">1,133</span></div>
            </div>
          </div>
        </div>

        {/* Card 2: Отгруженные (Orange Header) */}
        <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
          <div className="bg-[#f39c12] text-white px-3 py-1 text-xs font-bold">
            Отгруженные
          </div>
          <div className="p-3 flex-1 flex flex-col justify-between">
            <div className="text-xl font-bold font-mono text-slate-900 text-right">
              623,559,550
            </div>
            <div className="text-right text-[11px] text-slate-600 space-y-0.5 pt-1">
              <div>Количество: <span className="font-bold text-slate-800">25,767</span></div>
              <div>Объем: <span className="font-bold text-slate-800">588,397.68</span></div>
              <div>АКБ: <span className="font-bold text-slate-800">1,133</span></div>
            </div>
          </div>
        </div>

        {/* Card 3: Доставленные (Green Header) */}
        <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
          <div className="bg-[#27ae60] text-white px-3 py-1 text-xs font-bold">
            Доставленные
          </div>
          <div className="p-3 flex-1 flex flex-col justify-between">
            <div className="text-xl font-bold font-mono text-slate-900 text-right">
              3,524,400
            </div>
            <div className="text-right text-[11px] text-slate-600 space-y-0.5 pt-1">
              <div>Количество: <span className="font-bold text-slate-800">217.5</span></div>
              <div>Объем: <span className="font-bold text-slate-800">3,023.3</span></div>
              <div>АКБ: <span className="font-bold text-slate-800">6</span></div>
            </div>
          </div>
        </div>

        {/* Card 4: Оплаты агента(ов) (Purple Header) */}
        <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
          <div className="bg-[#8e44ad] text-white px-3 py-1 text-xs font-bold">
            Оплаты агента(ов)
          </div>
          <div className="p-3 flex-1 flex flex-col justify-between">
            <div className="text-xl font-bold font-mono text-slate-900 text-right">
              0
            </div>
            <div className="text-right text-[11px] text-slate-600 pt-3">
              <div>Неподтверждённые платежи: <span className="font-bold text-slate-800">0</span></div>
            </div>
          </div>
        </div>

        {/* Card 5: Задолженность агента(ов) (Crimson/Rose Header) */}
        <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
          <div className="bg-[#d81b60] text-white px-3 py-1 text-xs font-bold">
            Задолженность агента(ов)
          </div>
          <div className="p-3 flex-1 flex flex-col justify-between">
            <div className="text-xl font-bold font-mono text-slate-900 text-right">
              -3,524,400
            </div>
            <div className="text-right text-[11px] text-slate-600 pt-3">
              <div>Количество заказов: <span className="font-bold text-slate-800">6</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. TABLE 1: ТОРГОВЫЕ АГЕНТЫ */}
      <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden">
        {/* Table 1 Dark Green Header Bar with Tabs */}
        <div className="bg-[#2e7d32] text-white px-3 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-xs">Торговые агенты</div>
          <div className="flex items-center gap-1 text-[11px]">
            <button
              onClick={() => setTable1Tab('akb')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table1Tab === 'akb' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}
            >
              По АКБ
            </button>
            <button
              onClick={() => setTable1Tab('weight')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table1Tab === 'weight' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}
            >
              По весу
            </button>
            <button
              onClick={() => setTable1Tab('volume')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table1Tab === 'volume' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}
            >
              По объему
            </button>
            <button
              onClick={() => setTable1Tab('sum')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table1Tab === 'sum' ? 'bg-white/30 font-bold text-white shadow-xs' : 'hover:bg-white/10'}`}
            >
              По сумме
            </button>
          </div>
        </div>

        {/* Table 1 Sub Controls Bar */}
        <div className="px-3 py-2 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <select
              value={rowsPerPage1}
              onChange={(e) => setRowsPerPage1(Number(e.target.value))}
              className="bg-white border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-700 outline-none"
            >
              <option value={20}>По 20</option>
              <option value={50}>По 50</option>
              <option value={100}>По 100</option>
            </select>

            <button
              onClick={() => showToast('Колонки', 'Настройка видимости колонок', 'info')}
              className="border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
            >
              <span>👁️ Показ./Скр. столбцы</span>
            </button>

            <button
              onClick={handleExportTable1}
              className="border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Excel</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-600 text-xs">Поиск:</span>
            <input
              type="text"
              value={searchTable1}
              onChange={(e) => setSearchTable1(e.target.value)}
              className="border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-800 outline-none w-44"
            />
          </div>
        </div>

        {/* Table 1 Data */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="bg-white text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="py-2 px-3 border-r border-slate-100">
                  <div className="flex items-center justify-between cursor-pointer">
                    <span>Агент</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2 px-3 border-r border-slate-100 text-right">
                  <div className="flex items-center justify-end gap-1 cursor-pointer text-[#d9534f]">
                    <span>Общие заказы</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2 px-3 border-r border-slate-100 text-right">
                  <div className="flex items-center justify-end gap-1 cursor-pointer text-[#f0ad4e]">
                    <span>Отгруженные</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2 px-3 text-right">
                  <div className="flex items-center justify-end gap-1 cursor-pointer text-[#5cb85c]">
                    <span>Доставленные</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {agentRowsData
                .filter((r) => r.agentName.toLowerCase().includes(searchTable1.toLowerCase()))
                .map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2 px-3 border-r border-slate-100 font-medium text-slate-800">
                      <span className="text-[#00828a] hover:underline cursor-pointer">
                        {row.agentName}
                      </span>
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-right font-mono font-medium">
                      <span className="text-[#00828a] underline cursor-pointer">
                        {row.totalOrdersAmount.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-right font-mono font-medium text-slate-700">
                      {row.shippedAmount.toLocaleString()}
                    </td>
                    <td className="py-2 px-3 text-right font-mono font-medium text-slate-700">
                      {row.deliveredAmount.toLocaleString()}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Table 1 Pagination */}
        <div className="px-3 py-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div>1 - 6 / 6</div>
          <div className="flex items-center gap-1">
            <button className="px-2 py-0.5 border border-slate-300 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50">
              Пред.
            </button>
            <button className="px-2.5 py-0.5 bg-[#00c0ef] text-white font-bold rounded">
              1
            </button>
            <button className="px-2 py-0.5 border border-slate-300 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50">
              След.
            </button>
          </div>
        </div>
      </div>

      {/* 4. TABLE 2: ПО КАТЕГОРИИ ПРОДУКТОВ */}
      <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden">
        {/* Table 2 Dark Teal Header Bar with Tabs */}
        <div className="bg-[#00828a] text-white px-3 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-xs">По категории продуктов</div>
          <div className="flex items-center gap-1 text-[11px]">
            <button
              onClick={() => setTable2Tab('akb')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table2Tab === 'akb' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}
            >
              По АКБ
            </button>
            <button
              onClick={() => setTable2Tab('qty')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table2Tab === 'qty' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}
            >
              По количеству
            </button>
            <button
              onClick={() => setTable2Tab('weight')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table2Tab === 'weight' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}
            >
              По весу
            </button>
            <button
              onClick={() => setTable2Tab('volume')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table2Tab === 'volume' ? 'bg-white/20 font-bold' : 'hover:bg-white/10'}`}
            >
              По объему
            </button>
            <button
              onClick={() => setTable2Tab('sum')}
              className={`px-2 py-0.5 rounded cursor-pointer ${table2Tab === 'sum' ? 'bg-white/30 font-bold text-white shadow-xs' : 'hover:bg-white/10'}`}
            >
              По сумме
            </button>
          </div>
        </div>

        {/* Table 2 Sub Controls Bar */}
        <div className="px-3 py-2 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <select
              value={rowsPerPage2}
              onChange={(e) => setRowsPerPage2(Number(e.target.value))}
              className="bg-white border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-700 outline-none"
            >
              <option value={20}>По 20</option>
              <option value={50}>По 50</option>
              <option value={100}>По 100</option>
            </select>

            <button
              onClick={() => showToast('Колонки', 'Настройка видимости колонок', 'info')}
              className="border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
            >
              <span>👁️ Показ./Скр. столбцы</span>
            </button>

            <button
              onClick={handleExportTable2}
              className="border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Excel</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-600 text-xs">Поиск:</span>
            <input
              type="text"
              value={searchTable2}
              onChange={(e) => setSearchTable2(e.target.value)}
              className="border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-800 outline-none w-44"
            />
          </div>
        </div>

        {/* Table 2 Data Matrix */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="bg-white text-slate-700 font-bold border-b border-slate-200 whitespace-nowrap">
              <tr>
                <th className="py-2 px-3 border-r border-slate-100 sticky left-0 bg-white z-10">
                  <div className="flex items-center justify-between cursor-pointer">
                    <span>Агент</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2 px-3 border-r border-slate-100 text-right text-rose-600">
                  <div className="flex items-center justify-end gap-1 cursor-pointer">
                    <span>Сумма</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                {productCategoriesList.map((cat, cIdx) => (
                  <th
                    key={cIdx}
                    className={`py-2 px-2.5 border-r border-slate-100 text-right ${
                      cat === 'Семечка' ? 'bg-[#e8f5e9] text-emerald-900 font-black' : ''
                    }`}
                  >
                    <div className="flex items-center justify-end gap-1 cursor-pointer">
                      <span>{cat}</span>
                      <ArrowUpDown className="w-2.5 h-2.5 text-slate-400" />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 whitespace-nowrap font-mono text-[11px]">
              {agentRowsData
                .filter((r) => r.agentName.toLowerCase().includes(searchTable2.toLowerCase()))
                .map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2 px-3 border-r border-slate-100 font-medium font-sans text-slate-800 sticky left-0 bg-white z-10">
                      <span className="text-[#00828a] hover:underline cursor-pointer">
                        {row.agentName}
                      </span>
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-right font-bold text-slate-900">
                      {row.totalOrdersAmount.toLocaleString()}
                    </td>
                    {productCategoriesList.map((cat, cIdx) => {
                      const val = row.categories[cat] || 0;
                      return (
                        <td
                          key={cIdx}
                          className={`py-2 px-2.5 border-r border-slate-100 text-right ${
                            cat === 'Семечка' ? 'bg-[#f1f8e9] font-bold text-emerald-900' : 'text-slate-700'
                          }`}
                        >
                          {val.toLocaleString()}
                        </td>
                      );
                    })}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Table 2 Pagination */}
        <div className="px-3 py-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div>1 - 6 / 6</div>
          <div className="flex items-center gap-1">
            <button className="px-2 py-0.5 border border-slate-300 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50">
              Пред.
            </button>
            <button className="px-2.5 py-0.5 bg-[#00c0ef] text-white font-bold rounded">
              1
            </button>
            <button className="px-2 py-0.5 border border-slate-300 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50">
              След.
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
