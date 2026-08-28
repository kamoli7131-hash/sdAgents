import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Agent, UserRole } from '../types';
import {
  Users,
  Award,
  Phone,
  MapPin,
  BatteryCharging,
  Plus,
  Search,
  CheckCircle2,
  TrendingUp,
  X,
  Target,
  Camera,
  Calendar,
  Layers,
  Sparkles,
  Truck,
  ShieldAlert,
  UserCheck,
  CheckSquare,
  DollarSign,
  Sliders,
  FileSpreadsheet,
  Clock,
  Zap,
  Edit2,
  Trash2,
  Navigation,
  Key,
  Shield,
  Activity
} from 'lucide-react';

export const TeamView: React.FC = () => {
  const {
    agents,
    plans,
    visits,
    showToast,
    activeSubTab,
    setActiveSubTab,
    exportToCsv,
    addAgent,
    updateAgent,
    deleteAgent,
    updatePlan
  } = useApp();

  const currentTab = activeSubTab || 'agents';

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddAgentOpen, setIsAddAgentOpen] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const [selectedAgentDetails, setSelectedAgentDetails] = useState<Agent | null>(null);

  // Expeditors (Водители-экспедиторы) State
  const [expeditorsList, setExpeditorsList] = useState([
    {
      id: 'EXP-1',
      name: 'Мансур Рахимов',
      phone: '+998 91 234 56 78',
      carModel: 'ISUZU NPR 75 (Фургон 5т)',
      carPlate: '50 A 777 BA',
      assignedZone: 'Наманган Центр + Учкурган',
      ordersToday: 24,
      deliveredToday: 21,
      cashCollected: 14500000,
      status: 'На маршруте'
    },
    {
      id: 'EXP-2',
      name: 'Шокир Турсунов',
      phone: '+998 93 456 12 34',
      carModel: 'ISUZU 4HK1 (Рефрижератор 3.5т)',
      carPlate: '50 B 123 AA',
      assignedZone: 'Туракурган + Чуст + Пап',
      ordersToday: 18,
      deliveredToday: 18,
      cashCollected: 9800000,
      status: 'Маршрут завершен'
    },
    {
      id: 'EXP-3',
      name: 'Ойбек Халилов',
      phone: '+998 90 987 65 43',
      carModel: 'Labo Фургон 0.8т',
      carPlate: '50 C 456 BB',
      assignedZone: 'Срочная экспресс-доставка (Наманган)',
      ordersToday: 12,
      deliveredToday: 10,
      cashCollected: 4200000,
      status: 'На маршруте'
    }
  ]);

  const [isAddExpeditorOpen, setIsAddExpeditorOpen] = useState(false);
  const [newExpName, setNewExpName] = useState('');
  const [newExpPhone, setNewExpPhone] = useState('+998 9');
  const [newExpCar, setNewExpCar] = useState('ISUZU NPR (5т)');
  const [newExpPlate, setNewExpPlate] = useState('50 A 123 AA');
  const [newExpZone, setNewExpZone] = useState('Наманган Районы');

  // Supervisors State
  const [supervisorsList, setSupervisorsList] = useState([
    {
      id: 'SV-1',
      name: 'Фарход Каримов',
      team: 'Группа Наманган-1 (5 ТП)',
      planTarget: 250000000,
      planFact: 238000000,
      compliance: '95.2%',
      auditsDone: 42,
      phone: '+998 90 111 22 33'
    },
    {
      id: 'SV-2',
      name: 'Сардор Алиев',
      team: 'Группа Районы (Пап, Чуст, Туракурган) (4 ТП)',
      planTarget: 180000000,
      planFact: 176500000,
      compliance: '98.1%',
      auditsDone: 36,
      phone: '+998 91 333 44 55'
    }
  ]);

  const [isAddSupervisorOpen, setIsAddSupervisorOpen] = useState(false);
  const [newSvName, setNewSvName] = useState('');
  const [newSvTeam, setNewSvTeam] = useState('Группа Восток');
  const [newSvPhone, setNewSvPhone] = useState('+998 90 ');
  const [newSvTarget, setNewSvTarget] = useState(200000000);

  // Tasks & Instructions State
  const [tasksList, setTasksList] = useState([
    {
      id: 'TSK-101',
      title: 'Увеличить дистрибьюцию Dena 1.0L в VIP точках',
      assignedTo: 'Alisher Qodirov (ТП1)',
      dueDate: '16.08.2026',
      priority: 'Высокий',
      status: 'В работе',
      targetOutlets: '15 ТТ'
    },
    {
      id: 'TSK-102',
      title: 'Проверить установку новых ценников на RC Cola',
      assignedTo: 'Bekzod Jo\'rayev (ТП3)',
      dueDate: '15.08.2026',
      priority: 'Срочно',
      status: 'Выполнено',
      targetOutlets: '20 ТТ'
    },
    {
      id: 'TSK-103',
      title: 'Собрать дебиторку свыше 14 дней в р. Туракурган',
      assignedTo: 'Bekzod Jo\'rayev (ТП3)',
      dueDate: '17.08.2026',
      priority: 'Срочно',
      status: 'В работе',
      targetOutlets: '8 ТТ'
    },
    {
      id: 'TSK-104',
      title: 'Презентовать новую акцию 10+1 на Coca-Cola 1.5L',
      assignedTo: 'Sardor Vohidov (ТП2)',
      dueDate: '18.08.2026',
      priority: 'Средний',
      status: 'В работе',
      targetOutlets: '25 ТТ'
    }
  ]);

  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAgent, setNewTaskAgent] = useState('Alisher Qodirov (ТП1)');
  const [newTaskDate, setNewTaskDate] = useState('18.08.2026');
  const [newTaskPriority, setNewTaskPriority] = useState('Высокий');
  const [newTaskOutlets, setNewTaskOutlets] = useState('10 ТТ');

  // Agent Form State
  const [formAgentName, setFormAgentName] = useState('');
  const [formAgentCode, setFormAgentCode] = useState('ТП-6');
  const [formAgentPhone, setFormAgentPhone] = useState('+998 90 ');
  const [formAgentRegion, setFormAgentRegion] = useState('Наманган Центр');
  const [formAgentRole, setFormAgentRole] = useState<'ТП' | 'Супервайзер' | 'Экспедитор' | 'Мерчендайзер'>('ТП');
  const [formAgentSupervisor, setFormAgentSupervisor] = useState('Фарход Каримов');
  const [formAgentPlan, setFormAgentPlan] = useState<number>(3500000);

  const handleOpenAddAgent = () => {
    setEditingAgent(null);
    setFormAgentName('');
    setFormAgentCode(`ТП-${agents.length + 1}`);
    setFormAgentPhone('+998 9');
    setFormAgentRegion('Наманган (Новый маршрут)');
    setFormAgentRole('ТП');
    setFormAgentSupervisor('Фарход Каримов');
    setFormAgentPlan(3500000);
    setIsAddAgentOpen(true);
  };

  const handleOpenEditAgent = (agent: Agent) => {
    setEditingAgent(agent);
    setFormAgentName(agent.name);
    setFormAgentCode(agent.code);
    setFormAgentPhone(agent.phone);
    setFormAgentRegion(agent.cityRegion);
    setFormAgentRole(agent.role);
    setFormAgentSupervisor(agent.supervisor || 'Фарход Каримов');
    setFormAgentPlan(agent.todayPlanAmount || 3500000);
    setIsAddAgentOpen(true);
  };

  const handleSaveAgent = () => {
    if (!formAgentName.trim()) {
      showToast('Ошибка', 'Укажите ФИО сотрудника', 'error');
      return;
    }

    if (editingAgent) {
      updateAgent(editingAgent.id, {
        name: formAgentName,
        code: formAgentCode,
        phone: formAgentPhone,
        cityRegion: formAgentRegion,
        role: formAgentRole,
        supervisor: formAgentSupervisor,
        todayPlanAmount: formAgentPlan
      });
      showToast('Сотрудник обновлен', `Данные ${formAgentName} успешно сохранены`, 'success');
    } else {
      addAgent({
        name: formAgentName,
        code: formAgentCode,
        phone: formAgentPhone,
        cityRegion: formAgentRegion,
        role: formAgentRole,
        supervisor: formAgentSupervisor,
        supervisorId: 'SV-1',
        todayPlanAmount: formAgentPlan,
        todayActualAmount: 0,
        todayOrdersCount: 0,
        todayVisitedCount: 0,
        totalPointsToday: 25,
        batteryLevel: 98,
        isOnline: true,
        isDayStarted: true,
        dayStartTime: '08:30',
        lastGps: { lat: 40.9983, lng: 71.6726, time: '10 минут назад', address: 'Наманган' },
        currentRouteIds: ['route_1']
      });
    }

    setIsAddAgentOpen(false);
  };

  const handleDeleteAgent = (agentId: string, agentName: string) => {
    if (confirm(`Вы уверены, что хотите удалить сотрудника ${agentName}?`)) {
      deleteAgent(agentId);
    }
  };

  const handleToggleAgentDay = (agent: Agent) => {
    const nextStatus = !agent.isDayStarted;
    updateAgent(agent.id, {
      isDayStarted: nextStatus,
      dayStartTime: nextStatus ? '08:45' : undefined
    });
    showToast(
      nextStatus ? 'Смена открыта' : 'Смена закрыта',
      `Агент ${agent.name}: статус рабочего дня изменен`,
      'info'
    );
  };

  const handleExportAgents = () => {
    const headers = ['Табельный Код', 'ФИО Агента', 'Телефон', 'Маршрут', 'Роль', 'Супервайзер', 'План на день (UZS)', 'Факт (UZS)', 'Заказов', 'Визитов', 'Заряд батареи', 'Статус смены'];
    const rows = agents.map((ag) => [
      ag.code,
      `"${ag.name}"`,
      ag.phone,
      `"${ag.cityRegion}"`,
      ag.role,
      `"${ag.supervisor}"`,
      ag.todayPlanAmount,
      ag.todayActualAmount,
      ag.todayOrdersCount,
      ag.todayVisitedCount,
      `${ag.batteryLevel}%`,
      ag.isDayStarted ? 'Смена открыта' : 'Не на смене'
    ]);
    exportToCsv('SalesDoc_Штат_Агентов', rows, headers);
  };

  const filteredAgents = agents.filter(
    (ag) =>
      ag.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ag.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ag.cityRegion.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-[calc(100vh-2.75rem)] flex flex-col select-none text-slate-800 text-xs">
      {/* SUB-TABS HEADER matching SalesDoc Team Menu */}
      <div className="bg-white border-b border-slate-200 px-3 py-2 flex items-center justify-between overflow-x-auto shrink-0 gap-2">
        <div className="flex items-center space-x-1">
          {[
            { id: 'agents', label: 'Торговые агенты (ТП)' },
            { id: 'expeditors', label: 'Экспедиторы / Водители' },
            { id: 'supervisors', label: 'Супервайзеры' },
            { id: 'kpi-agents', label: 'KPI и Планы агентов' },
            { id: 'kpi-supervisors', label: 'KPI супервайзеров' },
            { id: 'kpi-expeditors', label: 'KPI экспедиторов' },
            { id: 'product-distribution', label: 'Распределение SKU' },
            { id: 'tasks', label: 'Поручения и задачи' }
          ].map((tab) => {
            const isSelected = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-3 py-1.5 rounded text-xs font-bold transition-colors whitespace-nowrap ${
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
            onClick={handleOpenAddAgent}
            className="bg-[#0d9488] hover:bg-teal-700 text-white font-bold px-3 py-1.5 rounded flex items-center gap-1 shadow-2xs text-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Добавить сотрудника</span>
          </button>
        </div>
      </div>

      {/* 1. VIEW: ТОРГОВЫЕ АГЕНТЫ (AGENTS DIRECTORY & FULL CRUD LIST) */}
      {currentTab === 'agents' && (
        <div className="flex-1 p-3 sm:p-4 space-y-3 flex flex-col">
          <div className="bg-white p-3 rounded border border-slate-200 shadow-2xs flex flex-wrap justify-between items-center gap-2">
            <div className="flex items-center gap-2 flex-1 min-w-[240px]">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Поиск по ФИО, табельному коду, маршруту или району..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-teal-500"
                />
              </div>
              <span className="text-slate-500 font-bold bg-slate-100 px-2.5 py-1.5 rounded text-xs">
                Всего ТП: {filteredAgents.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExportAgents}
                className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>Экспорт в Excel</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex-1">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#f1f5f9] text-slate-700 font-bold border-b border-slate-200">
                  <tr className="divide-x divide-slate-200">
                    <th className="p-2 w-14 text-center">Код</th>
                    <th className="p-2">ФИО Торгового представителя</th>
                    <th className="p-2">Телефон / Связь</th>
                    <th className="p-2">Сектор / Маршрут</th>
                    <th className="p-2 text-center">План (День)</th>
                    <th className="p-2 text-right">Факт (День)</th>
                    <th className="p-2 text-center">Заказов / Визитов</th>
                    <th className="p-2 text-center">Батарея</th>
                    <th className="p-2 text-center">Смена</th>
                    <th className="p-2 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAgents.map((ag) => {
                    const agentPlan = plans.find((p) => p.agentId === ag.id);
                    const target = ag.todayPlanAmount || 3500000;
                    const fact = ag.todayActualAmount || 0;
                    const pct = target > 0 ? Math.round((fact / target) * 100) : 0;
                    return (
                      <tr key={ag.id} className="divide-x divide-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="p-2 font-bold font-mono text-teal-800 text-center">{ag.code}</td>
                        <td className="p-2">
                          <div className="font-bold text-slate-900">{ag.name}</div>
                          <div className="text-[10px] text-slate-500 flex items-center gap-1">
                            <span className={`w-1.5 h-1.5 rounded-full ${ag.isOnline ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                            <span>{ag.isOnline ? 'Online (GPS активен)' : 'Offline'}</span>
                            <span>• СВ: {ag.supervisor || 'Фарход Каримов'}</span>
                          </div>
                        </td>
                        <td className="p-2 font-mono text-slate-700">
                          <a href={`tel:${ag.phone}`} className="hover:text-teal-700 font-semibold flex items-center gap-1">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{ag.phone}</span>
                          </a>
                        </td>
                        <td className="p-2 text-slate-700">
                          <div className="font-semibold">{ag.cityRegion}</div>
                          <div className="text-[10px] text-slate-500">Маршрут: Пн-Ср-Пт (25 ТТ)</div>
                        </td>
                        <td className="p-2 text-center font-mono font-semibold text-slate-600">
                          {(target || 0).toLocaleString()} UZS
                        </td>
                        <td className="p-2 text-right font-mono font-bold text-emerald-700">
                          <div>{(fact || 0).toLocaleString()} UZS</div>
                          <div className="text-[10px] text-slate-500">Выполнено: {pct}%</div>
                        </td>
                        <td className="p-2 text-center font-mono">
                          <span className="font-bold text-teal-800">{ag.todayOrdersCount || 0}</span>
                          <span className="text-slate-400"> / </span>
                          <span className="text-slate-600">{ag.todayVisitedCount || 0}</span>
                        </td>
                        <td className="p-2 text-center font-mono">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${ag.batteryLevel > 30 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                            {ag.batteryLevel}%
                          </span>
                        </td>
                        <td className="p-2 text-center">
                          <button
                            onClick={() => handleToggleAgentDay(ag)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                              ag.isDayStarted
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {ag.isDayStarted ? 'На смене' : 'Не на смене'}
                          </button>
                        </td>
                        <td className="p-2 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleOpenEditAgent(ag)}
                              className="p-1 hover:bg-slate-100 text-teal-700 rounded"
                              title="Редактировать сотрудника"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                showToast('PIN Сброшен', `Временный пароль для входа ${ag.name}: 123456`, 'info');
                              }}
                              className="p-1 hover:bg-slate-100 text-amber-600 rounded"
                              title="Сбросить PIN-код для входа"
                            >
                              <Key className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteAgent(ag.id, ag.name)}
                              className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded"
                              title="Удалить из штата"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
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

      {/* 2. VIEW: ЭКСПЕДИТОРЫ / ВОДИТЕЛИ (EXPEDITORS CRUD) */}
      {currentTab === 'expeditors' && (
        <div className="flex-1 p-3 sm:p-4 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Служба доставки и экспедирования (Delivery Drivers)</h2>
              <p className="text-[11px] text-slate-500">Управление автопарком, путевыми листами и инкассацией денежных средств</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const headers = ['ФИО Экспедитора', 'Телефон', 'Автомобиль', 'Госномер', 'Маршрут', 'Заказов', 'Доставлено', 'Инкассировано (UZS)', 'Статус'];
                  const rows = expeditorsList.map((e) => [
                    `"${e.name}"`,
                    e.phone,
                    `"${e.carModel}"`,
                    e.carPlate,
                    `"${e.assignedZone}"`,
                    e.ordersToday,
                    e.deliveredToday,
                    e.cashCollected,
                    e.status
                  ]);
                  exportToCsv('SalesDoc_Экспедиторы', rows, headers);
                }}
                className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>Экспорт</span>
              </button>
              <button
                onClick={() => setIsAddExpeditorOpen(true)}
                className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Добавить экспедитора</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {expeditorsList.map((exp) => (
              <div key={exp.id} className="bg-white p-4 rounded border border-slate-200 shadow-2xs space-y-2.5">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{exp.name}</span>
                    <div className="text-slate-500 text-[11px]">📞 {exp.phone}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${exp.status.includes('завершен') ? 'bg-slate-100 text-slate-700' : 'bg-emerald-100 text-emerald-800'}`}>
                    {exp.status}
                  </span>
                </div>

                <div className="p-2.5 bg-slate-50 rounded text-xs space-y-1">
                  <div className="flex items-center gap-1 font-semibold text-slate-800">
                    <Truck className="w-3.5 h-3.5 text-teal-600" />
                    <span>{exp.carModel} ({exp.carPlate})</span>
                  </div>
                  <div className="text-slate-500 text-[11px]">📍 Сектор: {exp.assignedZone}</div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-teal-50/50 p-2 rounded border border-teal-100">
                    <div className="text-[10px] text-teal-700 font-medium">Доставлено точек</div>
                    <div className="text-sm font-black text-teal-900 font-mono">{exp.deliveredToday} / {exp.ordersToday}</div>
                  </div>
                  <div className="bg-emerald-50/50 p-2 rounded border border-emerald-100">
                    <div className="text-[10px] text-emerald-700 font-medium">Собрано налички</div>
                    <div className="text-xs font-black text-emerald-900 font-mono mt-0.5">{(exp.cashCollected || 0).toLocaleString()} UZS</div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[11px]">
                  <button
                    onClick={() => showToast('Путевой лист', `Маршрутный лист для ${exp.name} сформирован`, 'success')}
                    className="text-teal-700 hover:text-teal-900 font-bold"
                  >
                    Печать путевого листа
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Удалить экспедитора ${exp.name}?`)) {
                        setExpeditorsList((prev) => prev.filter((x) => x.id !== exp.id));
                        showToast('Экспедитор удален', undefined, 'info');
                      }
                    }}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. VIEW: СУПЕРВАЙЗЕРЫ (SUPERVISORS CRUD) */}
      {currentTab === 'supervisors' && (
        <div className="flex-1 p-3 sm:p-4 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Команды супервайзеров и полевой аудит (Store Check)</h2>
              <p className="text-[11px] text-slate-500">Управление группами торговых представителей, совместные визиты и выполнение KPI</p>
            </div>
            <button
              onClick={() => setIsAddSupervisorOpen(true)}
              className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Добавить супервайзера</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {supervisorsList.map((sv) => (
              <div key={sv.id} className="bg-white p-4 rounded border border-slate-200 shadow-2xs space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{sv.name}</span>
                    <div className="text-teal-700 font-semibold text-xs">{sv.team}</div>
                    <div className="text-slate-500 text-[11px]">📞 {sv.phone}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold text-xs font-mono">
                      {sv.compliance} факт
                    </span>
                    <button
                      onClick={() => {
                        if (confirm(`Удалить супервайзера ${sv.name}?`)) {
                          setSupervisorsList((prev) => prev.filter((x) => x.id !== sv.id));
                          showToast('Супервайзер удален', undefined, 'info');
                        }
                      }}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-slate-50 rounded">
                    <div className="text-[10px] text-slate-500">План команды</div>
                    <div className="font-bold text-slate-800 font-mono">{(sv.planTarget / 1000000).toFixed(0)} млн</div>
                  </div>
                  <div className="p-2 bg-emerald-50 rounded">
                    <div className="text-[10px] text-emerald-700">Факт продаж</div>
                    <div className="font-black text-emerald-800 font-mono">{(sv.planFact / 1000000).toFixed(1)} млн</div>
                  </div>
                  <div className="p-2 bg-sky-50 rounded">
                    <div className="text-[10px] text-sky-700">Сторчеков</div>
                    <div className="font-bold text-sky-900 font-mono">{sv.auditsDone} проверок</div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[11px]">
                  <button
                    onClick={() => showToast('Аудит визитов', `Сформирован отчет двойных визитов (Double-visits) для ${sv.name}`, 'info')}
                    className="text-teal-700 hover:text-teal-900 font-bold"
                  >
                    Журнал двойных визитов (Double-visits)
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. VIEW: KPI И ПЛАНЫ АГЕНТОВ (INTERACTIVE PLAN MATRIX) */}
      {currentTab === 'kpi-agents' && (
        <div className="flex-1 p-3 sm:p-4 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">KPI и мотивация торговых представителей (Август 2026)</h2>
              <p className="text-[11px] text-slate-500">Расчет бонусов: 80% = 100k, 100% = 2% + 500k, 120% = 3% + 1.5 млн</p>
            </div>
            <button
              onClick={() => {
                const headers = ['Агент', 'План Месяц (UZS)', 'Факт (UZS)', '% Выполнения', 'АКБ План', 'АКБ Факт', 'Заработанный Бонус'];
                const rows = plans.map((p) => [
                  `"${p.agentName}"`,
                  p.targetAmount,
                  p.actualAmount,
                  `${Math.round((p.actualAmount / p.targetAmount) * 100)}%`,
                  p.targetAKB,
                  p.actualAKB,
                  p.bonusEarned
                ]);
                exportToCsv('SalesDoc_KPI_Агентов', rows, headers);
              }}
              className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Экспорт KPI</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">ФИО Торгового представителя</th>
                  <th className="p-2.5 text-right">План месяца</th>
                  <th className="p-2.5 text-right">Факт продаж (MTD)</th>
                  <th className="p-2.5 text-center">% Выполнения</th>
                  <th className="p-2.5 text-center">АКБ (План / Факт)</th>
                  <th className="p-2.5 text-right">Начисленный Бонус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {plans.map((p) => {
                  const pct = p.targetAmount > 0 ? Math.round((p.actualAmount / p.targetAmount) * 100) : 0;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">{p.agentName}</td>
                      <td className="p-2.5 text-right font-mono font-semibold">{(p.targetAmount || 0).toLocaleString()} UZS</td>
                      <td className="p-2.5 text-right font-mono font-bold text-emerald-700">{(p.actualAmount || 0).toLocaleString()} UZS</td>
                      <td className="p-2.5 text-center">
                        <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${pct >= 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {pct}%
                        </span>
                      </td>
                      <td className="p-2.5 text-center font-mono font-bold">
                        {p.targetAKB} / <span className="text-teal-700">{p.actualAKB} ТТ</span>
                      </td>
                      <td className="p-2.5 text-right font-mono font-black text-teal-800">
                        {(p.bonusEarned || 0).toLocaleString()} UZS
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. VIEW: ЗАДАЧИ И ПОРУЧЕНИЯ (TASKS CRUD) */}
      {currentTab === 'tasks' && (
        <div className="flex-1 p-3 sm:p-4 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Задачи и целевые поручения торговым представителям</h2>
              <p className="text-[11px] text-slate-500">Конкретные поручения по выкладке, установке POSM-материалов или сбору долгов</p>
            </div>
            <button
              onClick={() => setIsAddTaskOpen(true)}
              className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Создать задачу</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Код</th>
                  <th className="p-2.5">Наименование задачи</th>
                  <th className="p-2.5">Исполнитель</th>
                  <th className="p-2.5">Срок</th>
                  <th className="p-2.5">Приоритет</th>
                  <th className="p-2.5 text-center">Охват ТТ</th>
                  <th className="p-2.5 text-center">Статус</th>
                  <th className="p-2.5 text-right">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tasksList.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="p-2.5 font-mono font-bold text-teal-700">{t.id}</td>
                    <td className="p-2.5 font-bold text-slate-900">{t.title}</td>
                    <td className="p-2.5 font-semibold text-slate-700">{t.assignedTo}</td>
                    <td className="p-2.5 font-mono text-slate-500">{t.dueDate}</td>
                    <td className="p-2.5">
                      <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${t.priority === 'Срочно' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="p-2.5 text-center font-bold font-mono">{t.targetOutlets}</td>
                    <td className="p-2.5 text-center">
                      <button
                        onClick={() => {
                          setTasksList((prev) =>
                            prev.map((x) =>
                              x.id === t.id
                                ? { ...x, status: x.status === 'Выполнено' ? 'В работе' : 'Выполнено' }
                                : x
                            )
                          );
                          showToast('Статус обновлен', undefined, 'info');
                        }}
                        className={`px-2 py-0.5 rounded font-bold text-[10px] cursor-pointer transition-colors ${
                          t.status === 'Выполнено' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'
                        }`}
                      >
                        {t.status}
                      </button>
                    </td>
                    <td className="p-2.5 text-right">
                      <button
                        onClick={() => {
                          setTasksList((prev) => prev.filter((x) => x.id !== t.id));
                          showToast('Задача удалена', undefined, 'info');
                        }}
                        className="text-slate-400 hover:text-rose-600 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. OTHER SUB-TABS: KPI SUPERVISORS, KPI EXPEDITORS, PRODUCT DISTRIBUTION */}
      {currentTab !== 'agents' && currentTab !== 'expeditors' && currentTab !== 'supervisors' && currentTab !== 'kpi-agents' && currentTab !== 'tasks' && (
        <div className="flex-1 p-3 sm:p-4 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">
                {currentTab === 'kpi-supervisors' ? 'KPI и бонусы супервайзеров' : currentTab === 'kpi-expeditors' ? 'Нормативы и KPI экспедиторов' : 'Матрица дистрибьюции SKU'}
              </h2>
              <p className="text-[11px] text-slate-500">Автоматический расчет бонусов и контроль нормативов</p>
            </div>
            <button
              onClick={() => showToast('KPI Сохранено', 'Нормативы успешно обновлены', 'success')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs"
            >
              Сохранить нормативы
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Сотрудник / Категория</th>
                  <th className="p-2.5 text-right">Норматив</th>
                  <th className="p-2.5 text-right">Текущий факт</th>
                  <th className="p-2.5 text-center">Выполнение</th>
                  <th className="p-2.5 text-right">Расчетный бонус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">Фарход Каримов (Группа Центр)</td>
                  <td className="p-2.5 text-right font-mono">250,000,000 UZS</td>
                  <td className="p-2.5 text-right font-mono font-bold text-emerald-700">238,000,000 UZS</td>
                  <td className="p-2.5 text-center font-bold text-emerald-700">95.2%</td>
                  <td className="p-2.5 text-right font-mono font-black text-teal-800">4,500,000 UZS</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900">Сардор Алиев (Группа Районы)</td>
                  <td className="p-2.5 text-right font-mono">180,000,000 UZS</td>
                  <td className="p-2.5 text-right font-mono font-bold text-emerald-700">176,500,000 UZS</td>
                  <td className="p-2.5 text-center font-bold text-emerald-700">98.1%</td>
                  <td className="p-2.5 text-right font-mono font-black text-teal-800">3,800,000 UZS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD / EDIT AGENT MODAL */}
      {isAddAgentOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>{editingAgent ? 'Редактирование данных сотрудника' : 'Добавление торгового агента (ТП)'}</span>
              <button onClick={() => setIsAddAgentOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">ФИО сотрудника *:</label>
                <input
                  type="text"
                  placeholder="Например: Рустам Юсупов"
                  value={formAgentName}
                  onChange={(e) => setFormAgentName(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Табельный код:</label>
                  <input
                    type="text"
                    value={formAgentCode}
                    onChange={(e) => setFormAgentCode(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Телефон:</label>
                  <input
                    type="text"
                    value={formAgentPhone}
                    onChange={(e) => setFormAgentPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Должность:</label>
                  <select
                    value={formAgentRole}
                    onChange={(e) => setFormAgentRole(e.target.value as any)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                  >
                    <option value="ТП">Торговый представитель (ТП)</option>
                    <option value="Экспедитор">Экспедитор (Водитель)</option>
                    <option value="Супервайзер">Супервайзер</option>
                    <option value="Мерчендайзер">Мерчендайзер</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Супервайзер:</label>
                  <select
                    value={formAgentSupervisor}
                    onChange={(e) => setFormAgentSupervisor(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs"
                  >
                    <option value="Фарход Каримов">Фарход Каримов</option>
                    <option value="Сардор Алиев">Сардор Алиев</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Закрепленный маршрут / Сектор:</label>
                <input
                  type="text"
                  value={formAgentRegion}
                  onChange={(e) => setFormAgentRegion(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Дневной план продаж (UZS):</label>
                <input
                  type="number"
                  value={formAgentPlan}
                  onChange={(e) => setFormAgentPlan(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono font-bold text-emerald-700"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsAddAgentOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600 text-xs"
              >
                Отмена
              </button>
              <button
                onClick={handleSaveAgent}
                className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-1.5 rounded font-bold text-xs"
              >
                {editingAgent ? 'Сохранить изменения' : 'Добавить агента'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD EXPEDITOR MODAL */}
      {isAddExpeditorOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Добавление экспедитора</span>
              <button onClick={() => setIsAddExpeditorOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">ФИО Водителя-экспедитора *:</label>
                <input
                  type="text"
                  placeholder="Например: Жавлон Каримов"
                  value={newExpName}
                  onChange={(e) => setNewExpName(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Телефон:</label>
                  <input
                    type="text"
                    value={newExpPhone}
                    onChange={(e) => setNewExpPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Госномер авто:</label>
                  <input
                    type="text"
                    value={newExpPlate}
                    onChange={(e) => setNewExpPlate(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Модель авто:</label>
                <input
                  type="text"
                  value={newExpCar}
                  onChange={(e) => setNewExpCar(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Закрепленный сектор доставки:</label>
                <input
                  type="text"
                  value={newExpZone}
                  onChange={(e) => setNewExpZone(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>
            </div>
            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button onClick={() => setIsAddExpeditorOpen(false)} className="px-3 py-1.5 border border-slate-300 rounded text-slate-600 text-xs">
                Отмена
              </button>
              <button
                onClick={() => {
                  if (!newExpName.trim()) return;
                  setExpeditorsList((prev) => [
                    ...prev,
                    {
                      id: 'EXP-' + (prev.length + 1),
                      name: newExpName,
                      phone: newExpPhone,
                      carModel: newExpCar,
                      carPlate: newExpPlate,
                      assignedZone: newExpZone,
                      ordersToday: 0,
                      deliveredToday: 0,
                      cashCollected: 0,
                      status: 'На маршруте'
                    }
                  ]);
                  showToast('Экспедитор добавлен', `${newExpName} зарегистрирован в службе доставки`, 'success');
                  setIsAddExpeditorOpen(false);
                }}
                className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-1.5 rounded font-bold text-xs"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD SUPERVISOR MODAL */}
      {isAddSupervisorOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Добавление супервайзера</span>
              <button onClick={() => setIsAddSupervisorOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">ФИО Супервайзера *:</label>
                <input
                  type="text"
                  placeholder="Например: Икром Холматов"
                  value={newSvName}
                  onChange={(e) => setNewSvName(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Телефон:</label>
                  <input
                    type="text"
                    value={newSvPhone}
                    onChange={(e) => setNewSvPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">План команды (UZS):</label>
                  <input
                    type="number"
                    value={newSvTarget}
                    onChange={(e) => setNewSvTarget(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono font-bold text-emerald-700"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Название группы / Сектор:</label>
                <input
                  type="text"
                  value={newSvTeam}
                  onChange={(e) => setNewSvTeam(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>
            </div>
            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button onClick={() => setIsAddSupervisorOpen(false)} className="px-3 py-1.5 border border-slate-300 rounded text-slate-600 text-xs">
                Отмена
              </button>
              <button
                onClick={() => {
                  if (!newSvName.trim()) return;
                  setSupervisorsList((prev) => [
                    ...prev,
                    {
                      id: 'SV-' + (prev.length + 1),
                      name: newSvName,
                      team: newSvTeam,
                      planTarget: newSvTarget,
                      planFact: 0,
                      compliance: '0%',
                      auditsDone: 0,
                      phone: newSvPhone
                    }
                  ]);
                  showToast('Супервайзер добавлен', `${newSvName} добавлен в список руководителей`, 'success');
                  setIsAddSupervisorOpen(false);
                }}
                className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-1.5 rounded font-bold text-xs"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD TASK MODAL */}
      {isAddTaskOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Создание поручения для торгового представителя</span>
              <button onClick={() => setIsAddTaskOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Суть поручения / Задача *:</label>
                <input
                  type="text"
                  placeholder="Например: Проверить планограмму Coca-Cola 1.5L"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Исполнитель:</label>
                  <select
                    value={newTaskAgent}
                    onChange={(e) => setNewTaskAgent(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold"
                  >
                    {agents.map((ag) => (
                      <option key={ag.id} value={`${ag.name} (${ag.code})`}>
                        {ag.name} ({ag.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Срок исполнения:</label>
                  <input
                    type="text"
                    value={newTaskDate}
                    onChange={(e) => setNewTaskDate(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Приоритет:</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs"
                  >
                    <option value="Высокий">Высокий</option>
                    <option value="Срочно">Срочно</option>
                    <option value="Средний">Средний</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Охват торговых точек:</label>
                  <input
                    type="text"
                    value={newTaskOutlets}
                    onChange={(e) => setNewTaskOutlets(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>
            </div>
            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button onClick={() => setIsAddTaskOpen(false)} className="px-3 py-1.5 border border-slate-300 rounded text-slate-600 text-xs">
                Отмена
              </button>
              <button
                onClick={() => {
                  if (!newTaskTitle.trim()) return;
                  setTasksList((prev) => [
                    ...prev,
                    {
                      id: 'TSK-' + (100 + prev.length + 1),
                      title: newTaskTitle,
                      assignedTo: newTaskAgent,
                      dueDate: newTaskDate,
                      priority: newTaskPriority,
                      status: 'В работе',
                      targetOutlets: newTaskOutlets
                    }
                  ]);
                  showToast('Задача создана', `Поручение отправлено в мобильное приложение ${newTaskAgent}`, 'success');
                  setIsAddTaskOpen(false);
                }}
                className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-1.5 rounded font-bold text-xs"
              >
                Отправить задачу
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
