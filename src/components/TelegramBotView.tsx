import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bot,
  Settings,
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
  FileText,
  DollarSign,
  TrendingUp,
  MessageCircle,
  HelpCircle
} from 'lucide-react';

interface AppCard {
  id: string;
  title: string;
  badge: 'Demo' | 'Отсутствует лицензия' | 'Установлено';
  badgeColor: string;
  description: string;
  installed: boolean;
  hasSettings?: boolean;
  hasBroadcast?: boolean;
}

const SALESDOC_APPS: AppCard[] = [
  {
    id: 'orders-bot',
    title: 'Бот для заказов',
    badge: 'Demo',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description: 'Telegram бот для клиентов: приём заказов онлайн, каталог товаров, история покупок и остаток бонусов.',
    installed: true,
    hasSettings: true
  },
  {
    id: 'order-module',
    title: 'Заказ',
    badge: 'Demo',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description: 'Модуль интеграции интернет-магазина и мобильного B2B портала прямого заказа торговых точек.',
    installed: false
  },
  {
    id: 'report-bot',
    title: 'Бот для отчёта (Запланированный отчёт)',
    badge: 'Отсутствует лицензия',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    description: 'Автоматическая рассылка сводных отчетов руководству, супервайзерам и учредителям в 09:00 и 21:00.',
    installed: true,
    hasSettings: true
  },
  {
    id: 'report-module',
    title: 'Отчёт',
    badge: 'Demo',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description: 'Расширенный модуль формирования нестандартных финансовых и складских отчётов.',
    installed: false
  },
  {
    id: 'act-sverki-bot',
    title: 'Акт сверки',
    badge: 'Demo',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description: 'Бот обратной связи для клиентов: моментальное получение актов сверки, подтверждение долга и претензии.',
    installed: true,
    hasSettings: true,
    hasBroadcast: true
  },
  {
    id: 'supplier-act-bot',
    title: 'Акт сверки поставщиков',
    badge: 'Demo',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    description: 'Электронный документооборот и регулярная сверка сальдо взаиморасчетов с заводами-поставщиками.',
    installed: false
  }
];

export const TelegramBotView: React.FC = () => {
  const { showToast } = useApp();
  const [selectedApp, setSelectedApp] = useState<AppCard | null>(null);
  const [isBroadcastModal, setIsBroadcastModal] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState('Уважаемый партнер! Просим вас подтвердить сальдо взаиморасчетов на 15.08.2026.');

  const handleInstall = (appTitle: string) => {
    showToast('Установка приложения', `Модуль "${appTitle}" успешно подключен к SalesDoc`, 'success');
  };

  const handleOpenSettings = (app: AppCard) => {
    setSelectedApp(app);
  };

  const handleSendBroadcast = () => {
    setIsBroadcastModal(false);
    showToast('Рассылка запущена', 'Акты сверки отправлены 96 клиентам через Telegram', 'success');
  };

  return (
    <div className="flex-1 bg-[#f1f5f9] min-h-screen p-4 space-y-4 font-sans text-xs text-slate-800">
      {/* Header matching Screenshot 1 & 3 */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] text-slate-500 font-medium">Настройки /</div>
          <h1 className="text-lg font-bold text-slate-900">Приложения</h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-500">Компания: <b>ND GROUP</b></span>
        </div>
      </div>

      {/* Grid of 6 Cards Exactly matching SalesDoc.io /settings/applications */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SALESDOC_APPS.map((app) => (
          <div
            key={app.id}
            className="bg-white border border-slate-200 rounded shadow-xs p-4 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                    <Bot className="w-4 h-4" />
                  </div>
                  <h2 className="font-bold text-slate-800 text-sm">{app.title}</h2>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${app.badgeColor}`}>
                  {app.badge}
                </span>
              </div>

              <p className="text-[11px] text-slate-500 mt-3 leading-relaxed">
                {app.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
              {app.hasSettings && (
                <button
                  onClick={() => handleOpenSettings(app)}
                  className="bg-[#00bcd4] hover:bg-cyan-600 text-white font-bold px-3 py-1.5 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Настройки</span>
                </button>
              )}

              {app.hasBroadcast && (
                <button
                  onClick={() => setIsBroadcastModal(true)}
                  className="bg-[#f97316] hover:bg-orange-600 text-white font-bold px-3 py-1.5 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Рассылка</span>
                </button>
              )}

              {!app.installed && (
                <button
                  onClick={() => handleInstall(app.title)}
                  className="bg-[#22c55e] hover:bg-emerald-600 text-white font-bold px-3 py-1.5 rounded text-[11px] flex items-center gap-1 shadow-2xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Установить</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Settings Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-5 shadow-2xl border border-slate-200 space-y-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Settings className="w-4 h-4 text-cyan-600" />
                <span>Настройки: {selectedApp.title}</span>
              </h3>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Telegram Bot API Token:
                </label>
                <input
                  type="text"
                  defaultValue="7182938491:AAH8...xK923Lq"
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 font-mono text-[11px] text-slate-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  ID Группы / Канала для уведомлений:
                </label>
                <input
                  type="text"
                  defaultValue="-100192837461"
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 font-mono text-[11px] text-slate-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Расписание отправки отчетов:
                </label>
                <select className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-[11px] bg-white text-slate-800">
                  <option>Каждые 2 часа (09:00 - 21:00)</option>
                  <option>В конце рабочего дня (19:00)</option>
                  <option>Моментально при создании заказа</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 hover:bg-slate-50"
              >
                Отмена
              </button>
              <button
                onClick={() => {
                  setSelectedApp(null);
                  showToast('Настройки сохранены', 'Конфигурация Telegram бота обновлена', 'success');
                }}
                className="px-4 py-1.5 bg-[#009688] hover:bg-[#00897b] text-white font-bold rounded"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Broadcast Modal */}
      {isBroadcastModal && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Send className="w-4 h-4 text-orange-500" />
                <span>Массовая рассылка: Акт сверки</span>
              </h3>
              <button
                onClick={() => setIsBroadcastModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Текст сообщения торговым точкам:
                </label>
                <textarea
                  rows={4}
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full border border-slate-300 rounded p-2 text-[11px] text-slate-800"
                />
              </div>
              <div className="text-[11px] text-slate-500">
                Будет отправлено: <b>96 активным клиентам</b> с балансом и детализацией.
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <button
                onClick={() => setIsBroadcastModal(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 hover:bg-slate-50"
              >
                Отмена
              </button>
              <button
                onClick={handleSendBroadcast}
                className="px-4 py-1.5 bg-[#f97316] hover:bg-orange-600 text-white font-bold rounded"
              >
                Запустить рассылку
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
