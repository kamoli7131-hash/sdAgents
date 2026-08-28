import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ActiveNavPage } from '../types';
import {
  Target,
  ShoppingCart,
  Package,
  QrCode,
  Users,
  Briefcase,
  ShieldCheck,
  Settings
} from 'lucide-react';

interface SubMenuItem {
  title: string;
  isNew?: boolean;
  subTab: string;
  page?: ActiveNavPage;
  onClick?: () => void;
}

interface FlyoutConfig {
  columns: SubMenuItem[][];
}

export const Sidebar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    activeSubTab,
    setActiveSubTab,
    setIsCreateOrderOpen
  } = useApp();

  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  // Menus data matching exact SalesDoc.io screenshots
  const FLYOUT_MENUS: Record<string, FlyoutConfig> = {
    plans: {
      columns: [
        [
          { title: 'Результаты', subTab: 'results' },
          { title: 'Outlet targeting', subTab: 'outlet-targeting' },
          { title: 'Установка планов', subTab: 'set-plans' },
          { title: 'Установка план по товарам', subTab: 'set-products-plan' },
          { title: 'План по товарам', subTab: 'products-plan' }
        ]
      ]
    },
    orders: {
      columns: [
        [
          { title: 'Заявки', isNew: true, subTab: 'orders' },
          {
            title: 'Создать заказ',
            isNew: true,
            subTab: 'create-order',
            onClick: () => setIsCreateOrderOpen(true)
          },
          { title: 'Создать возврат с полки', subTab: 'return-shelf' },
          { title: 'Создать обмен', subTab: 'exchange' },
          { title: 'Заявки на карте', isNew: true, subTab: 'orders-map', page: 'supervisor-map' },
          { title: 'Импорт заказов', isNew: true, subTab: 'import-orders' }
        ],
        [
          { title: 'Заявки (версия 1)', subTab: 'orders-v1' },
          {
            title: 'Создать заказ (версия 1)',
            subTab: 'create-order-v1',
            onClick: () => setIsCreateOrderOpen(true)
          },
          { title: 'Отказы', subTab: 'rejections' },
          { title: 'Онлайн заявки', subTab: 'online-orders' },
          { title: 'Импорт статусов заявок', isNew: true, subTab: 'import-statuses' },
          { title: 'Импорт возвратов с полки', isNew: true, subTab: 'import-returns' }
        ]
      ]
    },
    warehouse: {
      columns: [
        [
          { title: 'Склады', subTab: 'warehouses' },
          { title: 'Поступления', isNew: true, subTab: 'incoming' },
          { title: 'Списания', subTab: 'write-offs' },
          { title: 'Корректировки', isNew: true, subTab: 'adjustments' },
          { title: 'Перемещения товаров', isNew: true, subTab: 'transfers' },
          { title: 'Возвраты поставщикам', subTab: 'supplier-returns' },
          { title: 'Импорт остатков', subTab: 'import-stocks' },
          { title: 'Материальный отчет', subTab: 'material-report' },
          { title: 'Остатки по партиям', isNew: true, subTab: 'batch-stocks' }
        ],
        [
          { title: 'Остатки', subTab: 'stocks' },
          { title: 'Остатки (реком.запас)', subTab: 'recommended-stock' },
          { title: 'Отчёт по остаткам (pivot)', subTab: 'stocks-pivot' },
          { title: 'Остатки на определенную дату', subTab: 'stocks-date' },
          { title: 'Отчет по поступлениям', subTab: 'incoming-report' },
          { title: 'Отчет по поступлениям (pivot)', subTab: 'incoming-pivot' },
          { title: 'Склад фин. отчет', subTab: 'warehouse-finance' },
          { title: 'Отчет по движ. товаров', subTab: 'movements-report' },
          { title: 'Не подтвержденные поступления', isNew: true, subTab: 'unconfirmed-incoming' }
        ]
      ]
    },
    marking: {
      columns: [
        [
          { title: 'Коды маркировки (Asl Belgisi)', subTab: 'marking-codes' },
          { title: 'Сканирование DataMatrix', isNew: true, subTab: 'scan' },
          { title: 'Агрегация кодов в упаковки', subTab: 'aggregation' },
          { title: 'Отчет по выбытию из оборота', subTab: 'report' }
        ]
      ]
    },
    clients: {
      columns: [
        [
          { title: 'Клиенты', subTab: 'clients' },
          { title: 'Визиты агентов', isNew: true, subTab: 'agent-visits' },
          { title: 'Оборудования', subTab: 'equipment' },
          { title: 'Объединение клиентов', subTab: 'merge-clients' },
          { title: 'Отчеты по тарам', subTab: 'tara-report' },
          { title: 'СМС рассылка', isNew: true, subTab: 'sms' }
        ],
        [
          { title: 'Клиенты на карте', subTab: 'clients-map', page: 'supervisor-map' },
          { title: 'Клиенты на карте', isNew: true, subTab: 'clients-heatmap', page: 'supervisor-map' },
          { title: 'Остатки в торговых точках', subTab: 'pos-stocks' },
          { title: 'Контакты', subTab: 'contacts' },
          { title: 'iDokon POS', isNew: true, subTab: 'idokon-pos' }
        ]
      ]
    },
    team: {
      columns: [
        [
          { title: 'Агенты', isNew: true, subTab: 'agents' },
          { title: 'Экспедиторы', isNew: true, subTab: 'expeditors' },
          { title: 'KPI агентов', subTab: 'kpi-agents' },
          { title: 'KPI супервайзеров', subTab: 'kpi-supervisors' },
          { title: 'KPI экспедиторов', subTab: 'kpi-expeditors' },
          { title: 'Распределение товаров', subTab: 'product-distribution' }
        ],
        [
          { title: 'Супервайзеры', isNew: true, subTab: 'supervisors' },
          { title: 'Торговая команда', subTab: 'team-overview' },
          { title: 'KPI установка (агент)', subTab: 'kpi-set-agent' },
          { title: 'KPI установка (супервайзер)', subTab: 'kpi-set-supervisor' },
          { title: 'KPI установка (экспедитор)', subTab: 'kpi-set-expeditor' },
          { title: 'Задачи', isNew: true, subTab: 'tasks' }
        ]
      ]
    },
    audit: {
      columns: [
        [
          { title: 'Дневной отчет', subTab: 'daily-report' },
          { title: 'Доля полки', subTab: 'shelf-share' },
          { title: 'Анализ цен', subTab: 'price-analysis' },
          { title: 'Опрос', subTab: 'surveys' },
          { title: 'Настройки', subTab: 'audit-settings' }
        ],
        [
          { title: 'Проверки', subTab: 'inspections' },
          { title: 'Присутствие', subTab: 'presence' },
          { title: 'Мерчандайзинг', subTab: 'merchandising' },
          { title: 'Сторчек', subTab: 'store-check' },
          { title: 'Рейтинг', subTab: 'ratings' }
        ]
      ]
    },
    settings: {
      columns: [
        [
          { title: '1. Профиль компании', subTab: 'company-profile' },
          { title: '2. Способ оплаты', subTab: 'payment-methods' },
          { title: '4. Территория', subTab: 'territory' },
          { title: '8. Товар', subTab: 'products' },
          { title: '9. Тип цены', subTab: 'price-types' },
          { title: '15. Бонусы и скидки', subTab: 'promotions' },
          { title: '17. Пользователи', subTab: 'users' },
          { title: '27. Интеграция (1С / Asl Belgisi)', subTab: 'integrations' }
        ]
      ]
    }
  };

  const NAV_ITEMS = [
    { id: 'plans' as ActiveNavPage, label: 'Планы', icon: Target },
    { id: 'orders' as ActiveNavPage, label: 'Заявки', icon: ShoppingCart },
    { id: 'warehouse' as ActiveNavPage, label: 'Склад', icon: Package },
    { id: 'marking' as ActiveNavPage, label: 'Маркировка', icon: QrCode },
    { id: 'clients' as ActiveNavPage, label: 'Клиенты', icon: Users },
    { id: 'team' as ActiveNavPage, label: 'Команда', icon: Briefcase },
    { id: 'audit' as ActiveNavPage, label: 'Аудит', icon: ShieldCheck },
    { id: 'settings' as ActiveNavPage, label: 'Настройки', icon: Settings }
  ];

  return (
    <aside className="w-14 sm:w-16 bg-[#151b26] text-slate-400 border-r border-slate-800/80 flex flex-col items-center py-2 shrink-0 select-none z-30 relative">
      <div className="w-full flex flex-col space-y-1 items-center">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            activePage === item.id ||
            (item.id === 'orders' &&
              (activePage === 'dashboard' ||
                activePage === 'reports' ||
                activePage === 'report-builder' ||
                activePage === 'ai-insights')) ||
            (item.id === 'warehouse' &&
              (activePage === 'products' || activePage === 'stock-movements')) ||
            (item.id === 'clients' && activePage === 'supervisor-map') ||
            (item.id === 'team' &&
              (activePage === 'merchandising' ||
                activePage === 'mobile-agent' ||
                activePage === 'mobile-driver')) ||
            (item.id === 'audit' && activePage === 'audit-logs');

          const flyout = FLYOUT_MENUS[item.id];

          return (
            <div
              key={item.id}
              className="w-full flex justify-center relative"
              onMouseEnter={() => setHoveredMenu(item.id)}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <button
                onClick={() => {
                  setActivePage(item.id);
                  setActiveSubTab('');
                  setHoveredMenu(null);
                }}
                className={`w-[90%] flex flex-col items-center justify-center py-2.5 px-1 rounded transition-all group text-center relative ${
                  isActive
                    ? 'bg-[#0f172a] text-white font-bold shadow-inner'
                    : 'hover:bg-slate-800/70 hover:text-slate-200'
                }`}
                title={item.label}
              >
                {/* Left active green indicator bar */}
                {isActive && (
                  <div className="absolute left-0 top-1 bottom-1 w-0.5 bg-teal-500 rounded-r" />
                )}

                <Icon
                  className={`w-5 h-5 mb-1 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                  strokeWidth={1.75}
                />
                <span
                  className={`text-[10px] leading-none tracking-tight truncate w-full ${
                    isActive ? 'text-white font-bold' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </span>
              </button>

              {/* Flyout Mega Menu on Hover */}
              {hoveredMenu === item.id && flyout && (
                <div
                  className="absolute left-full top-0 ml-1 bg-[#1a2332] text-slate-200 border border-slate-700/80 rounded-md shadow-2xl z-50 py-2 px-3 flex gap-4 text-xs font-normal whitespace-nowrap animate-in fade-in"
                  style={{ minWidth: flyout.columns.length > 1 ? '420px' : '220px' }}
                >
                  {flyout.columns.map((column, colIdx) => (
                    <div
                      key={colIdx}
                      className={`flex flex-col space-y-1.5 ${
                        colIdx > 0 ? 'pl-4 border-l border-slate-700/60' : ''
                      } flex-1`}
                    >
                      {column.map((sub, sIdx) => {
                        const isSubActive =
                          activePage === (sub.page || item.id) && activeSubTab === sub.subTab;

                        return (
                          <button
                            key={sIdx}
                            onClick={() => {
                              if (sub.onClick) {
                                sub.onClick();
                              } else {
                                setActivePage(sub.page || item.id);
                                setActiveSubTab(sub.subTab);
                              }
                              setHoveredMenu(null);
                            }}
                            className={`text-left py-1 px-2 rounded hover:bg-slate-700/70 hover:text-white transition-colors flex items-center justify-between group/item ${
                              isSubActive
                                ? 'bg-slate-800 text-teal-400 font-bold'
                                : 'text-slate-300'
                            }`}
                          >
                            <span className="truncate pr-2">{sub.title}</span>
                            {sub.isNew && (
                              <span className="bg-rose-500 text-white text-[9px] font-medium px-1.5 py-0.2 rounded uppercase leading-tight shrink-0 shadow-2xs">
                                новый
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
