import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Order,
  Product,
  Client,
  Agent,
  SalesPlan,
  CashTransaction,
  MarkingScan,
  Warehouse,
  StockMovement,
  ClientVisit,
  PromotionRule,
  AuditLog,
  SmartAlert,
  ActiveNavPage,
  FilterState,
  OrderStatus,
  UserRole,
  Language,
  OrderItem,
  AktSverkaRow,
  DriverVehicleInfo
} from '../types';
import {
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_CLIENTS,
  INITIAL_AGENTS,
  INITIAL_PLANS,
  INITIAL_CASH_TRANSACTIONS,
  INITIAL_MARKINGS,
  INITIAL_WAREHOUSES,
  INITIAL_PROMOTIONS,
  INITIAL_VISITS,
  INITIAL_STOCK_MOVEMENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_ALERTS
} from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';

interface Toast {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'error' | 'info';
}

const DEFAULT_FILTERS: FilterState = {
  status: 'all',
  type: 'all',
  priceType: 'all',
  dateRange: '15 авг - 15 авг',
  paymentType: 'all',
  agent: 'all',
  day: 'all',
  city: 'all',
  category: 'all',
  productSearch: '',
  clientCategory: 'all',
  warehouse: 'all',
  expeditor: 'all',
  orderScope: 'all',
  quickSearch: ''
};

interface AppContextType {
  // Roles & Locales
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isMobileDeviceView: boolean;
  setIsMobileDeviceView: (isMobile: boolean) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  offlineQueueCount: number;

  // Data Collections
  orders: Order[];
  products: Product[];
  clients: Client[];
  agents: Agent[];
  plans: SalesPlan[];
  cashTransactions: CashTransaction[];
  markings: MarkingScan[];
  warehouses: Warehouse[];
  promotions: PromotionRule[];
  visits: ClientVisit[];
  stockMovements: StockMovement[];
  auditLogs: AuditLog[];
  alerts: SmartAlert[];
  unreadAlertsCount: number;

  // Active navigation & filters
  activePage: ActiveNavPage;
  setActivePage: (page: ActiveNavPage) => void;
  activeSubTab: string;
  setActiveSubTab: (tab: string) => void;
  selectedReportId: string;
  setSelectedReportId: (id: string) => void;
  selectedCashTab: string;
  setSelectedCashTab: (tab: string) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  updateFilter: (key: keyof FilterState, value: string) => void;
  resetFilters: () => void;

  // Selection & Modals
  selectedOrderIds: string[];
  toggleSelectOrder: (id: string) => void;
  toggleSelectAll: () => void;
  selectedOrder: Order | null;
  setSelectedOrder: (order: Order | null) => void;
  isCreateOrderOpen: boolean;
  setIsCreateOrderOpen: (open: boolean) => void;
  pickingModalType: 'by-orders' | 'by-products' | null;
  setPickingModalType: (type: 'by-orders' | 'by-products' | null) => void;
  activeWarehouseId: string;
  setActiveWarehouseId: (id: string) => void;

  // SFA Agent Mobile State & Workflows
  activeAgent: Agent;
  isAgentDayStarted: boolean;
  startAgentWorkDay: () => void;
  finishAgentWorkDay: () => void;
  activeVisit: ClientVisit | null;
  startVisit: (clientId: string) => void;
  updateVisitChecklist: (key: keyof ClientVisit['checklist'], value: boolean) => void;
  finishVisit: (comments?: string, photoUrl?: string) => void;

  // Logistics & Delivery Actions
  driverVehicle: DriverVehicleInfo;
  handleDriverPartialDelivery: (
    orderId: string,
    deliveredItems: OrderItem[],
    returnedItems: {
      productId: string;
      productName: string;
      qty: number;
      unitPrice: number;
      reason: string;
      returnSum: number;
    }[],
    collectedCash: number,
    driverNotes?: string
  ) => void;

  // Financial Statements & Akt-Sverka
  getAktSverka: (
    clientId: string,
    startDate?: string,
    endDate?: string
  ) => {
    startingBalance: number;
    rows: AktSverkaRow[];
    totalDebit: number;
    totalCredit: number;
    endingBalance: number;
  };

