import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CashTransaction, PaymentMethod } from '../types';
import {
  Wallet,
  DollarSign,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  Plus,
  Search,
  FileSpreadsheet,
  Phone,
  MessageSquare,
  X,
  CreditCard,
  Building,
  CheckCircle2,
  Users2
} from 'lucide-react';

export const FinanceView: React.FC = () => {
  const {
    clients,
    cashTransactions,
    agents,
    addCashTransaction,
    exportToCsv,
    showToast,
    t
  } = useApp();

  const [activeTab, setActiveTab] = useState<'debts' | 'cashbox' | 'incassation'>('debts');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCashModalOpen, setIsCashModalOpen] = useState(false);

  // Cash transaction modal state
  const [txType, setTxType] = useState<CashTransaction['type']>('ПКО (Приход)');
  const [txAmount, setTxAmount] = useState<number>(1000000);
  const [txMethod, setTxMethod] = useState<PaymentMethod>('Наличные');
  const [txComment, setTxComment] = useState<string>('Оплата по накладной');
  const [txClientId, setTxClientId] = useState<string>(clients[0]?.id || '');

  const totalDebts = clients.reduce((acc, c) => acc + (c.balance < 0 ? Math.abs(c.balance) : 0), 0);
  const overlimitClients = clients.filter((c) => Math.abs(c.balance) > c.creditLimit);

  // Cashbox Balance
  const totalPko = cashTransactions
    .filter((tx) => tx.type.includes('Приход'))
    .reduce((acc, tx) => acc + tx.amount, 0);
  const totalRko = cashTransactions
    .filter((tx) => tx.type.includes('Расход'))
    .reduce((acc, tx) => acc + tx.amount, 0);
  const currentCashBalance = totalPko - totalRko + 12500000;

  const filteredClients = clients.filter((c) => {
    const matchesSearch =
      searchQuery === '' ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.assignedAgent.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch && c.balance < 0;
  });

  const handleSaveTransaction = () => {
    const cl = clients.find((c) => c.id === txClientId);
    addCashTransaction({
      type: txType,
      amount: txAmount,
      paymentMethod: txMethod,
      clientId: cl?.id,
      clientName: cl?.name,
      comment: txComment,
      performedBy: 'Главный Кассир'
    });

    setIsCashModalOpen(false);
    showToast('Кассовый ордер сохранен', `Сумма: ${txAmount.toLocaleString()} сум (${txType})`, 'success');
  };

  const handleExportDebts = () => {
    const headers = ['UID', 'Клиент', 'Телефон', 'Агент', 'Сумма Задолженности (UZS)', 'Кредит Лимит', 'Дней отсрочки'];
    const rows = filteredClients.map((c) => [
      c.uid,
      `"${c.name}"`,
      c.phone,
      `"${c.assignedAgent}"`,
      Math.abs(c.balance),
      c.creditLimit,
      c.paymentTermsDays
    ]);
    exportToCsv('Дебиторская_Задолженность', rows, headers);
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 max-w-7xl mx-auto overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-emerald-600" />
            <span>Финансы, Касса & Дебиторка</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Контроль дебиторской задолженности, кассовых ордеров (ПКО/РКО) и инкассации ТП
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'cashbox' && (
            <button
              onClick={() => setIsCashModalOpen(true)}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>+ Создать Ордер (ПКО / РКО)</span>
            </button>
          )}

          {activeTab === 'debts' && (
            <button
              onClick={handleExportDebts}
              className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Excel</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('debts')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'debts'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <TrendingDown className="w-4 h-4 text-rose-400" />
          <span>Дебиторка & Долги ({(totalDebts / 1000000).toFixed(1)} млн)</span>
        </button>

        <button
          onClick={() => setActiveTab('cashbox')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'cashbox'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Wallet className="w-4 h-4 text-emerald-400" />
          <span>Касса (ПКО / РКО) ({cashTransactions.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('incassation')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'incassation'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Users2 className="w-4 h-4 text-indigo-400" />
          <span>Инкассация Агентов ({agents.length})</span>
        </button>
      </div>

      {/* TAB 1: DEBTS */}
      {activeTab === 'debts' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-500 font-medium">Общая дебиторка (Долги)</div>
                <div className="text-lg font-black text-rose-600 font-mono mt-0.5">
                  {(totalDebts / 1000000).toFixed(2)} млн сум
                </div>
                <div className="text-[10px] text-slate-400">На дату 15 авг 2026</div>
              </div>
              <div className="p-2.5 bg-rose-50 rounded-lg text-rose-600">
                <TrendingDown className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-500 font-medium">ТТ с просрочкой лимита</div>
                <div className="text-lg font-black text-amber-600 font-mono mt-0.5">
                  {overlimitClients.length} магазинов
                </div>
                <div className="text-[10px] text-amber-600 font-semibold">Блокировка отгрузок</div>
              </div>
              <div className="p-2.5 bg-amber-50 rounded-lg text-amber-600">
                <AlertTriangle className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-500 font-medium">Кассовый баланс (В наличии)</div>
                <div className="text-lg font-black text-emerald-600 font-mono mt-0.5">
                  {(currentCashBalance / 1000000).toFixed(2)} млн сум
                </div>
                <div className="text-[10px] text-emerald-600 font-semibold">Касса предприятия</div>
              </div>
              <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600">
                <Wallet className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-3 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-xs">
                Реестр должников с отсрочкой платежа (Насия)
              </h3>
              <input
                type="text"
                placeholder="Фильтр по названию или ТП..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                    <th className="py-2.5 px-3">Код / UID</th>
                    <th className="py-2.5 px-3">Торговая Точка</th>
                    <th className="py-2.5 px-3">Телефон</th>
                    <th className="py-2.5 px-3">Закрепленный ТП</th>
                    <th className="py-2.5 px-3 text-right">Сумма долга (UZS)</th>
                    <th className="py-2.5 px-3 text-right">Кредитный лимит</th>
                    <th className="py-2.5 px-3 text-center">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredClients.map((c) => {
                    const isOver = Math.abs(c.balance) > c.creditLimit;

                    return (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-600">{c.uid}</td>
                        <td className="py-2.5 px-3 font-bold text-slate-900">{c.name}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-600">{c.phone}</td>
                        <td className="py-2.5 px-3 font-medium text-slate-800">{c.assignedAgent}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-black text-rose-600">
                          {(Math.abs(c.balance || 0)).toLocaleString()} сум
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-slate-600">
                          {(c.creditLimit || 0).toLocaleString()}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {isOver ? (
                            <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded">
                              Превышение
                            </span>
                          ) : (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                              В норме
                            </span>
                          )}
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

      {/* TAB 2: CASHBOX (PKO / RKO) */}
      {activeTab === 'cashbox' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-3 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-xs">
              Кассовая книга предприятия (ПКО / РКО)
            </h3>
            <span className="text-slate-500 text-[11px]">Баланс: {(currentCashBalance || 0).toLocaleString()} UZS</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                  <th className="py-2.5 px-3">Дата / Время</th>
                  <th className="py-2.5 px-3">Тип документа</th>
                  <th className="py-2.5 px-3 text-right">Сумма (UZS)</th>
                  <th className="py-2.5 px-3">Способ оплаты</th>
                  <th className="py-2.5 px-3">Клиент / Контрагент</th>
                  <th className="py-2.5 px-3">Ответственный</th>
                  <th className="py-2.5 px-3">Назначение / Комментарий</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cashTransactions.map((tx) => {
                  const isPko = tx.type.includes('Приход');

                  return (
                    <tr key={tx.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-mono text-slate-500">{tx.date}</td>
                      <td className="py-2.5 px-3 font-bold">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] ${
                            isPko ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {tx.type}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold">
                        <span className={isPko ? 'text-emerald-600' : 'text-rose-600'}>
                          {isPko ? `+${(tx.amount || 0).toLocaleString()}` : `-${(tx.amount || 0).toLocaleString()}`}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-700">{tx.paymentMethod}</td>
                      <td className="py-2.5 px-3 font-medium text-slate-900">{tx.clientName || '—'}</td>
                      <td className="py-2.5 px-3 text-slate-700">{tx.performedBy}</td>
                      <td className="py-2.5 px-3 text-slate-500 text-[11px]">{tx.comment}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: AGENT INCASSATION */}
      {activeTab === 'incassation' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-3 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-xs">
              Сводка по инкассации и наличным деньгам на руках у агентов
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                  <th className="py-2.5 px-3">Код ТП</th>
                  <th className="py-2.5 px-3">ФИО Агента</th>
                  <th className="py-2.5 px-3">Регион</th>
                  <th className="py-2.5 px-3 text-right">Собрано наличных сегодня</th>
                  <th className="py-2.5 px-3 text-right">Сдано в кассу</th>
                  <th className="py-2.5 px-3 text-right">Остаток на руках</th>
                  <th className="py-2.5 px-3 text-center">Действие</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {agents.map((ag) => (
                  <tr key={ag.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-600">{ag.code}</td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{ag.name}</td>
                    <td className="py-2.5 px-3 text-slate-500">{ag.cityRegion}</td>
                    <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-600">
                      {((ag.todayActualAmount || 0) * 0.7).toLocaleString()} сум
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono text-slate-600">
                      {((ag.todayActualAmount || 0) * 0.5).toLocaleString()} сум
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-black text-indigo-700">
                      {((ag.todayActualAmount || 0) * 0.2).toLocaleString()} сум
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <button
                        onClick={() => {
                          const amount = Math.round((ag.todayActualAmount || 0) * 0.2) || 500000;
                          addCashTransaction({
                            type: 'Инкассация ТП',
                            amount,
                            paymentMethod: 'Наличные',
                            agentId: ag.id,
                            agentName: ag.name,
                            comment: `Инкассация наличных от агента ${ag.name} (${ag.code})`,
                            performedBy: 'Главный Кассир'
                          });
                          showToast('Инкассация подтверждена', `Деньги ${(amount || 0).toLocaleString()} сум от ${ag.name} оприходованы в кассу`, 'success');
                        }}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[11px] font-bold shadow-2xs"
                      >
                        Принять в кассу
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CASH TRANSACTION MODAL */}
      {isCashModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-300 w-full max-w-md shadow-2xl p-5 text-slate-800">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-emerald-600" />
                <span>Оформить кассовый ордер</span>
              </h3>
              <button onClick={() => setIsCashModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="my-4 space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Тип операции:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setTxType('ПКО (Приход)')}
                    className={`py-2 rounded-lg font-bold ${
                      txType.includes('Приход')
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    + ПКО (Приход денег)
                  </button>
                  <button
                    onClick={() => setTxType('РКО (Расход)')}
                    className={`py-2 rounded-lg font-bold ${
                      txType.includes('Расход')
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    - РКО (Расход / Выплата)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Сумма (UZS):</label>
                <input
                  type="number"
                  value={txAmount}
                  onChange={(e) => setTxAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono font-bold text-base"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Клиент / Контрагент:</label>
                <select
                  value={txClientId}
                  onChange={(e) => setTxClientId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-bold"
                >
                  <option value="">Без контрагента (Внутренний расход/приход)</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (Долг: {Math.abs(c.balance).toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Форма оплаты:</label>
                <select
                  value={txMethod}
                  onChange={(e) => setTxMethod(e.target.value as PaymentMethod)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-bold"
                >
                  <option value="Наличные">Наличные</option>
                  <option value="Терминал (Humo/Uzcard)">Терминал (Humo / Uzcard)</option>
                  <option value="Перечисление (Р/С)">Перечисление (Расчетный счет)</option>
                  <option value="Payme / Click">Payme / Click</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Назначение / Комментарий:</label>
                <input
                  type="text"
                  value={txComment}
                  onChange={(e) => setTxComment(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setIsCashModalOpen(false)}
                className="flex-1 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs"
              >
                Отмена
              </button>
              <button
                onClick={handleSaveTransaction}
                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md"
              >
                Провести в Кассе
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
