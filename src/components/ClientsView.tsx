import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Client, CustomerSegment, CustomerType, DayOfWeek, PriceType } from '../types';
import { SupervisorMapView } from './SupervisorMapView';
import {
  Users,
  MapPin,
  Phone,
  DollarSign,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  Building,
  CheckCircle2,
  FileSpreadsheet,
  X,
  CreditCard,
  Calendar,
  Navigation,
  Send,
  Merge,
  Refrigerator,
  Layers,
  QrCode,
  Check,
  MessageSquare,
  Clock,
  ExternalLink,
  ShieldCheck,
  UserCheck,
  Printer,
  Download,
  FileText
} from 'lucide-react';

export const ClientsView: React.FC = () => {
  const {
    clients,
    addClient,
    agents,
    exportToCsv,
    activeSubTab,
    setActiveSubTab,
    getAktSverka,
    showToast,
    t
  } = useApp();

  const currentTab = activeSubTab || 'clients';

  const [searchQuery, setSearchQuery] = useState('');
  const [segmentFilter, setSegmentFilter] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedClientDetail, setSelectedClientDetail] = useState<Client | null>(null);
  const [aktSverkaClient, setAktSverkaClient] = useState<Client | null>(null);

  // Equipment state (Холодильники и стойки)
  const [equipmentList, setEquipmentList] = useState([
    {
      id: 'EQ-801',
      clientName: 'Megapolis Supermarket',
      brand: 'Coca-Cola Double Door 800L',
      serialNo: 'SN-CC-2024-9981',
      temperature: '+3.5 °C',
      installDate: '10.02.2024',
      status: 'Исправен (В сети)',
      purityScore: '100%'
    },
    {
      id: 'EQ-802',
      clientName: 'Zamin Bekat Supermarket',
      brand: 'Dena Juice Stand 4-tier',
      serialNo: 'SN-DN-2025-1102',
      temperature: 'N/A (Стеллаж)',
      installDate: '15.05.2025',
      status: 'Исправен',
      purityScore: '92%'
    },
    {
      id: 'EQ-803',
      clientName: 'Oydina Market 6mikrayon',
      brand: 'Coca-Cola Single Glass 400L',
      serialNo: 'SN-CC-2023-4412',
      temperature: '+4.0 °C',
      installDate: '01.08.2023',
      status: 'Исправен',
      purityScore: '88%'
    }
  ]);

  // Tara / Crates Report State
  const [taraList, setTaraList] = useState([
    {
      clientName: 'Megapolis Supermarket',
      crateType: 'Ящик пластиковый Coca-Cola (24 бут)',
      issuedQty: 50,
      returnedQty: 42,
      debtQty: 8,
      depositAmount: 200000
    },
    {
      clientName: 'Zamin Bekat Supermarket',
      crateType: 'Ящик пластиковый Coca-Cola (24 бут)',
      issuedQty: 30,
      returnedQty: 30,
      debtQty: 0,
      depositAmount: 0
    },
    {
      clientName: 'Shodlik Savdo',
      crateType: 'Поддон деревянный EUR-1',
      issuedQty: 4,
      returnedQty: 2,
      debtQty: 2,
      depositAmount: 180000
    }
  ]);

  // SMS Mailing State
  const [smsText, setSmsText] = useState('Уважаемый партнер! Напоминаем о действующей акции на соки Dena 1+1 до 20 августа. Namdis SFA.');
  const [smsTarget, setSmsTarget] = useState('all');

  // New Client Form State
  const [newName, setNewName] = useState('');
  const [newLegalName, setNewLegalName] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newPhone, setNewPhone] = useState('+998 90 ');
  const [newAddress, setNewAddress] = useState('');
  const [newCity, setNewCity] = useState('Наманган');
  const [newRegion, setNewRegion] = useState('Наманганская обл.');
  const [newCategory, setNewCategory] = useState<CustomerType>('Супермаркет');
  const [newSegment, setNewSegment] = useState<CustomerSegment>('B (Стандарт)');
  const [newPriceType, setNewPriceType] = useState<PriceType>('Асосий Нархи');
  const [newCreditLimit, setNewCreditLimit] = useState<number>(5000000);
  const [newPaymentDays, setNewPaymentDays] = useState<number>(7);
  const [newAgentId, setNewAgentId] = useState<string>(agents[0]?.id || 'ag_1');
  const [newVisitDays, setNewVisitDays] = useState<DayOfWeek[]>(['Пн', 'Чт']);
  const [newInn, setNewInn] = useState('');

  const filteredClients = clients.filter((c) => {
    const matchesSearch =
      searchQuery === '' ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.uid.includes(searchQuery);
    const matchesSegment = segmentFilter === 'all' || c.segment === segmentFilter;
    return matchesSearch && matchesSegment;
  });

  const handleSaveClient = () => {
    if (!newName.trim()) return;
    const ag = agents.find((a) => a.id === newAgentId) || agents[0];

    addClient({
      name: newName,
      legalName: newLegalName || newName,
      contactPerson: newContact,
      phone: newPhone,
      address: newAddress,
      city: newCity,
      region: newRegion,
      type: newCategory,
      segment: newSegment,
      priceType: newPriceType,
      creditLimit: newCreditLimit,
      paymentTermsDays: newPaymentDays,
      assignedAgentId: ag.id,
      assignedAgent: ag.name,
      visitDays: newVisitDays,
      inn: newInn,
      lat: 41.0012 + (Math.random() - 0.5) * 0.05,
      lng: 71.6683 + (Math.random() - 0.5) * 0.05,
      balance: 0,
      activeContract: true
    });

    setIsAddModalOpen(false);
    setNewName('');
    showToast('Клиент добавлен', `Торговая точка "${newName}" успешно заведена в АКБ`, 'success');
  };

  const handleExportClients = () => {
    const headers = ['UID', 'Название ТТ', 'Юр. Лицо', 'ИНН', 'Телефон', 'Адрес', 'Сегмент', 'Тип Цены', 'Агент', 'Баланс (UZS)', 'Кредит Лимит'];
    const rows = filteredClients.map((c) => [
      c.uid,
      `"${c.name}"`,
      `"${c.legalName}"`,
      c.inn || '',
      c.phone,
      `"${c.address}"`,
      c.segment,
      c.priceType,
      `"${c.assignedAgent}"`,
      c.balance,
      c.creditLimit
    ]);
    exportToCsv(`SalesDoc_Clients_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
  };

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-[calc(100vh-2.75rem)] flex flex-col select-none text-slate-800 text-xs">
      {/* SUB-TABS HEADER matching SalesDoc Clients menu */}
      <div className="bg-white border-b border-slate-200 px-3 py-1.5 flex items-center justify-between overflow-x-auto shrink-0 gap-2">
        <div className="flex items-center space-x-1">
          {[
            { id: 'clients', label: 'Клиенты (АКБ)' },
            { id: 'agent-visits', label: 'Визиты агентов' },
            { id: 'equipment', label: 'Оборудования' },
            { id: 'merge-clients', label: 'Объединение клиентов' },
            { id: 'tara-report', label: 'Отчеты по тарам' },
            { id: 'sms', label: 'СМС рассылка' },
            { id: 'pos-stocks', label: 'Остатки в ТТ' },
            { id: 'contacts', label: 'Контакты (ЛПР)' },
            { id: 'idokon-pos', label: 'iDokon POS' }
          ].map((tab) => {
            const isSelected = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#0d9488] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#22c55e] hover:bg-emerald-600 text-white font-bold px-3 py-1 rounded flex items-center gap-1 shadow-2xs text-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Добавить ТТ</span>
          </button>
          <button
            onClick={handleExportClients}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-2.5 py-1 rounded flex items-center gap-1 border border-slate-300 text-xs"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
            <span>Excel</span>
          </button>
        </div>
      </div>

      {/* 1. VIEW: CLIENTS DIRECTORY (АКБ) */}
      {currentTab === 'clients' && (
        <div className="flex-1 p-2 sm:p-3 space-y-2 flex flex-col">
          {/* Filter Toolbar */}
          <div className="bg-white p-2 rounded border border-slate-200 shadow-2xs flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
              <input
                type="text"
                placeholder="Поиск по названию ТТ, UID, телефону, адресу..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-7 pr-2 py-1 bg-slate-50 border border-slate-300 rounded text-xs"
              />
            </div>

            <select
              value={segmentFilter}
              onChange={(e) => setSegmentFilter(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs font-medium"
            >
              <option value="all">Все категории (A/B/C)</option>
              <option value="A (VIP / Крупный опт)">Категория A (VIP)</option>
              <option value="B (Стандарт)">Категория B (Стандарт)</option>
              <option value="C (Мелкая розница)">Категория C (Розница)</option>
            </select>

            <span className="text-slate-500 font-medium">Всего в базе: {filteredClients.length} ТТ</span>
          </div>

          {/* High-density Clients Table */}
          <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex-1">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead className="bg-[#f1f5f9] text-slate-700 font-bold border-b border-slate-200">
                  <tr className="divide-x divide-slate-200">
                    <th className="p-1.5 w-16 text-center">UID</th>
                    <th className="p-1.5">Торговая точка (Название)</th>
                    <th className="p-1.5">Юр. лицо / ИНН</th>
                    <th className="p-1.5">Телефон и контакт</th>
                    <th className="p-1.5">Адрес и район</th>
                    <th className="p-1.5">Агент (ТП)</th>
                    <th className="p-1.5 text-center">Дни визита</th>
                    <th className="p-1.5 text-right">Баланс (Долг)</th>
                    <th className="p-1.5 text-right">Лимит долга</th>
                    <th className="p-1.5 text-center">Тип цены</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredClients.map((client) => {
                    const hasDebt = client.balance > 0;
                    return (
                      <tr
                        key={client.id}
                        onClick={() => setSelectedClientDetail(client)}
                        className="divide-x divide-slate-100 hover:bg-teal-50/40 cursor-pointer transition-colors"
                      >
                        <td className="p-1.5 font-mono font-bold text-teal-800 text-center">{client.uid}</td>
                        <td className="p-1.5 font-bold text-slate-900">
                          <div>{client.name}</div>
                          <div className="text-[9px] text-slate-400 font-normal">{client.type} • {client.segment}</div>
                        </td>
                        <td className="p-1.5 text-slate-600">
                          <div>{client.legalName}</div>
                          <div className="text-[9px] text-slate-400 font-mono">ИНН: {client.inn || 'Не указан'}</div>
                        </td>
                        <td className="p-1.5">
                          <div className="font-semibold text-slate-800">{client.phone}</div>
                          <div className="text-[9px] text-slate-400">{client.contactPerson}</div>
                        </td>
                        <td className="p-1.5 text-slate-600">
                          <div className="truncate max-w-[180px]" title={client.address}>{client.address}</div>
                          <div className="text-[9px] text-slate-400">{client.city}</div>
                        </td>
                        <td className="p-1.5 font-semibold text-slate-800">{client.assignedAgent}</td>
                        <td className="p-1.5 text-center">
                          <div className="flex justify-center gap-0.5">
                            {client.visitDays.map((d, i) => (
                              <span key={i} className="bg-slate-200 text-slate-700 px-1 py-0.2 rounded text-[9px] font-bold">
                                {d}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className={`p-1.5 text-right font-mono font-bold ${hasDebt ? 'text-rose-700' : 'text-emerald-700'}`}>
                          {(client.balance || 0).toLocaleString()} UZS
                        </td>
                        <td className="p-1.5 text-right font-mono text-slate-600">
                          {(client.creditLimit || 0).toLocaleString()} UZS
                        </td>
                        <td className="p-1.5 text-center">
                          <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-bold text-[10px]">
                            {client.priceType}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. VIEW: ВИЗИТЫ АГЕНТОВ (AGENT VISITS) */}
      {currentTab === 'agent-visits' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Журнал визитов полевых агентов (GPS Check-in Log)</h2>
              <p className="text-[11px] text-slate-500">Контроль гео-точек, времени нахождения в ТТ (Dwell time) и результативности визитов</p>
            </div>
            <button
              onClick={() => showToast('Маршрут проверен', 'Все агенты находятся на запланированных маршрутах', 'success')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs"
            >
              Проверить GPS соответствие
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Время визита</th>
                  <th className="p-2.5">Торговый агент</th>
                  <th className="p-2.5">Торговая точка</th>
                  <th className="p-2.5">Длительность</th>
                  <th className="p-2.5">GPS Точность</th>
                  <th className="p-2.5">Заказ оформлен</th>
                  <th className="p-2.5 text-right">Сумма заказа</th>
                  <th className="p-2.5 text-center">Фотоотчет</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { time: '15.08 12:04', agent: 'Bekzod Jo\'rayev (ТП3)', client: 'Zamin Bekat Supermarket', duration: '14 мин', gps: 'В радиусе (12м)', order: 'Да (ORD-002)', sum: 890000, photo: '2 фото' },
                  { time: '15.08 11:35', agent: 'Bekzod Jo\'rayev (ТП3)', client: 'Oydina Market 6mikrayon', duration: '8 мин', gps: 'В радиусе (5м)', order: 'Отказ (Лимит долга)', sum: 0, photo: '1 фото' },
                  { time: '15.08 10:15', agent: 'Alisher Qodirov (ТП1)', client: 'Megapolis Supermarket', duration: '22 мин', gps: 'В радиусе (8м)', order: 'Да (ORD-001)', sum: 1450000, photo: '3 фото' }
                ].map((v, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="p-2.5 font-mono text-slate-500">{v.time}</td>
                    <td className="p-2.5 font-bold text-slate-900">{v.agent}</td>
                    <td className="p-2.5 font-semibold text-slate-800">{v.client}</td>
                    <td className="p-2.5 text-slate-600">{v.duration}</td>
                    <td className="p-2.5 text-emerald-700 font-bold text-[11px]">✓ {v.gps}</td>
                    <td className="p-2.5 font-medium">{v.order}</td>
                    <td className="p-2.5 text-right font-mono font-bold text-slate-900">{v.sum > 0 ? `${(v.sum || 0).toLocaleString()} UZS` : '—'}</td>
                    <td className="p-2.5 text-center">
                      <span className="bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold text-[10px]">
                        {v.photo}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. VIEW: ОБОРУДОВАНИЯ (EQUIPMENT) */}
      {currentTab === 'equipment' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Торговое оборудование (Холодильники, стеллажи, дисплеи)</h2>
              <p className="text-[11px] text-slate-500">Учет серийных номеров, температурных датчиков IoT и контроль чистоты полок</p>
            </div>
            <button
              onClick={() => showToast('Оборудование', 'Форма привязки нового холодильника к ТТ открыта', 'info')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Добавить оборудование</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Код</th>
                  <th className="p-2.5">Торговая точка</th>
                  <th className="p-2.5">Модель / Бренд</th>
                  <th className="p-2.5">Серийный номер</th>
                  <th className="p-2.5 text-center">Температура</th>
                  <th className="p-2.5">Дата установки</th>
                  <th className="p-2.5 text-center">Чистота</th>
                  <th className="p-2.5 text-center">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {equipmentList.map((eq) => (
                  <tr key={eq.id} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold font-mono text-teal-700">{eq.id}</td>
                    <td className="p-2.5 font-bold text-slate-900">{eq.clientName}</td>
                    <td className="p-2.5 font-semibold text-slate-800">{eq.brand}</td>
                    <td className="p-2.5 font-mono text-slate-500">{eq.serialNo}</td>
                    <td className="p-2.5 text-center font-mono font-bold text-teal-800">{eq.temperature}</td>
                    <td className="p-2.5 text-slate-600">{eq.installDate}</td>
                    <td className="p-2.5 text-center font-bold text-emerald-700">{eq.purityScore}</td>
                    <td className="p-2.5 text-center">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                        {eq.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. VIEW: ОТЧЕТЫ ПО ТАРАМ (TARA REPORT) */}
      {currentTab === 'tara-report' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Баланс оборотной тары и ящиков (Crates Ledger)</h2>
              <p className="text-[11px] text-slate-500">Учет выданной и возвращенной возвратной тары по клиентам с залоговой стоимостью</p>
            </div>
            <button
              onClick={() => showToast('Акт сверки тары', 'Акт сверки по тарам отправлен клиентам через SMS/Telegram', 'success')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs"
            >
              Сформировать акт сверки тары
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Клиент</th>
                  <th className="p-2.5">Тип тары</th>
                  <th className="p-2.5 text-right">Выдано (шт)</th>
                  <th className="p-2.5 text-right">Возвращено (шт)</th>
                  <th className="p-2.5 text-right font-bold text-rose-700">Долг по таре (шт)</th>
                  <th className="p-2.5 text-right">Залоговая сумма (UZS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {taraList.map((t, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-2.5 font-sans font-bold text-slate-900">{t.clientName}</td>
                    <td className="p-2.5 font-sans text-slate-700">{t.crateType}</td>
                    <td className="p-2.5 text-right">{t.issuedQty}</td>
                    <td className="p-2.5 text-right text-emerald-700 font-bold">{t.returnedQty}</td>
                    <td className="p-2.5 text-right font-black text-rose-700">{t.debtQty} шт</td>
                    <td className="p-2.5 text-right font-bold text-slate-900">{(t.depositAmount || 0).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. VIEW: СМС РАССЫЛКА (SMS MAILING) */}
      {currentTab === 'sms' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200">
            <h2 className="font-bold text-slate-900 text-sm">SMS рассылка и уведомления клиентам (Eskiz.uz Gateway)</h2>
            <p className="text-[11px] text-slate-500">Массовое информирование магазинов об акциях, прайс-листах и напоминание о дебиторской задолженности</p>
          </div>

          <div className="bg-white rounded border border-slate-200 p-4 space-y-3 max-w-2xl">
            <div>
              <label className="block font-bold text-slate-800 text-xs mb-1">Получатели рассылки:</label>
              <select
                value={smsTarget}
                onChange={(e) => setSmsTarget(e.target.value)}
                className="w-full border border-slate-300 rounded p-2 text-xs font-semibold"
              >
                <option value="all">Всем клиентам в АКБ ({clients.length} магазинов)</option>
                <option value="debt">Только клиентам с просроченным долгом (12 ТТ)</option>
                <option value="vip">VIP клиентам Категории A (8 ТТ)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-800 text-xs mb-1">Текст SMS сообщения:</label>
              <textarea
                rows={4}
                value={smsText}
                onChange={(e) => setSmsText(e.target.value)}
                className="w-full border border-slate-300 rounded p-2 text-xs"
              />
              <div className="text-[11px] text-slate-400 text-right mt-0.5">
                Символов: {smsText.length} (1 SMS часть) • Стоимость: ~45 сум / SMS
              </div>
            </div>

            <button
              onClick={() => showToast('SMS отправлено', `Сообщения успешно поставлены в очередь шлюза Eskiz.uz для ${clients.length} клиентов`, 'success')}
              className="bg-[#0d9488] hover:bg-teal-700 text-white font-bold px-4 py-2 rounded text-xs flex items-center gap-1.5 shadow-2xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Запустить рассылку</span>
            </button>
          </div>
        </div>
      )}

      {/* 6. VIEW: ОБЪЕДИНЕНИЕ КЛИЕНТОВ (MERGE CLIENTS) */}
      {currentTab === 'merge-clients' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200">
            <h2 className="font-bold text-slate-900 text-sm">Объединение дубликатов клиентов (Data Deduplication)</h2>
            <p className="text-[11px] text-slate-500">Слияние истории заказов и оплат при случайном повторном заведении одной торговой точки</p>
          </div>

          <div className="bg-white rounded border border-slate-200 p-4 space-y-3 max-w-xl">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-800 text-xs mb-1">Основная ТТ (Остается в базе):</label>
                <select className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold">
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.uid})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-rose-800 text-xs mb-1">Дубликат (Будет объединен):</label>
                <select className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold">
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.uid})</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={() => showToast('Слияние завершено', 'История заказов и балансы успешно объединены', 'success')}
              className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded text-xs flex items-center gap-1.5"
            >
              <Merge className="w-3.5 h-3.5" />
              <span>Выполнить объединение</span>
            </button>
          </div>
        </div>
      )}

      {/* 7. VIEW: iDOKON POS INTEGRATION */}
      {currentTab === 'idokon-pos' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200">
            <h2 className="font-bold text-slate-900 text-sm">Интеграция с iDokon POS кассами в магазинах</h2>
            <p className="text-[11px] text-slate-500">Прямой обмен чеками, онлайн остатками магазина и автоматическое формирование авто-заказов (VMI)</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded border border-slate-200 space-y-2">
              <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <QrCode className="w-5 h-5 text-teal-600" />
                <span>Подключение кассового терминала</span>
              </div>
              <p className="text-slate-500 text-xs">Магазин сканирует QR-код из приложения iDokon POS для синхронизации номенклатуры Namdis</p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded flex justify-center">
                <div className="w-28 h-28 bg-slate-900 text-white flex items-center justify-center font-mono text-center text-[10px] p-2 rounded">
                  [QR-CODE IDOKON-NAMDIS-SFA-2026]
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded border border-slate-200 space-y-2">
              <div className="font-bold text-slate-900 text-sm">Подключенные POS-терминалы</div>
              <div className="space-y-1.5">
                {[
                  { pos: 'iDokon Terminal #014', shop: 'Megapolis Supermarket', status: 'Онлайн (Синхр: 1 мин назад)' },
                  { pos: 'iDokon Terminal #089', shop: 'Zamin Bekat Supermarket', status: 'Онлайн (Синхр: 5 мин назад)' }
                ].map((t, idx) => (
                  <div key={idx} className="p-2 bg-slate-50 border border-slate-200 rounded flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-slate-800">{t.pos}</div>
                      <div className="text-slate-500 text-[11px]">{t.shop}</div>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FALLBACK FOR OTHER CLIENT SUBTABS */}
      {currentTab !== 'clients' && currentTab !== 'agent-visits' && currentTab !== 'equipment' && currentTab !== 'tara-report' && currentTab !== 'sms' && currentTab !== 'merge-clients' && currentTab !== 'idokon-pos' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">
                {currentTab.toUpperCase().replace('-', ' ')}
              </h2>
              <p className="text-[11px] text-slate-500">Справочник клиентов и контактов</p>
            </div>
            <button
              onClick={() => showToast('Обновлено', 'Список синхронизирован', 'success')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs"
            >
              Обновить
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 p-6 text-center text-slate-600 space-y-2">
            <Users className="w-10 h-10 text-teal-600 mx-auto" />
            <div className="font-bold text-slate-800">Раздел управления клиентами активен</div>
          </div>
        </div>
      )}

      {/* ADD CLIENT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-lg w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in max-h-[90vh] overflow-y-auto">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Заведение новой торговой точки (АКБ)</span>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Название магазина (Вывеска):</label>
                <input
                  type="text"
                  placeholder="Например: Supermarket Asia"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Юридическое лицо:</label>
                  <input
                    type="text"
                    placeholder='ООО "Asia Trade"'
                    value={newLegalName}
                    onChange={(e) => setNewLegalName(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">ИНН:</label>
                  <input
                    type="text"
                    placeholder="305123456"
                    value={newInn}
                    onChange={(e) => setNewInn(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Контактное лицо (ЛПР):</label>
                  <input
                    type="text"
                    placeholder="Имя директора / товароведа"
                    value={newContact}
                    onChange={(e) => setNewContact(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Телефон:</label>
                  <input
                    type="text"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Адрес ТТ:</label>
                <input
                  type="text"
                  placeholder="ул. Бобура, ориентир Горбольница"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Назначенный агент (ТП):</label>
                  <select
                    value={newAgentId}
                    onChange={(e) => setNewAgentId(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold"
                  >
                    {agents.map((ag) => (
                      <option key={ag.id} value={ag.id}>{ag.code} - {ag.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Категория точки:</label>
                  <select
                    value={newSegment}
                    onChange={(e) => setNewSegment(e.target.value as CustomerSegment)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold"
                  >
                    <option value="A (VIP / Крупный опт)">A (VIP)</option>
                    <option value="B (Стандарт)">B (Стандарт)</option>
                    <option value="C (Мелкая розница)">C (Розница)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Кредитный лимит (UZS):</label>
                  <input
                    type="number"
                    value={newCreditLimit}
                    onChange={(e) => setNewCreditLimit(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Срок отсрочки (дней):</label>
                  <input
                    type="number"
                    value={newPaymentDays}
                    onChange={(e) => setNewPaymentDays(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600"
              >
                Отмена
              </button>
              <button
                onClick={handleSaveClient}
                className="bg-[#22c55e] hover:bg-emerald-600 text-white px-4 py-1.5 rounded font-bold"
              >
                Сохранить ТТ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CLIENT 360 PASSPORT MODAL */}
      {selectedClientDetail && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-5 space-y-4 font-sans text-xs">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">{selectedClientDetail.name}</h3>
                  <span className="bg-teal-100 text-teal-800 font-mono font-bold px-2 py-0.5 rounded text-[10px]">
                    UID: {selectedClientDetail.uid}
                  </span>
                  <span className="bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded text-[10px]">
                    {selectedClientDetail.segment}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">{selectedClientDetail.legalName} • ИНН: {selectedClientDetail.inn || '304918234'}</p>
              </div>
              <button
                onClick={() => setSelectedClientDetail(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-base"
              >
                ✕
              </button>
            </div>

            {/* Financial Overview Cards */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className={`p-3 rounded-lg border ${(selectedClientDetail.balance || 0) > 0 ? 'bg-rose-50 border-rose-200 text-rose-950' : 'bg-emerald-50 border-emerald-200 text-emerald-950'}`}>
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Текущий долг:</span>
                <div className="text-base font-black font-mono mt-0.5">
                  {(selectedClientDetail.balance || 0).toLocaleString()} сум
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Отсрочка: {selectedClientDetail.paymentDays || 14} дней</div>
              </div>

              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Кредитный лимит:</span>
                <div className="text-base font-black font-mono mt-0.5">
                  {(selectedClientDetail.creditLimit || 15000000).toLocaleString()} сум
                </div>
                <div className="text-[10px] text-emerald-600 font-bold mt-1">
                  Свободно: {((selectedClientDetail.creditLimit || 15000000) - (selectedClientDetail.balance || 0)).toLocaleString()} сум
                </div>
              </div>

              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Тип цен / Прайс:</span>
                <div className="text-base font-bold mt-0.5 text-slate-900">
                  {selectedClientDetail.priceType || 'Асосий Нархи'}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">ТП: {selectedClientDetail.assignedAgent || 'Агент'}</div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 border border-slate-200 rounded-lg p-3 bg-slate-50/50">
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1">Контакты и адрес</h4>
                <div className="space-y-1 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-mono font-bold">{selectedClientDetail.phone}</span>
                    <span className="text-slate-400">({selectedClientDetail.contactPerson})</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{selectedClientDetail.address}, {selectedClientDetail.city}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Navigation className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-mono text-slate-500">GPS: {selectedClientDetail.lat.toFixed(5)}, {selectedClientDetail.lng.toFixed(5)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1">Дни визитов и логистика</h4>
                <div className="space-y-1 text-[11px]">
                  <div>
                    <span className="text-slate-500">График посещений ТП:</span>
                    <div className="flex gap-1 mt-1">
                      {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'].map((d) => {
                        const active = selectedClientDetail.visitDays.includes(d as any);
                        return (
                          <span
                            key={d}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              active ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-400'
                            }`}
                          >
                            {d}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <div className="pt-1">
                    <span className="text-slate-500">Радиус геозоны чекина:</span>
                    <span className="font-mono font-bold text-slate-800 ml-1.5">50 метров</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setAktSverkaClient(selectedClientDetail);
                  }}
                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 rounded font-semibold flex items-center gap-1 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Акт сверки (Solishtirma dalolatnoma)</span>
                </button>
                <button
                  onClick={() => {
                    showToast('SMS отправлено', `Счет на оплату и сверка отправлены на номер ${selectedClientDetail.phone}`, 'info');
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded font-semibold text-slate-700 flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5 text-sky-600" />
                  <span>Отправить счет в SMS</span>
                </button>
              </div>

              <button
                onClick={() => setSelectedClientDetail(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 rounded font-bold text-white shadow-xs"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AKT SVERKI (MUTUAL SETTLEMENTS LEDGER) MODAL */}
      {aktSverkaClient && (() => {
        const statement = getAktSverka(aktSverkaClient.id);

        const handleExportAktCsv = () => {
          exportToCsv(
            `Akt_Sverki_${aktSverkaClient.uid}`,
            statement.rows.map((r) => [
              r.date,
              r.docType,
              r.docNumber,
              r.debit,
              r.credit,
              r.runningBalance,
              r.comment || ''
            ]),
            ['Дата', 'Тип документа', 'Номер', 'Дебет (Отгрузка)', 'Кредит (Оплата)', 'Сальдо', 'Примечание']
          );
        };

        return (
          <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto">
            <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto p-5 space-y-4 font-sans text-xs flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-700 flex items-center justify-center text-white">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Акт сверки взаимных расчетов (Solishtirma dalolatnoma)
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Период: 01.08.2026 — 31.08.2026 • Между ООО &quot;DistriCore FMCG&quot; и {aktSverkaClient.name} (ИНН: {aktSverkaClient.inn || '304918234'})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded font-semibold text-slate-700 flex items-center gap-1"
                    title="Печать"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Печать</span>
                  </button>
                  <button
                    onClick={handleExportAktCsv}
                    className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold flex items-center gap-1"
                    title="Экспорт в Excel"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Excel</span>
                  </button>
                  <button
                    onClick={() => setAktSverkaClient(null)}
                    className="text-slate-400 hover:text-slate-700 font-bold text-lg ml-2"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Balance Summary Header */}
              <div className="grid grid-cols-4 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 text-center">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Начальное сальдо:</span>
                  <span className="font-bold font-mono text-slate-800">{Math.abs(statement.startingBalance).toLocaleString()} UZS</span>
                  <span className="text-[9px] text-rose-600 block">(Долг клиента)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Всего отгружено (Дебет):</span>
                  <span className="font-bold font-mono text-rose-700">{statement.totalDebit.toLocaleString()} UZS</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Всего оплачено (Кредит):</span>
                  <span className="font-bold font-mono text-emerald-700">{statement.totalCredit.toLocaleString()} UZS</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Конечное сальдо:</span>
                  <span className="font-black font-mono text-slate-900">{Math.abs(statement.endingBalance).toLocaleString()} UZS</span>
                  <span className="text-[9px] text-rose-600 block">(В пользу Дистрибьютора)</span>
                </div>
              </div>

              {/* Transactions Ledger Table */}
              <div className="flex-1 overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr className="divide-x divide-slate-200">
                      <th className="p-2 w-28">Дата</th>
                      <th className="p-2">Документ / Операция</th>
                      <th className="p-2 w-28">Номер</th>
                      <th className="p-2 text-right w-32">Дебет (Отгрузка)</th>
                      <th className="p-2 text-right w-32">Кредит (Оплата)</th>
                      <th className="p-2 text-right w-32">Сальдо</th>
                      <th className="p-2">Примечание</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {statement.rows.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-4 text-center text-slate-400">
                          За выбранный период движений не зафиксировано
                        </td>
                      </tr>
                    ) : (
                      statement.rows.map((row) => (
                        <tr key={row.id} className="divide-x divide-slate-100 hover:bg-slate-50">
                          <td className="p-2 font-mono text-slate-600">{row.date}</td>
                          <td className="p-2 font-semibold text-slate-800">
                            <span className={`inline-block w-2 h-2 rounded-full mr-1.5 ${row.debit > 0 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                            {row.docType}
                          </td>
                          <td className="p-2 font-mono font-bold text-slate-700">{row.docNumber}</td>
                          <td className="p-2 text-right font-mono text-slate-900">
                            {row.debit > 0 ? `${row.debit.toLocaleString()} сум` : '-'}
                          </td>
                          <td className="p-2 text-right font-mono font-bold text-emerald-700">
                            {row.credit > 0 ? `${row.credit.toLocaleString()} сум` : '-'}
                          </td>
                          <td className="p-2 text-right font-mono font-bold text-slate-900">
                            {Math.abs(row.runningBalance).toLocaleString()} сум
                          </td>
                          <td className="p-2 text-slate-500 text-[10px]">{row.comment}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                  <tfoot className="bg-slate-100 font-bold border-t border-slate-300">
                    <tr className="divide-x divide-slate-200">
                      <td colSpan={3} className="p-2 text-right uppercase text-slate-600">Итого за период:</td>
                      <td className="p-2 text-right font-mono text-slate-900">{statement.totalDebit.toLocaleString()} сум</td>
                      <td className="p-2 text-right font-mono text-emerald-700">{statement.totalCredit.toLocaleString()} сум</td>
                      <td className="p-2 text-right font-mono text-slate-900">{Math.abs(statement.endingBalance).toLocaleString()} сум</td>
                      <td className="p-2"></td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Signatures & Stamp area */}
              <div className="grid grid-cols-2 gap-6 pt-3 border-t border-slate-200 text-[11px] text-slate-600">
                <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-3">
                  <div className="font-bold text-slate-800">От Дистрибьютора: ООО &quot;DistriCore FMCG&quot;</div>
                  <div>Гл. бухгалтер: ___________________ (Шахло А.)</div>
                  <div className="text-[10px] text-slate-400">М.П. (Печать предприятия)</div>
                </div>
                <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-3">
                  <div className="font-bold text-slate-800">От Контрагента: {aktSverkaClient.name}</div>
                  <div>Руководитель / Товаровед: ___________________ ({aktSverkaClient.contactPerson})</div>
                  <div className="text-[10px] text-slate-400">М.П. (Печать / Подпись)</div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
