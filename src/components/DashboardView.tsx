import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Filter,
  Calendar,
  ChevronDown,
  Download,
  Search,
  CheckSquare,
  Sparkles,
  TrendingUp,
  MapPin
} from 'lucide-react';

interface CategoryRow {
  name: string;
  sharePercent: number;
  amount: number;
  volume: number;
  block: number;
  quantity: number;
  akb: number;
}

const KOMANDA_1_DATA: CategoryRow[] = [
  { name: 'Семичка', sharePercent: 29.02, amount: 7762000, volume: 0.0, block: 196.0, quantity: 196.0, akb: 21 },
  { name: 'TikToke (Доналик)', sharePercent: 21.48, amount: 5745000, volume: 0.0, block: 63.0, quantity: 63.0, akb: 35 },
  { name: 'TikToke', sharePercent: 11.64, amount: 3113500, volume: 9600.0, block: 16.57, quantity: 456.0, akb: 19 },
  { name: 'Сладуница (РОССИЯ)', sharePercent: 10.09, amount: 2698300, volume: 3045.0, block: 9.4, quantity: 51.0, akb: 10 },
  { name: 'Сырная Соломка', sharePercent: 1.89, amount: 505000, volume: 3375.0, block: 2.47, quantity: 100.0, akb: 9 },
  { name: 'Чунгара Абубакр', sharePercent: 1.35, amount: 360500, volume: 11000.0, block: 30.0, quantity: 30.0, akb: 2 },
  { name: 'Nutella', sharePercent: 0, amount: 0, volume: 0.0, block: 0.0, quantity: 0.0, akb: 0 },
  { name: 'ROLLY', sharePercent: 0, amount: 0, volume: 0.0, block: 0.0, quantity: 0.0, akb: 0 }
];

const KOMANDA_2_DATA: CategoryRow[] = [
  { name: 'Ichimlik Suv', sharePercent: 4.76, amount: 1272800, volume: 36.0, block: 9.0, quantity: 36.0, akb: 4 },
  { name: 'BRANDO (Акция Товарлар)', sharePercent: 3.53, amount: 944000, volume: 25.5, block: 10.0, quantity: 10.0, akb: 10 },
  { name: 'KZ ПРОДУКТ', sharePercent: 2.93, amount: 783000, volume: 39.8, block: 13.0, quantity: 13.0, akb: 9 },
  { name: 'Вафли', sharePercent: 2.65, amount: 709000, volume: 23.0, block: 14.0, quantity: 14.0, akb: 6 },
  { name: 'Sweet Life', sharePercent: 1.63, amount: 435000, volume: 9.3, block: 4.17, quantity: 45.0, akb: 7 },
  { name: 'LacoooL (РОССИЯ)', sharePercent: 8.3, amount: 2220575, volume: 27023.0, block: 12.71, quantity: 77.0, akb: 13 },
  { name: 'Machos', sharePercent: 0.59, amount: 157000, volume: 901.0, block: 1.5, quantity: 11.0, akb: 2 },
  { name: 'ANATA', sharePercent: 0, amount: 0, volume: 0.0, block: 0.0, quantity: 0.0, akb: 0 },
  { name: 'M&M (Янгилик)', sharePercent: 0, amount: 0, volume: 0.0, block: 0.0, quantity: 0.0, akb: 0 },
  { name: 'Акция', sharePercent: 0, amount: 0, volume: 0.0, block: 0.0, quantity: 1.0, akb: 1 }
];

