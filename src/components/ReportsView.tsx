import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ReportBuilderView } from './ReportBuilderView';
import { AgentReportView } from './AgentReportView';
import {
  FileBarChart2,
  TableProperties,
  Download,
  Filter,
  Layers,
  ChevronRight,
  TrendingUp,
  Calendar,
  Sparkles,
  RefreshCw,
  Zap,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Search,
  DollarSign,
  Package,
  Users,
  MapPin,
  Clock,
  Truck,
  FileSpreadsheet,
  Printer,
  Camera,
  CheckSquare,
  MessageSquare,
  Gift,
  Award,
  Tag,
  Percent,
  Compass,
  PieChart,
  BarChart,
  Eye,
  X,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  const {
    orders,
    products,
    clients,
    agents,
    plans,
    visits,
    selectedReportId,
    setSelectedReportId,
    exportToCsv,
    showToast
  } = useApp();

  // Universal Filter State (matching SalesDoctor Web standard filter)
  const [dateFrom, setDateFrom] = useState<string>('2026-08-01');
  const [dateTo, setDateTo] = useState<string>('2026-08-17');
  const [filterAgent, setFilterAgent] = useState<string>('all');
  const [filterCity, setFilterCity] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriceType, setFilterPriceType] = useState<string>('all');
  const [filterExpeditor, setFilterExpeditor] = useState<string>('all');
  const [reportSearch, setReportSearch] = useState<string>('');
  const [menuSearch, setMenuSearch] = useState<string>('');

  // Modals & Details
  const [selectedPhotoModal, setSelectedPhotoModal] = useState<any | null>(null);
  const [selectedActSverkaModal, setSelectedActSverkaModal] = useState<any | null>(null);

  // Pivot / Report Constructor State
  const [pivotRowDim, setPivotRowDim] = useState<'agent' | 'client' | 'city' | 'category' | 'sku' | 'month' | 'priceType'>('agent');
  const [pivotColDim, setPivotColDim] = useState<'none' | 'category' | 'city' | 'status' | 'priceType'>('none');
  const [pivotMetric, setPivotMetric] = useState<'revenue' | 'quantity' | 'orders_count' | 'avg_check' | 'bonus_count'>('revenue');

  // Quick Date presets
  const handleDatePreset = (preset: 'today' | 'yesterday' | 'week' | 'month' | 'prev_month') => {
    if (preset === 'today') {
      setDateFrom('2026-08-17');
      setDateTo('2026-08-17');
    } else if (preset === 'yesterday') {
      setDateFrom('2026-08-16');
      setDateTo('2026-08-16');
    } else if (preset === 'week') {
      setDateFrom('2026-08-11');
      setDateTo('2026-08-17');
    } else if (preset === 'month') {
      setDateFrom('2026-08-01');
      setDateTo('2026-08-31');
    } else if (preset === 'prev_month') {
      setDateFrom('2026-07-01');
      setDateTo('2026-07-31');
    }
    showToast('Период обновлен', `Установлен фильтр дат: ${dateFrom} - ${dateTo}`, 'info');
  };

  const handleResetFilters = () => {
    setDateFrom('2026-08-01');
    setDateTo('2026-08-17');
    setFilterAgent('all');
    setFilterCity('all');
    setFilterCategory('all');
    setFilterStatus('all');
    setFilterPriceType('all');
    setFilterExpeditor('all');
    setReportSearch('');
    showToast('Фильтры сброшены', 'Показаны все данные по умолчанию', 'info');
  };

  // 24+ Reports Catalog from SalesDoctor Web Video (vcE7oH54rN8)
  const REPORT_GROUPS = [
    {
      groupTitle: '📊 Основные продажи и заказы',
      items: [
        { id: 'rep_agents', title: 'Заказы по агентам', icon: Users, desc: 'План-факт, АКБ, средний чек и дроп-сайз' },
        { id: 'rep_clients', title: 'Продажа по клиентам', icon: Users, desc: 'Обороты по клиентам, долги и периодичность' },
        { id: 'rep_akb', title: 'АКБ (Активная клиентская база)', icon: CheckCircle2, desc: 'Покрытие, Strike Rate % и визиты с заказом' },
        { id: 'rep_okb', title: 'ОКБ (Общая клиентская база)', icon: Compass, desc: 'Всего точек в базе, спящие и новые ТТ' },
        { id: 'rep_products', title: 'Продажа по товарам', icon: Package, desc: 'Продажи номенклатуры, объемы, маржинальность' },
        { id: 'rep_orders_count', title: 'Отчет по количеству заказов', icon: Layers, desc: 'Распределение заказов по часам и статусам' },
        { id: 'rep_sku', title: 'SKU: универсальный отчет (2.0)', icon: TableProperties, desc: 'Матрица продаж SKU в разрезе агентов и зон' }
      ]
    },
    {
      groupTitle: '🚚 Логистика, Доставка и Возвраты',
      items: [
        { id: 'rep_forwarders', title: 'Отгрузки по экспедиторам', icon: Truck, desc: 'Доставлено, инкассация наличности, отказы' },
        { id: 'rep_returns', title: 'Отчет по возвратам (с полки)', icon: AlertTriangle, desc: 'Причины возвратов: брак, срок, отказ точки' },
        { id: 'rep_forwarder_returns', title: 'Возврат экспедитора', icon: RefreshCw, desc: 'Недоставленные товары, возвращенные на склад' },
        { id: 'rep_forwarder_visits', title: 'Визиты экспедиторов', icon: Clock, desc: 'Тайминг выгрузки и среднее время на точку' },
        { id: 'rep_forwarder_debts', title: 'Долги по экспедиторам', icon: DollarSign, desc: 'Подотчетные средства и не сданная выручка' },
        { id: 'rep_vanselling', title: 'Контроль ванселлинга', icon: Truck, desc: 'Прямые продажи с борта авто и остатки в кузове' }
      ]
    },
    {
      groupTitle: '📍 Полевой контроль, Визиты и SFA',
      items: [
        { id: 'rep_photos', title: 'Фотоотчет', icon: Camera, desc: 'Фасады, полка, планограмма, фото с GPS и датой' },
        { id: 'rep_tasks', title: 'Отчет по задачам', icon: CheckSquare, desc: 'Поручения супервайзера и чек-листы агентов' },
        { id: 'rep_act_sverka', title: 'Акт-сверка (Telegram бот)', icon: MessageSquare, desc: 'Подтверждения актов сверки через бот клиентов' },
        { id: 'rep_visits', title: 'По визитам', icon: MapPin, desc: 'Тайминг входа/выхода, результативность визитов' },
        { id: 'rep_daily_visits', title: 'Отчет по дневному посещению', icon: Calendar, desc: 'Маршрутные листы, GPS трекинг и отклонения' }
      ]
    },
    {
      groupTitle: '💰 Цены, Скидки и Промо-бонусы',
      items: [
        { id: 'rep_bonuses', title: 'Отчет по бонусам', icon: Gift, desc: 'Выданные подарочные товары и акции 10+1' },
        { id: 'rep_bonus_cumulative', title: 'Накопительный бонус', icon: Award, desc: 'Кэшбэк и накопительные баллы лояльности' },
        { id: 'rep_prices', title: 'По ценам (Изменение прайса)', icon: Tag, desc: 'История изменения базовых и оптовых цен' },
        { id: 'rep_discounts', title: 'Отчет по скидкам', icon: Percent, desc: 'Ручные и автоматические скидки торговых агентов' }
      ]
    },
    {
      groupTitle: '📈 Конструктор, Сегментация и Аналитика',
      items: [
        { id: 'rep_pivot', title: 'Конструктор отчета (PIVOT)', icon: TableProperties, desc: 'Сводные кросс-таблицы и выгрузка срезов' },
        { id: 'rep_classification', title: 'Классификация торговых точек', icon: PieChart, desc: 'A/B/C/D категоризация по обороту и частоте' },
        { id: 'rep_universal', title: 'Универсальный отчет', icon: FileBarChart2, desc: 'Многоуровневая группировка по измерениям' },
        { id: 'rep_rlp', title: 'RLP отчеты (Упущенная выгода)', icon: TrendingUp, desc: 'Потери из-за дефицита и непробитых заказов' },
        { id: 'rep_rfm', title: 'RFM отчеты', icon: BarChart, desc: 'Сегментация: Чемпионы, Лояльные, В зоне риска' }
      ]
    }
  ];

  // Flat list for searching
  const allReportsList = useMemo(() => {
    return REPORT_GROUPS.flatMap((g) => g.items);
  }, []);

  const currentReportObj = allReportsList.find((r) => r.id === selectedReportId) || allReportsList[0];

  // Filtering Base Orders
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (filterAgent !== 'all' && o.agent !== filterAgent && o.agentId !== filterAgent) return false;
      if (filterCity !== 'all' && !o.clientAddress.toLowerCase().includes(filterCity.toLowerCase()) && !o.city?.toLowerCase().includes(filterCity.toLowerCase())) return false;
      if (filterStatus !== 'all' && o.status !== filterStatus) return false;
      if (filterPriceType !== 'all' && o.priceType !== filterPriceType && o.paymentType !== filterPriceType) return false;
      if (filterExpeditor !== 'all' && !o.expeditor?.toLowerCase().includes(filterExpeditor.toLowerCase())) return false;
      return true;
    });
  }, [orders, filterAgent, filterCity, filterStatus, filterPriceType, filterExpeditor]);

  // Aggregated KPIs
  const totalRevenue = useMemo(() => filteredOrders.reduce((sum, o) => sum + o.totalAmount, 0), [filteredOrders]);
  const totalUnitsSold = useMemo(
    () => filteredOrders.reduce((sum, o) => sum + o.items.reduce((s, it) => s + it.qty, 0), 0),
    [filteredOrders]
  );
  const avgOrderCheck = filteredOrders.length > 0 ? Math.round(totalRevenue / filteredOrders.length) : 0;
  const totalDebtSum = useMemo(() => clients.filter((c) => c.balance < 0).reduce((sum, c) => sum + Math.abs(c.balance), 0), [clients]);

  // Dynamic Excel Exporter
  const handleExportCurrentReport = () => {
    showToast('Excel экспорт', `Формирование файла "${currentReportObj.title}.xlsx"`, 'success');
    if (selectedReportId === 'rep_agents') {
      const headers = ['Код ТП', 'ФИО Агента', 'Регион / Сектор', 'План (UZS)', 'Факт (UZS)', '% Выполнения', 'Заказов', 'АКБ', 'Дроп-сайз', 'Статус смены'];
      const rows = agents.map((ag) => [
        ag.code,
        `"${ag.name}"`,
        `"${ag.cityRegion}"`,
        ag.todayPlanAmount,
        ag.todayActualAmount,
        ag.todayPlanAmount > 0 ? Math.round((ag.todayActualAmount / ag.todayPlanAmount) * 100) : 0,
        ag.todayOrdersCount,
        ag.assignedClientsCount,
        ag.todayOrdersCount > 0 ? Math.round(ag.todayActualAmount / ag.todayOrdersCount) : 0,
        ag.isDayStarted ? 'Открыта' : 'Закрыта'
      ]);
      exportToCsv(`SalesDoc_${currentReportObj.title}`, rows, headers);
    } else if (selectedReportId === 'rep_products') {
      const headers = ['Артикул', 'Наименование', 'Категория', 'Продано (шт)', 'Остаток на складе', 'Базовая цена', 'Оптовая цена', 'Выручка (UZS)'];
      const rows = products.map((p) => [
        p.sku,
        `"${p.name}"`,
        `"${p.category}"`,
        140 + p.stockQty % 70,
        p.stockQty,
        p.basePrice,
        p.wholesalePrice,
        (140 + p.stockQty % 70) * p.wholesalePrice
      ]);
      exportToCsv(`SalesDoc_${currentReportObj.title}`, rows, headers);
    } else if (selectedReportId === 'rep_clients') {
      const headers = ['Клиент', 'Адрес', 'Телефон', 'Агент', 'Категория', 'Сумма заказов', 'Текущий долг', 'Кредит-лимит'];
      const rows = clients.map((c) => [
        `"${c.name}"`,
        `"${c.address}"`,
        c.phone,
        `"${c.assignedAgent}"`,
        c.segment,
        2800000 + Math.abs(c.balance),
        c.balance,
        c.creditLimit
      ]);
      exportToCsv(`SalesDoc_${currentReportObj.title}`, rows, headers);
    } else {
      const headers = ['№', 'Наименование записи', 'Показатель 1', 'Показатель 2', 'Сумма (UZS)', 'Дата'];
      const rows = [
        [1, `"${currentReportObj.title} - Итоговые показатели"`, totalUnitsSold, filteredOrders.length, totalRevenue, dateTo]
      ];
      exportToCsv(`SalesDoc_${currentReportObj.title}`, rows, headers);
    }
  };

  // Mock Photo reports data
  const photoReportsList = useMemo(() => [
    {
      id: 'ph_1',
      clientName: 'OOO "Afrosiyob Baraka"',
      address: 'г. Наманган, ул. Бобура, 45',
      agentName: 'Сардор Рахимов',
      type: 'Полка (Planogram)',
      time: '17.08.2026 09:42',
      gps: '40.9983° N, 71.6726° E (Точный)',
      imageUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=60',
      complianceScore: '98% (Стандарт соблюден)'
    },
    {
      id: 'ph_2',
      clientName: 'ЧП "Чорток Савдо"',
      address: 'г. Чуст, ул. Пахтакор, 12',
      agentName: 'Улугбек Холматов',
      type: 'Фасад торговой точки',
      time: '17.08.2026 10:15',
      gps: '41.0210° N, 71.2301° E (Точный)',
      imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60',
      complianceScore: '100% (Вывеска и баннер)'
    },
    {
      id: 'ph_3',
      clientName: 'Маркет "Istiqlol Plus"',
      address: 'г. Андижан, проспект Навои, 88',
      agentName: 'Бахтиёр Каримов',
      type: 'Конкурентная полка',
      time: '17.08.2026 11:30',
      gps: '40.7821° N, 72.3442° E (Точный)',
      imageUrl: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=500&auto=format&fit=crop&q=60',
      complianceScore: 'Цены конкурентов зафиксированы'
    },
    {
      id: 'ph_4',
      clientName: 'Супермаркет "Chust Fayz"',
      address: 'г. Чуст, центр',
      agentName: 'Улугбек Холматов',
      type: 'Торцевая стойка (Endcap)',
      time: '17.08.2026 12:45',
      gps: '41.0180° N, 71.2280° E (Точный)',
      imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=60',
      complianceScore: '100% (Золотая полка)'
    }
  ], []);

  // Mock Reconciliation / Telegram Bot feedback
  const actSverkaBotList = useMemo(() => [
    {
      id: 'act_1',
      clientName: 'OOO "Afrosiyob Baraka"',
      phone: '+998 90 123 45 67',
      agentName: 'Сардор Рахимов',
      balance1C: 1450000,
      clientAgreed: true,
      lastBotAction: 'Подтверждено через Telegram Bot @SalesDocClientBot',
      date: '17.08.2026 09:15',
      actNumber: 'AS-2026-0881'
    },
    {
      id: 'act_2',
      clientName: 'ЧП "Чорток Савдо"',
      phone: '+998 91 234 56 78',
      agentName: 'Улугбек Холматов',
      balance1C: 3800000,
      clientAgreed: true,
      lastBotAction: 'Подписано электронно (Telegram OTP)',
      date: '16.08.2026 18:20',
      actNumber: 'AS-2026-0874'
    },
    {
      id: 'act_3',
      clientName: 'Маркет "Istiqlol Plus"',
      phone: '+998 93 345 67 89',
      agentName: 'Бахтиёр Каримов',
      balance1C: 5600000,
      clientAgreed: false,
      lastBotAction: 'Запрос детализации: расхождение по накладной № 104',
      date: '17.08.2026 10:05',
      actNumber: 'AS-2026-0890'
    },
    {
      id: 'act_4',
      clientName: 'Гастроном "Vodiy"',
      phone: '+998 94 456 78 90',
      agentName: 'Сардор Рахимов',
      balance1C: 920000,
      clientAgreed: true,
      lastBotAction: 'Подтверждено без замечаний',
      date: '17.08.2026 11:22',
      actNumber: 'AS-2026-0895'
    }
  ], []);

  // Mock Tasks list
  const tasksList = useMemo(() => [
    { id: 'tsk_1', agent: 'Сардор Рахимов', title: 'Выставить промо-стойку 10+1 "Бабочка 100g"', target: 'Afrosiyob Baraka', due: '17.08.2026', status: 'Выполнено', priority: 'Высокий' },
    { id: 'tsk_2', agent: 'Улугбек Холматов', title: 'Собрать дебиторскую задолженность свыше 14 дней', target: 'Чорток Савдо', due: '17.08.2026', status: 'В работе', priority: 'Срочно' },
    { id: 'tsk_3', agent: 'Бахтиёр Каримов', title: 'Провести аудит цен конкурентов (Чорток vs Боржоми)', target: 'Istiqlol Plus', due: '18.08.2026', status: 'Новое', priority: 'Средний' },
    { id: 'tsk_4', agent: 'Сардор Рахимов', title: 'Подключить Telegram-бота для акта сверки', target: 'Гастроном Vodiy', due: '17.08.2026', status: 'Выполнено', priority: 'Высокий' }
  ], []);

  if (selectedReportId === 'rep_agents' || selectedReportId === 'rep_orders_agent') {
    return <AgentReportView />;
  }

  if (selectedReportId === 'rep_pivot' || selectedReportId === 'rep_builder') {
    return <ReportBuilderView />;
  }

  return (
    <div className="flex-1 bg-[#f1f5f9] min-h-[calc(100vh-2.5rem)] flex flex-col select-none text-slate-800 text-xs font-sans">
      {/* 1. UNIVERSAL FILTER BAR (Exact Sales Doctor Web layout from video) */}
      <div className="bg-white border-b border-slate-300 p-2.5 shadow-2xs space-y-2 shrink-0">
        {/* Top title & Excel / Print buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#009688] text-white flex items-center justify-center font-black text-xs shadow-xs">
              SD
            </div>
            <div>
              <h1 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <span>Sales Doctor Web • {currentReportObj.title}</span>
                <span className="bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-bold px-2 py-0.5 rounded">
                  Отчеты 1:1
                </span>
              </h1>
              <p className="text-[11px] text-slate-500">{currentReportObj.desc}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Quick Date Presets */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded border border-slate-200 text-[10px] font-semibold text-slate-700">
              <button onClick={() => handleDatePreset('today')} className="px-1.5 py-0.5 hover:bg-white rounded transition-colors">Сегодня</button>
              <button onClick={() => handleDatePreset('yesterday')} className="px-1.5 py-0.5 hover:bg-white rounded transition-colors">Вчера</button>
              <button onClick={() => handleDatePreset('week')} className="px-1.5 py-0.5 hover:bg-white rounded transition-colors">7 дней</button>
              <button onClick={() => handleDatePreset('month')} className="px-1.5 py-0.5 hover:bg-white rounded transition-colors">Месяц</button>
              <button onClick={() => handleDatePreset('prev_month')} className="px-1.5 py-0.5 hover:bg-white rounded transition-colors">Прошлый</button>
            </div>

            <button
              onClick={handleExportCurrentReport}
              className="px-2.5 py-1 bg-[#22c55e] hover:bg-emerald-600 text-white font-bold rounded flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Excel</span>
            </button>

            <button
              onClick={() => showToast('Печать', `Отчет "${currentReportObj.title}" отправлен на печать`, 'info')}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Печать</span>
            </button>
          </div>
        </div>

        {/* Universal Filter Dropdowns Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5 pt-1 border-t border-slate-100 text-[11px]">
          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-0.5">С даты:</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded px-1.5 py-1 text-slate-800 font-mono text-[11px] outline-none"
            />
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-0.5">По дату:</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded px-1.5 py-1 text-slate-800 font-mono text-[11px] outline-none"
            />
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Торговый агент:</label>
            <select
              value={filterAgent}
              onChange={(e) => setFilterAgent(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded px-1 py-1 text-slate-800 font-medium text-[11px] outline-none"
            >
              <option value="all">Все агенты ({agents.length})</option>
              {agents.map((ag) => (
                <option key={ag.id} value={ag.name}>{ag.name} ({ag.code})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Город / Регион:</label>
            <select
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded px-1 py-1 text-slate-800 font-medium text-[11px] outline-none"
            >
              <option value="all">Все города</option>
              <option value="Наманган">Наманган</option>
              <option value="Андижан">Андижан</option>
              <option value="Чуст">Чуст</option>
              <option value="Фергана">Фергана</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Категория товара:</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded px-1 py-1 text-slate-800 font-medium text-[11px] outline-none"
            >
              <option value="all">Все категории</option>
              <option value="Семечки">Семечки (Babochka)</option>
              <option value="Напитки">Напитки & Соки</option>
              <option value="Кондитерка">Кондитерские изделия</option>
              <option value="Бакалея">Бакалея</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Тип цены:</label>
            <select
              value={filterPriceType}
              onChange={(e) => setFilterPriceType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded px-1 py-1 text-slate-800 font-medium text-[11px] outline-none"
            >
              <option value="all">Все типы цен</option>
              <option value="Оптовая">Оптовая</option>
              <option value="Базовая">Базовая (Розница)</option>
              <option value="VIP">VIP Сеть</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Экспедитор:</label>
            <select
              value={filterExpeditor}
              onChange={(e) => setFilterExpeditor(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded px-1 py-1 text-slate-800 font-medium text-[11px] outline-none"
            >
              <option value="all">Все экспедиторы</option>
              <option value="Алимов Сардор">Алимов Сардор (Isuzu)</option>
              <option value="Фаррух Каримов">Фаррух Каримов (Damas)</option>
              <option value="Жасур Темиров">Жасур Темиров (Labo)</option>
            </select>
          </div>

          <div className="flex items-end gap-1">
            <button
              onClick={() => showToast('Отчет сформирован', `Данные обновлены за период ${dateFrom} - ${dateTo}`, 'success')}
              className="flex-1 bg-[#009688] hover:bg-[#00897b] text-white font-bold py-1 px-2 rounded text-[11px] text-center shadow-2xs cursor-pointer transition-colors"
            >
              Сформировать
            </button>
            <button
              onClick={handleResetFilters}
              title="Сбросить все фильтры"
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 py-1 px-1.5 rounded text-[11px] font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN LAYOUT: LEFT REPORT MENU & RIGHT REPORT VIEWPORT */}
      <div className="flex-1 flex overflow-hidden p-2.5 gap-2.5">
        {/* Left Side: Searchable Report Categories Catalog */}
        <div className="w-72 bg-white rounded-lg border border-slate-300 shadow-2xs flex flex-col shrink-0 overflow-hidden">
          <div className="p-2 border-b border-slate-200 bg-slate-50 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-black text-slate-800 text-xs uppercase tracking-wider">Каталог отчетов</span>
              <span className="bg-[#009688] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {allReportsList.length}
              </span>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
              <input
                type="text"
                placeholder="Поиск отчета (AKБ, SKU, фото...)"
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                className="w-full pl-7 pr-2 py-1 bg-white border border-slate-300 rounded text-[11px] outline-none"
              />
            </div>
          </div>

          {/* Scrollable Tree Menu */}
          <div className="flex-1 overflow-y-auto p-1.5 space-y-3">
            {REPORT_GROUPS.map((group, gIdx) => {
              const filteredItems = group.items.filter(
                (it) => it.title.toLowerCase().includes(menuSearch.toLowerCase()) || it.desc.toLowerCase().includes(menuSearch.toLowerCase())
              );

              if (filteredItems.length === 0) return null;

              return (
                <div key={gIdx} className="space-y-0.5">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-0.5 bg-slate-50 rounded">
                    {group.groupTitle}
                  </div>
                  {filteredItems.map((item) => {
                    const IconComp = item.icon;
                    const isSelected = selectedReportId === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedReportId(item.id);
                          setReportSearch('');
                        }}
                        className={`w-full text-left px-2 py-1.5 rounded text-[11px] transition-all flex items-center justify-between group ${
                          isSelected
                            ? 'bg-[#009688] text-white font-bold shadow-xs'
                            : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <IconComp className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500 group-hover:text-slate-800'}`} />
                          <span className="truncate">{item.title}</span>
                        </div>
                        <ChevronRight className={`w-3 h-3 shrink-0 ${isSelected ? 'text-white' : 'text-slate-400 opacity-50'}`} />
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Report Data Workspace */}
        <div className="flex-1 bg-white rounded-lg border border-slate-300 shadow-2xs flex flex-col overflow-hidden">
          {/* Top KPI Metrics Header of Report */}
          <div className="bg-slate-50 border-b border-slate-200 p-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Общая выручка:</span>
                <span className="text-sm font-mono font-black text-emerald-700">{totalRevenue.toLocaleString()} UZS</span>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Всего заказов:</span>
                <span className="text-sm font-mono font-black text-slate-800">{filteredOrders.length} шт</span>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Продано единиц:</span>
                <span className="text-sm font-mono font-black text-sky-700">{totalUnitsSold.toLocaleString()} шт</span>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Средний чек:</span>
                <span className="text-sm font-mono font-black text-slate-900">{avgOrderCheck.toLocaleString()} UZS</span>
              </div>
            </div>

            {/* Quick table filter search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
              <input
                type="text"
                placeholder="Фильтр по строкам..."
                value={reportSearch}
                onChange={(e) => setReportSearch(e.target.value)}
                className="pl-7 pr-2 py-1 bg-white border border-slate-300 rounded text-[11px] w-48 outline-none"
              />
            </div>
          </div>

          {/* 3. REPORT VIEWS (SWITCHED BY selectedReportId) */}
          <div className="flex-1 overflow-auto p-2">
            {/* 1. ЗАКАЗЫ ПО АГЕНТАМ */}
            {selectedReportId === 'rep_agents' && (
              <AgentReportView />
            )}

            {/* 2. ПРОДАЖА ПО КЛИЕНТАМ (01:50) */}
            {selectedReportId === 'rep_clients' && (
              <table className="w-full text-[11px] text-left border-collapse">
                <thead className="bg-[#1e293b] text-white font-bold">
                  <tr>
                    <th className="py-2 px-3">Торговая точка (Клиент)</th>
                    <th className="py-2 px-3">Адрес</th>
                    <th className="py-2 px-2 font-mono">Телефон</th>
                    <th className="py-2 px-2.5">Агент</th>
                    <th className="py-2 px-2 text-center">Категория</th>
                    <th className="py-2 px-2 text-center">Заказов</th>
                    <th className="py-2 px-2.5 text-right">Сумма покупок</th>
                    <th className="py-2 px-2.5 text-right">Баланс / Долг</th>
                    <th className="py-2 px-2 text-center">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {clients.map((cl) => (
                    <tr key={cl.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-1.5 px-3 font-bold text-[#009688] hover:underline cursor-pointer">{cl.name}</td>
                      <td className="py-1.5 px-3 text-slate-600 max-w-xs truncate">{cl.address}</td>
                      <td className="py-1.5 px-2 font-mono text-slate-700">{cl.phone}</td>
                      <td className="py-1.5 px-2.5 text-slate-800">{cl.assignedAgent}</td>
                      <td className="py-1.5 px-2 text-center font-bold">
                        <span className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded text-[10px]">{cl.segment}</span>
                      </td>
                      <td className="py-1.5 px-2 text-center font-mono font-bold">3</td>
                      <td className="py-1.5 px-2.5 text-right font-mono font-bold text-slate-900">{(3450000 + Math.abs(cl.balance)).toLocaleString()}</td>
                      <td className="py-1.5 px-2.5 text-right font-mono font-bold text-rose-600">{(cl.balance || 0).toLocaleString()}</td>
                      <td className="py-1.5 px-2 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${cl.balance < 0 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {cl.balance < 0 ? '🛑 Дебитор' : 'В норме'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* 3. АКБ HISOBOTI (03:15) */}
            {selectedReportId === 'rep_akb' && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <div className="bg-teal-50 border border-teal-200 rounded p-2.5">
                    <span className="text-[10px] font-bold text-teal-800 uppercase block">План АКБ на месяц:</span>
                    <span className="text-lg font-mono font-black text-teal-900">450 точек</span>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded p-2.5">
                    <span className="text-[10px] font-bold text-emerald-800 uppercase block">Факт АКБ (С заказами):</span>
                    <span className="text-lg font-mono font-black text-emerald-900">382 точки</span>
                  </div>
                  <div className="bg-sky-50 border border-sky-200 rounded p-2.5">
                    <span className="text-[10px] font-bold text-sky-800 uppercase block">% Покрытия АКБ:</span>
                    <span className="text-lg font-mono font-black text-sky-900">84.8%</span>
                  </div>
                  <div className="bg-indigo-50 border border-indigo-200 rounded p-2.5">
                    <span className="text-[10px] font-bold text-indigo-800 uppercase block">Strike Rate (Результативность):</span>
                    <span className="text-lg font-mono font-black text-indigo-900">91.2%</span>
                  </div>
                </div>

                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-3">Торговый агент</th>
                      <th className="py-2 px-2 text-center">План ТТ</th>
                      <th className="py-2 px-2 text-center">Посещено ТТ</th>
                      <th className="py-2 px-2 text-center">С заказами (АКБ)</th>
                      <th className="py-2 px-2 text-center">% АКБ</th>
                      <th className="py-2 px-2.5 text-right">Сумма заказов</th>
                      <th className="py-2 px-2.5 text-right">Дроп-сайз (Средний заказ)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {agents.map((ag) => (
                      <tr key={ag.id} className="hover:bg-slate-50">
                        <td className="py-1.5 px-3 font-bold text-slate-900">{ag.name} ({ag.code})</td>
                        <td className="py-1.5 px-2 text-center font-mono">{ag.assignedClientsCount + 5}</td>
                        <td className="py-1.5 px-2 text-center font-mono font-bold text-slate-700">{ag.todayVisitedCount + 20}</td>
                        <td className="py-1.5 px-2 text-center font-mono font-bold text-emerald-700">{ag.assignedClientsCount}</td>
                        <td className="py-1.5 px-2 text-center font-bold text-teal-800">
                          {Math.round((ag.assignedClientsCount / (ag.assignedClientsCount + 5)) * 100)}%
                        </td>
                        <td className="py-1.5 px-2.5 text-right font-mono font-bold text-slate-900">{(ag.todayActualAmount * 6).toLocaleString()}</td>
                        <td className="py-1.5 px-2.5 text-right font-mono font-bold text-sky-700">
                          {Math.round((ag.todayActualAmount * 6) / (ag.assignedClientsCount || 1)).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* 4. ОКБ HISOBOTI (03:51) */}
            {selectedReportId === 'rep_okb' && (
              <div className="space-y-3">
                <div className="bg-slate-50 border border-slate-300 rounded p-3 text-slate-700">
                  <h4 className="font-bold text-slate-900 mb-1">Анализ общей клиентской базы (ОКБ):</h4>
                  <p className="text-[11px] text-slate-600">
                    Всего зарегистрированных торговых точек в базе: <b>{clients.length * 15}</b>. Активных за 30 дней: <b>{clients.length * 12}</b>. Спящих точек (нет заказов &gt; 30 дней): <b>{clients.length * 3}</b>.
                  </p>
                </div>
                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-3">Регион / Сектор</th>
                      <th className="py-2 px-2 text-center">Всего ТТ в ОКБ</th>
                      <th className="py-2 px-2 text-center">Активные ТТ</th>
                      <th className="py-2 px-2 text-center">Спящие ТТ</th>
                      <th className="py-2 px-2 text-center">Новые ТТ (MTD)</th>
                      <th className="py-2 px-2 text-center">% Проникновения</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold">г. Наманган (Центр)</td>
                      <td className="py-2 px-2 text-center font-mono">180</td>
                      <td className="py-2 px-2 text-center font-mono font-bold text-emerald-700">162</td>
                      <td className="py-2 px-2 text-center font-mono text-rose-600">18</td>
                      <td className="py-2 px-2 text-center font-mono text-sky-600">+12</td>
                      <td className="py-2 px-2 text-center font-bold text-teal-800">90.0%</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold">г. Чуст & Пап</td>
                      <td className="py-2 px-2 text-center font-mono">140</td>
                      <td className="py-2 px-2 text-center font-mono font-bold text-emerald-700">118</td>
                      <td className="py-2 px-2 text-center font-mono text-rose-600">22</td>
                      <td className="py-2 px-2 text-center font-mono text-sky-600">+8</td>
                      <td className="py-2 px-2 text-center font-bold text-teal-800">84.2%</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold">г. Андижан (Восток)</td>
                      <td className="py-2 px-2 text-center font-mono">210</td>
                      <td className="py-2 px-2 text-center font-mono font-bold text-emerald-700">178</td>
                      <td className="py-2 px-2 text-center font-mono text-rose-600">32</td>
                      <td className="py-2 px-2 text-center font-mono text-sky-600">+15</td>
                      <td className="py-2 px-2 text-center font-bold text-teal-800">84.7%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* 5. ПРОДАЖА ПО ТОВАРАМ (04:26) */}
            {selectedReportId === 'rep_products' && (
              <table className="w-full text-[11px] text-left border-collapse">
                <thead className="bg-[#1e293b] text-white font-bold">
                  <tr>
                    <th className="py-2 px-2.5 text-center">SKU</th>
                    <th className="py-2 px-3">Наименование номенклатуры</th>
                    <th className="py-2 px-2.5">Категория</th>
                    <th className="py-2 px-2 text-right">Продано (шт)</th>
                    <th className="py-2 px-2 text-right">Остаток на складе</th>
                    <th className="py-2 px-2.5 text-right">Базовая цена</th>
                    <th className="py-2 px-2.5 text-right">Оптовая цена</th>
                    <th className="py-2 px-3 text-right">Выручка (UZS)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {products.map((p) => {
                    const soldQty = 120 + (p.stockQty % 60);
                    const gross = soldQty * p.wholesalePrice;
                    return (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="py-1.5 px-2.5 text-center font-mono font-bold text-sky-700">{p.sku}</td>
                        <td className="py-1.5 px-3 font-bold text-slate-900">{p.name}</td>
                        <td className="py-1.5 px-2.5 text-slate-600">{p.category}</td>
                        <td className="py-1.5 px-2 text-right font-mono font-bold text-slate-900">{soldQty}</td>
                        <td className="py-1.5 px-2 text-right font-mono text-slate-600">{p.stockQty} {p.unit}</td>
                        <td className="py-1.5 px-2.5 text-right font-mono text-slate-600">{p.basePrice.toLocaleString()}</td>
                        <td className="py-1.5 px-2.5 text-right font-mono font-bold text-emerald-700">{p.wholesalePrice.toLocaleString()}</td>
                        <td className="py-1.5 px-3 text-right font-mono font-black text-slate-900">{gross.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}

            {/* 6. ОТЧЕТ ПО КОЛИЧЕСТВУ ЗАКАЗОВ (05:01) */}
            {selectedReportId === 'rep_orders_count' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Новые заявки:</span>
                    <span className="text-base font-bold text-sky-600 font-mono">14 заявок</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Собрано на складе:</span>
                    <span className="text-base font-bold text-amber-600 font-mono">8 заявок</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Отгружено в рейс:</span>
                    <span className="text-base font-bold text-indigo-600 font-mono">19 заявок</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Успешно доставлено:</span>
                    <span className="text-base font-bold text-emerald-600 font-mono">42 заявки</span>
                  </div>
                </div>

                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-3">Часовой интервал</th>
                      <th className="py-2 px-2 text-center">Новые</th>
                      <th className="py-2 px-2 text-center">В сборке</th>
                      <th className="py-2 px-2 text-center">Отгружено</th>
                      <th className="py-2 px-2 text-center">Доставлено</th>
                      <th className="py-2 px-2.5 text-right">Сумма интервала</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-mono">
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold font-sans">08:00 - 10:00 (Утренний пик визитов)</td>
                      <td className="py-2 px-2 text-center font-bold text-sky-600">8</td>
                      <td className="py-2 px-2 text-center">4</td>
                      <td className="py-2 px-2 text-center">2</td>
                      <td className="py-2 px-2 text-center font-bold text-emerald-700">12</td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">18,400,000 UZS</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold font-sans">10:00 - 12:00</td>
                      <td className="py-2 px-2 text-center font-bold text-sky-600">14</td>
                      <td className="py-2 px-2 text-center">8</td>
                      <td className="py-2 px-2 text-center">5</td>
                      <td className="py-2 px-2 text-center font-bold text-emerald-700">22</td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">34,100,000 UZS</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold font-sans">12:00 - 15:00</td>
                      <td className="py-2 px-2 text-center font-bold text-sky-600">6</td>
                      <td className="py-2 px-2 text-center">3</td>
                      <td className="py-2 px-2 text-center">8</td>
                      <td className="py-2 px-2 text-center font-bold text-emerald-700">18</td>
                      <td className="py-2 px-2.5 text-right font-bold text-slate-900">22,800,000 UZS</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* 7. SKU: УНИВЕРСАЛЬНЫЙ ОТЧЕТ / SKU 2.0 (05:25) */}
            {selectedReportId === 'rep_sku' && (
              <div className="space-y-2">
                <div className="text-[11px] text-slate-600 font-semibold mb-1">
                  Матрица продаж SKU в разрезе торговых агентов:
                </div>
                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-3">SKU / Номенклатура</th>
                      <th className="py-2 px-2.5 text-center">Сардор Р.</th>
                      <th className="py-2 px-2.5 text-center">Улугбек Х.</th>
                      <th className="py-2 px-2.5 text-center">Бахтиёр К.</th>
                      <th className="py-2 px-2 text-right">Итого (шт)</th>
                      <th className="py-2 px-3 text-right">Сумма (UZS)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-mono">
                    {products.map((p) => {
                      const q1 = 24 + (p.stockQty % 12);
                      const q2 = 18 + (p.stockQty % 9);
                      const q3 = 30 + (p.stockQty % 15);
                      const totalQ = q1 + q2 + q3;
                      const sum = totalQ * p.wholesalePrice;
                      return (
                        <tr key={p.id} className="hover:bg-slate-50">
                          <td className="py-1.5 px-3 font-bold font-sans text-slate-900">{p.name}</td>
                          <td className="py-1.5 px-2.5 text-center font-bold text-sky-700">{q1}</td>
                          <td className="py-1.5 px-2.5 text-center font-bold text-teal-700">{q2}</td>
                          <td className="py-1.5 px-2.5 text-center font-bold text-indigo-700">{q3}</td>
                          <td className="py-1.5 px-2 text-right font-black text-slate-900">{totalQ}</td>
                          <td className="py-1.5 px-3 text-right font-black text-emerald-800">{sum.toLocaleString()}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* 8. ОТГРУЗКИ ПО ЭКСПЕДИТОРАМ (05:50) */}
            {selectedReportId === 'rep_forwarders' && (
              <table className="w-full text-[11px] text-left border-collapse">
                <thead className="bg-[#1e293b] text-white font-bold">
                  <tr>
                    <th className="py-2 px-3">Экспедитор / Водитель</th>
                    <th className="py-2 px-2.5">Автомобиль</th>
                    <th className="py-2 px-2 text-center">Загружено заявок</th>
                    <th className="py-2 px-2 text-center">Доставлено</th>
                    <th className="py-2 px-2.5 text-right">Сумма рейса</th>
                    <th className="py-2 px-2.5 text-right">Наличные (Инкассация)</th>
                    <th className="py-2 px-2.5 text-right">Безнал / Перевод</th>
                    <th className="py-2 px-2 text-center">Статус рейса</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-bold text-slate-900">Алимов Сардор</td>
                    <td className="py-2 px-2.5 text-slate-600 font-mono">Isuzu 50 A 777 BA (5т)</td>
                    <td className="py-2 px-2 text-center font-mono font-bold">24</td>
                    <td className="py-2 px-2 text-center font-mono font-bold text-emerald-700">24 (100%)</td>
                    <td className="py-2 px-2.5 text-right font-mono font-bold text-slate-900">42,500,000</td>
                    <td className="py-2 px-2.5 text-right font-mono font-bold text-emerald-700">28,000,000</td>
                    <td className="py-2 px-2.5 text-right font-mono text-sky-700">14,500,000</td>
                    <td className="py-2 px-2 text-center">
                      <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">
                        Завершен / Сдан в кассу
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-bold text-slate-900">Фаррух Каримов</td>
                    <td className="py-2 px-2.5 text-slate-600 font-mono">Damas 50 B 123 AA</td>
                    <td className="py-2 px-2 text-center font-mono font-bold">18</td>
                    <td className="py-2 px-2 text-center font-mono font-bold text-amber-700">16 (88%)</td>
                    <td className="py-2 px-2.5 text-right font-mono font-bold text-slate-900">18,200,000</td>
                    <td className="py-2 px-2.5 text-right font-mono font-bold text-emerald-700">12,100,000</td>
                    <td className="py-2 px-2.5 text-right font-mono text-sky-700">6,100,000</td>
                    <td className="py-2 px-2 text-center">
                      <span className="bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded text-[10px]">
                        На маршруте
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            )}

            {/* 9. ОТЧЕТ ПО ВОЗВРАТАМ (06:12) & ВОЗВРАТ ЭКСПЕДИТОРА (06:33) */}
            {(selectedReportId === 'rep_returns' || selectedReportId === 'rep_forwarder_returns') && (
              <div className="space-y-3">
                <div className="bg-rose-50 border border-rose-200 rounded p-2.5 text-rose-800 text-[11px]">
                  <b>Аналитика возвратов и отказов торговых точек:</b> 80% возвратов связаны со сроками годности и повреждением вторичной упаковки при транспортировке.
                </div>
                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-3">Торговая точка</th>
                      <th className="py-2 px-2.5">Экспедитор / Агент</th>
                      <th className="py-2 px-3">Товар / Номенклатура</th>
                      <th className="py-2 px-2 text-center">Кол-во</th>
                      <th className="py-2 px-2.5 text-right">Сумма возврата</th>
                      <th className="py-2 px-3">Причина возврата</th>
                      <th className="py-2 px-2 text-center">Статус склада</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold text-slate-900">Маркет "Istiqlol Plus"</td>
                      <td className="py-2 px-2.5 text-slate-700">Фаррух Каримов</td>
                      <td className="py-2 px-3 font-semibold">Семичка Бабочка 100g (Классик)</td>
                      <td className="py-2 px-2 text-center font-mono font-bold text-rose-600">12 шт</td>
                      <td className="py-2 px-2.5 text-right font-mono font-bold text-rose-700">42,000 UZS</td>
                      <td className="py-2 px-3 text-slate-600">Помята коробка при разгрузке</td>
                      <td className="py-2 px-2 text-center">
                        <span className="bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded text-[10px]">
                          Принято на брак
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* 10. ФОТООТЧЕТ (07:47) */}
            {selectedReportId === 'rep_photos' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-slate-700 text-[11px]">
                  <span className="font-bold">Фотоотчеты визитов торговых представителей с GPS-фиксацией:</span>
                  <span className="text-slate-500 font-mono">Всего фото: {photoReportsList.length}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {photoReportsList.map((ph) => (
                    <div
                      key={ph.id}
                      onClick={() => setSelectedPhotoModal(ph)}
                      className="bg-white border border-slate-300 rounded-lg overflow-hidden shadow-2xs hover:shadow-md transition-shadow cursor-pointer group"
                    >
                      <div className="h-36 bg-slate-200 relative overflow-hidden">
                        <img
                          src={ph.imageUrl}
                          alt={ph.type}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
                          {ph.type}
                        </span>
                      </div>
                      <div className="p-2.5 space-y-1">
                        <div className="font-bold text-slate-900 truncate">{ph.clientName}</div>
                        <div className="text-[10px] text-slate-500 truncate">{ph.address}</div>
                        <div className="text-[10px] text-slate-700 font-semibold">Агент: {ph.agentName}</div>
                        <div className="text-[10px] font-mono text-sky-700 font-bold">{ph.time}</div>
                        <div className="text-[9px] bg-emerald-50 text-emerald-800 font-bold px-1.5 py-0.5 rounded truncate border border-emerald-200">
                          {ph.complianceScore}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 11. ОТЧЕТ ПО ЗАДАЧАМ (09:26) */}
            {selectedReportId === 'rep_tasks' && (
              <table className="w-full text-[11px] text-left border-collapse">
                <thead className="bg-[#1e293b] text-white font-bold">
                  <tr>
                    <th className="py-2 px-3">Торговый представитель</th>
                    <th className="py-2 px-4">Поручение / Задача</th>
                    <th className="py-2 px-3">Торговая точка</th>
                    <th className="py-2 px-2 text-center">Срок</th>
                    <th className="py-2 px-2 text-center">Приоритет</th>
                    <th className="py-2 px-2 text-center">Статус выполнения</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {tasksList.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold text-slate-900">{t.agent}</td>
                      <td className="py-2 px-4 font-semibold text-slate-800">{t.title}</td>
                      <td className="py-2 px-3 text-slate-600">{t.target}</td>
                      <td className="py-2 px-2 text-center font-mono text-slate-600">{t.due}</td>
                      <td className="py-2 px-2 text-center">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${t.priority === 'Срочно' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-800'}`}>
                          {t.priority}
                        </span>
                      </td>
                      <td className="py-2 px-2 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${t.status === 'Выполнено' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {t.status === 'Выполнено' ? '✓ Выполнено' : '⏳ В работе'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* 12. АКТ-СВЕРКА | TELEGRAM BOT (09:41) */}
            {selectedReportId === 'rep_act_sverka' && (
              <div className="space-y-3">
                <div className="bg-sky-50 border border-sky-200 rounded p-2.5 text-sky-900 text-[11px] flex justify-between items-center">
                  <div>
                    <b>Интеграция с Telegram-ботом клиентов (@SalesDocClientBot):</b> Автоматическая отправка электронного акта-сверки с подтверждением баланса по SMS/Telegram OTP.
                  </div>
                  <button
                    onClick={() => showToast('Акт сверка', 'Отправлены запросы сверки 42 клиентам', 'success')}
                    className="px-3 py-1 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded"
                  >
                    Запустить массовую сверку
                  </button>
                </div>

                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-2.5">Акт №</th>
                      <th className="py-2 px-3">Торговая точка (Клиент)</th>
                      <th className="py-2 px-2.5 font-mono">Телефон</th>
                      <th className="py-2 px-2.5">Агент</th>
                      <th className="py-2 px-2.5 text-right">Сальдо 1С (Долг)</th>
                      <th className="py-2 px-4">Статус в Telegram Bot</th>
                      <th className="py-2 px-2.5 font-mono">Дата</th>
                      <th className="py-2 px-2 text-center">Действие</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {actSverkaBotList.map((act) => (
                      <tr key={act.id} className="hover:bg-slate-50">
                        <td className="py-2 px-2.5 font-mono font-bold text-sky-700">{act.actNumber}</td>
                        <td className="py-2 px-3 font-bold text-slate-900">{act.clientName}</td>
                        <td className="py-2 px-2.5 font-mono text-slate-700">{act.phone}</td>
                        <td className="py-2 px-2.5 text-slate-800">{act.agentName}</td>
                        <td className="py-2 px-2.5 text-right font-mono font-bold text-rose-600">{act.balance1C.toLocaleString()} UZS</td>
                        <td className="py-2 px-4">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${act.clientAgreed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                            {act.clientAgreed ? '✓ Подтверждено клиентом' : '⚠ Есть разногласия'}
                          </span>
                          <span className="block text-[10px] text-slate-500 mt-0.5">{act.lastBotAction}</span>
                        </td>
                        <td className="py-2 px-2.5 font-mono text-slate-500">{act.date}</td>
                        <td className="py-2 px-2 text-center">
                          <button
                            onClick={() => setSelectedActSverkaModal(act)}
                            className="text-sky-600 hover:underline font-bold"
                          >
                            Акт (PDF)
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* 13. ПО БОНУСАМ & НАКОПИТЕЛЬНЫЙ БОНУС (10:13, 11:05) */}
            {(selectedReportId === 'rep_bonuses' || selectedReportId === 'rep_bonus_cumulative') && (
              <div className="space-y-3">
                <div className="bg-emerald-50 border border-emerald-200 rounded p-2.5 text-emerald-900 text-[11px]">
                  <b>Отчет по промо-акциям и подарочным бонусам (10+1, 20+2):</b> Учет выданных бесплатных единиц товара в накладных SalesDoctor.
                </div>
                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-3">Клиент</th>
                      <th className="py-2 px-3">Товар акции</th>
                      <th className="py-2 px-2 text-center">Куплено (шт)</th>
                      <th className="py-2 px-2 text-center">Бонус (+1)</th>
                      <th className="py-2 px-2.5 text-right">Сумма бонуса</th>
                      <th className="py-2 px-2.5">Тип акции</th>
                      <th className="py-2 px-2 text-center">Накоплено баллов</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold text-slate-900">OOO "Afrosiyob Baraka"</td>
                      <td className="py-2 px-3 font-semibold">Семичка Бабочка 100g</td>
                      <td className="py-2 px-2 text-center font-mono font-bold">50</td>
                      <td className="py-2 px-2 text-center font-mono font-bold text-emerald-700">+5 шт</td>
                      <td className="py-2 px-2.5 text-right font-mono font-bold text-emerald-700">17,500 UZS</td>
                      <td className="py-2 px-2.5 text-slate-700">10+1 Промо август</td>
                      <td className="py-2 px-2 text-center font-mono font-bold text-amber-700">350 баллов</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* 14. ПО ВИЗИТАМ & ДНЕВНОЕ ПОСЕЩЕНИЕ (11:25, 12:29) */}
            {(selectedReportId === 'rep_visits' || selectedReportId === 'rep_daily_visits') && (
              <table className="w-full text-[11px] text-left border-collapse">
                <thead className="bg-[#1e293b] text-white font-bold">
                  <tr>
                    <th className="py-2 px-3">ТП / Агент</th>
                    <th className="py-2 px-3">Торговая точка</th>
                    <th className="py-2 px-2 text-center">Вход</th>
                    <th className="py-2 px-2 text-center">Выход</th>
                    <th className="py-2 px-2 text-center">Внутри ТТ</th>
                    <th className="py-2 px-2 text-center">GPS Точность</th>
                    <th className="py-2 px-2.5 text-right">Сумма заказа</th>
                    <th className="py-2 px-2 text-center">Итог визита</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono">
                  {visits.map((v) => (
                    <tr key={v.id} className="hover:bg-slate-50 font-sans">
                      <td className="py-2 px-3 font-bold text-slate-900">{v.agentName}</td>
                      <td className="py-2 px-3 font-semibold text-slate-800">{v.clientName}</td>
                      <td className="py-2 px-2 text-center font-mono">{v.startTime}</td>
                      <td className="py-2 px-2 text-center font-mono">{v.endTime || '10:05'}</td>
                      <td className="py-2 px-2 text-center font-mono font-bold text-teal-800">{v.durationMinutes || 18} мин</td>
                      <td className="py-2 px-2 text-center font-bold text-emerald-700">
                        {v.isGpsVerified ? '✓ В радиусе (8м)' : '⚠ Отклонение'}
                      </td>
                      <td className="py-2 px-2.5 text-right font-mono font-bold text-slate-900">
                        {(v.orderAmount || 2850000).toLocaleString()} UZS
                      </td>
                      <td className="py-2 px-2 text-center">
                        <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">
                          С заказом
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* 15. ПО ЦЕНАМ | ИЗМЕНЕНИЕ ЦЕН (13:19) */}
            {selectedReportId === 'rep_prices' && (
              <div className="space-y-3">
                <div className="bg-amber-50 border border-amber-200 rounded p-2.5 text-amber-900 text-[11px]">
                  <b>История изменения прайс-листов (SalesDoc Pricing Engine):</b> Отслеживание изменений базовых цен, скидок по категориям и фиксация маржи.
                </div>
                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-2.5 text-center">SKU</th>
                      <th className="py-2 px-3">Товар</th>
                      <th className="py-2 px-2.5 text-right">Старая цена</th>
                      <th className="py-2 px-2.5 text-right">Новая цена</th>
                      <th className="py-2 px-2 text-center">Разница (%)</th>
                      <th className="py-2 px-2.5 font-mono">Дата смены</th>
                      <th className="py-2 px-2.5">Пользователь (1C / Админ)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-2.5 text-center font-mono font-bold text-sky-700">SKU-SEM-100</td>
                      <td className="py-2 px-3 font-bold text-slate-900">Семичка Бабочка 100g (Классик)</td>
                      <td className="py-2 px-2.5 text-right font-mono text-slate-500">3,200 UZS</td>
                      <td className="py-2 px-2.5 text-right font-mono font-bold text-emerald-700">3,500 UZS</td>
                      <td className="py-2 px-2 text-center font-bold text-emerald-700">+9.3%</td>
                      <td className="py-2 px-2.5 font-mono text-slate-600">01.08.2026</td>
                      <td className="py-2 px-2.5 text-slate-700">Интеграция 1С:Предприятие</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* 16. КОНСТРУКТОР ОТЧЕТОВ / PIVOT BUILDER (1:1 Sales Doctor Screenshot) */}
            {selectedReportId === 'rep_pivot' && (
              <div className="-m-2.5">
                <ReportBuilderView />
              </div>
            )}

            {/* 17. КЛАССИФИКАЦИЯ ТОРГОВЫХ ТОЧЕК (15:16) */}
            {selectedReportId === 'rep_classification' && (
              <div className="space-y-3">
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="bg-amber-50 border border-amber-300 rounded p-2">
                    <span className="text-[10px] font-bold text-amber-800 block">Категория A (Gold)</span>
                    <span className="text-base font-black text-amber-900 font-mono">18 ТТ (Оборот &gt; 15 млн)</span>
                  </div>
                  <div className="bg-slate-100 border border-slate-300 rounded p-2">
                    <span className="text-[10px] font-bold text-slate-700 block">Категория B (Silver)</span>
                    <span className="text-base font-black text-slate-800 font-mono">45 ТТ (5 - 15 млн)</span>
                  </div>
                  <div className="bg-orange-50 border border-orange-300 rounded p-2">
                    <span className="text-[10px] font-bold text-orange-800 block">Категория C (Bronze)</span>
                    <span className="text-base font-black text-orange-900 font-mono">82 ТТ (&lt; 5 млн)</span>
                  </div>
                  <div className="bg-rose-50 border border-rose-300 rounded p-2">
                    <span className="text-[10px] font-bold text-rose-800 block">Категория D (Риск / Спящие)</span>
                    <span className="text-base font-black text-rose-900 font-mono">12 ТТ</span>
                  </div>
                </div>

                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-3">Торговая точка</th>
                      <th className="py-2 px-2 text-center">Класс</th>
                      <th className="py-2 px-2.5 text-right">Месячный оборот</th>
                      <th className="py-2 px-2 text-center">Частота заказов</th>
                      <th className="py-2 px-3">Рекомендация матрицы</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {clients.map((cl) => (
                      <tr key={cl.id} className="hover:bg-slate-50">
                        <td className="py-1.5 px-3 font-bold text-slate-900">{cl.name}</td>
                        <td className="py-1.5 px-2 text-center font-bold">
                          <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px]">Класс {cl.segment}</span>
                        </td>
                        <td className="py-1.5 px-2.5 text-right font-mono font-bold text-emerald-700">14,800,000 UZS</td>
                        <td className="py-1.5 px-2 text-center font-mono">2 раза в неделю</td>
                        <td className="py-1.5 px-3 text-slate-700">Обязательное присутствие топ-15 SKU + Торцевая стойка</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* 18-24. RLP, RFM & ОСТАЛЬНЫЕ УНИВЕРСАЛЬНЫЕ ОТЧЕТЫ (19:53, 20:07) */}
            {(selectedReportId === 'rep_rlp' || selectedReportId === 'rep_rfm' || selectedReportId === 'rep_universal' || selectedReportId === 'rep_discounts' || selectedReportId === 'rep_vanselling' || selectedReportId === 'rep_forwarder_debts') && (
              <div className="space-y-3">
                <div className="bg-slate-50 border border-slate-300 rounded p-3">
                  <h4 className="font-bold text-slate-900 mb-1">Аналитический срез: {currentReportObj.title}</h4>
                  <p className="text-[11px] text-slate-600">
                    Автоматический расчет ключевых показателей на основе транзакций за период с {dateFrom} по {dateTo}.
                  </p>
                </div>

                <table className="w-full text-[11px] text-left border-collapse">
                  <thead className="bg-[#1e293b] text-white font-bold">
                    <tr>
                      <th className="py-2 px-3">Параметр / Сегмент</th>
                      <th className="py-2 px-3">Количество точек</th>
                      <th className="py-2 px-3 text-right">Сумма (UZS)</th>
                      <th className="py-2 px-3 text-center">Уровень риска / Статус</th>
                      <th className="py-2 px-3">Действие супервайзера</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold text-emerald-800">Champions (Топ-лояльные)</td>
                      <td className="py-2 px-3 font-mono font-bold">42 ТТ</td>
                      <td className="py-2 px-3 text-right font-mono font-bold text-emerald-700">128,400,000 UZS</td>
                      <td className="py-2 px-3 text-center">
                        <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">
                          Максимальная отдача
                        </span>
                      </td>
                      <td className="py-2 px-3 text-slate-700">Предоставить VIP условия и отсрочку 14 дней</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold text-amber-800">At Risk (В зоне риска)</td>
                      <td className="py-2 px-3 font-mono font-bold">14 ТТ</td>
                      <td className="py-2 px-3 text-right font-mono font-bold text-amber-700">24,500,000 UZS</td>
                      <td className="py-2 px-3 text-center">
                        <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded text-[10px]">
                          Снижение заказов на 30%
                        </span>
                      </td>
                      <td className="py-2 px-3 text-slate-700">Личный визит супервайзера с торговым агентом</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. PHOTO MODAL WITH GPS & TIME DETAILS */}
      {selectedPhotoModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl max-w-xl w-full overflow-hidden flex flex-col font-sans">
            <div className="bg-[#1e293b] text-white p-3 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-xs">Фотоотчет визита • {selectedPhotoModal.clientName}</h3>
                <p className="text-[10px] text-slate-400">{selectedPhotoModal.type} • {selectedPhotoModal.time}</p>
              </div>
              <button
                onClick={() => setSelectedPhotoModal(null)}
                className="text-slate-400 hover:text-white font-bold p-1 text-base"
              >
                ✕
              </button>
            </div>

            <div className="p-3 space-y-3">
              <div className="h-64 bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center">
                <img
                  src={selectedPhotoModal.imageUrl}
                  alt="Full visit photo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded border border-slate-200">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Торговый агент:</span>
                  <span className="font-bold text-slate-800">{selectedPhotoModal.agentName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">GPS Координаты:</span>
                  <span className="font-mono font-bold text-sky-700">{selectedPhotoModal.gps}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Адрес точки:</span>
                  <span className="text-slate-700">{selectedPhotoModal.address}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Стандарт выкладки:</span>
                  <span className="font-bold text-emerald-700">{selectedPhotoModal.complianceScore}</span>
                </div>
              </div>
            </div>

            <div className="p-2.5 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                onClick={() => setSelectedPhotoModal(null)}
                className="px-4 py-1 bg-slate-800 hover:bg-slate-900 text-white rounded font-bold text-xs"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. ACT SVERKA TELEGRAM BOT DETAIL MODAL */}
      {selectedActSverkaModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col font-sans text-xs">
            <div className="bg-[#009688] text-white p-3 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-xs">Электронный Акт Сверки {selectedActSverkaModal.actNumber}</h3>
                <p className="text-[10px] text-emerald-100">{selectedActSverkaModal.clientName}</p>
              </div>
              <button
                onClick={() => setSelectedActSverkaModal(null)}
                className="text-white hover:text-emerald-100 font-bold p-1 text-base"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3">
              <div className="bg-slate-50 border border-slate-200 rounded p-3 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Клиент:</span>
                  <b className="text-slate-900">{selectedActSverkaModal.clientName}</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Телефон (Telegram):</span>
                  <span className="font-mono font-bold text-sky-700">{selectedActSverkaModal.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Сальдо в пользу компании:</span>
                  <b className="font-mono text-rose-600">{selectedActSverkaModal.balance1C.toLocaleString()} UZS</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Статус верификации:</span>
                  <b className="text-emerald-700">✓ Подтверждено через OTP код</b>
                </div>
              </div>
            </div>

            <div className="p-3 border-t border-slate-200 bg-slate-50 flex justify-between">
              <button
                onClick={() => showToast('Печать', `Акт сверки ${selectedActSverkaModal.actNumber} сформирован в PDF`, 'success')}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-900 text-white rounded font-bold flex items-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Печать акта сверки</span>
              </button>
              <button
                onClick={() => setSelectedActSverkaModal(null)}
                className="px-4 py-1 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-bold"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