  // CRUD and Business Logic Actions
  addOrder: (newOrderData: Partial<Order>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  batchUpdateOrderStatus: (orderIds: string[], status: OrderStatus) => void;
  unlockDebtBlockedOrder: (orderId: string, supervisorName?: string, reason?: string) => void;
  syncOrdersTo1C: (orderIds: string[]) => void;
  confirmAgentIncassation: (txId: string, cashierName?: string) => void;
  deleteOrder: (orderId: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProductStock: (productId: string, delta: number, warehouseName?: string) => void;
  addClient: (client: Omit<Client, 'id' | 'uid' | 'totalOrdersCount' | 'totalRevenue' | 'isOverlimit'>) => void;
  updateClientBalance: (clientId: string, amount: number) => void;
  addCashTransaction: (tx: Omit<CashTransaction, 'id' | 'date'>) => void;
  addStockMovement: (mov: Omit<StockMovement, 'id' | 'date'>) => void;
  addWarehouse: (warehouse: Omit<Warehouse, 'id'>) => void;
  updatePlan: (planId: string, targetAmount: number, targetAKB: number, bonus?: number) => void;
  addAgent: (agent: Omit<Agent, 'id'>) => void;
  updateAgent: (agentId: string, fields: Partial<Agent>) => void;
  deleteAgent: (agentId: string) => void;
  updateProduct: (productId: string, fields: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;
  updateClient: (clientId: string, fields: Partial<Client>) => void;
  deleteClient: (clientId: string) => void;
  setAgents: React.Dispatch<React.SetStateAction<Agent[]>>;
  setPlans: React.Dispatch<React.SetStateAction<SalesPlan[]>>;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  setWarehouses: React.Dispatch<React.SetStateAction<Warehouse[]>>;
  markAlertAsRead: (alertId: string) => void;
  markAllAlertsAsRead: () => void;
  exportToCsv: (filename: string, rows: any[], headers: string[]) => void;

  // Toast System
  toasts: Toast[];
  showToast: (title: string, message?: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  userBalance: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Roles & Locales
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    return (localStorage.getItem('districore_role') as UserRole) || 'DIRECTOR';
  });

  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('districore_lang') as Language) || 'ru';
  });

  const [isMobileDeviceView, setIsMobileDeviceView] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [offlineQueueCount, setOfflineQueueCount] = useState<number>(0);

  // Data Collections
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('districore_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('districore_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('districore_clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [plans, setPlans] = useState<SalesPlan[]>(INITIAL_PLANS);
  const [cashTransactions, setCashTransactions] = useState<CashTransaction[]>(() => {
    const saved = localStorage.getItem('districore_cash');
    return saved ? JSON.parse(saved) : INITIAL_CASH_TRANSACTIONS;
  });
  const [markings, setMarkings] = useState<MarkingScan[]>(INITIAL_MARKINGS);
  const [warehouses, setWarehouses] = useState<Warehouse[]>(INITIAL_WAREHOUSES);
  const [promotions, setPromotions] = useState<PromotionRule[]>(INITIAL_PROMOTIONS);
  const [visits, setVisits] = useState<ClientVisit[]>(INITIAL_VISITS);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(INITIAL_STOCK_MOVEMENTS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [alerts, setAlerts] = useState<SmartAlert[]>(INITIAL_ALERTS);

  // Active navigation
  const [activePage, setActivePage] = useState<ActiveNavPage>('orders');
  const [activeSubTab, setActiveSubTab] = useState<string>('');
  const [selectedReportId, setSelectedReportId] = useState<string>('rep_orders_agent');
  const [selectedCashTab, setSelectedCashTab] = useState<string>('client-payments');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isCreateOrderOpen, setIsCreateOrderOpen] = useState(false);
  const [pickingModalType, setPickingModalType] = useState<'by-orders' | 'by-products' | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [activeWarehouseId, setActiveWarehouseId] = useState<string>('wh_1');
  const [userBalance, setUserBalance] = useState<number>(14250000);

  // Agent State (Default agent is Bekzod Jo'rayev ТП3)
  const activeAgent = agents[2] || agents[0];
  const [isAgentDayStarted, setIsAgentDayStarted] = useState<boolean>(true);
  const [activeVisit, setActiveVisit] = useState<ClientVisit | null>(null);

  // Role persistence without forcing activePage away from SalesDoc Web orders
  useEffect(() => {
    localStorage.setItem('districore_role', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem('districore_lang', language);
  }, [language]);

  // Persist core collections
  useEffect(() => {
    localStorage.setItem('districore_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('districore_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('districore_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('districore_cash', JSON.stringify(cashTransactions));
  }, [cashTransactions]);

  const t = (key: string): string => {
    const langDict = TRANSLATIONS[language] || TRANSLATIONS.ru;
    return langDict[key] || key;
  };

  const showToast = (title: string, message?: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const logAudit = (
    action: AuditLog['action'],
    entity: AuditLog['entity'],
    details: string,
    oldValue?: string,
    newValue?: string
  ) => {
    const now = new Date();
    const timestamp = `${String(now.getDate()).padStart(2, '0')}.${String(
      now.getMonth() + 1
    ).padStart(2, '0')}.${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    const newLog: AuditLog = {
      id: 'aud_' + (auditLogs.length + 1) + '_' + Math.floor(Math.random() * 1000),
      timestamp,
      user: `${activeAgent.name} (${currentRole})`,
      role: currentRole,
      action,
      entity,
      details,
      oldValue,
      newValue,
      ipAddress: '178.218.201.42 (Uztelecom)'
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    showToast(t('resetFilter'), 'Все параметры поиска сброшены', 'info');
  };

  const toggleSelectOrder = (id: string) => {
    setSelectedOrderIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedOrderIds.length === orders.length) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(orders.map((o) => o.id));
    }
  };

  // SFA Workflows
  const startAgentWorkDay = () => {
    setIsAgentDayStarted(true);
    logAudit('STATUS_CHANGE', 'VISIT', 'Торговый представитель начал рабочий день (GPS трекинг включен)');
    showToast('Рабочий день начат', 'GPS трекер активирован, маршрут загружен', 'success');
  };

  const finishAgentWorkDay = () => {
    setIsAgentDayStarted(false);
    logAudit('STATUS_CHANGE', 'VISIT', 'Торговый представитель завершил рабочий день');
    showToast('Рабочий день завершен', 'Дневной отчет синхронизирован с сервером', 'info');
  };

  const startVisit = (clientId: string) => {
    const client = clients.find((c) => c.id === clientId);
    if (!client) return;

    const now = new Date();
    const timeFormatted = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newVisit: ClientVisit = {
      id: 'vis_' + (visits.length + 1),
      clientId: client.id,
      clientName: client.name,
      agentId: activeAgent.id,
      agentName: activeAgent.name,
      date: `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`,
      startTime: timeFormatted,
      status: 'В процессе',
      gpsStart: client.gps,
      checklist: {
        contactMade: true,
        orderTaken: false,
        shelfChecked: false,
        competitorsChecked: false,
        posPlaced: false,
        photoTaken: false,
        cashCollected: false
      }
    };

    setActiveVisit(newVisit);
    setVisits([newVisit, ...visits]);
    logAudit('CREATE', 'VISIT', `Начат визит в торговую точку ${client.name} (GPS ${client.gps.lat}, ${client.gps.lng})`);
    showToast(`Визит начат: ${client.name}`, `GPS координаты зафиксированы: ${client.address}`, 'info');
  };

  const updateVisitChecklist = (key: keyof ClientVisit['checklist'], value: boolean) => {
    if (!activeVisit) return;
    const updated = {
      ...activeVisit,
      checklist: {
        ...activeVisit.checklist,
        [key]: value
      }
    };
    setActiveVisit(updated);
    setVisits((prev) => prev.map((v) => (v.id === activeVisit.id ? updated : v)));
  };

  const finishVisit = (comments?: string, photoUrl?: string) => {
    if (!activeVisit) return;
    const now = new Date();
    const timeFormatted = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const updated: ClientVisit = {
      ...activeVisit,
      endTime: timeFormatted,
      durationMinutes: 15,
      status: 'Завершен',
      comments: comments || activeVisit.comments || 'Визит успешно завершен',
      photoUrl: photoUrl || activeVisit.photoUrl,
      gpsEnd: activeVisit.gpsStart
    };

    setVisits((prev) => prev.map((v) => (v.id === activeVisit.id ? updated : v)));
    setActiveVisit(null);
    logAudit('STATUS_CHANGE', 'VISIT', `Завершен визит в ${updated.clientName}, длительность: 15 мин`);
    showToast(`Визит завершен!`, `${updated.clientName} - данные сохранены`, 'success');
  };

  // Order management with Stock Reservation & Debt Logic
  const addOrder = (newOrderData: Partial<Order>): Order => {
    const nextId = (43120 + orders.length).toString();
    const now = new Date();
    const dateFormatted = `${String(now.getDate()).padStart(2, '0')}.${String(
      now.getMonth() + 1
    ).padStart(2, '0')}.${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const targetClient = clients.find((c) => c.id === newOrderData.clientId) || clients[0];
    const items = newOrderData.items || [];
    const totalSum = items.reduce((acc, it) => acc + it.total, 0);
    const totalVolume = items.reduce((acc, it) => acc + (it.volume || 0.1) * it.qty, 0);

    // Calculate debt limit threshold
    const willExceedCreditLimit =
      (newOrderData.paymentType === 'В долг / Насия' || targetClient.balance < 0) &&
      Math.abs(targetClient.balance) + (newOrderData.paymentType === 'В долг / Насия' ? totalSum : 0) >
        (targetClient.creditLimit || 5000000);

    const isClientCreditBlocked = targetClient.creditBlocked || willExceedCreditLimit;
    const initialStatus: OrderStatus = isClientCreditBlocked ? 'Блокирован по долгу' : 'Новый';

    const newOrder: Order = {
      id: nextId,
      type: newOrderData.type || 'Заказ',
      orderDate: dateFormatted,
      orderTimestamp: now.toISOString(),
      orderCode: `ORD-${now.getFullYear().toString().slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}-${nextId}`,
      deliveryDate: `${String(now.getDate() + 1).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`,
      clientId: targetClient.id,
      clientName: targetClient.name,
      clientAddress: targetClient.address,
      phone: targetClient.phone,
      clientUid: targetClient.uid,
      itemsCount: items.length,
      volume: Number(totalVolume.toFixed(2)),
      totalAmount: totalSum,
      bonus: newOrderData.bonus || 0,
      discountPercent: newOrderData.discountPercent || 0,
      priceType: newOrderData.priceType || targetClient.priceType || 'Асосий Нархи',
      status: initialStatus,
      isDebtBlocked: isClientCreditBlocked,
      blockedReason: isClientCreditBlocked
        ? `Превышен кредитный лимит (Долг: ${Math.abs(targetClient.balance || 0).toLocaleString()} сум + Заказ: ${(totalSum || 0).toLocaleString()} сум > Лимит: ${(targetClient.creditLimit || 0).toLocaleString()} сум)`
        : undefined,
      oneCStatus: 'Ожидает выгрузки',
      agent: newOrderData.agent || activeAgent.name,
      agentCode: newOrderData.agentCode || activeAgent.code,
      agentId: newOrderData.agentId || activeAgent.id,
      visitDay: (['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'][now.getDay() === 0 ? 6 : now.getDay() - 1]) as any,
      expeditor: 'Доставщик Илхом (ISUZU 01 777 AAA)',
      driverId: 'drv_1',
      city: targetClient.city,
      consignment: 'нет',
      clientBalance: targetClient.balance,
      paymentType: newOrderData.paymentType || 'Наличные',
      paymentStatus: 'Не оплачен',
      paidAmount: 0,
      warehouse: newOrderData.warehouse || 'Центральный склад (Ташкент)',
      warehouseId: newOrderData.warehouseId || 'wh_1',
      items: items,
      notes: newOrderData.notes || '',
      isProcessed: false
    };

    // Auto Stock reservation deduction
    items.forEach((item) => {
      updateProductStock(item.productId, -item.qty);
    });

    // Update Client Debt balance if payment type is debt and not blocked
    if (newOrder.paymentType === 'В долг / Насия') {
      updateClientBalance(targetClient.id, -totalSum);
    }

    setOrders([newOrder, ...orders]);

    // Update active visit if exists
    if (activeVisit && activeVisit.clientId === targetClient.id) {
      updateVisitChecklist('orderTaken', true);
      setActiveVisit((prev) => (prev ? { ...prev, orderId: newOrder.id, orderAmount: totalSum } : null));
    }

    if (isClientCreditBlocked) {
      logAudit('CREATE', 'ORDER', `Заказ #${newOrder.id} заблокирован по долгу: ${newOrder.blockedReason}`);
      showToast(
        `Заказ №${newOrder.id} заблокирован!`,
        `Превышен кредитный лимит клиента (${newOrder.clientName})`,
        'error'
      );
    } else {
      logAudit('CREATE', 'ORDER', `Создан заказ #${newOrder.id} для ${newOrder.clientName}`, undefined, `${(totalSum || 0).toLocaleString()} UZS`);
      showToast(`Заказ №${newOrder.id} успешно создан!`, `${newOrder.clientName} - ${(totalSum || 0).toLocaleString()} сум`, 'success');
    }

    return newOrder;
  };

  const unlockDebtBlockedOrder = (orderId: string, supervisorName = 'Супервайзер Фаррух', reason = 'Согласовано руководством') => {
    const now = new Date();
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'Новый',
              isDebtBlocked: false,
              unlockedBy: supervisorName,
              unlockedAt: `${now.toLocaleDateString()} ${now.toLocaleTimeString()}`,
              notes: `${o.notes || ''} [Разблокировано: ${supervisorName} - ${reason}]`
            }
          : o
      )
    );
    logAudit('STATUS_CHANGE', 'ORDER', `Заказ #${orderId} разблокирован по кредитному лимиту (${supervisorName}): ${reason}`);
    showToast(`Заказ №${orderId} разблокирован!`, `Разрешена отгрузка: ${reason}`, 'success');
  };

  const syncOrdersTo1C = (orderIds: string[]) => {
    const docNumberPrefix = '1С-РН-2026/08-';
    setOrders((prev) =>
      prev.map((o) =>
        orderIds.includes(o.id)
          ? {
              ...o,
              oneCStatus: 'Проведён в 1С',
              oneCDocNumber: `${docNumberPrefix}${o.id}`
            }
          : o
      )
    );
    logAudit('UPDATE', 'ORDER', `Выгрузка в 1С:Предприятие 8.3: проведено ${orderIds.length} документов`);
    showToast(`1С:Предприятие 8.3`, `Успешно проведены ${orderIds.length} документов реализации!`, 'success');
  };

  const confirmAgentIncassation = (txId: string, cashierName = 'Главный кассир (Шахло)') => {
    const now = new Date();
    const dateFormatted = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;
    const pkoNo = `ПКО-${Math.floor(100000 + Math.random() * 900000)}`;

    let targetTx: CashTransaction | undefined;
    setCashTransactions((prev) =>
      prev.map((tx) => {
        if (tx.id === txId) {
          targetTx = tx;
          return {
            ...tx,
            status: 'Принято в кассу (ПКО)',
            verifiedByCashier: true,
            verificationDate: dateFormatted,
            cashier: cashierName,
            pkoNumber: pkoNo
          };
        }
        return tx;
      })
    );

    if (targetTx) {
      setUserBalance((prev) => prev + targetTx!.amount);
      if (targetTx.clientId) {
        updateClientBalance(targetTx.clientId, targetTx.amount);
      }
    }

    logAudit('CREATE', 'PAYMENT', `Инкассация ТП подтверждена в кассе: ордер ${pkoNo}`);
    showToast('Инкассация принята в кассу', `Выписан ${pkoNo}`, 'success');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const targetOrder = orders.find((o) => o.id === orderId);
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status, isProcessed: status !== 'Новый' } : o))
    );
    logAudit('STATUS_CHANGE', 'ORDER', `Изменен статус заказа #${orderId}`, targetOrder?.status, status);
    showToast(`Статус заказа №${orderId} изменен`, `Новый статус: ${status}`, 'info');
  };

  const handleDriverPartialDelivery = (
    orderId: string,
    deliveredItems: OrderItem[],
    returnedItems: {
      productId: string;
      productName: string;
      qty: number;
      unitPrice: number;
      reason: string;
      returnSum: number;
    }[],
    collectedCash: number,
    driverNotes?: string
  ) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    const originalTotal = order.totalAmount;
    const newTotal = deliveredItems.reduce((acc, it) => acc + it.total, 0);
    const returnTotal = returnedItems.reduce((acc, it) => acc + it.returnSum, 0);

    // Return stock back to inventory
    returnedItems.forEach((ret) => {
      updateProductStock(ret.productId, ret.qty);
      addStockMovement({
        productId: ret.productId,
        productName: ret.productName,
        sku: 'RET-' + ret.productId,
        warehouseId: order.warehouseId,
        warehouseName: order.warehouse,
        type: 'Возврат',
        qty: ret.qty,
        documentNo: `АКТ-ВОЗВРАТ-${order.id}`,
        userName: 'Экспедитор / Водитель (Илхом)',
        reason: ret.reason || 'Частичный отказ торговой точки'
      });
    });

    // If order was on credit, adjust client balance for the returned portion
    if (order.paymentType === 'В долг / Насия') {
      updateClientBalance(order.clientId, returnTotal);
    }

    // Update order with delivered items and return details
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'Доставлен',
              items: deliveredItems,
              totalAmount: newTotal,
              originalTotalAmount: originalTotal,
              isPartialReturn: returnedItems.length > 0,
              returnedItems: returnedItems,
              notes: `${o.notes || ''} [Частичный возврат: ${returnedItems.length} позиций на ${returnTotal.toLocaleString()} сум. ${driverNotes || ''}]`
            }
          : o
      )
    );

    if (collectedCash > 0) {
      addCashTransaction({
        type: 'ПКО (Приход)',
        clientId: order.clientId,
        clientName: order.clientName,
        amount: collectedCash,
        paymentMethod: 'Наличные',
        docNumber: `ПКО-ДОСТ-${order.id}`,
        comment: `Оплата при доставке водителем (Заказ #${order.id})`,
        cashier: 'Экспедитор Илхом',
        status: 'Деньги в пути (У агента)',
        verifiedByCashier: false
      });
    }

    logAudit(
      'UPDATE',
      'ORDER',
      `Частичная доставка заказа #${orderId}: принято товаров на ${newTotal.toLocaleString()} сум, возврат на ${returnTotal.toLocaleString()} сум`
    );
    showToast(
      `Заказ №${orderId} доставлен с корректировкой!`,
      `Возврат: ${returnTotal.toLocaleString()} сум, Принято: ${newTotal.toLocaleString()} сум`,
      'success'
    );
  };

  // Akt-Sverki (Mutual settlements statement ledger generator)
  const getAktSverka = (clientId: string, startDate?: string, endDate?: string) => {
    const client = clients.find((c) => c.id === clientId);
    const clientOrders = orders.filter((o) => o.clientId === clientId && o.status !== 'Отменен');
    const clientPayments = cashTransactions.filter((t) => t.clientId === clientId);

    const rows: AktSverkaRow[] = [];
    let runningBalance = -2500000; // Sample historical opening balance

    clientOrders.forEach((o) => {
      runningBalance -= o.totalAmount;
      rows.push({
        id: `row_ord_${o.id}`,
        date: o.orderDate,
        docType: 'Накладная (Отгрузка)',
        docNumber: `РН-${o.id}`,
        debit: o.totalAmount,
        credit: 0,
        runningBalance,
        comment: `Отгрузка со склада "${o.warehouse}"`
      });

      if (o.isPartialReturn && o.returnedItems) {
        const retSum = o.returnedItems.reduce((acc, it) => acc + it.returnSum, 0);
        runningBalance += retSum;
        rows.push({
          id: `row_ret_${o.id}`,
          date: o.orderDate,
          docType: 'Возврат товара',
          docNumber: `АКТ-ВОЗВРАТ-${o.id}`,
          debit: 0,
          credit: retSum,
          runningBalance,
          comment: `Возврат брака / отказ по накладной #${o.id}`
        });
      }
    });

    clientPayments.forEach((p) => {
      runningBalance += p.amount;
      rows.push({
        id: `row_pay_${p.id}`,
        date: p.date,
        docType: 'Оплата (ПКО)',
        docNumber: p.pkoNumber || p.docNumber || `ПКО-${p.id}`,
        debit: 0,
        credit: p.amount,
        runningBalance,
        comment: p.comment || 'Оплата за поставку товара'
      });
    });

    // Sort by date/timestamp
    rows.sort((a, b) => a.date.localeCompare(b.date));

    const totalDebit = rows.reduce((acc, r) => acc + r.debit, 0);
    const totalCredit = rows.reduce((acc, r) => acc + r.credit, 0);

    return {
      startingBalance: -2500000,
      rows,
      totalDebit,
      totalCredit,
      endingBalance: -2500000 - totalDebit + totalCredit
    };
  };

  // Driver Vehicle Info calculation
  const deliveryOrders = orders.filter(
    (o) => o.status === 'Собран' || o.status === 'В пути' || o.status === 'Отгружен'
  );
  const currentTotalWeightKg = deliveryOrders.reduce((acc, o) => {
    return (
      acc +
      o.items.reduce((iAcc, it) => {
        const p = products.find((prod) => prod.id === it.productId);
        return iAcc + (p?.weightKg || 0.5) * it.qty;
      }, 0)
    );
  }, 0);

  const currentTotalVolumeM3 = deliveryOrders.reduce((acc, o) => {
    return acc + (o.volume || 0.5);
  }, 0);

  const driverVehicle: DriverVehicleInfo = {
    driverId: 'drv_1',
    driverName: 'Илхом Каримов',
    carModel: 'ISUZU NPR 75 (Фургон-рефрижератор)',
    carNumber: '01 777 AAA',
    maxWeightKg: 3500,
    maxVolumeM3: 16.0,
    currentWeightKg: Number(currentTotalWeightKg.toFixed(1)),
    currentVolumeM3: Number(currentTotalVolumeM3.toFixed(2))
  };

  const batchUpdateOrderStatus = (orderIds: string[], status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (orderIds.includes(o.id) ? { ...o, status, isProcessed: status !== 'Новый' } : o))
    );
    logAudit('STATUS_CHANGE', 'ORDER', `Массовое изменение статуса для ${orderIds.length} заказов на "${status}"`);
    showToast(`Обновлено ${orderIds.length} заказов`, `Установлен статус: ${status}`, 'success');
    setSelectedOrderIds([]);
  };

  const deleteOrder = (orderId: string) => {
    const target = orders.find((o) => o.id === orderId);
    // Return reserved stock
    if (target) {
      target.items.forEach((item) => {
        updateProductStock(item.productId, item.qty);
      });
    }
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    setSelectedOrderIds((prev) => prev.filter((id) => id !== orderId));
    logAudit('DELETE', 'ORDER', `Удален заказ #${orderId} на сумму ${(target?.totalAmount || 0).toLocaleString()} UZS`);
    showToast(`Заказ №${orderId} удален`, 'Товарные остатки возвращены на склад', 'info');
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: 'p_' + (products.length + 1)
    };
    setProducts([...products, newProduct]);
    logAudit('CREATE', 'PRODUCT', `Добавлен новый товар: ${newProduct.name} (${newProduct.sku})`);
    showToast('Товар добавлен в номенклатуру', newProduct.name, 'success');
  };

  const updateProductStock = (productId: string, delta: number, warehouseName = 'Центральный склад (Ташкент)') => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newQty = Math.max(0, p.stockQty + delta);
          return { ...p, stockQty: newQty };
        }
        return p;
      })
    );
  };

  const addClient = (clientData: Omit<Client, 'id' | 'uid' | 'totalOrdersCount' | 'totalRevenue' | 'isOverlimit'>) => {
    const newClient: Client = {
      ...clientData,
      id: 'c_' + (clients.length + 1),
      uid: 'w4_' + Math.floor(Math.random() * 9000 + 1000),
      totalOrdersCount: 0,
      totalRevenue: 0,
      isOverlimit: false
    };
    setClients([...clients, newClient]);
    logAudit('CREATE', 'CLIENT', `Зарегистрирована новая торговая точка: ${newClient.name}`);
    showToast('Торговая точка успешно создана', newClient.name, 'success');
  };

  const updateClientBalance = (clientId: string, amount: number) => {
    setClients((prev) =>
      prev.map((c) => {
        if (c.id === clientId) {
          const newBalance = c.balance + amount;
          const isOverlimit = Math.abs(newBalance) > c.creditLimit;
          return { ...c, balance: newBalance, isOverlimit };
        }
        return c;
      })
    );
  };

  const addCashTransaction = (txData: Omit<CashTransaction, 'id' | 'date'>) => {
    const now = new Date();
    const dateFormatted = `${String(now.getDate()).padStart(2, '0')}.${String(
      now.getMonth() + 1
    ).padStart(2, '0')}.${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const newTx: CashTransaction = {
      ...txData,
      id: 'tx_' + (cashTransactions.length + 1),
      date: dateFormatted
    };

    setCashTransactions([newTx, ...cashTransactions]);

    if (txData.type === 'ПКО (Приход)' || txData.type === 'Инкассация ТП') {
      setUserBalance((prev) => prev + txData.amount);
      if (txData.clientId) {
        updateClientBalance(txData.clientId, txData.amount);
      }
    } else if (txData.type === 'РКО (Расход)') {
      setUserBalance((prev) => prev - txData.amount);
    }

    logAudit('CREATE', 'PAYMENT', `Проведена кассовая операция ${txData.type} на сумму ${(txData.amount || 0).toLocaleString()} UZS`);
    showToast('Кассовая операция проведена', `${txData.type}: ${(txData.amount || 0).toLocaleString()} сум`, 'success');
  };

  const addStockMovement = (mov: Omit<StockMovement, 'id' | 'date'>) => {
    const now = new Date();
    const dateFormatted = `${String(now.getDate()).padStart(2, '0')}.${String(
      now.getMonth() + 1
    ).padStart(2, '0')}.${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const newMov: StockMovement = {
      ...mov,
      id: 'sm_' + (stockMovements.length + 1),
      date: dateFormatted
    };

    setStockMovements([newMov, ...stockMovements]);
    logAudit('CREATE', 'STOCK', `Движение товара: ${mov.type} - ${mov.productName} (${mov.qty} шт.)`);
    showToast('Движение товара зафиксировано', `${mov.productName} (${mov.qty} шт)`, 'success');
  };

  const addWarehouse = (whData: Omit<Warehouse, 'id'>) => {
    const newWh: Warehouse = {
      ...whData,
      id: 'wh_' + (warehouses.length + 1)
    };
    setWarehouses((prev) => [...prev, newWh]);
    logAudit('CREATE', 'WAREHOUSE', `Создан склад: ${newWh.name} (${newWh.code})`);
    showToast('Склад успешно добавлен', `${newWh.name} (${newWh.code})`, 'success');
  };

  const updatePlan = (planId: string, targetAmount: number, targetAKB: number, bonus?: number) => {
    setPlans((prev) =>
      prev.map((p) => {
        if (p.id === planId) {
          const compPct = targetAmount > 0 ? Math.round((p.actualAmount / targetAmount) * 100) : 0;
          const akbPct = targetAKB > 0 ? Math.round((p.actualAKB / targetAKB) * 100) : 0;
          const calculatedBonus =
            bonus !== undefined
              ? bonus
              : compPct >= 120
              ? Math.round(p.actualAmount * 0.03 + 1500000)
              : compPct >= 100
              ? Math.round(p.actualAmount * 0.02 + 500000)
              : compPct >= 80
              ? Math.round(p.actualAmount * 0.01 + 100000)
              : 0;

          return {
            ...p,
            targetAmount,
            targetAKB,
            completionPercent: compPct,
            akbPercent: akbPct,
            bonusEarned: calculatedBonus
          };
        }
        return p;
      })
    );
    logAudit('UPDATE', 'KPI_PLAN', `Обновлены плановые показатели для плана #${planId}`);
    showToast('Планы продаж обновлены', 'Новые показатели и бонусы пересчитаны', 'success');
  };

  const addAgent = (agentData: Omit<Agent, 'id'>) => {
    const newId = 'ag_' + (agents.length + 1);
    const newAg: Agent = {
      ...agentData,
      id: newId
    };
    setAgents((prev) => [...prev, newAg]);

    // Automatically create a monthly sales plan for new agent
    const newPlan: SalesPlan = {
      id: 'plan_' + (plans.length + 1),
      agentId: newId,
      agentCode: newAg.code,
      agentName: newAg.name,
      supervisor: newAg.supervisor || 'Фарход Каримов',
      month: 'Август 2026',
      targetAmount: newAg.todayPlanAmount ? newAg.todayPlanAmount * 26 : 80000000,
      actualAmount: 0,
      completionPercent: 0,
      targetAKB: 50,
      actualAKB: 0,
      akbPercent: 0,
      bonusEarned: 0
    };
    setPlans((prev) => [...prev, newPlan]);

    logAudit('CREATE', 'SETTINGS', `Добавлен торговый представитель / сотрудник: ${newAg.name} (${newAg.code})`);
    showToast('Агент добавлен', `${newAg.name} (${newAg.code}) успешно зарегистрирован в SFA`, 'success');
  };

  const updateAgent = (agentId: string, fields: Partial<Agent>) => {
    setAgents((prev) =>
      prev.map((a) => {
        if (a.id === agentId) {
          return { ...a, ...fields };
        }
        return a;
      })
    );
    logAudit('UPDATE', 'SETTINGS', `Обновлены данные сотрудника #${agentId}`);
    showToast('Данные агента обновлены', 'Изменения сохранены', 'success');
  };

  const deleteAgent = (agentId: string) => {
    const target = agents.find((a) => a.id === agentId);
    setAgents((prev) => prev.filter((a) => a.id !== agentId));
    logAudit('DELETE', 'SETTINGS', `Удален сотрудник: ${target?.name || agentId}`);
    showToast('Агент удален', `${target?.name || agentId} удален из базы`, 'info');
  };

  const updateProduct = (productId: string, fields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          return { ...p, ...fields };
        }
        return p;
      })
    );
    logAudit('UPDATE', 'PRODUCT', `Обновлен товар #${productId}`);
    showToast('Товар обновлен', 'Данные номенклатуры успешно сохранены', 'success');
  };

  const deleteProduct = (productId: string) => {
    const p = products.find((x) => x.id === productId);
    setProducts((prev) => prev.filter((x) => x.id !== productId));
    logAudit('DELETE', 'PRODUCT', `Удален товар: ${p?.name || productId}`);
    showToast('Товар удален', `${p?.name || productId} удален из каталога`, 'info');
  };

  const updateClient = (clientId: string, fields: Partial<Client>) => {
    setClients((prev) =>
      prev.map((c) => {
        if (c.id === clientId) {
          return { ...c, ...fields };
        }
        return c;
      })
    );
    logAudit('UPDATE', 'CLIENT', `Обновлена торговая точка #${clientId}`);
    showToast('Клиент обновлен', 'Реквизиты и параметры торговой точки сохранены', 'success');
  };

  const deleteClient = (clientId: string) => {
    const c = clients.find((x) => x.id === clientId);
    setClients((prev) => prev.filter((x) => x.id !== clientId));
    logAudit('DELETE', 'CLIENT', `Удалена торговая точка: ${c?.name || clientId}`);
    showToast('Клиент удален', `${c?.name || clientId} удален из базы торговых точек`, 'info');
  };

  const markAlertAsRead = (alertId: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === alertId ? { ...a, read: true } : a)));
  };

  const markAllAlertsAsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
    showToast('Уведомления прочитаны', undefined, 'info');
  };

  const exportToCsv = (filename: string, rows: any[], headers: string[]) => {
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(';'), ...rows.map((e) => e.join(';'))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Экспорт завершен', `Файл ${filename}.csv успешно скачан`, 'success');
  };

  const unreadAlertsCount = alerts.filter((a) => !a.read).length;

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        language,
        setLanguage,
        t,
        isMobileDeviceView,
        setIsMobileDeviceView,
        isOffline,
        setIsOffline,
        offlineQueueCount,
        orders,
        products,
        clients,
        agents,
        plans,
        cashTransactions,
        markings,
        warehouses,
        promotions,
        visits,
        stockMovements,
        auditLogs,
        alerts,
        unreadAlertsCount,
        activePage,
        setActivePage,
        activeSubTab,
        setActiveSubTab,
        selectedReportId,
        setSelectedReportId,
        selectedCashTab,
        setSelectedCashTab,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        selectedOrderIds,
        toggleSelectOrder,
        toggleSelectAll,
        selectedOrder,
        setSelectedOrder,
        isCreateOrderOpen,
        setIsCreateOrderOpen,
        pickingModalType,
        setPickingModalType,
        activeWarehouseId,
        setActiveWarehouseId,
        activeAgent,
        isAgentDayStarted,
        startAgentWorkDay,
        finishAgentWorkDay,
        activeVisit,
        startVisit,
        updateVisitChecklist,
        finishVisit,
        driverVehicle,
        handleDriverPartialDelivery,
        getAktSverka,
        addOrder,
        updateOrderStatus,
        batchUpdateOrderStatus,
        unlockDebtBlockedOrder,
        syncOrdersTo1C,
        confirmAgentIncassation,
        deleteOrder,
        addProduct,
        updateProductStock,
        addClient,
        updateClientBalance,
        addCashTransaction,
        addStockMovement,
        addWarehouse,
        updatePlan,
        addAgent,
        updateAgent,
        deleteAgent,
        updateProduct,
        deleteProduct,
        updateClient,
        deleteClient,
        setAgents,
        setPlans,
        setProducts,
        setClients,
        setWarehouses,
        markAlertAsRead,
        markAllAlertsAsRead,
        exportToCsv,
        toasts,
        showToast,
        removeToast,
        userBalance
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
