export type UserRole =
  | 'SUPER_ADMIN'
  | 'COMPANY_ADMIN'
  | 'DIRECTOR'
  | 'SALES_MANAGER'
  | 'SUPERVISOR'
  | 'SALES_AGENT'
  | 'MERCHANDISER'
  | 'DRIVER'
  | 'WAREHOUSE_MANAGER'
  | 'ACCOUNTANT';

export type Language = 'uz' | 'ru' | 'en';

export type OrderStatus =
  | 'Новый'
  | 'В обработке'
  | 'Блокирован по долгу'
  | 'На согласовании'
  | 'Собран'
  | 'Отгружен'
  | 'В пути'
  | 'Доставлен'
  | 'Оплачен'
  | 'Отменен';

export type OrderType = 'Заказ' | 'Возврат' | 'Предзаказ' | 'Бонусная отгрузка';

export type PriceType = 'Асосий Нархи' | 'Улгуржи' | 'VIP / Дилер' | 'Насия (+5%)';

export type PaymentMethod =
  | 'Наличные'
  | 'В долг / Насия'
  | 'Банковский перевод (РС)'
  | 'Payme / Click'
  | 'Терминал (UzCard/Humo)';

export type DayOfWeek = 'Пн' | 'Вт' | 'Ср' | 'Чт' | 'Пт' | 'Сб' | 'Вс';

export type CustomerSegment = 'A (VIP)' | 'B (Стандарт)' | 'C (Мелкая розница)';

export type CustomerType =
  | 'Супермаркет'
  | 'Минимаркет'
  | 'Продуктовый магазин'
  | 'Киоск / Павильон'
  | 'HoReCa (Ресторан/Кафе)'
  | 'Оптовый склад';

export interface PromotionRule {
  id: string;
  name: string;
  type: 'buy_x_get_y' | 'percent_discount' | 'volume_threshold_gift';
  productId?: string;
  buyQty?: number;
  bonusProductId?: string;
  bonusQty?: number;
  minAmount?: number;
  discountPercent?: number;
  startDate: string;
  endDate: string;
  active: boolean;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  barcode: string;
  category: string;
  unit: string;
  qty: number;
  itemsPerBlock?: number;
  price: number;
  discountPercent: number;
  bonusQty: number;
  total: number;
  volume: number;
  batchNumber?: string;
  expiryDate?: string;
}

export interface Order {
  id: string; // e.g. "43119"
  type: OrderType;
  orderDate: string; // e.g. "15.08.2026 12:04"
  orderTimestamp: string;
  orderCode?: string;
  deliveryDate?: string;
  clientId: string;
  clientName: string;
  clientAddress: string;
  phone: string;
  clientUid: string;
  itemsCount: number;
  volume: number;
  totalAmount: number;
  bonus: number;
  discountPercent: number;
  priceType: PriceType;
  status: OrderStatus;
  agent: string;
  agentCode: string;
  agentId: string;
  visitDay: DayOfWeek;
  expeditor: string;
  driverId?: string;
  city: string;
  consignment: 'нет' | 'да';
  clientBalance: number;
  paymentType: PaymentMethod;
  paymentStatus: 'Не оплачен' | 'Частично' | 'Оплачен';
  paidAmount: number;
  warehouse: string;
  warehouseId: string;
  items: OrderItem[];
  notes?: string;
  gps?: { lat: number; lng: number };
  isProcessed?: boolean;
  hasLocation?: boolean;
  tradeDirection?: string;
  contractNo?: string;
  inn?: string;
  comment?: string;
  signature?: string;
  deliveryProofPhoto?: string;
  oneCStatus?: 'Проведён в 1С' | 'Ожидает выгрузки' | 'Ошибка проведения' | 'Черновик 1С';
  oneCDocNumber?: string;
  isDebtBlocked?: boolean;
  blockedReason?: string;
  unlockedBy?: string;
  unlockedAt?: string;
  totalWeightKg?: number;
  isPartialReturn?: boolean;
  originalTotalAmount?: number;
  returnedItems?: {
    productId: string;
    productName: string;
    qty: number;
    unitPrice: number;
    reason: string;
    returnSum: number;
  }[];
}

export interface AktSverkaRow {
  id: string;
  date: string;
  docType: 'Накладная (Отгрузка)' | 'Оплата (ПКО)' | 'Возврат товара' | 'Корректировка долга';
  docNumber: string;
  debit: number; // Tovar berildi (Qarz oshdi)
  credit: number; // Pul to'landi (Qarz kamaydi)
  runningBalance: number;
  comment?: string;
}

