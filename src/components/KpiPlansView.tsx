import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SalesPlan } from '../types';
import {
  Target,
  Award,
  TrendingUp,
  Percent,
  Plus,
  Edit2,
  Users,
  CheckCircle2,
  DollarSign,
  FileSpreadsheet,
  X
} from 'lucide-react';

export const KpiPlansView: React.FC = () => {
  const { plans, updatePlan, exportToCsv, showToast } = useApp();
  const [selectedPlanForEdit, setSelectedPlanForEdit] = useState<SalesPlan | null>(null);
  const [editTargetAmount, setEditTargetAmount] = useState<number>(0);
  const [editTargetAKB, setEditTargetAKB] = useState<number>(0);

  const totalTarget = plans.reduce((acc, p) => acc + p.targetAmount, 0);
  const totalActual = plans.reduce((acc, p) => acc + p.actualAmount, 0);
  const totalBonuses = plans.reduce((acc, p) => acc + p.bonusEarned, 0);
  const avgCompletion = totalTarget > 0 ? Math.round((totalActual / totalTarget) * 100) : 0;

  const handleOpenEdit = (plan: SalesPlan) => {
    setSelectedPlanForEdit(plan);
    setEditTargetAmount(plan.targetAmount);
    setEditTargetAKB(plan.targetAKB);
  };

  const handleSavePlan = () => {
    if (!selectedPlanForEdit) return;
    updatePlan(selectedPlanForEdit.id, editTargetAmount, editTargetAKB);
    setSelectedPlanForEdit(null);
  };

  const handleExportPlans = () => {
    const headers = [
      'Код ТП',
      'Агент',
      'Месяц',
      'План Сумма (UZS)',
      'Факт Сумма (UZS)',
      '% Выполнения',
      'АКБ План',
      'АКБ Факт',
      'Начисленный Бонус'
    ];
    const rows = plans.map((p) => [
      p.agentCode,
      `"${p.agentName}"`,
      p.month,
      p.targetAmount,
      p.actualAmount,
      `${p.completionPercent}%`,
      p.targetAKB,
      p.actualAKB,
      p.bonusEarned
    ]);
    exportToCsv('Планы_Продаж_KPI_MTD', rows, headers);
  };

  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-7xl mx-auto overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <Target className="w-6 h-6 text-emerald-600" />
            <span>KPI, Планы Продаж & Мотивация ТП</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Установка планов по товарообороту, АКБ, фокусным SKU и расчет бонусов
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportPlans}
            className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Экспорт Excel</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">Общий План Компании (MTD)</div>
            <div className="text-xl font-black text-slate-900 font-mono mt-1">
              {(totalTarget / 1000000).toFixed(0)} млн сум
            </div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">
              Факт: {(totalActual / 1000000).toFixed(1)} млн ({avgCompletion}%)
            </div>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">Фонд Бонусов & Премий ТП</div>
            <div className="text-xl font-black text-amber-600 font-mono mt-1">
              {(totalBonuses / 1000000).toFixed(2)} млн сум
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Начислено по результатам MTD</div>
          </div>
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">Лидер Продаж Месяца</div>
            <div className="text-xl font-black text-indigo-600 mt-1">ТП3 (Бекзод Ж.)</div>
            <div className="text-[11px] text-indigo-600 font-semibold mt-0.5">106.5% выполнения плана</div>
          </div>
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <Percent className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Plans Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-xs">
          <span className="font-bold text-slate-800">
            Матрица планов и бонусов на Август 2026
          </span>
          <span className="text-slate-500 font-mono">5 торговых представителей</span>
        </div>

        <table className="w-full text-xs text-left">
          <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
            <tr>
              <th className="py-3 px-4">Код / Агент</th>
              <th className="py-3 px-4 text-right">План Сумма (UZS)</th>
              <th className="py-3 px-4 text-right">Факт Сумма (UZS)</th>
              <th className="py-3 px-4 text-center">% Выполнения</th>
              <th className="py-3 px-4 text-center">АКБ (Факт/План)</th>
              <th className="py-3 px-4 text-right">Начисленный Бонус</th>
              <th className="py-3 px-4 text-center">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {plans.map((p) => {
              const isOver100 = p.completionPercent >= 100;
              return (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{p.agentName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{p.agentCode}</div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-700">
                    {p.targetAmount.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-emerald-600">
                    {p.actualAmount.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                        isOver100
                          ? 'bg-emerald-100 text-emerald-800'
                          : p.completionPercent >= 80
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {p.completionPercent}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center font-mono">
                    {p.actualAKB} / {p.targetAKB} ТТ
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-amber-600">
                    +{p.bonusEarned.toLocaleString()} сум
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      className="p-1.5 hover:bg-slate-100 text-slate-600 rounded"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* BONUS LADDER EXPLANATION */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-sm">
        <h3 className="font-bold text-sm text-emerald-400 flex items-center gap-2 mb-2">
          <Award className="w-4 h-4" />
          <span>Шкала расчета бонусов FMCG:</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
            <div className="font-bold text-slate-200">80% - 99% Плана:</div>
            <p className="text-[11px] text-slate-400 mt-1">1% от суммы продаж + 100k за АКБ</p>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
            <div className="font-bold text-emerald-400">100% - 119% Плана:</div>
            <p className="text-[11px] text-slate-400 mt-1">2% от суммы продаж + 500k фикс премия</p>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
            <div className="font-bold text-amber-400">≥ 120% Плана (Super-Bonus):</div>
            <p className="text-[11px] text-slate-400 mt-1">3% от суммы продаж + 1.5M супер-бонус</p>
          </div>
        </div>
      </div>

      {/* EDIT PLAN MODAL */}
      {selectedPlanForEdit && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-300 w-full max-w-md shadow-2xl p-5 text-slate-800">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <h3 className="font-bold text-base text-slate-900">
                Корректировка Плана: {selectedPlanForEdit.agentName}
              </h3>
              <button
                onClick={() => setSelectedPlanForEdit(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="my-4 space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-bold mb-1">
                  Целевой товарооборот на месяц (UZS):
                </label>
                <input
                  type="number"
                  value={editTargetAmount}
                  onChange={(e) => setEditTargetAmount(Number(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono font-bold"
                />
              </div>
              <div>
                <label className="block text-slate-600 font-bold mb-1">
                  Целевое количество активных ТТ (АКБ):
                </label>
                <input
                  type="number"
                  value={editTargetAKB}
                  onChange={(e) => setEditTargetAKB(Number(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono font-bold"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedPlanForEdit(null)}
                className="flex-1 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs"
              >
                Отмена
              </button>
              <button
                onClick={handleSavePlan}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md"
              >
                Сохранить План
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
