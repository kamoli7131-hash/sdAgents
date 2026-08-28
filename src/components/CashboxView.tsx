import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CashTransaction, Client } from '../types';
import {
  Banknote,
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  Building,
  User,
  Search,
  Calendar,
  CheckCircle2,
  Printer,
  FileSpreadsheet,
  Send,
  ShieldCheck,
  Clock,
  Check,
  AlertCircle,
  FileText,
  DollarSign
} from 'lucide-react';

export const CashboxView: React.FC = () => {
  const {
    cashTransactions,
    addCashTransaction,
    confirmAgentIncassation,
    clients,
    agents,
    orders,
    userBalance,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'journal' | 'incassation' | 'akt-sverki'>('journal');
  const [isAddTxOpen, setIsAddTxOpen] = useState(false);
  const [selectedClientForAkt, setSelectedClientForAkt] = useState<Client>(clients[0] || {} as Client);
  const [isAktModalOpen, setIsAktModalOpen] = useState(false);
  const [isPrintReceiptOpen, setIsPrintReceiptOpen] = useState(false);
  const [activeReceiptTx, setActiveReceiptTx] = useState<CashTransaction | null>(null);

  // New Transaction Form State
  const [txType, setTxType] = useState<CashTransaction['type']>('ПКО (Приход)');
  const [amount, setAmount] = useState<number>(500000);
  const [clientId, setClientId] = useState<string>(clients[0]?.id || '');
  const [agentName, setAgentName] = useState<string>(agents[0]?.name || '');
  const [comment, setComment] = useState<string>('Оплата за поставку товара');
  const [isDirectCashierConfirm, setIsDirectCashierConfirm] = useState(true);

  const totalIn = cashTransactions
    .filter((t) => (t.type === 'ПКО (Приход)' || t.type === 'Инкассация ТП') && t.status !== 'Деньги в пути (У агента)')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalInTransit = cashTransactions
    .filter((t) => t.status === 'Деньги в пути (У агента)')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalOut = cashTransactions
    .filter((t) => t.type === 'РКО (Расход)')
    .reduce((acc, t) => acc + t.amount, 0);

  const inTransitTxs = cashTransactions.filter(
    (t) => t.status === 'Деньги в пути (У агента)' || t.type === 'Инкассация ТП'
  );

  const handleCreateTx = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;

    const currentClient = clients.find((c) => c.id === clientId);

    addCashTransaction({
      type: txType,
      amount: Number(amount),
      clientId: txType === 'ПКО (Приход)' ? clientId : undefined,
      clientName: txType === 'ПКО (Приход)' ? currentClient?.name : undefined,
      agentName: txType === 'Инкассация ТП' ? agentName : undefined,
      comment,
      cashier: isDirectCashierConfirm ? 'Кассир (Главная касса)' : 'У агента (В пути)',
      status: isDirectCashierConfirm ? 'Принято в кассу (ПКО)' : 'Деньги в пути (У агента)',
      verifiedByCashier: isDirectCashierConfirm
    });

    setIsAddTxOpen(false);
    setAmount(500000);
    setComment('');
  };

  const handleConfirmIncassation = (tx: CashTransaction) => {
    confirmAgentIncassation(tx.id, 'Кассир (Главная касса)');
    setActiveReceiptTx(tx);
    setIsPrintReceiptOpen(true);
  };

  const handleSendTelegramAkt = (client: Client) => {
    showToast(
      'Акт сверки отправлен в Telegram!',
      `Электронный акт отправлен в бот для директора: ${client.contactPerson} (${client.phone})`,
      'success'
    );
  };

  // Calculate Akt Sverki items for selected client
  const clientOrders = orders.filter((o) => o.clientId === selectedClientForAkt?.id);
  const clientPayments = cashTransactions.filter((t) => t.clientId === selectedClientForAkt?.id);

  const totalDeliveredSum = clientOrders.reduce((acc, o) => acc + o.totalAmount, 0);
  const totalPaidSum = clientPayments.reduce((acc, p) => acc + p.amount, 0);
  const calculatedBalance = totalPaidSum - totalDeliveredSum;

  return (
    <div className="flex-1 bg-[#f1f5f9] min-h-[calc(100vh-48px)] p-3 space-y-3 text-slate-800 text-xs">
      {/* Top Cash Balances */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-lg p-3 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-500 font-medium">Остаток в кассе компании</span>
            <div className="text-base font-black text-emerald-700 mt-0.5">
              {((12450000 + userBalance) || 0).toLocaleString()} сум
            </div>
          </div>
          <div className="w-9 h-9 rounded bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] text-amber-600 font-bold">Деньги в пути (Инкассация ТП)</span>
            <div className="text-base font-black text-amber-700 mt-0.5">
              {(totalInTransit || 3850000).toLocaleString()} сум
            </div>
          </div>
          <div className="w-9 h-9 rounded bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-500 font-medium">Приход за день (ПКО)</span>
            <div className="text-base font-black text-slate-900 mt-0.5">
              {(totalIn || 0).toLocaleString()} сум
            </div>
          </div>
          <div className="w-9 h-9 rounded bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
            <ArrowDownLeft className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] text-slate-500 font-medium">Расход за день (РКО)</span>
            <div className="text-base font-black text-rose-600 mt-0.5">
              {(totalOut || 0).toLocaleString()} сум
            </div>
          </div>
          <div className="w-9 h-9 rounded bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Sub-Tabs Toolbar */}
      <div className="bg-white rounded-lg p-2.5 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-md">
          <button
            onClick={() => setActiveTab('journal')}
            className={`px-3 py-1 rounded text-xs font-bold transition-all ${
              activeTab === 'journal' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Кассовая книга (ПКО/РКО)
          </button>
          <button
            onClick={() => setActiveTab('incassation')}
            className={`px-3 py-1 rounded text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'incassation' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Двухэтапная инкассация ТП</span>
            <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-black">
              2
            </span>
          </button>
          <button
            onClick={() => setActiveTab('akt-sverki')}
            className={`px-3 py-1 rounded text-xs font-bold transition-all ${
              activeTab === 'akt-sverki' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Акт сверки (Telegram & PDF)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddTxOpen(true)}
            className="bg-[#16a34a] hover:bg-[#15803d] text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Создать ордер (ПКО / РКО)</span>
          </button>
        </div>
      </div>

      {/* 1. TAB: КАССОВАЯ КНИГА */}
      {activeTab === 'journal' && (
        <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-semibold border-b border-slate-200">
                <tr className="divide-x divide-slate-200">
                  <th className="p-2 w-8 text-center">№</th>
                  <th className="p-2">Дата & Время</th>
                  <th className="p-2">Тип документа</th>
                  <th className="p-2">Клиент / Агент</th>
                  <th className="p-2">Основание / Комментарий</th>
                  <th className="p-2">Статус инкассации</th>
                  <th className="p-2">Кассир</th>
                  <th className="p-2 text-right font-bold">Сумма (сум)</th>
                  <th className="p-2 text-center">Печать</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cashTransactions.map((tx, idx) => {
                  const isIncome = tx.type === 'ПКО (Приход)' || tx.type === 'Инкассация ТП';
                  const isVerified = tx.verifiedByCashier || tx.status === 'Принято в кассу (ПКО)';

                  return (
                    <tr key={tx.id} className="divide-x divide-slate-100 hover:bg-slate-50">
                      <td className="p-2 text-center font-mono text-slate-400">{idx + 1}</td>
                      <td className="p-2 font-mono text-slate-700">{tx.date}</td>
                      <td className="p-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                            isIncome
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {isIncome ? <ArrowDownLeft className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                          <span>{tx.type}</span>
                        </span>
                      </td>
                      <td className="p-2 font-bold text-slate-900">
                        {tx.clientName || tx.agentName || '-'}
                      </td>
                      <td className="p-2 text-slate-600">{tx.comment}</td>
                      <td className="p-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                            isVerified
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {isVerified ? <Check className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          <span>{isVerified ? 'Принято в кассу' : 'Деньги в пути (У агента)'}</span>
                        </span>
                      </td>
                      <td className="p-2 text-slate-500 text-[10px]">{tx.cashier}</td>
                      <td
                        className={`p-2 text-right font-black text-xs ${
                          isIncome ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {(isIncome ? '+' : '-')}{((tx.amount || 0)).toLocaleString()} сум
                      </td>
                      <td className="p-2 text-center">
                        <button
                          onClick={() => {
                            setActiveReceiptTx(tx);
                            setIsPrintReceiptOpen(true);
                          }}
                          className="p-1 hover:bg-slate-100 rounded text-slate-600 hover:text-slate-900"
                          title="Распечатать квитанцию ПКО"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. TAB: ДВУХЭТАПНАЯ ИНКАССАЦИЯ */}
      {activeTab === 'incassation' && (
        <div className="space-y-3">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-amber-950">
                Двухэтапная верификация сбора наличных (Инкассация ТП)
              </div>
              <div className="text-[11px] text-amber-800 mt-0.5">
                Когда торговый представитель собирает оплату с торговой точки, деньги числятся в статусе «Деньги в пути». Кассир пересчитывает физическую наличность в офисе и подтверждает приход, после чего автоматически выписывается фискальный ПКО.
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead className="bg-[#f8fafc] text-slate-700 font-semibold border-b border-slate-200">
                <tr className="divide-x divide-slate-200">
                  <th className="p-2.5">Агент (ТП)</th>
                  <th className="p-2.5">Клиент</th>
                  <th className="p-2.5">Время сбора</th>
                  <th className="p-2.5">Сумма к сдаче</th>
                  <th className="p-2.5">Текущий статус</th>
                  <th className="p-2.5 text-right">Действие кассира</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {inTransitTxs.map((tx) => {
                  const isVerified = tx.verifiedByCashier || tx.status === 'Принято в кассу (ПКО)';
                  return (
                    <tr key={tx.id} className="divide-x divide-slate-100 hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">{tx.agentName || 'Bekzod Jo\'rayev (ТП3)'}</td>
                      <td className="p-2.5 text-slate-700">{tx.clientName || 'Zamin Bekat Supermarket'}</td>
                      <td className="p-2.5 font-mono text-slate-600">{tx.date}</td>
                      <td className="p-2.5 font-black text-xs text-slate-900 font-mono">
                        {(tx.amount || 0).toLocaleString()} сум
                      </td>
                      <td className="p-2.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                            isVerified
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800 animate-pulse'
                          }`}
                        >
                          {isVerified ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          <span>{tx.status || 'Деньги в пути (У агента)'}</span>
                        </span>
                      </td>
                      <td className="p-2.5 text-right">
                        {!isVerified ? (
                          <button
                            onClick={() => handleConfirmIncassation(tx)}
                            className="bg-[#16a34a] hover:bg-[#15803d] text-white px-3 py-1 rounded text-xs font-bold shadow-xs transition-colors flex items-center gap-1 ml-auto"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Принять в кассу (ПКО)</span>
                          </button>
                        ) : (
                          <span className="text-emerald-700 font-bold text-[11px] flex items-center justify-end gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Оприходовано ({tx.pkoNumber || 'ПКО-104921'})</span>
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
      )}

      {/* 3. TAB: АКТ СВЕРКИ ВЗАИМОРАСЧЕТОВ */}
      {activeTab === 'akt-sverki' && (
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-3 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">Выберите клиента:</span>
              <select
                value={selectedClientForAkt?.id}
                onChange={(e) => {
                  const target = clients.find((c) => c.id === e.target.value);
                  if (target) setSelectedClientForAkt(target);
                }}
                className="border border-slate-300 rounded p-1.5 font-bold text-slate-800 text-xs bg-slate-50"
              >
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.city}) - Баланс: {(c.balance || 0).toLocaleString()} сум
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSendTelegramAkt(selectedClientForAkt)}
                className="bg-[#0284c7] hover:bg-sky-600 text-white font-bold px-3 py-1.5 rounded flex items-center gap-1.5 text-xs shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Отправить в Telegram бот клиента</span>
              </button>

              <button
                onClick={() => setIsAktModalOpen(true)}
                className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-3 py-1.5 rounded flex items-center gap-1.5 text-xs shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Просмотр и печать Акта сверки (с печатью)</span>
              </button>
            </div>
          </div>

          {/* Akt Sverki Breakdown Card */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-xs p-4 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-black text-sm text-slate-900 uppercase tracking-tight">
                  Акт сверки взаимных расчетов за период: 01.08.2026 — 15.08.2026
                </h3>
                <div className="text-xs text-slate-600 mt-1">
                  Между: <strong className="text-slate-800">ООО "ND GROUP DISTRIBUTION"</strong> и{' '}
                  <strong className="text-slate-800">{selectedClientForAkt.legalName || selectedClientForAkt.name}</strong> (ИНН: {selectedClientForAkt.inn || '304591240'})
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-slate-500 font-bold">Сальдо на 15.08.2026:</div>
                <div className={`text-base font-black ${selectedClientForAkt.balance < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {(selectedClientForAkt.balance || 0).toLocaleString()} сум{' '}
                  <span className="text-xs font-normal text-slate-500">
                    ({selectedClientForAkt.balance < 0 ? 'в пользу ND GROUP' : 'аванс клиента'})
                  </span>
                </div>
              </div>
            </div>

            {/* Reconciliation table */}
            <div className="overflow-x-auto border border-slate-200 rounded">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr className="divide-x divide-slate-200">
                    <th className="p-2">Дата</th>
                    <th className="p-2">Документ (Накладная / ПКО)</th>
                    <th className="p-2 text-right">Дебет (Отгрузка)</th>
                    <th className="p-2 text-right">Кредит (Оплата)</th>
                    <th className="p-2 text-right">Текущее Сальдо</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="bg-slate-50 font-bold text-slate-700">
                    <td className="p-2 font-mono">01.08.2026</td>
                    <td className="p-2">Начальное сальдо (Входящий долг)</td>
                    <td className="p-2 text-right font-mono">-</td>
                    <td className="p-2 text-right font-mono">-</td>
                    <td className="p-2 text-right font-mono font-black text-rose-600">-1,250,000 сум</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2 font-mono">05.08.2026</td>
                    <td className="p-2">Расходная накладная №RN-43098 (Coca-Cola, Dena)</td>
                    <td className="p-2 text-right font-mono font-bold text-slate-800">1,200,000 сум</td>
                    <td className="p-2 text-right font-mono">-</td>
                    <td className="p-2 text-right font-mono font-bold text-rose-600">-2,450,000 сум</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2 font-mono">10.08.2026</td>
                    <td className="p-2 text-emerald-700 font-medium">Приходный кассовый ордер ПКО-94812 (Инкассация ТП3)</td>
                    <td className="p-2 text-right font-mono">-</td>
                    <td className="p-2 text-right font-mono font-bold text-emerald-700">1,000,000 сум</td>
                    <td className="p-2 text-right font-mono font-bold text-rose-600">-1,450,000 сум</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-2 font-mono">15.08.2026</td>
                    <td className="p-2">Расходная накладная №RN-43132 (Chortoq, Nestle)</td>
                    <td className="p-2 text-right font-mono font-bold text-slate-800">1,000,000 сум</td>
                    <td className="p-2 text-right font-mono">-</td>
                    <td className="p-2 text-right font-mono font-black text-rose-600">-2,450,000 сум</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Print Receipt Modal */}
      {isPrintReceiptOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-sm p-4 space-y-3 font-mono text-xs">
            <div className="text-center border-b border-dashed border-slate-300 pb-2">
              <div className="font-black text-sm uppercase">ООО "ND GROUP"</div>
              <div className="text-[10px] text-slate-500">ИНН: 305918231 | г. Наманган</div>
              <div className="font-bold text-xs mt-1">КВИТАНЦИЯ К ПКО №{activeReceiptTx?.pkoNumber || 'ПКО-104921'}</div>
            </div>

            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Дата:</span>
                <span>{activeReceiptTx?.date || '15.08.2026 13:45'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Принято от:</span>
                <span className="font-bold">{activeReceiptTx?.clientName || activeReceiptTx?.agentName || 'ТП3 Bekzod'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Основание:</span>
                <span>Оплата за товар</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1 text-sm font-black">
                <span>ИТОГО:</span>
                <span className="text-emerald-700">{(activeReceiptTx?.amount || 500000).toLocaleString()} UZS</span>
              </div>
            </div>

            <div className="pt-2 border-t border-dashed border-slate-300 flex items-center justify-between text-[10px]">
              <div>Кассир: Шахло И.</div>
              <div className="border border-slate-400 px-2 py-0.5 rounded text-[9px] text-emerald-800 font-bold bg-emerald-50">
                [ М.П. ОПЛАЧЕНО ]
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                onClick={() => setIsPrintReceiptOpen(false)}
                className="px-3 py-1 bg-slate-100 rounded text-xs font-sans font-semibold"
              >
                Закрыть
              </button>
              <button
                onClick={() => {
                  showToast('Печать', 'Чек отправлен на термопринтер', 'success');
                  setIsPrintReceiptOpen(false);
                }}
                className="px-3 py-1 bg-slate-900 text-white rounded text-xs font-sans font-bold flex items-center gap-1"
              >
                <Printer className="w-3 h-3" />
                <span>Печать</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Transaction Modal */}
      {isAddTxOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-300 shadow-2xl w-full max-w-md p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="font-bold text-sm text-slate-900">Кассовый ордер</h3>
              <button onClick={() => setIsAddTxOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleCreateTx} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Тип операции</label>
                <select
                  value={txType}
                  onChange={(e) => setTxType(e.target.value as any)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                >
                  <option value="ПКО (Приход)">ПКО (Приход от клиента)</option>
                  <option value="Инкассация ТП">Инкассация ТП (Сдача выручки агентом)</option>
                  <option value="РКО (Расход)">РКО (Расход / Выплата)</option>
                </select>
              </div>

              {txType === 'ПКО (Приход)' && (
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Торговая точка (Клиент)</label>
                  <select
                    value={clientId}
                    onChange={(e) => setClientId(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold"
                  >
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.uid}) - Долг: {(c.balance || 0).toLocaleString()} сум
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {txType === 'Инкассация ТП' && (
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Торговый представитель (Агент)</label>
                  <select
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold"
                  >
                    {agents.map((a) => (
                      <option key={a.id} value={a.name}>
                        {a.code} - {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Сумма (сум)</label>
                <input
                  type="number"
                  min="1000"
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded p-1.5 text-sm font-black text-emerald-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Основание / Комментарий</label>
                <input
                  type="text"
                  placeholder="Оплата за накладную №..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>

              <div className="flex items-center gap-2 p-2 bg-slate-50 rounded border border-slate-200">
                <input
                  type="checkbox"
                  id="directConfirm"
                  checked={isDirectCashierConfirm}
                  onChange={(e) => setIsDirectCashierConfirm(e.target.checked)}
                  className="rounded text-emerald-600"
                />
                <label htmlFor="directConfirm" className="text-[11px] text-slate-700 cursor-pointer">
                  Сразу оприходовать в кассу (Кассир подтвердил наличие)
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsAddTxOpen(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded font-semibold text-xs text-slate-700"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#16a34a] hover:bg-[#15803d] rounded font-bold text-xs text-white"
                >
                  Провести ордер
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
