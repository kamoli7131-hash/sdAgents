import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bell,
  Search,
  ChevronDown,
  HelpCircle,
  BarChart3,
  Wallet,
  MapPin,
  CheckCircle2,
  DollarSign,
  User,
  Users,
  Shield,
  Layers,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface TopNavbarProps {
  onOpenCommandPalette?: () => void;
  onOpenAiCopilot?: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onOpenCommandPalette, onOpenAiCopilot }) => {
  const {
    activePage,
    setActivePage,
    setSelectedReportId,
    unreadAlertsCount,
    showToast
  } = useApp();

  const [isReportsDropdown, setIsReportsDropdown] = useState(false);
  const [isCashDropdown, setIsCashDropdown] = useState(false);
  const [isGpsDropdown, setIsGpsDropdown] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const closeAllDropdowns = () => {
    setIsReportsDropdown(false);
    setIsCashDropdown(false);
    setIsGpsDropdown(false);
    setIsUserMenuOpen(false);
  };

  const handleReportClick = (reportName: string) => {
    closeAllDropdowns();
    // Normalize to report ID
    let repId = 'rep_agents';
    const lower = reportName.toLowerCase();
    if (lower.includes('агент') || lower.includes('заказы по агентам')) repId = 'rep_agents';
    else if (lower.includes('товарам') || lower.includes('номенклатур')) repId = 'rep_products';
    else if (lower.includes('клиентам')) repId = 'rep_clients';
    else if (lower.includes('акб')) repId = 'rep_akb';
    else if (lower.includes('окб')) repId = 'rep_okb';
    else if (lower.includes('количеству заказов')) repId = 'rep_orders_count';
    else if (lower.includes('sku') || lower.includes('ску')) repId = 'rep_sku';
    else if (lower.includes('отгрузки по экспедиторам') || lower.includes('экспедитор')) repId = 'rep_forwarders';
    else if (lower.includes('возврат с полки') || lower.includes('отчет по возвратам')) repId = 'rep_returns';
    else if (lower.includes('возврат экспедитора')) repId = 'rep_forwarder_returns';
    else if (lower.includes('фото')) repId = 'rep_photos';
    else if (lower.includes('задач')) repId = 'rep_tasks';
    else if (lower.includes('акт-сверк') || lower.includes('обратной связи')) repId = 'rep_act_sverka';
    else if (lower.includes('накопительный бонус')) repId = 'rep_bonus_cumulative';
    else if (lower.includes('бонус')) repId = 'rep_bonuses';
    else if (lower.includes('дневном') || lower.includes('дневного')) repId = 'rep_daily_visits';
    else if (lower.includes('визит')) repId = 'rep_visits';
    else if (lower.includes('цен')) repId = 'rep_prices';
    else if (lower.includes('конструктор')) repId = 'rep_pivot';
    else if (lower.includes('классификац')) repId = 'rep_classification';
    else if (lower.includes('визиты экспедитор')) repId = 'rep_forwarder_visits';
    else if (lower.includes('универсальный')) repId = 'rep_universal';
    else if (lower.includes('скидк')) repId = 'rep_discounts';
    else if (lower.includes('ванселл')) repId = 'rep_vanselling';
    else if (lower.includes('долги по экспедиторам')) repId = 'rep_forwarder_debts';
    else if (lower.includes('rlp')) repId = 'rep_rlp';
    else if (lower.includes('rfm')) repId = 'rep_rfm';

    setSelectedReportId(repId);
    setActivePage('reports');
    showToast('Отчет открыт', reportName, 'info');
  };

  const handleCashClick = (cashMenu: string) => {
    closeAllDropdowns();
    setActivePage('cashbox');
    showToast('Касса / Взаиморасчеты', cashMenu, 'info');
  };

  return (
    <header className="h-10 bg-[#1e293b] text-white flex items-center justify-between px-2.5 z-40 border-b border-slate-700/80 shrink-0 select-none font-sans text-xs">
      {/* Left: SalesDoc 4-petal Logo & Top Navigation Links */}
      <div className="flex items-center space-x-2">
        {/* SalesDoc 4-Petal Green Clover Logo */}
        <div
          onClick={() => {
            setActivePage('dashboard');
            closeAllDropdowns();
          }}
          className="flex items-center justify-center w-7 h-7 rounded-full bg-[#10b981] text-slate-900 cursor-pointer shadow-md hover:bg-emerald-400 transition-colors"
          title="SalesDoc.io - ND Group"
        >
          <svg className="w-5 h-5 fill-slate-900" viewBox="0 0 24 24">
            <path d="M12 2a4 4 0 0 0-4 4c0 1.1.45 2.1 1.17 2.83A4 4 0 0 0 6 12a4 4 0 0 0 2.83 3.83A4 4 0 0 0 12 22a4 4 0 0 0 4-4c0-1.1-.45-2.1-1.17-2.83A4 4 0 0 0 18 12a4 4 0 0 0-2.83-3.83A4 4 0 0 0 12 2zm0 3a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm-5 7a2 2 0 0 1 2-2 2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2zm5 7a2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2 2 2 0 0 1-2 2zm5-7a2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2z" />
          </svg>
        </div>

        {/* Top Navbar Menu Items */}
        <nav className="flex items-center space-x-1 font-medium text-slate-200">
          <button
            onClick={() => {
              setActivePage('dashboard');
              closeAllDropdowns();
            }}
            className={`px-2.5 py-1 rounded transition-colors ${
              activePage === 'dashboard' ? 'text-white font-bold bg-slate-800' : 'hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Супервайзер
          </button>

          <button
            onClick={() => {
              setActivePage('orders');
              closeAllDropdowns();
            }}
            className={`px-2.5 py-1 rounded transition-colors ${
              activePage === 'orders' ? 'text-white font-bold bg-slate-800' : 'hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Продажи
          </button>

          <button
            onClick={() => {
              setActivePage('finance');
              closeAllDropdowns();
            }}
            className={`px-2.5 py-1 rounded transition-colors ${
              activePage === 'finance' ? 'text-white font-bold bg-slate-800' : 'hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Финансы
          </button>

          {/* 📊 Отчеты (Mega-dropdown with 3 exact columns from SalesDoc screenshot) */}
          <div className="relative">
            <button
              onClick={() => {
                setIsReportsDropdown(!isReportsDropdown);
                setIsCashDropdown(false);
                setIsGpsDropdown(false);
              }}
              className={`px-2.5 py-1 rounded flex items-center gap-1 transition-colors ${
                isReportsDropdown || activePage === 'reports' ? 'text-white font-bold bg-slate-800' : 'hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-slate-400" />
              <span>Отчеты</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isReportsDropdown && (
              <div
                className="fixed top-10 left-28 bg-[#1e293b] border border-slate-700 shadow-2xl rounded-b-md z-50 flex text-slate-300 text-[11px] p-2 divide-x divide-slate-700"
                style={{ width: '680px' }}
              >
                {/* Column 1 */}
                <div className="w-1/3 pr-2 space-y-0.5">
                  {[
                    'Заказы по агентам',
                    'Продажи по клиентам',
                    'Продажи по клиентам 2',
                    'Продажи по клиентам 3',
                    'Продажи по товарам',
                    'Отчет по количеству заказов',
                    'По Sku 2.0',
                    'Отгрузки по экспедиторам',
                    'Отчет по возвратам (возврат с полки)',
                    'Возврат Экспедитора',
                    'Excel экспорт',
                    'По инвентарю',
                    'Фотоотчёты'
                  ].map((item) => (
                    <button
                      key={item}
                      onClick={() => handleReportClick(item)}
                      className="w-full text-left px-2 py-1 rounded hover:bg-slate-800 hover:text-white transition-colors truncate block"
                    >
                      {item}
                    </button>
                  ))}
                </div>

                {/* Column 2 */}
                <div className="w-1/3 px-2 space-y-0.5">
                  {[
                    'Отчёт по задачам',
                    'Отчёт обратной связи (бот акт-сверки)',
                    'Rlp отчёты',
                    'По бонусам',
                    'Накопительный бонус',
                    'По визитам',
                    'По визитам 2.0',
                    'Отчет по дневному посещению',
                    'Итоги визитов',
                    'По ценам',
                    'По тарам',
                    'Конструктор отчетов',
                    'Классификация торговых точек'
                  ].map((item) => (
                    <button
                      key={item}
                      onClick={() => handleReportClick(item)}
                      className="w-full text-left px-2 py-1 rounded hover:bg-slate-800 hover:text-white transition-colors truncate block"
                    >
                      {item}
                    </button>
                  ))}
                </div>

                {/* Column 3 */}
                <div className="w-1/3 pl-2 space-y-0.5">
                  {[
                    { label: 'Визиты экспедиторов' },
                    { label: 'Универсальный отчет по возвратам' },
                    { label: 'Универсальный отчет по бонусам' },
                    { label: 'Универсальный отчет по посещениям' },
                    { label: 'Универсальный отчет по скидкам' },
                    { label: 'Универсальный отчет по продажам' },
                    { label: 'Детальный отчёт по скидкам' },
                    { label: 'RFM' },
                    { label: 'Контроль ванселлов' },
                    { label: 'Долги по экспедиторам', isNew: true },
                    { label: 'Сравнительный анализ продаж', isNew: true }
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleReportClick(item.label)}
                      className="w-full text-left px-2 py-1 rounded hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-between"
                    >
                      <span className="truncate">{item.label}</span>
                      {item.isNew && (
                        <span className="bg-rose-600 text-white text-[9px] font-bold px-1 rounded ml-1">
                          новый
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 💵 Касса (Mega-dropdown with 3 exact categories from SalesDoc screenshot) */}
          <div className="relative">
            <button
              onClick={() => {
                setIsCashDropdown(!isCashDropdown);
                setIsReportsDropdown(false);
                setIsGpsDropdown(false);
              }}
              className={`px-2.5 py-1 rounded flex items-center gap-1 transition-colors ${
                isCashDropdown || activePage === 'cashbox' ? 'text-white font-bold bg-slate-800' : 'hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Wallet className="w-3.5 h-3.5 text-slate-400" />
              <span>Касса</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isCashDropdown && (
              <div
                className="fixed top-10 left-52 bg-[#1e293b] border border-slate-700 shadow-2xl rounded-b-md z-50 flex text-slate-300 text-[11px] p-3 divide-x divide-slate-700"
                style={{ width: '650px' }}
              >
                {/* Column 1: Расчеты с клиентами */}
                <div className="w-1/3 pr-3 space-y-0.5">
                  <div className="font-bold text-slate-400 mb-1 px-2 uppercase text-[10px] tracking-wider">
                    Расчеты с клиентами
                  </div>
                  {[
                    { label: 'Оплаты клиентов' },
                    { label: 'Акт сверки с клиентом' },
                    { label: 'Акт сверки с клиентами (по территориям)', isNew: true },
                    { label: 'Обороты по всем клиентам' },
                    { label: 'Долги по агентам и экспедиторам' },
                    { label: 'Начальные балансы (остатки) клиентов' },
                    { label: 'Отчет по поступлениям' },
                    { label: 'Балансы клиентов (оплата и долги)' },
                    { label: 'Долги по заказам' },
                    { label: 'Отчет по кассе' },
                    { label: 'Задолженность клиентов (по отгрузке)', isNew: true }
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleCashClick(item.label)}
                      className="w-full text-left px-2 py-1 rounded hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-between"
                    >
                      <span className="truncate">{item.label}</span>
                      {item.isNew && (
                        <span className="bg-rose-600 text-white text-[9px] font-bold px-1 rounded ml-1">
                          новый
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Column 2: Расчеты с поставщиками */}
                <div className="w-1/3 px-3 space-y-0.5">
                  <div className="font-bold text-slate-400 mb-1 px-2 uppercase text-[10px] tracking-wider">
                    Расчеты с поставщиками
                  </div>
                  {[
                    'Поставщики',
                    'Оплаты поставщикам',
                    'Обороты по всем поставщикам',
                    'Акт сверки с поставщиком',
                    'Начальные балансы поставщиков'
                  ].map((item) => (
                    <button
                      key={item}
                      onClick={() => handleCashClick(item)}
                      className="w-full text-left px-2 py-1 rounded hover:bg-slate-800 hover:text-white transition-colors truncate block"
                    >
                      {item}
                    </button>
                  ))}
                </div>

                {/* Column 3: Прочие */}
                <div className="w-1/3 pl-3 space-y-0.5">
                  <div className="font-bold text-slate-400 mb-1 px-2 uppercase text-[10px] tracking-wider">
                    Прочие
                  </div>
                  {[
                    { label: 'Расходы' },
                    { label: 'Остатки денежных средств' },
                    { label: 'Движения денежных средств' },
                    { label: 'Кассы' },
                    { label: 'Статьи и Фонды' },
                    { label: 'Прочие приходы в кассу', isNew: true },
                    { label: 'Подтверждение оплаты (версия 1)' },
                    { label: 'Подтверждение оплаты доставщиков (версия 1)' },
                    { label: 'Подтверждение оплаты агентов (версия 1)' },
                    { label: 'P&L', isNew: true }
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleCashClick(item.label)}
                      className="w-full text-left px-2 py-1 rounded hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-between"
                    >
                      <span className="truncate">{item.label}</span>
                      {item.isNew && (
                        <span className="bg-rose-600 text-white text-[9px] font-bold px-1 rounded ml-1">
                          новый
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* GPS Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsGpsDropdown(!isGpsDropdown);
                setIsReportsDropdown(false);
                setIsCashDropdown(false);
              }}
              className={`px-2.5 py-1 rounded flex items-center gap-1 transition-colors ${
                isGpsDropdown || activePage === 'supervisor-map' ? 'text-white font-bold bg-slate-800' : 'hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>GPS</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isGpsDropdown && (
              <div className="absolute top-8 left-0 w-56 bg-[#1e293b] border border-slate-700 shadow-2xl rounded-md z-50 py-1 text-slate-300 text-xs">
                <button
                  onClick={() => {
                    setActivePage('supervisor-map');
                    closeAllDropdowns();
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-800 hover:text-white flex items-center gap-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>GPS Мониторинг агентов</span>
                </button>
                <button
                  onClick={() => {
                    setActivePage('clients');
                    closeAllDropdowns();
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-800 hover:text-white flex items-center gap-2"
                >
                  <Users className="w-3.5 h-3.5 text-sky-400" />
                  <span>Клиенты на карте (АКБ)</span>
                </button>
                <button
                  onClick={() => {
                    setActivePage('orders');
                    closeAllDropdowns();
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-800 hover:text-white flex items-center gap-2"
                >
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  <span>Заявки на карте</span>
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Middle: Search input "Найти страницы" with Instant Jump Suggestions and Ctrl+K */}
      <div className="relative hidden md:flex items-center w-60 mx-3">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onClick={() => onOpenCommandPalette && onOpenCommandPalette()}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Найти страницы (Ctrl+K)..."
          className="w-full bg-[#0f172a]/60 text-slate-200 pl-8 pr-12 py-1 rounded text-[11px] border border-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 cursor-pointer"
        />
        <button
          onClick={() => onOpenCommandPalette && onOpenCommandPalette()}
          className="absolute right-1.5 px-1.5 py-0.5 bg-slate-800 border border-slate-700 text-[9px] text-slate-400 rounded font-mono hover:text-white"
        >
          ⌘K
        </button>

        {searchQuery.trim().length > 0 && (
          <div className="absolute top-8 left-0 w-72 bg-[#1e293b] border border-slate-700 shadow-2xl rounded-md z-50 py-1.5 text-slate-200 text-xs max-h-80 overflow-y-auto">
            <div className="px-2.5 py-1 text-[10px] font-bold uppercase text-slate-400 border-b border-slate-700/60">
              Результаты поиска:
            </div>
            {[
              { label: '📊 Главная / Супервайзер', page: 'dashboard' },
              { label: '🛒 Заявки и заказы (Продажи)', page: 'orders' },
              { label: '📱 Мобильный терминал Торгового Представителя (ТП)', page: 'mobile-agent' },
              { label: '🚚 Мобильный терминал Экспедитора / Доставка', page: 'mobile-driver' },
              { label: '👥 База клиентов (АКБ) & Торговые точки', page: 'clients' },
              { label: '📍 GPS Мониторинг и карта маршрутов', page: 'supervisor-map' },
              { label: '🎯 Планы продаж & KPI', page: 'plans' },
              { label: '📸 Мерчандайзинг & Фотоотчеты', page: 'merchandising' },
              { label: '📦 Склад, партии и остатки', page: 'warehouse' },
              { label: '🏷️ Цифровая маркировка Asl Belgisi', page: 'marking' },
              { label: '💵 Касса, ПКО и Взаиморасчеты', page: 'cashbox' },
              { label: '📈 Финансы, Дебиторка & P&L', page: 'finance' },
              { label: '👔 Команда (ТП, Экспедиторы, СВ)', page: 'team' },
              { label: '📑 Сводные аналитические отчеты', page: 'reports' },
              { label: '🔄 Конструктор отчетов (Pivot)', page: 'report-builder' },
              { label: '🤖 AI Прогнозирование спроса', page: 'ai-insights' },
              { label: '🛡️ Аудит действий & Логи', page: 'audit' },
              { label: '⚙️ Настройки компании и интеграции', page: 'settings' },
              { label: '🤖 Telegram боты & Приложения', page: 'telegram-bot' }
            ]
              .filter((item) => item.label.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    setActivePage(item.page as any);
                    setSearchQuery('');
                    closeAllDropdowns();
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-emerald-600 hover:text-white transition-colors flex items-center justify-between text-[11px]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3 h-3 opacity-60" />
                </button>
              ))}
          </div>
        )}
      </div>

      {/* Right: Currency, Shift Status, Balance Pill, AI Copilot, Notification Bell, Question, Profile */}
      <div className="flex items-center space-x-2">
        {/* AI Copilot Universal Trigger Button - Calm enterprise design */}
        <button
          onClick={onOpenAiCopilot}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 text-[11px] font-semibold border border-teal-500/30 transition-colors"
          title="SalesDoc AI Universal Copilot"
        >
          <Sparkles className="w-3.5 h-3.5 text-teal-400" />
          <span>AI Copilot</span>
          <span className="hidden xl:inline text-[9px] bg-slate-900 text-slate-400 px-1 rounded font-mono font-normal">
            Ctrl+Space
          </span>
        </button>

        {/* Live Currency Indicator */}
        <div className="hidden lg:flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-800/60 border border-slate-700/60 text-[10px] text-slate-300 font-mono">
          <span className="text-emerald-400 font-bold">$</span>
          <span>12,850</span>
          <span className="text-slate-500">|</span>
          <span className="text-sky-400 font-bold">€</span>
          <span>13,920</span>
        </div>

        {/* Exact SalesDoc "Баланс: 0" Soft Teal Pill */}
        <div
          onClick={() => setActivePage('cashbox')}
          className="bg-teal-700/80 hover:bg-teal-700 text-white px-2.5 py-0.5 rounded text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors"
        >
          <DollarSign className="w-3 h-3" />
          <span>Баланс: 0</span>
        </div>

        {/* Notifications Bell */}
        <button
          onClick={() => showToast('Уведомления', 'Новых системных уведомлений нет', 'info')}
          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors relative"
          title="Уведомления"
        >
          <Bell className="w-4 h-4" />
          {unreadAlertsCount > 0 && (
            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          )}
        </button>

        {/* Help Question */}
        <button
          onClick={() => showToast('Справка SalesDoc', 'Поддержка: +998 (71) 200-00-00', 'info')}
          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="Справка"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* User Profile Avatar with ND Group */}
        <div className="relative">
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-1 p-0.5 rounded hover:bg-slate-800 transition-colors"
          >
            <div className="w-6 h-6 rounded-full bg-slate-600 text-white flex items-center justify-center text-xs font-bold border border-slate-500">
              <User className="w-3.5 h-3.5" />
            </div>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {isUserMenuOpen && (
            <div className="absolute right-0 mt-1 w-48 bg-[#1e293b] border border-slate-700 rounded shadow-xl py-1 z-50 text-[11px]">
              <div className="px-3 py-2 border-b border-slate-700">
                <div className="font-bold text-white">ND GROUP</div>
                <div className="text-[10px] text-slate-400">ndgroup / admin</div>
              </div>
              <button
                onClick={() => {
                  setActivePage('settings');
                  setIsUserMenuOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-300"
              >
                ⚙️ Настройки компании
              </button>
              <button
                onClick={() => {
                  setActivePage('telegram-bot');
                  setIsUserMenuOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-300"
              >
                📱 Приложения (Telegram)
              </button>
              <button
                onClick={() => {
                  setIsUserMenuOpen(false);
                  showToast('Выход', 'Сессия завершена', 'info');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-rose-400"
              >
                Выйти
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
