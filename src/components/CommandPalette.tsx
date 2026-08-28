import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search,
  LayoutDashboard,
  ShoppingCart,
  Smartphone,
  Truck,
  Users,
  MapPin,
  Target,
  Camera,
  Warehouse,
  QrCode,
  Banknote,
  TrendingUp,
  Award,
  BarChart3,
  FileText,
  Sparkles,
  ShieldAlert,
  Settings,
  Send,
  Plus,
  ArrowRight,
  Printer,
  FileSpreadsheet,
  CheckCircle2,
  Lock,
  X
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const { setActivePage, setIsCreateOrderOpen, clients, orders, products, showToast } = useApp();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Global hotkey Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Trigger open via custom event or props
          const event = new CustomEvent('open-command-palette');
          window.dispatchEvent(event);
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const quickNavItems: { id: string; title: string; category: string; icon: any; page?: string; action?: () => void; badge?: string }[] = [
    { id: 'new-order', title: 'Создать новый заказ (Заявка ТП)', category: 'Действия', icon: Plus, action: () => setIsCreateOrderOpen(true), badge: 'Hot' },
    { id: 'page-dashboard', title: 'Главный дашборд / KPI показатели', category: 'Навигация', icon: LayoutDashboard, page: 'dashboard' },
    { id: 'page-orders', title: 'Заявки и заказы (Журнал SalesDoc)', category: 'Навигация', icon: ShoppingCart, page: 'orders' },
    { id: 'page-mobile-agent', title: 'Терминал Торгового Агента (SFA Mobile)', category: 'Навигация', icon: Smartphone, page: 'mobile-agent' },
    { id: 'page-mobile-driver', title: 'Терминал Экспедитора / Доставка', category: 'Навигация', icon: Truck, page: 'mobile-driver' },
    { id: 'page-clients', title: 'База клиентов (АКБ) & Торговые точки', category: 'Навигация', icon: Users, page: 'clients' },
    { id: 'page-map', title: 'GPS Онлайн трекинг & Маршруты ТП', category: 'Навигация', icon: MapPin, page: 'supervisor-map' },
    { id: 'page-plans', title: 'Планы продаж & Выполнение KPI', category: 'Навигация', icon: Target, page: 'plans' },
    { id: 'page-merch', title: 'Мерчандайзинг & Фотоотчеты полок', category: 'Навигация', icon: Camera, page: 'merchandising' },
    { id: 'page-wh', title: 'Складской учет, FEFO партии & Остатки', category: 'Навигация', icon: Warehouse, page: 'warehouse' },
    { id: 'page-marking', title: 'Цифровая маркировка Asl Belgisi (Честный знак)', category: 'Навигация', icon: QrCode, page: 'marking' },
    { id: 'page-cash', title: 'Касса, ПКО/РКО & Инкассация ТП', category: 'Навигация', icon: Banknote, page: 'cashbox' },
    { id: 'page-finance', title: 'Финансы, P&L & Дебиторская задолженность', category: 'Навигация', icon: TrendingUp, page: 'finance' },
    { id: 'page-team', title: 'Команда продаж (ТП, СВ, Доставка)', category: 'Навигация', icon: Award, page: 'team' },
    { id: 'page-reports', title: 'Аналитические отчеты & Сводки', category: 'Навигация', icon: BarChart3, page: 'reports' },
    { id: 'page-builder', title: 'Конструктор сводных отчетов (Pivot)', category: 'Навигация', icon: FileText, page: 'report-builder' },
    { id: 'page-ai', title: 'AI Прогнозирование спроса & Автозаказ', category: 'Навигация', icon: Sparkles, page: 'ai-insights' },
    { id: 'page-telegram', title: 'Telegram боты для клиентов & Руководства', category: 'Навигация', icon: Send, page: 'telegram-bot' },
    { id: 'page-settings', title: 'Корпоративные настройки & 1C интеграция', category: 'Навигация', icon: Settings, page: 'settings' }
  ];

  // Dynamic matching
  const matchingClients = clients
    .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.phone.includes(query) || (c.city && c.city.toLowerCase().includes(query.toLowerCase())))
    .slice(0, 4)
    .map((c) => ({
      id: `client-${c.id}`,
      title: `${c.name} (${c.city || 'Наманган'}) — Долг: ${Math.abs(c.balance || 0).toLocaleString()} сум`,
      category: 'Клиенты (АКБ)',
      icon: Users,
      action: () => {
        setActivePage('clients');
        showToast('Клиент выбран', c.name, 'info');
      }
    }));

  const matchingProducts = products
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 4)
    .map((p) => ({
      id: `prod-${p.id}`,
      title: `${p.name} [${p.sku}] — Остаток: ${p.stock ?? 0} ${p.unit || 'шт'} (Цена: ${(p.price || 0).toLocaleString()} сум)`,
      category: 'Товары & Склад',
      icon: Warehouse,
      action: () => {
        setActivePage('warehouse');
        showToast('Товар найден', `${p.name} (Остаток: ${p.stock})`, 'info');
      }
    }));

  const filteredItems = [
    ...quickNavItems.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()) || i.category.toLowerCase().includes(query.toLowerCase())),
    ...matchingClients,
    ...matchingProducts
  ];

  const handleSelect = (item: any) => {
    if (item.action) {
      item.action();
    } else if (item.page) {
      setActivePage(item.page);
    }
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1 < filteredItems.length ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 >= 0 ? prev - 1 : filteredItems.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleSelect(filteredItems[selectedIndex]);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-16 px-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-slate-200 font-sans">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3 border-b border-slate-800 bg-slate-950/60">
          <Search className="w-5 h-5 text-emerald-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Быстрый поиск (страницы, клиенты, товары, действия, Ctrl+K)..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <div className="flex items-center gap-1 text-[10px] text-slate-400 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded font-mono">
            <span>ESC</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white ml-2 p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 divide-y divide-slate-800/50">
          {filteredItems.length === 0 ? (
            <div className="py-8 text-center text-slate-500 text-xs">
              Ничего не найдено по запросу "{query}"
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors text-xs ${
                    isSelected ? 'bg-emerald-600/20 text-white border border-emerald-500/40' : 'hover:bg-slate-800/60 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <div className={`p-1.5 rounded ${isSelected ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <div className="font-semibold text-slate-100 truncate">{item.title}</div>
                      <div className="text-[10px] text-slate-400">{item.category}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    {item.badge && (
                      <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] px-1.5 py-0.5 rounded font-bold">
                        {item.badge}
                      </span>
                    )}
                    <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-400' : 'text-slate-600'}`} />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span><kbd className="bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-[10px] text-slate-300">↑</kbd> <kbd className="bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-[10px] text-slate-300">↓</kbd> Навигация</span>
            <span><kbd className="bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-[10px] text-slate-300">Enter</kbd> Выбрать</span>
          </div>
          <span className="text-emerald-400 font-medium">SalesDoc Enterprise OS</span>
        </div>
      </div>
    </div>
  );
};