export const DashboardView: React.FC = () => {
  const { showToast, setActivePage } = useApp();

  const [selectedStatuses, setSelectedStatuses] = useState('Новый, Отгружен, Доставлен');
  const [selectedCategory, setSelectedCategory] = useState('Категории продуктов');
  const [selectedBrand, setSelectedBrand] = useState('Бренды');
  const [selectedTerritory, setSelectedTerritory] = useState('Территория');
  const [selectedClientCategory, setSelectedClientCategory] = useState('Категория клиентов');
  const [dateFilter, setDateFilter] = useState('15 авг.');
  const [searchKomanda1, setSearchKomanda1] = useState('');
  const [searchKomanda2, setSearchKomanda2] = useState('');

  const totalKomanda1Sum = KOMANDA_1_DATA.reduce((a, b) => a + b.amount, 0);
  const totalKomanda1Volume = KOMANDA_1_DATA.reduce((a, b) => a + b.volume, 0);
  const totalKomanda1Block = KOMANDA_1_DATA.reduce((a, b) => a + b.block, 0);
  const totalKomanda1Qty = KOMANDA_1_DATA.reduce((a, b) => a + b.quantity, 0);
  const totalKomanda1Akb = KOMANDA_1_DATA.reduce((a, b) => a + b.akb, 0);

  const totalKomanda2Sum = KOMANDA_2_DATA.reduce((a, b) => a + b.amount, 0);
  const totalKomanda2Volume = KOMANDA_2_DATA.reduce((a, b) => a + b.volume, 0);
  const totalKomanda2Block = KOMANDA_2_DATA.reduce((a, b) => a + b.block, 0);
  const totalKomanda2Qty = KOMANDA_2_DATA.reduce((a, b) => a + b.quantity, 0);
  const totalKomanda2Akb = KOMANDA_2_DATA.reduce((a, b) => a + b.akb, 0);

  const handleApplyFilter = () => {
    showToast('Фильтр применен', `Данные обновлены на ${dateFilter}`, 'success');
  };

  return (
    <div className="flex-1 bg-[#edf1f5] min-h-screen p-3 space-y-3 font-sans text-xs text-slate-800">
      {/* Top Filter Bar - Exactly matching Screenshot 4 */}
      <div className="bg-white border border-slate-300 rounded p-2.5 shadow-2xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          {/* Status Multi Select */}
          <div className="border border-slate-300 rounded px-2 py-1 bg-slate-50 text-[11px] text-slate-700 cursor-pointer min-w-[170px] truncate">
            {selectedStatuses}
          </div>

          {/* Category Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-600 focus:outline-none focus:border-slate-400 cursor-pointer pr-6 appearance-none"
            >
              <option>Категории продуктов</option>
              <option>Семичка</option>
              <option>TikToke</option>
              <option>Сладуница</option>
              <option>Ichimlik Suv</option>
            </select>
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
          </div>

          {/* Brand Dropdown */}
          <div className="relative">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-600 focus:outline-none focus:border-slate-400 cursor-pointer pr-6 appearance-none"
            >
              <option>Бренды</option>
              <option>ND Brand</option>
              <option>Сладуница</option>
              <option>TikToke</option>
            </select>
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
          </div>

          {/* Territory Dropdown */}
          <div className="relative">
            <select
              value={selectedTerritory}
              onChange={(e) => setSelectedTerritory(e.target.value)}
              className="border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-600 focus:outline-none focus:border-slate-400 cursor-pointer pr-6 appearance-none"
            >
              <option>Территория</option>
              <option>Наманган шахар</option>
              <option>Туракургон</option>
              <option>Поп</option>
              <option>Уйчи</option>
            </select>
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
          </div>

          {/* Client Category Dropdown */}
          <div className="relative">
            <select
              value={selectedClientCategory}
              onChange={(e) => setSelectedClientCategory(e.target.value)}
              className="border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-600 focus:outline-none focus:border-slate-400 cursor-pointer pr-6 appearance-none"
            >
              <option>Категория клиентов</option>
              <option>A - Супермаркет</option>
              <option>B - Минимаркет</option>
              <option>C - Бакалея</option>
            </select>
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
          </div>
        </div>

        {/* Date Filter & Submit Button */}
        <div className="flex items-center gap-2">
          <div className="border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 flex items-center gap-1.5 cursor-pointer">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold">{dateFilter}</span>
          </div>

          <button
            onClick={handleApplyFilter}
            className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-1 rounded text-[11px] font-medium transition-colors"
          >
            Фильтр
          </button>
        </div>
      </div>

      {/* Main KPI Row (Donut Chart Dark Card on Left, 4 Colored Cards on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Left Side: Dark Summary Banner + Donut Chart (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-300 rounded shadow-2xs overflow-hidden flex flex-col">
          {/* Top Dark Header */}
          <div className="bg-[#1e293b] text-white p-3.5 text-center">
            <div className="text-[11px] text-slate-300 font-medium">
              Общая сумма заявок на 15 авг.
            </div>
            <div className="text-2xl font-bold tracking-tight mt-1 font-mono">
              26,745,675 <span className="text-sm font-normal text-slate-300">сум</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Продажа на 15 авг. <b className="text-slate-200">26,745,675</b> сум
            </div>
          </div>

          {/* Donut Chart and Category Shares */}
          <div className="p-4 flex-1 flex flex-col items-center justify-center bg-white">
            <div className="text-xs font-bold text-slate-700 mb-3 w-full text-center">
              Доля по категории продуктов
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full">
              {/* SVG Donut Visual */}
              <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Segment 1: Семичка 29% */}
                  <circle cx="50" cy="50" r="35" fill="transparent" stroke="#2563eb" strokeWidth="22" strokeDasharray="63.8 220" strokeDashoffset="0" />
                  {/* Segment 2: TikToke (Доналик) 21.5% */}
                  <circle cx="50" cy="50" r="35" fill="transparent" stroke="#64748b" strokeWidth="22" strokeDasharray="47.3 220" strokeDashoffset="-63.8" />
                  {/* Segment 3: TikToke 11.6% */}
                  <circle cx="50" cy="50" r="35" fill="transparent" stroke="#0d9488" strokeWidth="22" strokeDasharray="25.5 220" strokeDashoffset="-111.1" />
                  {/* Segment 4: Сладуница 10.1% */}
                  <circle cx="50" cy="50" r="35" fill="transparent" stroke="#7c3aed" strokeWidth="22" strokeDasharray="22.2 220" strokeDashoffset="-136.6" />
                  {/* Segment 5: LacoooL 8.3% */}
                  <circle cx="50" cy="50" r="35" fill="transparent" stroke="#d97706" strokeWidth="22" strokeDasharray="18.2 220" strokeDashoffset="-158.8" />
                  {/* Segment 6: Other 19.5% */}
                  <circle cx="50" cy="50" r="35" fill="transparent" stroke="#db2777" strokeWidth="22" strokeDasharray="43 220" strokeDashoffset="-177" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[11px] font-bold text-slate-800">100%</span>
                  <span className="text-[9px] text-slate-500">Категории</span>
                </div>
              </div>

              {/* Legend List */}
              <div className="text-[10px] space-y-1 text-slate-600 flex-1">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-600"></span>Семичка</span>
                  <b className="text-slate-800">29.02%</b>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-slate-500"></span>TikToke (Доналик)</span>
                  <b className="text-slate-800">21.48%</b>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-teal-600"></span>TikToke</span>
                  <b className="text-slate-800">11.64%</b>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-600"></span>Сладуница (РОССИЯ)</span>
                  <b className="text-slate-800">10.09%</b>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-600"></span>LacoooL (РОССИЯ)</span>
                  <b className="text-slate-800">8.30%</b>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-pink-600"></span>Ichimlik Suv</span>
                  <b className="text-slate-800">4.76%</b>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-600"></span>BRANDO</span>
                  <b className="text-slate-800">3.53%</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: 4 KPI Cards (7 Cols) - Softer eye-friendly tones */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* 1. Посещения (по визитам) - Soft Amber */}
          <div className="bg-[#fffbeb] border border-amber-200 rounded p-4 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="text-[11px] text-slate-700 font-medium">Посещения (по визитам)</div>
              <div className="text-3xl font-bold text-slate-900 mt-2 font-mono">25.9 %</div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-600 pt-3 border-t border-amber-200 mt-3 font-medium">
              <span>План: <b>320</b></span>
              <span>Факт: <b>83 + 3</b></span>
            </div>
          </div>

          {/* 2. Успешные визиты - Soft Emerald */}
          <div className="bg-[#f0fdf4] border border-emerald-200 rounded p-4 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="text-[11px] text-slate-700 font-medium">Успешные визиты</div>
              <div className="text-3xl font-bold text-slate-900 mt-2 font-mono">100.0 %</div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-600 pt-3 border-t border-emerald-200 mt-3 font-medium">
              <span>Визиты: <b>83 + 3</b></span>
              <span>Заказ: <b>83 + 3</b></span>
            </div>
          </div>

          {/* 3. Посещения (по GPS) - Soft Sky */}
          <div className="bg-[#f0f9ff] border border-sky-200 rounded p-4 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="text-[11px] text-slate-700 font-medium">Посещения (по GPS)</div>
              <div className="text-3xl font-bold text-slate-900 mt-2 font-mono">75.9 %</div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-600 pt-3 border-t border-sky-200 mt-3 font-medium">
              <span>Визиты: <b>83 + 3</b></span>
              <span>Факт: <b>63 + 1</b></span>
            </div>
          </div>

          {/* 4. Фото отчеты - Soft Rose (Eye-friendly, not fluorescent red) */}
          <div className="bg-[#fff1f2] border border-rose-200 rounded p-4 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="text-[11px] text-slate-700 font-medium">Фото отчеты</div>
              <div className="text-3xl font-bold text-rose-700 mt-2 font-mono">0.0 %</div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-600 pt-3 border-t border-rose-200 mt-3 font-medium">
              <span>Визиты: <b>83 + 3</b></span>
              <span>Факт: <b>0 + 0</b></span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown Dropdown Heading */}
      <div className="flex items-center gap-1 font-bold text-slate-700 text-xs pt-1">
        <span>По категории продуктов</span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
      </div>

      {/* 1-Komanda Table */}
      <div className="bg-white border border-slate-200 rounded shadow-xs overflow-hidden">
        <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-slate-800 text-xs">1-Komanda</span>
          <div className="flex items-center gap-2 text-[11px]">
            <div className="border border-slate-300 rounded px-2 py-0.5 bg-white text-slate-600">
              По 10 ▾
            </div>
            <button
              onClick={() => showToast('Excel экспорт', '1-Komanda ma\'lumotlari yuklandi', 'success')}
              className="border border-slate-300 rounded px-2 py-0.5 bg-white hover:bg-slate-50 text-slate-700"
            >
              Excel
            </button>
            <div className="flex items-center gap-1 border border-slate-300 rounded px-2 py-0.5 bg-white">
              <span className="text-slate-400">Поиск:</span>
              <input
                type="text"
                value={searchKomanda1}
                onChange={(e) => setSearchKomanda1(e.target.value)}
                className="w-20 text-[11px] outline-none text-slate-700"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 select-none">
              <tr>
                <th className="py-2 px-3">Категория</th>
                <th className="py-2 px-3 text-right">Доля</th>
                <th className="py-2 px-3 text-right">Сумма</th>
                <th className="py-2 px-3 text-right">Объем</th>
                <th className="py-2 px-3 text-right">Блок</th>
                <th className="py-2 px-3 text-right">Количество</th>
                <th className="py-2 px-3 text-right">АКБ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {KOMANDA_1_DATA.filter((r) => r.name.toLowerCase().includes(searchKomanda1.toLowerCase())).map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-1.5 px-3 font-medium text-[#0284c7] hover:underline cursor-pointer">
                    {row.name}
                  </td>
                  <td className="py-1.5 px-3 text-right font-mono">{row.sharePercent > 0 ? row.sharePercent.toFixed(2).replace('.', ',') : 0}</td>
                  <td className="py-1.5 px-3 text-right font-mono font-medium">{row.amount.toLocaleString()}</td>
                  <td className="py-1.5 px-3 text-right font-mono text-slate-600">{row.volume.toFixed(2)}</td>
                  <td className="py-1.5 px-3 text-right font-mono text-slate-600">{row.block.toFixed(2)}</td>
                  <td className="py-1.5 px-3 text-right font-mono text-slate-600">{row.quantity.toFixed(2)}</td>
                  <td className="py-1.5 px-3 text-right font-mono font-bold text-slate-700">{row.akb}</td>
                </tr>
              ))}
              {/* Total Row */}
              <tr className="bg-slate-100/80 font-bold border-t border-slate-300 text-slate-900">
                <td className="py-2 px-3">Итог</td>
                <td className="py-2 px-3 text-right font-mono">100%</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda1Sum.toLocaleString()}</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda1Volume.toLocaleString()}</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda1Block.toFixed(0)}</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda1Qty.toFixed(0)}</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda1Akb}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-2 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500">
          <span>1 - 8 / 8</span>
          <div className="flex items-center gap-1">
            <button className="px-2 py-0.5 rounded border border-slate-300 bg-white disabled:opacity-50" disabled>Пред.</button>
            <button className="px-2 py-0.5 rounded bg-sky-600 text-white font-bold">1</button>
            <button className="px-2 py-0.5 rounded border border-slate-300 bg-white disabled:opacity-50" disabled>След.</button>
          </div>
        </div>
      </div>

      {/* 2-Komanda Table */}
      <div className="bg-white border border-slate-200 rounded shadow-xs overflow-hidden">
        <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-slate-800 text-xs">2-Komanda</span>
          <div className="flex items-center gap-2 text-[11px]">
            <div className="border border-slate-300 rounded px-2 py-0.5 bg-white text-slate-600">
              По 10 ▾
            </div>
            <button
              onClick={() => showToast('Excel экспорт', '2-Komanda ma\'lumotlari yuklandi', 'success')}
              className="border border-slate-300 rounded px-2 py-0.5 bg-white hover:bg-slate-50 text-slate-700"
            >
              Excel
            </button>
            <div className="flex items-center gap-1 border border-slate-300 rounded px-2 py-0.5 bg-white">
              <span className="text-slate-400">Поиск:</span>
              <input
                type="text"
                value={searchKomanda2}
                onChange={(e) => setSearchKomanda2(e.target.value)}
                className="w-20 text-[11px] outline-none text-slate-700"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 select-none">
              <tr>
                <th className="py-2 px-3">Категория</th>
                <th className="py-2 px-3 text-right">Доля</th>
                <th className="py-2 px-3 text-right">Сумма</th>
                <th className="py-2 px-3 text-right">Объем</th>
                <th className="py-2 px-3 text-right">Блок</th>
                <th className="py-2 px-3 text-right">Количество</th>
                <th className="py-2 px-3 text-right">АКБ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {KOMANDA_2_DATA.filter((r) => r.name.toLowerCase().includes(searchKomanda2.toLowerCase())).map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-1.5 px-3 font-medium text-[#0284c7] hover:underline cursor-pointer">
                    {row.name}
                  </td>
                  <td className="py-1.5 px-3 text-right font-mono">{row.sharePercent > 0 ? row.sharePercent.toFixed(2).replace('.', ',') : 0}</td>
                  <td className="py-1.5 px-3 text-right font-mono font-medium">{row.amount.toLocaleString()}</td>
                  <td className="py-1.5 px-3 text-right font-mono text-slate-600">{row.volume.toFixed(2)}</td>
                  <td className="py-1.5 px-3 text-right font-mono text-slate-600">{row.block.toFixed(2)}</td>
                  <td className="py-1.5 px-3 text-right font-mono text-slate-600">{row.quantity.toFixed(2)}</td>
                  <td className="py-1.5 px-3 text-right font-mono font-bold text-slate-700">{row.akb}</td>
                </tr>
              ))}
              {/* Total Row */}
              <tr className="bg-slate-100/80 font-bold border-t border-slate-300 text-slate-900">
                <td className="py-2 px-3">Итог</td>
                <td className="py-2 px-3 text-right font-mono">100%</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda2Sum.toLocaleString()}</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda2Volume.toLocaleString()}</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda2Block.toFixed(0)}</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda2Qty.toFixed(0)}</td>
                <td className="py-2 px-3 text-right font-mono">{totalKomanda2Akb}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-2 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500">
          <span>1 - 10 / 10</span>
          <div className="flex items-center gap-1">
            <button className="px-2 py-0.5 rounded border border-slate-300 bg-white disabled:opacity-50" disabled>Пред.</button>
            <button className="px-2 py-0.5 rounded bg-sky-600 text-white font-bold">1</button>
            <button className="px-2 py-0.5 rounded border border-slate-300 bg-white disabled:opacity-50" disabled>След.</button>
          </div>
        </div>
      </div>
    </div>
  );
};
