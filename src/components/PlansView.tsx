import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  Target,
  Award,
  DollarSign,
  Users,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Layers,
  ShoppingBag,
  Plus,
  Save
} from 'lucide-react';

export const PlansView: React.FC = () => {
  const { plans, setPlans, updatePlan, activeSubTab, setActiveSubTab, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<string>(activeSubTab || 'results');
  const [localPlans, setLocalPlans] = useState<Record<string, { targetAmount: number; targetAKB: number; bonus: number }>>(() => {
    const initial: Record<string, { targetAmount: number; targetAKB: number; bonus: number }> = {};
    plans.forEach((p) => {
      initial[p.id] = { targetAmount: p.targetAmount, targetAKB: p.targetAKB, bonus: p.bonusEarned || 2500000 };
    });
    return initial;
  });

  const totalTargetSum = plans.reduce((acc, p) => acc + p.targetAmount, 0);
  const totalActualSum = plans.reduce((acc, p) => acc + p.actualAmount, 0);
  const totalPlanPct = totalTargetSum > 0 ? Math.round((totalActualSum / totalTargetSum) * 100) : 0;

  const handleSaveAllPlans = () => {
    Object.keys(localPlans).forEach((planId) => {
      const data = localPlans[planId];
      if (data) {
        updatePlan(planId, data.targetAmount, data.targetAKB, data.bonus);
      }
    });
    showToast('Планы сохранены', 'Все показатели и бонусы агентов успешно обновлены!', 'success');
  };

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-[calc(100vh-2.75rem)] p-3 sm:p-4 space-y-3 text-slate-800 text-xs">
      {/* Sub-tabs header matching SalesDoc Plans menu */}
      <div className="flex items-center space-x-1 border-b border-slate-200 pb-1 overflow-x-auto">
        {[
          { id: 'results', label: 'Результаты' },
          { id: 'outlet-targeting', label: 'Outlet targeting' },
          { id: 'set-plans', label: 'Установка планов' },
          { id: 'set-products-plan', label: 'Установка план по товарам' },
          { id: 'products-plan', label: 'План по товарам' }
        ].map((tab) => {
          const isSelected = (activeSubTab || activeTab) === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setActiveSubTab(tab.id);
              }}
              className={`px-3 py-1.5 rounded font-bold text-xs transition-colors whitespace-nowrap ${
                isSelected
                  ? 'bg-[#0d9488] text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. РЕЗУЛЬТАТЫ (RESULTS) */}
      {((activeSubTab || activeTab) === 'results' || (!activeSubTab && activeTab === 'results')) && (
        <div className="space-y-3">
          {/* Top summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded p-3 border border-slate-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="text-[11px] text-slate-500 font-medium">Общий план продаж (Август)</span>
                <div className="text-base font-black text-slate-900 mt-0.5">
                  {(totalTargetSum || 0).toLocaleString()} сум
                </div>
              </div>
              <div className="w-8 h-8 rounded bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                <Target className="w-4 h-4" />
              </div>
            </div>

            <div className="bg-white rounded p-3 border border-slate-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="text-[11px] text-slate-500 font-medium">Фактическое выполнение</span>
                <div className="text-base font-black text-emerald-700 mt-0.5">
                  {(totalActualSum || 0).toLocaleString()} сум ({totalPlanPct}%)
                </div>
              </div>
              <div className="w-8 h-8 rounded bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>

            <div className="bg-white rounded p-3 border border-slate-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="text-[11px] text-slate-500 font-medium">Текущий период</span>
                <div className="text-base font-black text-sky-700 mt-0.5">
                  Август 2026 (День 15 из 31)
                </div>
              </div>
              <div className="w-8 h-8 rounded bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Plans by Agents Table */}
          <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <div className="font-bold text-slate-900 text-xs">
                Выполнение планов по торговым представителям (Агентам)
              </div>
              <div className="text-[11px] text-slate-500">
                Бонусная шкала активируется при выполнении &ge; 90%
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead className="bg-[#f8fafc] text-slate-700 font-semibold border-b border-slate-200">
                  <tr className="divide-x divide-slate-200">
                    <th className="p-2 w-8 text-center">№</th>
                    <th className="p-2">Торговый представитель (ТП)</th>
                    <th className="p-2">Супервайзер</th>
                    <th className="p-2 text-right">План продаж (сум)</th>
                    <th className="p-2 text-right">Факт продаж (сум)</th>
                    <th className="p-2 text-center w-36">% выполнения</th>
                    <th className="p-2 text-center">План АКБ</th>
                    <th className="p-2 text-center">Факт АКБ</th>
                    <th className="p-2 text-center">% АКБ</th>
                    <th className="p-2 text-right font-bold">Начисленный бонус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {plans.map((plan, idx) => (
                    <tr key={plan.id} className="divide-x divide-slate-100 hover:bg-slate-50">
                      <td className="p-2 text-center font-mono text-slate-400">{idx + 1}</td>
                      <td className="p-2 font-bold text-slate-900">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-slate-800 text-white text-[9px] font-bold flex items-center justify-center">
                            {plan.agentCode}
                          </span>
                          <span>{plan.agentName}</span>
                        </div>
                      </td>
                      <td className="p-2 text-slate-600">{plan.supervisor}</td>
                      <td className="p-2 text-right font-medium">{(plan.targetAmount || 0).toLocaleString()}</td>
                      <td className="p-2 text-right font-bold text-slate-900">{(plan.actualAmount || 0).toLocaleString()}</td>
                      <td className="p-2 text-center">
                        <div className="flex items-center gap-1.5">
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                plan.completionPercent >= 90
                                  ? 'bg-emerald-500'
                                  : plan.completionPercent >= 60
                                  ? 'bg-amber-500'
                                  : 'bg-rose-500'
                              }`}
                              style={{ width: `${Math.min(100, plan.completionPercent)}%` }}
                            />
                          </div>
                          <span className="font-bold text-[10px] w-8 text-right">
                            {plan.completionPercent}%
                          </span>
                        </div>
                      </td>
                      <td className="p-2 text-center">{plan.targetAKB}</td>
                      <td className="p-2 text-center font-bold text-emerald-700">{plan.actualAKB}</td>
                      <td className="p-2 text-center">{plan.akbPercent}%</td>
                      <td className="p-2 text-right font-bold text-emerald-700">
                        {(plan.bonusEarned || 0).toLocaleString()} сум
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. OUTLET TARGETING */}
      {(activeSubTab || activeTab) === 'outlet-targeting' && (
        <div className="bg-white rounded border border-slate-200 p-4 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm">Таргетирование торговых точек (Outlet Targeting Matrix)</h3>
            <button
              onClick={() => showToast('Таргетинг', 'Список торговых точек пересчитан', 'info')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold"
            >
              Пересчитать АКБ цели
            </button>
          </div>
          <table className="w-full text-left border border-slate-200 rounded">
            <thead className="bg-slate-50 font-semibold text-slate-700 border-b border-slate-200">
              <tr>
                <th className="p-2">Категория точки</th>
                <th className="p-2">Общее кол-во в базе</th>
                <th className="p-2">Активные в месяце (АКБ)</th>
                <th className="p-2">Цель по визитам в неделю</th>
                <th className="p-2">Средний чек (Drop Size)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-2 font-bold">Категория A (VIP / Супермаркеты)</td>
                <td className="p-2">34</td>
                <td className="p-2 text-emerald-700 font-bold">32 (94%)</td>
                <td className="p-2">3 раза / нед</td>
                <td className="p-2 font-mono">1,850,000 UZS</td>
              </tr>
              <tr>
                <td className="p-2 font-bold">Категория B (Минимаркеты)</td>
                <td className="p-2">128</td>
                <td className="p-2 text-emerald-700 font-bold">115 (90%)</td>
                <td className="p-2">2 раза / нед</td>
                <td className="p-2 font-mono">620,000 UZS</td>
              </tr>
              <tr>
                <td className="p-2 font-bold">Категория C (Мелкая розница / Киоски)</td>
                <td className="p-2">240</td>
                <td className="p-2 text-amber-700 font-bold">198 (82%)</td>
                <td className="p-2">1 раз / нед</td>
                <td className="p-2 font-mono">210,000 UZS</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* 3. УСТАНОВКА ПЛАНОВ */}
      {(activeSubTab || activeTab) === 'set-plans' && (
        <div className="bg-white rounded border border-slate-200 p-4 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm">Установка планов продаж на следующий месяц</h3>
            <button
              onClick={handleSaveAllPlans}
              className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold flex items-center gap-1 shadow-2xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Сохранить планы</span>
            </button>
          </div>
          <div className="space-y-2">
            {plans.map((p) => {
              const current = localPlans[p.id] || { targetAmount: p.targetAmount, targetAKB: p.targetAKB, bonus: p.bonusEarned || 2500000 };
              return (
                <div key={p.id} className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center p-2.5 border border-slate-200 rounded hover:bg-slate-50">
                  <div className="font-bold text-slate-900">{p.agentName} ({p.agentCode})</div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">План продаж (UZS):</span>
                    <input
                      type="number"
                      value={current.targetAmount}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        setLocalPlans((prev) => ({
                          ...prev,
                          [p.id]: { ...prev[p.id], targetAmount: val }
                        }));
                      }}
                      className="border border-slate-300 rounded p-1 text-xs w-full font-mono font-bold"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">План АКБ точек:</span>
                    <input
                      type="number"
                      value={current.targetAKB}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        setLocalPlans((prev) => ({
                          ...prev,
                          [p.id]: { ...prev[p.id], targetAKB: val }
                        }));
                      }}
                      className="border border-slate-300 rounded p-1 text-xs w-full font-mono font-bold"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Бонус за 100% (UZS):</span>
                    <input
                      type="number"
                      value={current.bonus}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        setLocalPlans((prev) => ({
                          ...prev,
                          [p.id]: { ...prev[p.id], bonus: val }
                        }));
                      }}
                      className="border border-slate-300 rounded p-1 text-xs w-full font-mono font-bold text-emerald-700"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4 & 5. ПЛАН ПО ТОВАРАМ */}
      {((activeSubTab || activeTab) === 'set-products-plan' || (activeSubTab || activeTab) === 'products-plan') && (
        <div className="bg-white rounded border border-slate-200 p-4 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm">Планы по фокусным SKU (Матрица дистрибьюции)</h3>
            <button
              onClick={() => showToast('SKU Matrix', 'План по товарам обновлен', 'success')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold"
            >
              Обновить фокусные товары
            </button>
          </div>
          <table className="w-full text-left border border-slate-200 rounded">
            <thead className="bg-slate-50 font-semibold text-slate-700 border-b border-slate-200">
              <tr>
                <th className="p-2">Товар (SKU)</th>
                <th className="p-2">Фокусная категория</th>
                <th className="p-2 text-right">План в блоках/шт</th>
                <th className="p-2 text-right">Факт отгружено</th>
                <th className="p-2 text-center">% выполнения</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-2 font-bold">Coca-Cola Classic 1.5L</td>
                <td className="p-2">Газированные напитки</td>
                <td className="p-2 text-right font-mono">1,500 бл</td>
                <td className="p-2 text-right font-mono text-emerald-700 font-bold">1,240 бл</td>
                <td className="p-2 text-center text-emerald-700 font-bold">83%</td>
              </tr>
              <tr>
                <td className="p-2 font-bold">Сок Dena Яблоко 1.0L</td>
                <td className="p-2">Соки и нектары</td>
                <td className="p-2 text-right font-mono">800 бл</td>
                <td className="p-2 text-right font-mono text-emerald-700 font-bold">710 бл</td>
                <td className="p-2 text-center text-emerald-700 font-bold">89%</td>
              </tr>
              <tr>
                <td className="p-2 font-bold">Chortoq 0.5L Газ</td>
                <td className="p-2">Минеральная вода</td>
                <td className="p-2 text-right font-mono">2,000 бл</td>
                <td className="p-2 text-right font-mono text-emerald-700 font-bold">1,890 бл</td>
                <td className="p-2 text-center text-emerald-700 font-bold">95%</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