export interface DriverVehicleInfo {
  driverId: string;
  driverName: string;
  carModel: string; // e.g. "ISUZU NPR 75" or "Chevrolet Labo"
  carNumber: string; // "01 777 AAA"
  maxWeightKg: number; // e.g. 3500
  maxVolumeM3: number; // e.g. 16.0
  currentWeightKg: number;
  currentVolumeM3: number;
}

export interface BatchItem {
  batchNumber: string;
  productionDate: string;
  expiryDate: string;
  qty: number;
  warehouse: string;
  daysUntilExpiry?: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  brand: string;
  unit: string;
  itemsPerBlock: number;
  volumeLiters: number;
  weightKg: number;
  purchasePrice: number; // tan narxi
  basePrice: number; // asosiy sotish
  wholesalePrice: number; // ulgurji
  creditPrice: number; // naciya
  vipPrice: number; // VIP
  stockQty: number; // umumiy qoldiq
  reservedQty?: number; // band qilingan qoldiq
  availableQty?: number; // erkin qoldiq
  minStockAlert: number;
  warehouse: string;
  image?: string;
  batches: BatchItem[];
  markingRequired?: boolean;
  status: 'Активен' | 'Архив';
}

export interface Client {
  id: string;
  uid: string;
  name: string;
  legalName?: string;
  contactPerson: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  category: CustomerType;
  segment: CustomerSegment;
  priceType: PriceType;
  balance: number; // negative means debt to distributor (e.g. -2,450,000 UZS)
  creditLimit: number; // e.g. 5,000,000 UZS
  paymentTermsDays: number;
  overdueDebtDays?: number;
  creditBlocked?: boolean;
  visitDays: DayOfWeek[];
  assignedAgent: string;
  assignedAgentId: string;
  inn?: string;
  gps: { lat: number; lng: number };
  lastOrderDate?: string;
  totalOrdersCount: number;
  totalRevenue: number;
  isOverlimit: boolean;
  notes?: string;
  photos?: string[];
}

export interface VisitChecklist {
  contactMade: boolean;
  orderTaken: boolean;
  shelfChecked: boolean;
  competitorsChecked: boolean;
  posPlaced: boolean;
  photoTaken: boolean;
  cashCollected: boolean;
}

export interface ClientVisit {
  id: string;
  clientId: string;
  clientName: string;
  agentId: string;
  agentName: string;
  date: string;
  startTime: string;
  endTime?: string;
  durationMinutes?: number;
  status: 'Запланирован' | 'В процессе' | 'Завершен' | 'Пропущен';
  gpsStart?: { lat: number; lng: number };
  gpsEnd?: { lat: number; lng: number };
  checklist: VisitChecklist;
  orderId?: string;
  orderAmount?: number;
  paymentCollected?: number;
  shelfFacingCount?: number;
  photoUrl?: string;
  comments?: string;
}

export interface Agent {
  id: string;
  code: string; // "ТП3"
  name: string;
  phone: string;
  supervisor: string;
  supervisorId: string;
  role: 'ТП' | 'Супервайзер' | 'Экспедитор' | 'Мерчендайзер';
  cityRegion: string;
  todayPlanAmount: number;
  todayActualAmount: number;
  todayOrdersCount: number;
  todayVisitedCount: number;
  totalPointsToday: number;
  batteryLevel: number;
  isOnline: boolean;
  isDayStarted: boolean;
  dayStartTime?: string;
  lastGps: { lat: number; lng: number; time: string; address?: string };
  currentRouteIds: string[];
}

export interface Warehouse {
  id: string;
  code: string;
  name: string;
  type?: 'Основной' | 'Филиал' | 'Транзитный' | 'Борт Van-selling';
  city: string;
  address: string;
  manager: string;
  phone: string;
  totalSKUs: number;
  totalStockValue: number;
}

export interface StockMovement {
  id: string;
  date: string;
  productId: string;
  productName: string;
  sku: string;
  warehouseId: string;
  warehouseName: string;
  type: 'Приход (Поставка)' | 'Расход (Отгрузка)' | 'Перемещение' | 'Списание' | 'Возврат';
  qty: number;
  batchNumber?: string;
  documentNo: string;
  userName: string;
  reason?: string;
}

