import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Order, OrderStatus } from '../types';
import {
  Plus,
  RotateCcw,
  Calendar,
  Search,
  FileSpreadsheet,
  Settings,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter as FilterIcon,
  CheckCircle2,
  DollarSign,
  Truck,
  Upload,
  Layers,
  MapPin,
  Clock,
  Printer,
  Download,
  AlertTriangle,
  FileText,
  Package,
  BarChart3
} from 'lucide-react';

interface SalesDocOrderRow {
  id: number;
  type: string;
  orderDate: string;
  orderCode: string;
  shipmentDate: string;
  clientName: string;
  clientAddress: string;
  phone: string;
  clientIdCode: string;
  clientCode: string;
  quantity: number;
  volume: number;
  amount: number;
  bonus: number;
  discount: number;
  priceType: string;
  status: string;
  contractNo: string;
  agent: string;
  agentCode: string;
  visitDay: string;
  expeditor: string;
  city: string;
  consignation: string;
  balance: number;
  comment: string;
  inn: string;
  hasLocation: boolean;
  notes: string;
  tradeDirection: string;
}

const SAMPLE_SALESDOC_ORDERS: SalesDocOrderRow[] = [
  {
    id: 43169,
    type: 'Заказ',
    orderDate: '15.08 14:29',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Yem Xona Yoni',
    clientAddress: '1, Qo\'qumboy 1-tor ko\'chasi, Namangan',
    phone: '+998991713424',
    clientIdCode: 'v0_1389',
    clientCode: '-',
    quantity: 1,
    volume: 2.5,
    amount: 87000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП3(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5081 р. Туракургон',
    consignation: 'нет',
    balance: -3306510,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43168,
    type: 'Заказ',
    orderDate: '15.08 13:33',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Rustam market boburxon',
    clientAddress: 'Boburshox ko\'chasi 45',
    phone: '+998990170993',
    clientIdCode: 'q5_429',
    clientCode: '-',
    quantity: 3,
    volume: 5,
    amount: 192000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП3(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5081 р. Туракургон',
    consignation: 'нет',
    balance: -1442800,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43167,
    type: 'Заказ',
    orderDate: '15.08 14:45',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'My Shop',
    clientAddress: 'Chortoq shox ko\'chasi',
    phone: '+998931234567',
    clientIdCode: 'w3_595',
    clientCode: '-',
    quantity: 15,
    volume: 0,
    amount: 600000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП2(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5069 р. Поп',
    consignation: 'нет',
    balance: -12263000,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43166,
    type: 'Заказ',
    orderDate: '15.08 14:41',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Uygur Eldor Oka',
    clientAddress: 'Sang qishlog\'i',
    phone: '+998971112233',
    clientIdCode: 'i3_928',
    clientCode: '-',
    quantity: 14,
    volume: 11.9,
    amount: 378000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП2(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5071 р. Санг Уйгур',
    consignation: 'нет',
    balance: -4038615,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43165,
    type: 'Заказ',
    orderDate: '15.08 14:30',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Uygur Alisher Optom',
    clientAddress: 'Uygur markaz',
    phone: '+998999881233',
    clientIdCode: 'a6_1079',
    clientCode: '-',
    quantity: 8,
    volume: 4.0,
    amount: 192000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП2(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5071 р. Санг Уйгур',
    consignation: 'нет',
    balance: -1764000,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43164,
    type: 'Заказ',
    orderDate: '15.08 14:32',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Uygur Alisher Optom',
    clientAddress: 'Uygur markaz',
    phone: '+998999881233',
    clientIdCode: 'a6_1079',
    clientCode: '-',
    quantity: 2,
    volume: 0,
    amount: 210000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП2(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5071 р. Санг Уйгур',
    consignation: 'нет',
    balance: -1764000,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43163,
    type: 'Заказ',
    orderDate: '15.08 14:39',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Best Market Mikrayon',
    clientAddress: '6-mikrayon, 12-uy',
    phone: '+998900164260',
    clientIdCode: 'p2_1806',
    clientCode: '-',
    quantity: 5,
    volume: 0,
    amount: 340000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП5(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5017 6-микрорайон',
    consignation: 'нет',
    balance: -3960500,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43162,
    type: 'Заказ',
    orderDate: '15.08 14:39',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Fayz Baraka Ovush',
    clientAddress: '1, Qo\'qumboy 1-tor ko\'chasi, Namangan shahri',
    phone: '+99890509654',
    clientIdCode: 'a5_1888',
    clientCode: '-',
    quantity: 6,
    volume: 0,
    amount: 240000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП5(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5018 Нуробод',
    consignation: 'нет',
    balance: -1760000,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43161,
    type: 'Заказ',
    orderDate: '15.08 14:07',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Shox Bekat',
    clientAddress: 'Bekat yonida',
    phone: '998975715455',
    clientIdCode: 'i8_392',
    clientCode: '-',
    quantity: 1,
    volume: 0,
    amount: 90000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП3(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5081 р. Туракургон',
    consignation: 'нет',
    balance: -1305000,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  },
  {
    id: 43160,
    type: 'Заказ',
    orderDate: '15.08 14:16',
    orderCode: '-',
    shipmentDate: '-',
    clientName: 'Fayz Savdo Bekat',
    clientAddress: 'Markaziy bozor ro\'parasi',
    phone: '+998939988776',
    clientIdCode: 'd8_1187',
    clientCode: '-',
    quantity: 10,
    volume: 350,
    amount: 85000,
    bonus: 0,
    discount: 0,
    priceType: 'Асосий Нархи',
    status: 'Новый',
    contractNo: '-',
    agent: 'ТП3(Супервайзер 99-362-31-33)',
    agentCode: 'C6',
    visitDay: 'Сб',
    expeditor: '-',
    city: '5070 р. Поп бозор',
    consignation: 'нет',
    balance: -3489255,
    comment: '',
    inn: '',
    hasLocation: true,
    notes: '',
    tradeDirection: 'Направления торговли'
  }
];

export const OrdersView: React.FC = () => {
  const {
    orders,
    unlockDebtBlockedOrder,
    syncOrdersTo1C,
    setIsCreateOrderOpen,
    setPickingModalType,
    exportToCsv,
    showToast,
    setActivePage
  } = useApp();

  const [ordersList, setOrdersList] = useState<SalesDocOrderRow[]>(SAMPLE_SALESDOC_ORDERS);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [quickSearch, setQuickSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedAgent, setSelectedAgent] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedPriceType, setSelectedPriceType] = useState('all');
  const [pageSize, setPageSize] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Supervisor Unlock Modal State
  const [isUnlockModalOpen, setIsUnlockModalOpen] = useState(false);
  const [selectedOrderToUnlock, setSelectedOrderToUnlock] = useState<any>(null);
  const [unlockReason, setUnlockReason] = useState('Гарантийное письмо от руководства точки до конца недели');
  const [supervisorPin, setSupervisorPin] = useState('1234');

  // Interactive SalesDoctor Web Modals
  const [selectedOrderForModal, setSelectedOrderForModal] = useState<SalesDocOrderRow | null>(null);
  const [selectedClientForModal, setSelectedClientForModal] = useState<SalesDocOrderRow | null>(null);
  const [selectedGpsForModal, setSelectedGpsForModal] = useState<SalesDocOrderRow | null>(null);
  const [isAssignExpeditorModalOpen, setIsAssignExpeditorModalOpen] = useState(false);
  const [selectedExpeditorChoice, setSelectedExpeditorChoice] = useState('Алимов Сардор (Isuzu 50 A 777 BA)');
  const [isColumnsModalOpen, setIsColumnsModalOpen] = useState(false);
  const [isTableSettingsModalOpen, setIsTableSettingsModalOpen] = useState(false);
  const [isStatusChangeModalOpen, setIsStatusChangeModalOpen] = useState(false);
  const [batchNewStatus, setBatchNewStatus] = useState<string>('Отгружен');

  // Column Visibility Map
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>({
    id: true,
    type: true,
    orderDate: true,
    orderCode: true,
    shipmentDate: true,
    clientName: true,
    clientAddress: true,
    phone: true,
    clientIdCode: true,
    clientCode: true,
    quantity: true,
    volume: true,
    amount: true,
    bonus: true,
    discount: true,
    priceType: true,
    status: true,
    contractNo: true,
    agent: true,
    agentCode: true,
    visitDay: true,
    expeditor: true,
    city: true,
    consignation: true,
    balance: true,
    comment: true,
    inn: true,
    hasLocation: true,
    notes: true,
    tradeDirection: true
  });

  // Professional Enterprise Modals & Menus
  const [isZagruzMenuOpen, setIsZagruzMenuOpen] = useState(false);
  const [isBulkOpsMenuOpen, setIsBulkOpsMenuOpen] = useState(false);
  const [isTotalsModalOpen, setIsTotalsModalOpen] = useState(false);
  const [isTtnModalOpen, setIsTtnModalOpen] = useState(false);
  const [isDidoxModalOpen, setIsDidoxModalOpen] = useState(false);
  const [isRouteSheetModalOpen, setIsRouteSheetModalOpen] = useState(false);
  const [isPickingListModalOpen, setIsPickingListModalOpen] = useState(false);
  const [isBatchDateModalOpen, setIsBatchDateModalOpen] = useState(false);
  const [batchDeliveryDate, setBatchDeliveryDate] = useState('2026-08-16');

  const filteredOrders = useMemo(() => {
    return ordersList.filter((o) => {
      if (quickSearch && !o.clientName.toLowerCase().includes(quickSearch.toLowerCase()) && !o.id.toString().includes(quickSearch) && !o.phone.includes(quickSearch)) {
        return false;
      }
      if (selectedStatus !== 'all' && o.status !== selectedStatus) return false;
      if (selectedAgent !== 'all' && !o.agent.includes(selectedAgent)) return false;
      if (selectedCity !== 'all' && !o.city.includes(selectedCity)) return false;
      return true;
    });
  }, [ordersList, quickSearch, selectedStatus, selectedAgent, selectedCity]);

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredOrders.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredOrders.map((o) => o.id));
    }
  };

  const toggleSelectOne = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleExportExcel = () => {
    const headers = [
      '№', 'Тип', 'Дата заявки', 'Клиент', 'Адрес', 'Телефон', 'ИД клиента',
      'Кол-во', 'Объем', 'Сумма', 'Тип цены', 'Статус', 'Агент', 'Город', 'Баланс'
    ];
    const rows = filteredOrders.map((o) => [
      o.id, o.type, o.orderDate, `"${o.clientName}"`, `"${o.clientAddress}"`, o.phone,
      o.clientIdCode, o.quantity, o.volume, o.amount, o.priceType, o.status,
      `"${o.agent}"`, `"${o.city}"`, o.balance
    ]);
    exportToCsv(`SalesDoc_Orders_NDGroup_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
  };

  const handleResetFilters = () => {
    setQuickSearch('');
    setSelectedStatus('all');
    setSelectedAgent('all');
    setSelectedCity('all');
    setSelectedPriceType('all');
    showToast('Фильтры сброшены', 'Все параметры поиска очищены', 'info');
  };

  const handleBatchStatusChange = () => {
    if (selectedIds.length === 0) {
      showToast('Внимание', 'Выберите хотя бы одну заявку', 'warning');
      return;
    }
    setOrdersList((prev) =>
      prev.map((o) => (selectedIds.includes(o.id) ? { ...o, status: 'Отгружен' } : o))
    );
    showToast('Статус изменен', `${selectedIds.length} заявок переведены в статус "Отгружен"`, 'success');
  };

  const handleBatchAssignExpeditor = (expeditorName: string) => {
    if (selectedIds.length === 0) return;
    setOrdersList((prev) =>
      prev.map((o) => (selectedIds.includes(o.id) ? { ...o, expeditor: expeditorName } : o))
    );
    showToast('Экспедитор назначен', `${selectedIds.length} заявок переданы экспедитору ${expeditorName}`, 'success');
  };

  const handleBatchStatusSelect = (newStatus: string) => {
    if (selectedIds.length === 0) return;
    setOrdersList((prev) =>
      prev.map((o) => (selectedIds.includes(o.id) ? { ...o, status: newStatus } : o))
    );
    showToast('Статус изменен', `${selectedIds.length} заявок переведены в статус "${newStatus}"`, 'success');
  };

  const handleBatchXmlDownload = async () => {
    try {
      const selectedOrdersData = ordersList.filter((o) => selectedIds.includes(o.id));
      const res = await fetch('/api/1c/export-xml', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orders: selectedOrdersData })
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `1C_CommerceML_Selected_${selectedIds.length}_Orders.xml`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('1С XML Экспорт', `Успешно экспортировано ${selectedIds.length} заказов в CommerceML 2.09`, 'success');
    } catch (e) {
      showToast('Ошибка', 'Не удалось сформировать XML файл', 'error');
    }
  };

  const handleExport1C = () => {
    const idsToSync = selectedIds.length > 0 ? selectedIds.map(String) : ordersList.map((o) => String(o.id));
    syncOrdersTo1C(idsToSync);
    setOrdersList((prev) =>
      prev.map((o) =>
        selectedIds.includes(o.id) || selectedIds.length === 0
          ? { ...o, comment: (o.comment ? o.comment + ' | ' : '') + '1С: Проведён (Пакет #1C-491)' }
          : o
      )
    );
    showToast('1С:Предприятие 8.3', `Синхронизировано ${idsToSync.length} заказов с ERP 1С`, 'success');
  };

  const handleConfirmUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderToUnlock) return;
    unlockDebtBlockedOrder(String(selectedOrderToUnlock.id), 'Супервайзер СВ-1 (Наманган)', unlockReason);

    setOrdersList((prev) =>
      prev.map((o) =>
        o.id === selectedOrderToUnlock.id
          ? { ...o, status: 'Новый', comment: `Разблокирован СВ: ${unlockReason}` }
          : o
      )
    );

    setIsUnlockModalOpen(false);
    setSelectedOrderToUnlock(null);
  };

  return (
    <div className="flex-1 bg-[#edf1f5] min-h-screen flex flex-col justify-between select-none font-sans text-xs text-slate-800 pb-12">
      <div className="p-2 sm:p-2.5 space-y-2">
        {/* Top Buttons Row: Add Order (Soft Emerald), Unprocessed (Soft Amber), Reset (Subtle Slate) */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCreateOrderOpen(true)}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-medium px-3 py-1.5 rounded text-xs flex items-center gap-1 transition-colors"
            >
              <span>➕ Добавить заказ</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            <button
              onClick={() => {
                setSelectedStatus('Новый');
                showToast('Фильтр', 'Показаны только необработанные заявки', 'info');
              }}
              className="bg-amber-700 hover:bg-amber-800 text-white font-medium px-3 py-1.5 rounded text-xs flex items-center gap-1 transition-colors"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Необработанные заявки</span>
            </button>
          </div>

          <button
            onClick={handleResetFilters}
            className="border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium px-3 py-1.5 rounded text-xs flex items-center gap-1 transition-colors bg-white shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Сбросить фильтр</span>
          </button>
        </div>

        {/* 3-Row Comprehensive Filter Form - Exactly matching Screenshot 2 */}
        <div className="bg-white border border-slate-300 rounded p-2.5 shadow-2xs space-y-2">
          {/* Row 1 */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 pr-6 appearance-none"
              >
                <option value="all">Статус</option>
                <option value="Новый">Новый</option>
                <option value="Отгружен">Отгружен</option>
                <option value="Доставлен">Доставлен</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 pr-6 appearance-none">
                <option>Тип</option>
                <option>Заказ</option>
                <option>Возврат</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={selectedPriceType}
                onChange={(e) => setSelectedPriceType(e.target.value)}
                className="w-full border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 pr-6 appearance-none"
              >
                <option value="all">Тип цены</option>
                <option value="Асосий Нархи">Асосий Нархи</option>
                <option value="Улгуржи">Улгуржи</option>
                <option value="VIP">VIP</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 pr-6 appearance-none">
                <option>Дата заявки</option>
                <option>Сегодня</option>
                <option>Вчера</option>
                <option>Этот месяц</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>

            <div className="border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-1.5 truncate">
                <Calendar className="w-3 h-3 text-slate-400" />
                <span className="font-semibold">авг 15 - авг 15</span>
              </div>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 pr-6 appearance-none">
                <option>Тип оплаты</option>
                <option>Наличные</option>
                <option>В долг (Насия)</option>
                <option>Перечисление</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={selectedAgent}
                onChange={(e) => setSelectedAgent(e.target.value)}
                className="w-full border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 pr-6 appearance-none"
              >
                <option value="all">Агент</option>
                <option value="ТП3">ТП3 (Супервайзер)</option>
                <option value="ТП2">ТП2 (Супервайзер)</option>
                <option value="ТП5">ТП5 (Супервайзер)</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 pr-6 appearance-none">
                <option>День</option>
                <option>Пн</option>
                <option>Вт</option>
                <option>Ср</option>
                <option>Чт</option>
                <option>Пт</option>
                <option>Сб</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full border border-slate-300 rounded px-2.5 py-1 bg-white text-[11px] text-slate-700 pr-6 appearance-none"
              >
                <option value="all">Город</option>
                <option value="Туракургон">5081 р. Туракургон</option>
                <option value="Поп">5069 р. Поп</option>
                <option value="Санг">5071 р. Санг Уйгур</option>
                <option value="микрорайон">5017 6-микрорайон</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-2 sm:grid-cols-7 gap-2 items-center">
            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2 py-1 bg-white text-[11px] text-slate-700 pr-5 appearance-none">
                <option>Категория товара</option>
                <option>Семичка</option>
                <option>TikToke</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2 py-1 bg-white text-[11px] text-slate-700 pr-5 appearance-none">
                <option>Продукт</option>
                <option>Coca-Cola</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2 py-1 bg-white text-[11px] text-slate-700 pr-5 appearance-none">
                <option>Категории клиентов</option>
                <option>A</option>
                <option>B</option>
                <option>C</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2 py-1 bg-white text-[11px] text-slate-700 pr-5 appearance-none">
                <option>Склад</option>
                <option>Главный склад</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2 py-1 bg-white text-[11px] text-slate-700 pr-5 appearance-none">
                <option>Экспедитор</option>
                <option>Все экспедиторы</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-2 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="w-full border border-slate-300 rounded px-2 py-1 bg-white text-[11px] text-slate-700 pr-5 appearance-none">
                <option>Все заказы</option>
                <option>Активные</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-1.5 top-2 pointer-events-none" />
            </div>

            <button
              onClick={() => showToast('Фильтр применен', 'Таблица заявок обновлена', 'success')}
              className="bg-[#009688] hover:bg-[#00897b] text-white font-bold py-1 px-3 rounded text-[11px] transition-colors shadow-xs"
            >
              Фильтр
            </button>
          </div>
        </div>

        {/* Table Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="border border-slate-300 rounded px-2 py-0.5 bg-white cursor-pointer text-[11px] outline-none"
            >
              <option value={10}>По 10</option>
              <option value={25}>По 25</option>
              <option value={50}>По 50</option>
              <option value={100}>По 100</option>
            </select>
            <button
              onClick={() => setIsColumnsModalOpen(true)}
              className="border border-slate-300 rounded px-2 py-0.5 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Показ/Скр. столбцы
            </button>
            <button
              onClick={handleExportExcel}
              className="border border-slate-300 rounded px-2.5 py-0.5 bg-white hover:bg-slate-50 font-bold transition-colors cursor-pointer"
            >
              Excel
            </button>
            <button
              onClick={() => setIsTableSettingsModalOpen(true)}
              className="border border-slate-300 rounded px-2 py-0.5 bg-white hover:bg-slate-50 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Settings className="w-3 h-3 text-slate-500" />
              <span>Настройки</span>
            </button>
            <button
              onClick={() => {
                setPickingModalType('by-orders');
                showToast('Сборка по заявкам', 'Открыт сборочный лист комплектации', 'info');
              }}
              className="border border-slate-300 rounded px-2 py-0.5 bg-white hover:bg-slate-50 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Layers className="w-3 h-3 text-slate-500" />
              <span>Собрать заказы (по заявкам)</span>
            </button>
            <button
              onClick={() => {
                setPickingModalType('by-products');
                showToast('Сборка по товарам', 'Открыт консолидированный лист по товарам', 'info');
              }}
              className="border border-slate-300 rounded px-2 py-0.5 bg-white hover:bg-slate-50 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Layers className="w-3 h-3 text-slate-500" />
              <span>Собрать заказы (по товарам)</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 border border-slate-300 rounded px-2.5 py-0.5 bg-white">
            <span className="text-slate-500">Быстрый поиск:</span>
            <input
              type="text"
              placeholder="Клиент, №, телефон..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="outline-none text-[11px] text-slate-800 w-36"
            />
          </div>
        </div>

        {/* BULK ACTIONS FLOATING/DOCKED TOOLBAR */}
        {selectedIds.length > 0 && (
          <div className="bg-[#1e293b] text-white p-2.5 rounded-lg shadow-md border border-slate-700 flex flex-wrap items-center justify-between gap-2.5 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center gap-2">
              <span className="bg-teal-600 text-white font-semibold px-2 py-0.5 rounded text-xs">
                {selectedIds.length} та танланди
              </span>
              <span className="text-slate-300 text-xs hidden sm:inline">
                (Жами сумма: {ordersList.filter(o => selectedIds.includes(o.id)).reduce((acc, o) => acc + o.amount, 0).toLocaleString()} сум)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {/* Change status batch */}
              <div className="flex items-center gap-1 bg-slate-800 rounded px-2 py-1 border border-slate-700">
                <span className="text-slate-400 text-[11px]">Статус:</span>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleBatchStatusSelect(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="bg-transparent text-emerald-400 font-medium outline-none cursor-pointer text-xs"
                >
                  <option value="" className="bg-slate-900 text-white">Танланг...</option>
                  <option value="Одобрен" className="bg-slate-900 text-white">✅ Одобрен</option>
                  <option value="Собран" className="bg-slate-900 text-white">📦 Собран</option>
                  <option value="В доставке" className="bg-slate-900 text-white">🚚 В доставке</option>
                  <option value="Доставлен" className="bg-slate-900 text-white">🏆 Доставлен</option>
                  <option value="Отгружен" className="bg-slate-900 text-white">🏷️ Отгружен</option>
                </select>
              </div>

              {/* Assign expeditor batch */}
              <div className="flex items-center gap-1 bg-slate-800 rounded px-2 py-1 border border-slate-700">
                <span className="text-slate-400 text-[11px]">Экспедитор:</span>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleBatchAssignExpeditor(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="bg-transparent text-sky-300 font-medium outline-none cursor-pointer text-xs"
                >
                  <option value="" className="bg-slate-900 text-white">Танланг...</option>
                  <option value="Дилшод Вохидов (Isuzu 40 A 777 AA)" className="bg-slate-900 text-white">🚚 Дилшод Вохидов</option>
                  <option value="Фарход Каримов (Labo 40 B 123 BB)" className="bg-slate-900 text-white">🚚 Фарход Каримов</option>
                  <option value="Жамшид Алиев (Hyundai 40 C 999 CC)" className="bg-slate-900 text-white">🚚 Жамшид Алиев</option>
                </select>
              </div>

              <button
                onClick={handleBatchXmlDownload}
                className="bg-teal-700 hover:bg-teal-800 text-white font-medium px-2.5 py-1 rounded flex items-center gap-1 transition-colors"
                title="1C CommerceML XML"
              >
                <Download className="w-3.5 h-3.5" />
                <span>1C XML Экспорт</span>
              </button>

              <button
                onClick={() => {
                  setPickingModalType('by-orders');
                  showToast('Сводная сборка', `Сформирован лист для ${selectedIds.length} заказов`, 'info');
                }}
                className="bg-slate-700 hover:bg-slate-600 text-white font-medium px-2.5 py-1 rounded flex items-center gap-1 transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Сводная сборка</span>
              </button>

              <button
                onClick={() => setSelectedIds([])}
                className="text-slate-400 hover:text-white px-2 py-1 rounded text-[11px] underline"
              >
                Бекор қилиш
              </button>
            </div>
          </div>
        )}

        {/* EXACT 1:1 HIGH-DENSITY SALESDOC ORDERS TABLE */}
        <div className="bg-white border border-slate-300 rounded shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px] border-collapse whitespace-nowrap">
              <thead className="bg-[#f1f5f9] text-slate-700 font-bold border-b border-slate-300 select-none">
                <tr className="divide-x divide-slate-200">
                  <th className="py-2 px-2 text-center w-7">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === filteredOrders.length && filteredOrders.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-slate-300 text-teal-600 cursor-pointer"
                    />
                  </th>
                  {columnVisibility.id && <th className="py-2 px-2.5 text-center font-bold">№</th>}
                  {columnVisibility.type && <th className="py-2 px-2 font-bold">Тип</th>}
                  {columnVisibility.orderDate && <th className="py-2 px-2 font-bold">Дата заявки</th>}
                  {columnVisibility.orderCode && <th className="py-2 px-2 font-bold">Код заказа</th>}
                  {columnVisibility.shipmentDate && <th className="py-2 px-2 font-bold">Дата отгрузки</th>}
                  {columnVisibility.clientName && <th className="py-2 px-3 font-bold">Клиент</th>}
                  {columnVisibility.clientAddress && <th className="py-2 px-3 font-bold">Адрес</th>}
                  {columnVisibility.phone && <th className="py-2 px-2 font-bold">Телефон</th>}
                  {columnVisibility.clientIdCode && <th className="py-2 px-2 font-bold">ИД клиента</th>}
                  {columnVisibility.clientCode && <th className="py-2 px-2 font-bold">Код клиента</th>}
                  {columnVisibility.quantity && <th className="py-2 px-2 text-right font-bold">Кол-во</th>}
                  {columnVisibility.volume && <th className="py-2 px-2 text-right font-bold">Объем</th>}
                  {columnVisibility.amount && <th className="py-2 px-2.5 text-right font-bold">Сумма</th>}
                  {columnVisibility.bonus && <th className="py-2 px-2 text-right font-bold">Бонус</th>}
                  {columnVisibility.discount && <th className="py-2 px-2 text-right font-bold">Скидка</th>}
                  {columnVisibility.priceType && <th className="py-2 px-2 font-bold">Тип цены</th>}
                  {columnVisibility.status && <th className="py-2 px-2 text-center font-bold">Статус</th>}
                  {columnVisibility.contractNo && <th className="py-2 px-2 font-bold">Договор №</th>}
                  {columnVisibility.agent && <th className="py-2 px-3 font-bold">Агент</th>}
                  {columnVisibility.agentCode && <th className="py-2 px-2 font-bold">Код агента</th>}
                  {columnVisibility.visitDay && <th className="py-2 px-2 text-center font-bold">День посещения</th>}
                  {columnVisibility.expeditor && <th className="py-2 px-2 font-bold">Экспедитор</th>}
                  {columnVisibility.city && <th className="py-2 px-2.5 font-bold">Город</th>}
                  {columnVisibility.consignation && <th className="py-2 px-2 text-center font-bold">Консигнация</th>}
                  {columnVisibility.balance && <th className="py-2 px-2.5 text-right font-bold">Баланс</th>}
                  {columnVisibility.comment && <th className="py-2 px-2 font-bold">Комментарий</th>}
                  {columnVisibility.inn && <th className="py-2 px-2 font-bold">ИНН</th>}
                  {columnVisibility.hasLocation && <th className="py-2 px-2 text-center font-bold">Локация</th>}
                  {columnVisibility.notes && <th className="py-2 px-2 font-bold">Примечание</th>}
                  {columnVisibility.tradeDirection && <th className="py-2 px-3 font-bold">Направление торговли</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                {filteredOrders.slice(0, pageSize).map((order) => {
                  const isChecked = selectedIds.includes(order.id);
                  return (
                    <tr
                      key={order.id}
                      className={`divide-x divide-slate-100 transition-colors ${
                        isChecked
                          ? 'bg-teal-50/70'
                          : 'odd:bg-white even:bg-[#f8fafc] hover:bg-[#f1f5f9]'
                      }`}
                    >
                      <td className="py-1.5 px-2 text-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectOne(order.id)}
                          className="rounded border-slate-300 text-teal-600 cursor-pointer"
                        />
                      </td>
                      {columnVisibility.id && (
                        <td
                          onClick={() => setSelectedOrderForModal(order)}
                          className="py-1.5 px-2.5 text-center font-mono text-sky-800 font-bold hover:underline cursor-pointer"
                          title="Открыть спецификацию товаров заявки"
                        >
                          {order.id}
                        </td>
                      )}
                      {columnVisibility.type && <td className="py-1.5 px-2 text-slate-700">{order.type}</td>}
                      {columnVisibility.orderDate && <td className="py-1.5 px-2 font-mono text-slate-600">{order.orderDate}</td>}
                      {columnVisibility.orderCode && <td className="py-1.5 px-2 text-slate-400 text-center">{order.orderCode}</td>}
                      {columnVisibility.shipmentDate && <td className="py-1.5 px-2 text-slate-400 text-center">{order.shipmentDate}</td>}
                      {columnVisibility.clientName && (
                        <td
                          onClick={() => setSelectedClientForModal(order)}
                          className="py-1.5 px-3 font-semibold text-slate-800 hover:text-teal-700 hover:underline cursor-pointer"
                          title="Открыть карточку клиента и историю долгов"
                        >
                          {order.clientName}
                        </td>
                      )}
                      {columnVisibility.clientAddress && <td className="py-1.5 px-3 text-slate-600 max-w-xs truncate">{order.clientAddress}</td>}
                      {columnVisibility.phone && <td className="py-1.5 px-2 font-mono text-slate-700">{order.phone}</td>}
                      {columnVisibility.clientIdCode && <td className="py-1.5 px-2 font-mono text-slate-500">{order.clientIdCode}</td>}
                      {columnVisibility.clientCode && <td className="py-1.5 px-2 text-slate-400 text-center">{order.clientCode}</td>}
                      {columnVisibility.quantity && <td className="py-1.5 px-2 text-right font-mono font-bold text-slate-800">{order.quantity}</td>}
                      {columnVisibility.volume && <td className="py-1.5 px-2 text-right font-mono text-slate-600">{order.volume}</td>}
                      {columnVisibility.amount && <td className="py-1.5 px-2.5 text-right font-mono font-bold text-slate-900">{(order.amount || 0).toLocaleString()}</td>}
                      {columnVisibility.bonus && <td className="py-1.5 px-2 text-right font-mono text-slate-500">{order.bonus}</td>}
                      {columnVisibility.discount && <td className="py-1.5 px-2 text-right font-mono text-slate-500">{order.discount}</td>}
                      {columnVisibility.priceType && <td className="py-1.5 px-2 text-slate-700">{order.priceType}</td>}
                      {columnVisibility.status && (
                        <td className="py-1.5 px-2 text-center">
                          {order.status === 'Блокирован по долгу' ? (
                            <div className="inline-flex items-center gap-1">
                              <span className="inline-block bg-rose-50 text-rose-800 border border-rose-200 text-[10px] font-semibold px-1.5 py-0.5 rounded">
                                🛑 Блок (Долг)
                              </span>
                              <button
                                onClick={() => {
                                  setSelectedOrderToUnlock(order);
                                  setIsUnlockModalOpen(true);
                                }}
                                className="bg-amber-600 hover:bg-amber-700 text-white text-[9px] font-medium px-1.5 py-0.5 rounded transition-colors"
                                title="Разблокировать заказ (Супервайзер)"
                              >
                                🔓 Снять
                              </button>
                            </div>
                          ) : order.comment?.includes('1С: Проведён') ? (
                            <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                              ✓ 1С: {order.status}
                            </span>
                          ) : order.status === 'Одобрен' ? (
                            <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                              ✓ {order.status}
                            </span>
                          ) : order.status === 'Собран' ? (
                            <span className="inline-block bg-sky-50 text-sky-800 border border-sky-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                              📦 {order.status}
                            </span>
                          ) : order.status === 'В доставке' ? (
                            <span className="inline-block bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                              🚚 {order.status}
                            </span>
                          ) : (
                            <span className="inline-block bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                              🏷️ {order.status}
                            </span>
                          )}
                        </td>
                      )}
                      {columnVisibility.contractNo && <td className="py-1.5 px-2 text-slate-400 text-center">{order.contractNo}</td>}
                      {columnVisibility.agent && <td className="py-1.5 px-3 text-slate-700 truncate">{order.agent}</td>}
                      {columnVisibility.agentCode && <td className="py-1.5 px-2 text-slate-600 font-mono text-center">{order.agentCode}</td>}
                      {columnVisibility.visitDay && <td className="py-1.5 px-2 text-center font-bold text-slate-700">{order.visitDay}</td>}
                      {columnVisibility.expeditor && <td className="py-1.5 px-2 text-slate-400 text-center">{order.expeditor}</td>}
                      {columnVisibility.city && <td className="py-1.5 px-2.5 text-slate-700 truncate">{order.city}</td>}
                      {columnVisibility.consignation && <td className="py-1.5 px-2 text-center text-slate-600">{order.consignation}</td>}
                      {columnVisibility.balance && (
                        <td className="py-1.5 px-2.5 text-right font-mono font-bold text-slate-800">
                          {(order.balance || 0).toLocaleString()}
                        </td>
                      )}
                      {columnVisibility.comment && <td className="py-1.5 px-2 text-slate-400">{order.comment}</td>}
                      {columnVisibility.inn && <td className="py-1.5 px-2 text-slate-400 font-mono">{order.inn}</td>}
                      {columnVisibility.hasLocation && (
                        <td
                          onClick={() => setSelectedGpsForModal(order)}
                          className="py-1.5 px-2 text-center text-sky-800 font-semibold hover:underline cursor-pointer"
                          title="Проверить GPS координаты и фото визита"
                        >
                          {order.hasLocation ? 'Да 📍' : 'Нет'}
                        </td>
                      )}
                      {columnVisibility.notes && <td className="py-1.5 px-2 text-slate-400">{order.notes}</td>}
                      {columnVisibility.tradeDirection && <td className="py-1.5 px-3 text-slate-600">{order.tradeDirection}</td>}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Pagination */}
          <div className="p-2 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500">
            <span>
              Показано {Math.min(pageSize, filteredOrders.length)} из {filteredOrders.length} заявок
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-2 py-0.5 rounded border border-slate-300 bg-white disabled:opacity-50"
              >
                Пред.
              </button>
              <button className="px-2 py-0.5 rounded bg-sky-600 text-white font-bold">{currentPage}</button>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                className="px-2 py-0.5 rounded border border-slate-300 bg-white hover:bg-slate-50"
              >
                След.
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FIXED BOTTOM ACTION BAR - Exactly matching Screenshot 2 */}
      <div className="fixed bottom-0 left-0 right-0 h-10 bg-[#f8fafc] border-t border-slate-300 px-3 z-30 flex items-center justify-between shadow-lg text-xs">
        {/* Left Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsStatusChangeModalOpen(true)}
            className="bg-[#22c55e] hover:bg-emerald-600 text-white font-bold px-2.5 py-1 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Изменить статус</span>
          </button>

          <button
            onClick={() => setIsAssignExpeditorModalOpen(true)}
            className="bg-[#009688] hover:bg-[#00897b] text-white font-bold px-2.5 py-1 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Прикрепить экспедитора</span>
          </button>

          {/* Zagruz Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsZagruzMenuOpen(!isZagruzMenuOpen);
                setIsBulkOpsMenuOpen(false);
              }}
              className="bg-[#64748b] hover:bg-slate-600 text-white font-bold px-2.5 py-1 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
            >
              <span>Загруз</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {isZagruzMenuOpen && (
              <div className="absolute bottom-9 left-0 w-64 bg-white border border-slate-300 shadow-2xl rounded-lg py-1 z-50 text-slate-800 text-xs">
                <div className="px-3 py-1.5 bg-slate-100 border-b border-slate-200 font-bold text-[10px] uppercase text-slate-500">
                  Документы на отгрузку & Печать
                </div>
                <button
                  onClick={() => {
                    setIsZagruzMenuOpen(false);
                    setIsTtnModalOpen(true);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <FileText className="w-3.5 h-3.5 text-blue-600" />
                  <span>ТТН (Товарно-транспортная накл.)</span>
                </button>
                <button
                  onClick={() => {
                    setIsZagruzMenuOpen(false);
                    setIsDidoxModalOpen(true);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Счёт-фактура / ЭСФ Didox</span>
                </button>
                <button
                  onClick={() => {
                    setIsZagruzMenuOpen(false);
                    setIsRouteSheetModalOpen(true);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <Truck className="w-3.5 h-3.5 text-amber-600" />
                  <span>Маршрутный лист экспедитора</span>
                </button>
                <button
                  onClick={() => {
                    setIsZagruzMenuOpen(false);
                    setIsPickingListModalOpen(true);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <Package className="w-3.5 h-3.5 text-purple-600" />
                  <span>Сборочный лист на склад (WMS)</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => showToast('Срочность', 'Срочность заказа повышена до "Высокая (Express)"', 'info')}
            className="bg-[#f97316] hover:bg-orange-600 text-white font-bold px-2.5 py-1 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
          >
            <span>Установить срочность</span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5">
          {/* Bulk Ops Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsBulkOpsMenuOpen(!isBulkOpsMenuOpen);
                setIsZagruzMenuOpen(false);
              }}
              className="bg-[#0284c7] hover:bg-sky-600 text-white font-bold px-2.5 py-1 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
            >
              <span>Групповая обработка</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {isBulkOpsMenuOpen && (
              <div className="absolute bottom-9 right-0 w-60 bg-white border border-slate-300 shadow-2xl rounded-lg py-1 z-50 text-slate-800 text-xs">
                <div className="px-3 py-1.5 bg-slate-100 border-b border-slate-200 font-bold text-[10px] uppercase text-slate-500">
                  Массовые операции
                </div>
                <button
                  onClick={() => {
                    setIsBulkOpsMenuOpen(false);
                    setIsBatchDateModalOpen(true);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <Calendar className="w-3.5 h-3.5 text-sky-600" />
                  <span>Изменить дату доставки</span>
                </button>
                <button
                  onClick={() => {
                    setIsBulkOpsMenuOpen(false);
                    handleBatchStatusChange();
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Массово: Отгрузить</span>
                </button>
                <button
                  onClick={() => {
                    setIsBulkOpsMenuOpen(false);
                    showToast('Скидка', 'Групповая акционная скидка 5% применена', 'success');
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <DollarSign className="w-3.5 h-3.5 text-amber-600" />
                  <span>Применить промо-скидку</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setActivePage('cashbox');
              showToast('Касса', 'Форма прихода денег в кассу (ПКО)', 'info');
            }}
            className="bg-[#ea580c] hover:bg-orange-700 text-white font-bold px-2.5 py-1 rounded text-[11px] shadow-2xs transition-colors"
          >
            Приход в кассу
          </button>

          <button
            onClick={() => setIsTotalsModalOpen(true)}
            className="bg-[#475569] hover:bg-slate-700 text-white font-bold px-2.5 py-1 rounded text-[11px] shadow-2xs transition-colors"
          >
            Итоги по заказам
          </button>

          <button
            onClick={handleExport1C}
            className="bg-[#10b981] hover:bg-emerald-600 text-white font-bold px-3 py-1 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Загрузить для 1С</span>
          </button>
        </div>
      </div>

      {/* Supervisor Debt Unlock Modal */}
      {isUnlockModalOpen && selectedOrderToUnlock && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-md p-4 space-y-4 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-base">🔓</span>
                <h3 className="font-bold text-sm text-slate-900">
                  Разрешение отгрузки (Превышение лимита долга)
                </h3>
              </div>
              <button onClick={() => setIsUnlockModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">
                ✕
              </button>
            </div>

            <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 space-y-1.5 text-rose-950">
              <div className="font-bold flex items-center justify-between">
                <span>Клиент: {selectedOrderToUnlock.clientName}</span>
                <span className="text-[10px] bg-rose-200 text-rose-900 px-1.5 py-0.5 rounded font-mono">
                  Код: {selectedOrderToUnlock.clientIdCode}
                </span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-rose-700">Текущий долг:</span>
                <span className="font-bold font-mono">
                  {Math.abs(selectedOrderToUnlock.balance || 3306510).toLocaleString()} сум
                </span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-rose-700">Сумма нового заказа:</span>
                <span className="font-bold font-mono text-slate-900">
                  {(selectedOrderToUnlock.amount || 90000).toLocaleString()} сум
                </span>
              </div>
              <div className="flex justify-between text-[11px] border-t border-rose-200 pt-1">
                <span className="text-rose-800 font-semibold">Установленный кредитный лимит:</span>
                <span className="font-bold font-mono text-emerald-800">3,000,000 сум</span>
              </div>
            </div>

            <form onSubmit={handleConfirmUnlock} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Основание снятия блокировки (для протокола СВ)
                </label>
                <textarea
                  rows={2}
                  required
                  value={unlockReason}
                  onChange={(e) => setUnlockReason(e.target.value)}
                  className="w-full border border-slate-300 rounded p-2 text-xs text-slate-800 focus:border-sky-500 outline-none"
                  placeholder="Гарантийное письмо, согласовано с коммерческим директором..."
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  ПИН-код авторизации Супервайзера
                </label>
                <input
                  type="password"
                  required
                  value={supervisorPin}
                  onChange={(e) => setSupervisorPin(e.target.value)}
                  className="w-32 border border-slate-300 rounded px-2.5 py-1.5 text-center font-mono text-base font-black tracking-widest"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsUnlockModalOpen(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700"
                >
                  Отклонить заказ
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#22c55e] hover:bg-emerald-600 rounded font-bold text-white shadow-xs"
                >
                  Разрешить отгрузку
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 1. TTN (Товарно-транспортная накладная) Modal */}
      {isTtnModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-2xl p-5 space-y-4 font-sans text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Товарно-транспортная накладная (Форма ТТН № Т-1)</h3>
                  <p className="text-[11px] text-slate-500">Документ на отгрузку и сопровождение груза экспедитором</p>
                </div>
              </div>
              <button onClick={() => setIsTtnModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">
                ✕
              </button>
            </div>

            <div className="border border-slate-200 rounded-lg p-3 bg-slate-50 space-y-2 text-[11px]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Грузоотправитель:</span>
                  <span className="font-bold text-slate-800">ООО "ND DISTRIBUTION GROUP" (ИНН 308945120)</span>
                  <div className="text-slate-600">г. Наманган, ул. Бобуршох 42, Центральный РаспредЦентр</div>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Экспедитор / Водитель:</span>
                  <span className="font-bold text-slate-800">Алимов Сардор (Isuzu 50 A 777 BA)</span>
                  <div className="text-slate-600">Маршрут: Наманган Центр - Уйчи - Чартак</div>
                </div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-[11px]">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-3">№ Заказа</th>
                    <th className="py-2 px-3">Получатель (Торговая точка)</th>
                    <th className="py-2 px-3">Адрес</th>
                    <th className="py-2 px-3 text-right">Мест (блок)</th>
                    <th className="py-2 px-3 text-right">Сумма с НДС</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.slice(0, 5).map((ord) => (
                    <tr key={ord.id}>
                      <td className="py-1.5 px-3 font-mono font-bold text-blue-600">#{ord.id}</td>
                      <td className="py-1.5 px-3 font-medium text-slate-800">{ord.clientName}</td>
                      <td className="py-1.5 px-3 text-slate-600">{ord.address}</td>
                      <td className="py-1.5 px-3 text-right font-mono">{ord.block}</td>
                      <td className="py-1.5 px-3 text-right font-mono font-bold">{(ord.amount || 0).toLocaleString()} сум</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-200">
              <span className="text-[11px] text-slate-500">Сформировано: {new Date().toLocaleDateString('ru-RU')} • Система SalesDoc SFA</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsTtnModalOpen(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700"
                >
                  Закрыть
                </button>
                <button
                  onClick={() => {
                    showToast('Печать ТТН', 'Документ ТТН отправлен на печать', 'success');
                    setIsTtnModalOpen(false);
                  }}
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 rounded font-bold text-white shadow-xs flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Печать накладной</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Didox Electronic Invoice Modal */}
      {isDidoxModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-xl p-5 space-y-4 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Электронная Счёт-Фактура (Didox / Soliq.uz)</h3>
                  <p className="text-[11px] text-slate-500">Автоматическая генерация ЭСФ с расчетом НДС 12% и кодов ИКПУ</p>
                </div>
              </div>
              <button onClick={() => setIsDidoxModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">
                ✕
              </button>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 space-y-1.5 text-emerald-950">
              <div className="flex justify-between font-bold">
                <span>Пакет ЭСФ № DIDOX-2026-08/94</span>
                <span className="bg-emerald-200 text-emerald-900 text-[10px] px-2 py-0.5 rounded font-mono">Готов к подписанию ЭЦП</span>
              </div>
              <div className="text-[11px] text-emerald-800">
                Всего счетов-фактур в реестре: <b>{selectedIds.length > 0 ? selectedIds.length : filteredOrders.length} шт.</b> на общую сумму <b>{filteredOrders.reduce((a, b) => a + (b.amount || 0), 0).toLocaleString()} сум</b>
              </div>
              <div className="text-[10px] text-emerald-700">
                ИКПU коды проверены в реестре ГНК РУз (soliq.uz) • Маркировка Asl Belgisi включена
              </div>
            </div>

            <div className="space-y-2 border border-slate-200 rounded-lg p-3 bg-slate-50 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Сумма без НДС:</span>
                <span className="font-mono font-bold">{(filteredOrders.reduce((a, b) => a + (b.amount || 0), 0) / 1.12).toFixed(0)} сум</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">НДС (12%):</span>
                <span className="font-mono font-bold text-emerald-700">{(filteredOrders.reduce((a, b) => a + (b.amount || 0), 0) - (filteredOrders.reduce((a, b) => a + (b.amount || 0), 0) / 1.12)).toFixed(0)} сум</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1 font-bold text-slate-900">
                <span>Итого к оплате с НДС:</span>
                <span className="font-mono text-sm text-emerald-800">{filteredOrders.reduce((a, b) => a + (b.amount || 0), 0).toLocaleString()} сум</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setIsDidoxModalOpen(false)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={() => {
                  showToast('Didox / Soliq.uz', 'Пакет ЭСФ успешно отправлен оператору Didox', 'success');
                  setIsDidoxModalOpen(false);
                }}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 rounded font-bold text-white shadow-xs flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Подписать ЭЦП и отправить</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Route Sheet (Маршрутный лист) Modal */}
      {isRouteSheetModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-2xl p-5 space-y-4 font-sans text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-amber-600" />
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Маршрутный лист экспедитора (Доставка)</h3>
                  <p className="text-[11px] text-slate-500">Последовательный план доставки заказов по точкам с суммами инкассации</p>
                </div>
              </div>
              <button onClick={() => setIsRouteSheetModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">
                ✕
              </button>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-[11px]">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-3">№</th>
                    <th className="py-2 px-3">Торговая точка</th>
                    <th className="py-2 px-3">Адрес & Телефон</th>
                    <th className="py-2 px-3 text-right">К получению</th>
                    <th className="py-2 px-3 text-center">Оплата</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.slice(0, 6).map((ord, i) => (
                    <tr key={ord.id} className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-bold font-mono text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3">
                        <div className="font-bold text-slate-900">{ord.clientName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Заказ #{ord.id}</div>
                      </td>
                      <td className="py-2 px-3 text-slate-600">
                        <div>{ord.address}</div>
                        <div className="text-[10px] text-sky-600 font-mono">{ord.phone}</div>
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-bold text-slate-900">
                        {(ord.amount || 0).toLocaleString()} сум
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">
                          {ord.priceType}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-200">
              <span className="text-[11px] text-slate-500">Автомобиль: ISUZU 50 A 777 BA • Водитель: Алимов Сардор</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsRouteSheetModalOpen(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700"
                >
                  Закрыть
                </button>
                <button
                  onClick={() => {
                    showToast('Маршрутный лист', 'Маршрутный лист распечатан и отправлен в мобильный терминал водителя', 'success');
                    setIsRouteSheetModalOpen(false);
                  }}
                  className="px-4 py-1.5 bg-amber-600 hover:bg-amber-700 rounded font-bold text-white shadow-xs flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Печать маршрутника</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Picking List (Сборочный лист на склад) Modal */}
      {isPickingListModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-2xl p-5 space-y-4 font-sans text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-600" />
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Сборочный лист комплектации (WMS Склад)</h3>
                  <p className="text-[11px] text-slate-500">Группировка товаров по ячейкам хранения для быстрой сборки рейса</p>
                </div>
              </div>
              <button onClick={() => setIsPickingListModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">
                ✕
              </button>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-[11px]">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-3">Ячейка</th>
                    <th className="py-2 px-3">Наименование товара</th>
                    <th className="py-2 px-3">Артикул / SKU</th>
                    <th className="py-2 px-3 text-right">К сборке (Шт)</th>
                    <th className="py-2 px-3 text-right">Блоков</th>
                    <th className="py-2 px-3 text-center">Контроль</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-bold text-purple-600 font-mono">A-02-1</td>
                    <td className="py-2 px-3 font-semibold text-slate-900">Семичка Бабочка 100g</td>
                    <td className="py-2 px-3 text-slate-500 font-mono">SKU-SEM-100</td>
                    <td className="py-2 px-3 text-right font-mono font-bold">240 шт.</td>
                    <td className="py-2 px-3 text-right font-mono">10 блоков</td>
                    <td className="py-2 px-3 text-center">
                      <input type="checkbox" defaultChecked className="rounded text-purple-600" />
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-bold text-purple-600 font-mono">B-01-4</td>
                    <td className="py-2 px-3 font-semibold text-slate-900">TikToke (Доналик)</td>
                    <td className="py-2 px-3 text-slate-500 font-mono">SKU-TIK-01</td>
                    <td className="py-2 px-3 text-right font-mono font-bold">180 шт.</td>
                    <td className="py-2 px-3 text-right font-mono">6 блоков</td>
                    <td className="py-2 px-3 text-center">
                      <input type="checkbox" defaultChecked className="rounded text-purple-600" />
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-bold text-purple-600 font-mono">C-03-2</td>
                    <td className="py-2 px-3 font-semibold text-slate-900">Сладуница Конфеты РОССИЯ</td>
                    <td className="py-2 px-3 text-slate-500 font-mono">SKU-SLAD-09</td>
                    <td className="py-2 px-3 text-right font-mono font-bold">50 кг</td>
                    <td className="py-2 px-3 text-right font-mono">5 ящиков</td>
                    <td className="py-2 px-3 text-center">
                      <input type="checkbox" defaultChecked className="rounded text-purple-600" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-200">
              <span className="text-[11px] text-slate-500">Склад: Центральный РЦ Наманган • Бригада сборки № 1</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPickingListModalOpen(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700"
                >
                  Закрыть
                </button>
                <button
                  onClick={() => {
                    showToast('Сборочный лист', 'Лист комплектации отправлен на ТСД кладовщика', 'success');
                    setIsPickingListModalOpen(false);
                  }}
                  className="px-4 py-1.5 bg-purple-600 hover:bg-purple-700 rounded font-bold text-white shadow-xs flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Печать сборочного листа</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Order Totals (Итоги по заказам) Modal */}
      {isTotalsModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-lg p-5 space-y-4 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-slate-700" />
                <h3 className="font-bold text-sm text-slate-900">Итоговая сводка по заказам</h3>
              </div>
              <button onClick={() => setIsTotalsModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <span className="text-[10px] text-slate-500 uppercase font-bold">Количество заявок:</span>
                <div className="text-xl font-bold font-mono text-slate-900 mt-1">
                  {selectedIds.length > 0 ? selectedIds.length : filteredOrders.length} шт.
                </div>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                <span className="text-[10px] text-emerald-700 uppercase font-bold">Общая сумма:</span>
                <div className="text-xl font-bold font-mono text-emerald-900 mt-1">
                  {filteredOrders.reduce((a, b) => a + (b.amount || 0), 0).toLocaleString()} сум
                </div>
              </div>
              <div className="bg-sky-50 border border-sky-200 rounded-lg p-3">
                <span className="text-[10px] text-sky-700 uppercase font-bold">Суммарный объем:</span>
                <div className="text-xl font-bold font-mono text-sky-900 mt-1">
                  {filteredOrders.reduce((a, b) => a + (b.volume || 0), 0).toFixed(1)} м³
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <span className="text-[10px] text-amber-700 uppercase font-bold">Всего мест (блоков):</span>
                <div className="text-xl font-bold font-mono text-amber-900 mt-1">
                  {filteredOrders.reduce((a, b) => a + (b.block || 0), 0).toFixed(0)} мест
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-200">
              <button
                onClick={() => setIsTotalsModalOpen(false)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 rounded font-bold text-white"
              >
                Понятно
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Batch Date Change Modal */}
      {isBatchDateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-sm p-4 space-y-4 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="font-bold text-sm text-slate-900">Массовый перенос даты доставки</h3>
              <button onClick={() => setIsBatchDateModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-sm">
                ✕
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Выберите новую дату доставки:
              </label>
              <input
                type="date"
                value={batchDeliveryDate}
                onChange={(e) => setBatchDeliveryDate(e.target.value)}
                className="w-full border border-slate-300 rounded p-2 text-xs font-mono text-slate-800"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setIsBatchDateModalOpen(false)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={() => {
                  showToast('Дата обновлена', `Дата доставки для выбранных заявок изменена на ${batchDeliveryDate}`, 'success');
                  setIsBatchDateModalOpen(false);
                }}
                className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 rounded font-bold text-white shadow-xs"
              >
                Применить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. SALESDOC ORDER ITEMS & SPECIFICATION MODAL (Товарный состав заявки) */}
      {selectedOrderForModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col font-sans text-xs text-slate-800">
            {/* Header */}
            <div className="bg-[#1e293b] text-white p-4 rounded-t-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[#009688] flex items-center justify-center font-black text-white text-xs">
                  SD
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold">Спецификация заказа № {selectedOrderForModal.id}</h3>
                    <span className="bg-sky-500/20 text-sky-300 border border-sky-400/40 text-[10px] font-bold px-2 py-0.5 rounded">
                      {selectedOrderForModal.type}
                    </span>
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[10px] font-bold px-2 py-0.5 rounded">
                      {selectedOrderForModal.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Дата заявки: {selectedOrderForModal.orderDate} • Агент: {selectedOrderForModal.agent} ({selectedOrderForModal.agentCode})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedOrderForModal(null)}
                className="text-slate-400 hover:text-white p-1 rounded font-bold text-base"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-4 overflow-y-auto space-y-4 flex-1">
              {/* Client and Logistics Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Торговая точка:</span>
                  <div className="font-bold text-slate-900">{selectedOrderForModal.clientName}</div>
                  <div className="text-[11px] text-slate-600">{selectedOrderForModal.clientAddress}</div>
                  <div className="text-[11px] font-mono text-sky-600">{selectedOrderForModal.phone}</div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Условия оплаты & Цены:</span>
                  <div className="font-semibold text-slate-800">Тип цены: {selectedOrderForModal.priceType}</div>
                  <div className="text-[11px] text-slate-600">Консигнация: {selectedOrderForModal.consignation}</div>
                  <div className="text-[11px] font-bold text-rose-600">
                    Текущий баланс точки: {selectedOrderForModal.balance.toLocaleString()} сум
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Доставка & 1C:</span>
                  <div className="text-[11px] text-slate-700">Город/Сектор: {selectedOrderForModal.city}</div>
                  <div className="text-[11px] text-slate-700">Экспедитор: {selectedOrderForModal.expeditor || 'Не назначен'}</div>
                  <div className="text-[11px] font-mono font-bold text-emerald-700 mt-1">
                    {selectedOrderForModal.comment || 'Готов к отправке в 1С:Предприятие 8.3'}
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 font-bold text-slate-700 flex justify-between items-center">
                  <span>Товарный состав заявки (Номенклатура)</span>
                  <span className="text-[11px] text-slate-500 font-normal">Всего позиций: {selectedOrderForModal.quantity}</span>
                </div>
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-3">№</th>
                      <th className="py-2 px-3">Наименование товара</th>
                      <th className="py-2 px-2 text-center">Ед. изм.</th>
                      <th className="py-2 px-2 text-right">Кол-во</th>
                      <th className="py-2 px-2.5 text-right">Цена</th>
                      <th className="py-2 px-2 text-right">Скидка %</th>
                      <th className="py-2 px-2 text-center">Бонус 10+1</th>
                      <th className="py-2 px-3 text-right">Сумма (сум)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-mono text-slate-400">1</td>
                      <td className="py-2 px-3 font-bold text-slate-800">
                        Семичка Бабочка 100g (Классик)
                        <span className="block text-[10px] text-slate-400 font-normal">SKU-SEM-100 • Код ИКПУ: 10842001001000000</span>
                      </td>
                      <td className="py-2 px-2 text-center">шт.</td>
                      <td className="py-2 px-2 text-right font-mono font-bold">{Math.max(1, selectedOrderForModal.quantity)}</td>
                      <td className="py-2 px-2.5 text-right font-mono font-bold">{(selectedOrderForModal.amount / Math.max(1, selectedOrderForModal.quantity)).toFixed(0)}</td>
                      <td className="py-2 px-2 text-right font-mono text-slate-500">{selectedOrderForModal.discount}%</td>
                      <td className="py-2 px-2 text-center text-emerald-600 font-bold">
                        {selectedOrderForModal.quantity >= 10 ? '+1 акция' : '-'}
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-black text-slate-900">
                        {selectedOrderForModal.amount.toLocaleString()} сум
                      </td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-slate-50 border-t border-slate-200 font-bold">
                    <tr>
                      <td colSpan={7} className="py-2 px-3 text-right text-slate-700">ИТОГО К ОПЛАТЕ:</td>
                      <td className="py-2 px-3 text-right font-mono text-sm text-emerald-800 font-black">
                        {selectedOrderForModal.amount.toLocaleString()} сум
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-between items-center">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    showToast('Печать', `Накладная №${selectedOrderForModal.id} отправлена на печать`, 'success');
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded font-bold flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Печать накладной</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedOrderForModal(null)}
                  className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-bold"
                >
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. CLIENT DOSSIER & DEBT PROFILE MODAL (Карточка клиента) */}
      {selectedClientForModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-2xl flex flex-col font-sans text-xs text-slate-800">
            <div className="bg-[#009688] text-white p-4 rounded-t-xl flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold">Карточка Торговой Точки</h3>
                <p className="text-[11px] text-emerald-100">{selectedClientForModal.clientName}</p>
              </div>
              <button
                onClick={() => setSelectedClientForModal(null)}
                className="text-white hover:text-emerald-100 p-1 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Реквизиты & Контакты</span>
                  <div className="font-bold text-slate-900">{selectedClientForModal.clientName}</div>
                  <div className="text-slate-600">{selectedClientForModal.clientAddress}</div>
                  <div className="font-mono text-sky-600 font-semibold">{selectedClientForModal.phone}</div>
                  <div className="text-[11px] text-slate-500">Код клиента: <span className="font-mono">{selectedClientForModal.clientIdCode}</span></div>
                </div>

                <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-rose-600">Финансовый баланс & Долг</span>
                  <div className="text-xl font-mono font-black text-rose-700">
                    {Math.abs(selectedClientForModal.balance).toLocaleString()} сум (Долг)
                  </div>
                  <div className="text-[11px] text-slate-600">Кредитный лимит: <b className="font-mono">5,000,000 сум</b></div>
                  <div className="text-[11px] text-slate-600">Срок консигнации: <b>7 дней</b></div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">Маршрут & Торговый агент</span>
                <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-700">
                  <div><b>Агент:</b> {selectedClientForModal.agent}</div>
                  <div><b>День визита:</b> {selectedClientForModal.visitDay}</div>
                  <div><b>Город:</b> {selectedClientForModal.city}</div>
                </div>
              </div>
            </div>

            <div className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-end">
              <button
                onClick={() => setSelectedClientForModal(null)}
                className="px-4 py-1.5 bg-[#009688] hover:bg-[#00897b] text-white rounded font-bold"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 9. GPS VISIT VERIFICATION MAP MODAL (Локация визита агента) */}
      {selectedGpsForModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-lg flex flex-col font-sans text-xs text-slate-800">
            <div className="bg-[#0284c7] text-white p-4 rounded-t-xl flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold">GPS Проверка визита агента</h3>
                <p className="text-[11px] text-sky-100">{selectedGpsForModal.clientName} (Заказ #{selectedGpsForModal.id})</p>
              </div>
              <button
                onClick={() => setSelectedGpsForModal(null)}
                className="text-white hover:text-sky-100 p-1 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Simulated Map Visualizer */}
              <div className="w-full h-48 bg-slate-200 rounded-lg border border-slate-300 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative flex flex-col items-center bg-white/90 backdrop-blur-xs p-3 rounded-lg border border-slate-300 shadow-sm text-center">
                  <span className="text-2xl">📍</span>
                  <span className="font-bold text-slate-900">{selectedGpsForModal.clientAddress}</span>
                  <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded mt-1">
                    ✓ Заказ оформлен в радиусе 12 метров от точки
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Координаты:</span>
                  <span className="font-mono font-bold text-slate-800">40.9983° N, 71.6726° E</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Время фиксации GPS:</span>
                  <span className="font-mono font-bold text-slate-800">{selectedGpsForModal.orderDate}</span>
                </div>
              </div>
            </div>

            <div className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-end">
              <button
                onClick={() => setSelectedGpsForModal(null)}
                className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-bold"
              >
                Подтвердить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 10. ASSIGN EXPEDITOR MODAL (Прикрепить экспедитора) */}
      {isAssignExpeditorModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-md flex flex-col font-sans text-xs text-slate-800">
            <div className="bg-[#009688] text-white p-4 rounded-t-xl flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold">Назначение экспедитора на рейс</h3>
                <p className="text-[11px] text-emerald-100">
                  Выбрано заявок: {selectedIds.length > 0 ? selectedIds.length : filteredOrders.length} шт.
                </p>
              </div>
              <button
                onClick={() => setIsAssignExpeditorModalOpen(false)}
                className="text-white hover:text-emerald-100 p-1 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Выберите водителя и автомобиль:</label>
                <select
                  value={selectedExpeditorChoice}
                  onChange={(e) => setSelectedExpeditorChoice(e.target.value)}
                  className="w-full border border-slate-300 rounded p-2 text-xs bg-white font-semibold"
                >
                  <option value="Алимов Сардор (Isuzu 50 A 777 BA)">Алимов Сардор — Isuzu 50 A 777 BA (5 тонн)</option>
                  <option value="Фаррух Каримов (Damas 50 B 123 AA)">Фаррух Каримов — Damas 50 B 123 AA (800 кг)</option>
                  <option value="Жасур Темиров (Labo 50 C 456 BB)">Жасур Темиров — Labo 50 C 456 BB (1.2 тонны)</option>
                  <option value="Отабек Рахимов (Isuzu 50 D 890 CC)">Отабек Рахимов — Isuzu 50 D 890 CC (7 тонн)</option>
                </select>
              </div>
            </div>

            <div className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-end gap-2">
              <button
                onClick={() => setIsAssignExpeditorModalOpen(false)}
                className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 rounded font-semibold"
              >
                Отмена
              </button>
              <button
                onClick={() => {
                  const targetIds = selectedIds.length > 0 ? selectedIds : filteredOrders.map((o) => o.id);
                  setOrdersList((prev) =>
                    prev.map((o) => (targetIds.includes(o.id) ? { ...o, expeditor: selectedExpeditorChoice } : o))
                  );
                  showToast('Экспедитор назначен', `${selectedExpeditorChoice} прикреплен к ${targetIds.length} заявкам`, 'success');
                  setIsAssignExpeditorModalOpen(false);
                }}
                className="px-4 py-1.5 bg-[#009688] hover:bg-[#00897b] text-white rounded font-bold"
              >
                Прикрепить к заявкам
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 11. COLUMNS VISIBILITY MODAL (Показ/Скрытие столбцов) */}
      {isColumnsModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-lg flex flex-col font-sans text-xs text-slate-800">
            <div className="bg-slate-800 text-white p-4 rounded-t-xl flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold">Настройка видимости колонок таблицы</h3>
                <p className="text-[11px] text-slate-400">Выберите столбцы для отображения в реестре SalesDoctor</p>
              </div>
              <button
                onClick={() => setIsColumnsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div className="p-4 max-h-72 overflow-y-auto grid grid-cols-2 gap-2">
              {Object.keys(columnVisibility).map((colKey) => (
                <label key={colKey} className="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={columnVisibility[colKey]}
                    onChange={(e) => setColumnVisibility({ ...columnVisibility, [colKey]: e.target.checked })}
                    className="rounded border-slate-300 text-sky-600"
                  />
                  <span className="font-medium text-slate-700 capitalize">{colKey}</span>
                </label>
              ))}
            </div>

            <div className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-between">
              <button
                onClick={() => {
                  const allVisible: Record<string, boolean> = {};
                  Object.keys(columnVisibility).forEach((k) => (allVisible[k] = true));
                  setColumnVisibility(allVisible);
                }}
                className="text-sky-600 hover:underline font-bold text-[11px]"
              >
                Включить все
              </button>
              <button
                onClick={() => setIsColumnsModalOpen(false)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded font-bold"
              >
                Готово
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 12. TABLE SETTINGS MODAL */}
      {isTableSettingsModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-sm flex flex-col font-sans text-xs text-slate-800">
            <div className="bg-slate-800 text-white p-3.5 rounded-t-xl flex items-center justify-between">
              <h3 className="text-sm font-bold">Параметры реестра заявок</h3>
              <button
                onClick={() => setIsTableSettingsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Плотность строк:</label>
                <select className="w-full border border-slate-300 rounded p-1.5 bg-white">
                  <option>Высокая плотность (SalesDoc High-Density)</option>
                  <option>Стандартная</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Сортировка по умолчанию:</label>
                <select className="w-full border border-slate-300 rounded p-1.5 bg-white">
                  <option>По номеру заявки (Убывание)</option>
                  <option>По времени создания</option>
                  <option>По сумме заказа</option>
                </select>
              </div>
            </div>

            <div className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-end">
              <button
                onClick={() => {
                  showToast('Настройки сохранены', 'Параметры таблицы обновлены', 'success');
                  setIsTableSettingsModalOpen(false);
                }}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded font-bold"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 13. BATCH STATUS CHANGE MODAL */}
      {isStatusChangeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-sm flex flex-col font-sans text-xs text-slate-800">
            <div className="bg-[#22c55e] text-white p-3.5 rounded-t-xl flex items-center justify-between">
              <h3 className="text-sm font-bold">Изменение статуса заявок</h3>
              <button
                onClick={() => setIsStatusChangeModalOpen(false)}
                className="text-white hover:text-emerald-100 p-1 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-slate-600">
                Будет обновлен статус для <b>{selectedIds.length > 0 ? selectedIds.length : filteredOrders.length}</b> заявок:
              </p>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Новый статус:</label>
                <select
                  value={batchNewStatus}
                  onChange={(e) => setBatchNewStatus(e.target.value)}
                  className="w-full border border-slate-300 rounded p-2 bg-white font-bold"
                >
                  <option value="Новый">Новый</option>
                  <option value="В обработке">В обработке</option>
                  <option value="Собран">Собран на складе</option>
                  <option value="Отгружен">Отгружен</option>
                  <option value="Доставлен">Доставлен</option>
                  <option value="Оплачен">Оплачен</option>
                  <option value="Отменен">Отменен</option>
                </select>
              </div>
            </div>

            <div className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-end gap-2">
              <button
                onClick={() => setIsStatusChangeModalOpen(false)}
                className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 rounded font-semibold"
              >
                Отмена
              </button>
              <button
                onClick={() => {
                  const targetIds = selectedIds.length > 0 ? selectedIds : filteredOrders.map((o) => o.id);
                  setOrdersList((prev) =>
                    prev.map((o) => (targetIds.includes(o.id) ? { ...o, status: batchNewStatus } : o))
                  );
                  showToast('Статус обновлен', `${targetIds.length} заявок переведены в статус "${batchNewStatus}"`, 'success');
                  setIsStatusChangeModalOpen(false);
                }}
                className="px-4 py-1.5 bg-[#22c55e] hover:bg-emerald-600 text-white rounded font-bold"
              >
                Применить статус
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