export interface SalesPlan {
  id: string;
  agentId: string;
  agentCode: string;
  agentName: string;
  supervisor: string;
  month: string;
  targetAmount: number;
  actualAmount: number;
  completionPercent: number;
  targetAKB: number;
  actualAKB: number;
  akbPercent: number;
  bonusEarned: number;
}

export interface CashTransaction {
  id: string;
  date: string;
  type: 'ПКО (Приход)' | 'РКО (Расход)' | 'Инкассация ТП' | 'Банковский перевод';
  clientId?: string;
  clientName?: string;
  agentId?: string;
  agentName?: string;
  amount: number;
  paymentMethod: PaymentMethod;
  docNumber: string;
  comment: string;
  cashier: string;
  status?: 'Деньги в пути (У агента)' | 'Принято в кассу (ПКО)' | 'Отклонено';
  verifiedByCashier?: boolean;
  verificationDate?: string;
  pkoNumber?: string;
}

export interface MarkingScan {
  id: string;
  code: string;
  productName: string;
  orderId: string;
  clientName: string;
  scanDate: string;
  status: 'В обороте (Валиден)' | 'Выведен из оборота' | 'Ошибка верификации';
  warehouse: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'STATUS_CHANGE' | 'STOCK_OVERRIDE' | 'PRICE_CHANGE' | 'LOGIN';
  entity: 'ORDER' | 'PRODUCT' | 'CLIENT' | 'STOCK' | 'PAYMENT' | 'SETTINGS' | 'VISIT' | 'WAREHOUSE' | 'KPI_PLAN';
  details: string;
  oldValue?: string;
  newValue?: string;
  ipAddress?: string;
}

export interface SmartAlert {
  id: string;
  type: 'debt_limit' | 'oos_warning' | 'kpi_behind' | 'route_missed' | 'expiry_soon' | 'new_order';
  severity: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  timestamp: string;
  entityId?: string;
  entityType?: string;
  read: boolean;
}

export interface FilterState {
  status: string;
  type: string;
  priceType: string;
  dateRange: string;
  startDate?: string;
  endDate?: string;
  paymentType: string;
  agent: string;
  day: string;
  city: string;
  category: string;
  productSearch: string;
  clientCategory: string;
  warehouse: string;
  expeditor: string;
  orderScope: string;
  quickSearch: string;
}

export type ActiveNavPage =
  | 'dashboard' // Executive KPI Dashboard
  | 'orders' // Заявки / Buyurtmalar
  | 'mobile-agent' // Sales Agent Mobile Interface
  | 'mobile-driver' // Driver / Expeditor Mobile View
  | 'clients' // CRM & Clients
  | 'products' // Products Master Catalog
  | 'warehouse' // Multi-Warehouse & FIFO
  | 'stock-movements' // Stock movements audit
  | 'supervisor-map' // GPS Live Tracking
  | 'plans' // KPI & Plans
  | 'kpi-plans' // KPI & Plan settings
  | 'merchandising' // Planograms & Shelf Audits
  | 'deliveries' // Logistics & Expeditor
  | 'cashbox' // Cash register & PKO/RKO
  | 'finance' // Debts, Limits & Finance
  | 'marking' // Asl Belgisi / DataMatrix
  | 'marking-scanner' // DataMatrix Scanner
  | 'team' // Sales Force Team
  | 'audit' // Security and action audit
  | 'reports' // Standard Reports
  | 'report-builder' // Dynamic Pivot Builder
  | 'ai-insights' // Smart AI SFA Forecasting
  | 'audit-logs' // System Audit Trail
  | 'settings' // Enterprise Configuration
  | 'telegram-bot'; // Telegram Apps & Bots

export interface PurchaseDocItem {
  id?: string;
  productId: string;
  productName: string;
  category: string;
  barcode?: string;
  batchNumber?: string;
  price: number;
  qty: number;
  blocks?: number;
  volume: number;
  sum: number;
}

export interface PurchaseDoc {
  id: string;
  code: string;
  receiveDate: string;
  createDate: string;
  supplier: string;
  warehouse: string;
  priceTypeBuy?: string;
  priceTypeSell?: string;
  blocks: number;
  pieces: number;
  volume: number;
  sum: number;
  comment: string;
  status?: 'Проведено' | 'На согласовании' | 'Черновик';
  items?: PurchaseDocItem[];
}
