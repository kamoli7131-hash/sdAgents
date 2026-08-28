import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2,
  Lock,
  Edit,
  Sliders,
  QrCode,
  ExternalLink,
  Plus,
  Trash2,
  Check,
  Save,
  CreditCard,
  Ruler,
  MapPin,
  Users,
  Tags,
  Package,
  DollarSign,
  AlertTriangle,
  RotateCcw,
  Camera,
  Layers,
  Gift,
  Shield,
  Briefcase,
  FileText,
  Clock,
  ListTodo,
  TrendingUp,
  Share2,
  Box,
  BookOpen,
  Cpu,
  Printer,
  Boxes,
  Archive,
  Search,
  CheckCircle2,
  X,
  FileSpreadsheet,
  ToggleLeft,
  ToggleRight,
  Eye
} from 'lucide-react';

export interface GenericSettingItem {
  id: string;
  code?: string;
  name: string;
  type?: string;
  status: string;
  extra1?: string | number;
  extra2?: string | number;
  extra3?: string | number;
  description?: string;
}

const SETTINGS_SECTIONS = [
  { id: '1', title: '1. Профиль компании', icon: Building2 },
  { id: '2', title: '2. Способ оплаты', icon: CreditCard },
  { id: '3', title: '3. Единицы измерения', icon: Ruler },
  { id: '4', title: '4. Территория', icon: MapPin },
  { id: '5', title: '5. Категория клиента', icon: Users },
  { id: '6', title: '6. Тип клиента', icon: Users },
  { id: '7', title: '7. Категория / Группировка', icon: Tags },
  { id: '8', title: '8. Товар (Номенклатура)', icon: Package },
  { id: '9', title: '9. Тип цены', icon: DollarSign },
  { id: '10', title: '10. Цена (Прайс-листы)', icon: DollarSign },
  { id: '11', title: '11. Причины отказа', icon: AlertTriangle },
  { id: '12', title: '12. Причины возврата/обмена', icon: RotateCcw },
  { id: '13', title: '13. Категория фотоотчета', icon: Camera },
  { id: '14', title: '14. Тип инвентаря', icon: Layers },
  { id: '15', title: '15. Бонусы и скидки', icon: Gift },
  { id: '16', title: '16. RLP Бонусы', icon: Gift },
  { id: '17', title: '17. Пользователи', icon: Shield },
  { id: '18', title: '18. Партнеры', icon: Briefcase },
  { id: '19', title: '19. Примечание к заказу', icon: FileText },
  { id: '20', title: '20. Закрытия', icon: Clock },
  { id: '21', title: '21. Типы задач', icon: ListTodo },
  { id: '22', title: '22. Направление торговли', icon: TrendingUp },
  { id: '23', title: '23. Канал сбыта', icon: Share2 },
  { id: '24', title: '24. Тип коробки', icon: Box },
  { id: '25', title: '25. Тип базы знаний', icon: BookOpen },
  { id: '26', title: '26. База знаний', icon: BookOpen },
  { id: '27', title: '27. Интеграция', icon: Cpu },
  { id: '28', title: '28. Принтеры', icon: Printer },
  { id: '29', title: '29. Тара', icon: Boxes },
  { id: '30', title: '30. Группа инвентаря', icon: Archive }
];

export const SettingsView: React.FC = () => {
  const {
    activeSubTab,
    setActiveSubTab,
    showToast,
    exportToCsv,
    agents,
    products,
    clients
  } = useApp();

  const [selectedSection, setSelectedSection] = useState<string>('1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 1. Company Profile State
  const [companyInfo, setCompanyInfo] = useState({
    region: 'Наманган',
    name: 'Namdis',
    companyName: 'Дистрибьюторская компания Наманган (ООО "NAMANGAN DISTRIBUTION TRADE")',
    phone: '+998 99 977 17 11',
    email: 'info@namdistribution.uz',
    address: 'г. Наманган, ул. Бобура 45',
    director: 'Абдуллаев Сардор Каримович',
    inn: '305987123',
    mfo: '01036',
    bank: 'АКБ "Капиталбанк", р/с 20208000700123456001, МФО 01036',
    vatPercent: 12,
    currency: 'UZS'
  });

  // Modal states for settings
  const [isEditCompanyModalOpen, setIsEditCompanyModalOpen] = useState(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [isGenericModalOpen, setIsGenericModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GenericSettingItem | null>(null);

  // Form fields for Generic CRUD Modal
  const [formName, setFormName] = useState('');
  const [formCode, setFormCode] = useState('');
  const [formType, setFormType] = useState('');
  const [formStatus, setFormStatus] = useState('Активен');
  const [formExtra1, setFormExtra1] = useState('');
  const [formExtra2, setFormExtra2] = useState('');
  const [formExtra3, setFormExtra3] = useState('');
  const [formDesc, setFormDesc] = useState('');

  // 2. Payment Methods
  const [paymentMethods, setPaymentMethods] = useState<GenericSettingItem[]>([
    { id: 'pm_1', code: 'CASH', name: 'Наличные', type: 'Фискальный / Касса', status: 'Активен', extra1: '0%', description: 'Прием наличных денег через агента или кассу' },
    { id: 'pm_2', code: 'DEBT', name: 'В долг / Насия', type: 'Кредитная линия', status: 'Активен', extra1: 'Лимит до 14 дн', description: 'Отсрочка платежа с контролем дебиторской задолженности' },
    { id: 'pm_3', code: 'BANK', name: 'Банковский перевод (РС)', type: 'Безналичный', status: 'Активен', extra1: '0%', description: 'Оплата по расчетному счету через Didox / 1C' },
    { id: 'pm_4', code: 'ONLINE', name: 'Payme / Click / Uzum', type: 'Электронный', status: 'Активен', extra1: '1.2%', description: 'QR-оплата и онлайн эквайринг' },
    { id: 'pm_5', code: 'POS', name: 'Терминал (UzCard/Humo)', type: 'POS Терминал', status: 'Активен', extra1: '0.5%', description: 'Банковский POS-терминал экспедитора' }
  ]);

  // 3. Units of Measurement
  const [units, setUnits] = useState<GenericSettingItem[]>([
    { id: 'u_1', code: 'шт', name: 'Штука', type: 'Базовая единица', status: 'Активен', extra1: 0, description: 'Минимальная неделимая единица' },
    { id: 'u_2', code: 'блок', name: 'Блок / Спайка', type: 'Групповая', status: 'Активен', extra1: 6, description: 'Термоусадочная упаковка (6 шт)' },
    { id: 'u_3', code: 'кор', name: 'Коробка', type: 'Групповая', status: 'Активен', extra1: 12, description: 'Гофрокороб (12-24 шт)' },
    { id: 'u_4', code: 'упак', name: 'Упаковка', type: 'Групповая', status: 'Активен', extra1: 24, description: 'Заводская картонная упаковка' },
    { id: 'u_5', code: 'кг', name: 'Килограмм', type: 'Весовая', status: 'Активен', extra1: 3, description: 'Весовой учет с точностью 0.001' },
    { id: 'u_6', code: 'л', name: 'Литр', type: 'Объемная', status: 'Активен', extra1: 2, description: 'Объем жидкости' }
  ]);

  // 4. Territories
  const [territories, setTerritories] = useState<GenericSettingItem[]>([
    { id: 'ter_1', code: '5081', name: 'р. Туракурган', type: 'Район', status: 'Активен', extra1: 'ТП3 Bekzod Jo\'rayev', extra2: 45, extra3: 'Пн, Чт', description: 'Туракурганский район и прилегающие села' },
    { id: 'ter_2', code: '5083', name: 'р. Есин', type: 'Район', status: 'Активен', extra1: 'ТП3 Bekzod Jo\'rayev', extra2: 32, extra3: 'Вт, Пт', description: 'Поселок Есин и совхозы' },
    { id: 'ter_3', code: '5037', name: 'Гишт куприк (Центр)', type: 'Городской сектор', status: 'Активен', extra1: 'ТП1 Alisher Qodirov', extra2: 28, extra3: 'Ежедневно', description: 'Центральный рынок и торговые ряды' },
    { id: 'ter_4', code: '5069', name: 'р. Поп', type: 'Район', status: 'Активен', extra1: 'ТП6 Supervisor', extra2: 64, extra3: 'Ср, Сб', description: 'Папский район, оптовые базы' },
    { id: 'ter_5', code: '5018', name: 'Нуробод', type: 'Городской сектор', status: 'Активен', extra1: 'ТП5 Umidjon Karimov', extra2: 19, extra3: 'Вт, Пт', description: 'Массив Нуробод, розничные маркеты' },
    { id: 'ter_6', code: '5017', name: '6-микрорайон Наманган', type: 'Городской сектор', status: 'Активен', extra1: 'ТП2 Sardor Vohidov', extra2: 51, extra3: 'Пн, Ср, Пт', description: 'Густонаселенный спальный микрорайон' },
    { id: 'ter_7', code: '5095', name: 'р. Чуст', type: 'Район', status: 'Активен', extra1: 'ТП4 Jasur Ergashev', extra2: 58, extra3: 'Вт, Чт, Сб', description: 'Чустский район, центр и базары' },
    { id: 'ter_8', code: '5042', name: 'р. Учкурган', type: 'Район', status: 'Активен', extra1: 'ТП1 Alisher Qodirov', extra2: 39, extra3: 'Ср, Сб', description: 'Учкурганский район' }
  ]);

  // 5. Client Categories
  const [clientCategories, setClientCategories] = useState<GenericSettingItem[]>([
    { id: 'cc_1', code: 'CAT-VIP', name: 'A (VIP Клиенты)', type: 'Сегмент А', status: 'Активен', extra1: '5% скидка', extra2: 'Лимит: 20 млн UZS', description: 'Крупные супермаркеты с оборотом от 15 млн сум/мес' },
    { id: 'cc_2', code: 'CAT-STD', name: 'B (Стандартные магазины)', type: 'Сегмент B', status: 'Активен', extra1: '0% скидка', extra2: 'Лимит: 5 млн UZS', description: 'Стандартные продуктовые магазины у дома' },
    { id: 'cc_3', code: 'CAT-RET', name: 'C (Мелкая розница / Киоски)', type: 'Сегмент C', status: 'Активен', extra1: 'Только предоплата', extra2: 'Лимит: 0 UZS', description: 'Киоски, павильоны, оплата по факту' },
    { id: 'cc_4', code: 'CAT-HOR', name: 'HoReCa (Рестораны/Кафе)', type: 'Специальный', status: 'Активен', extra1: 'Спецпрайс', extra2: 'Лимит: 8 млн UZS', description: 'Общепит, рестораны, отели' },
    { id: 'cc_5', code: 'CAT-WHL', name: 'Оптовые клиенты (Базы)', type: 'Опт', status: 'Активен', extra1: 'Оптовая цена', extra2: 'Лимит: 50 млн UZS', description: 'Оптовые дилеры и суб-дистрибьюторы' }
  ]);

  // 6. Customer Types
  const [customerTypes, setCustomerTypes] = useState<GenericSettingItem[]>([
    { id: 'ct_1', code: 'SUPER', name: 'Супермаркет / Korzinka / Makro', type: 'Modern Trade', status: 'Активен', extra1: 'Мерчандайзинг 3р/нед', description: 'Формат самообслуживания' },
    { id: 'ct_2', code: 'MINI', name: 'Минимаркет', type: 'Традиционная розница', status: 'Активен', extra1: 'Посещение 2р/нед', description: 'Формат самообслуживания до 100 кв.м' },
    { id: 'ct_3', code: 'GROCERY', name: 'Продуктовый магазин (ТТ)', type: 'Традиционная розница', status: 'Активен', extra1: 'Посещение 2р/нед', description: 'Торговля через прилавок' },
    { id: 'ct_4', code: 'KIOSK', name: 'Киоск / Остановка', type: 'Мелкая розница', status: 'Активен', extra1: 'Посещение 1р/нед', description: 'Уличная торговля, импульсивные покупки' },
    { id: 'ct_5', code: 'REST', name: 'HoReCa (Кафе / Ресторан / Чайхана)', type: 'HoReCa', status: 'Активен', extra1: 'Индивидуальный график', description: 'Потребление напитков на месте' },
    { id: 'ct_6', code: 'WHOLESALE', name: 'Оптовый склад / Базар', type: 'Wholesale', status: 'Активен', extra1: 'Посещение 3р/нед', description: 'Оптовые закупки блоками и паллетами' }
  ]);

  // 7. Product Categories
  const [productCategories, setProductCategories] = useState<GenericSettingItem[]>([
    { id: 'pc_1', code: 'SODA', name: 'Газированные напитки', type: 'Основная группа', status: 'Активен', extra1: 'Целевая маржа: 18%', extra2: 'НДС: 12%', description: 'Coca-Cola, Fanta, Sprite, RC Cola' },
    { id: 'pc_2', code: 'JUICE', name: 'Соки и нектары', type: 'Основная группа', status: 'Активен', extra1: 'Целевая маржа: 22%', extra2: 'НДС: 12%', description: 'Dena, Bliss, Sochnaya Dolina' },
    { id: 'pc_3', code: 'WATER', name: 'Минеральная вода', type: 'Основная группа', status: 'Активен', extra1: 'Целевая маржа: 25%', extra2: 'НДС: 12%', description: 'Chortoq, Hydrolife, Montella' },
    { id: 'pc_4', code: 'TEA', name: 'Холодный чай и энергетические напитки', type: 'Основная группа', status: 'Активен', extra1: 'Целевая маржа: 20%', extra2: 'НДС: 12%', description: 'Flash Up, Gorilla, Fuse Tea' },
    { id: 'pc_5', code: 'SNACK', name: 'Снеки и сухарики', type: 'Сопутствующая группа', status: 'Активен', extra1: 'Целевая маржа: 24%', extra2: 'НДС: 12%', description: 'Чипсы, семечки, сухарики' }
  ]);

  // 9. Price Types
  const [priceTypes, setPriceTypes] = useState<GenericSettingItem[]>([
    { id: 'pt_1', code: 'BASE', name: 'Асосий Нархи (Базовая розница)', type: 'Розничная', status: 'Активен', extra1: '+0%', extra2: 'UZS', description: 'Стандартная цена для розничных магазинов' },
    { id: 'pt_2', code: 'WHOLE', name: 'Улгуржи (Оптовая цена)', type: 'Оптовая', status: 'Активен', extra1: '-5%', extra2: 'UZS', description: 'Скидка 5% при заказе от 50 блоков' },
    { id: 'pt_3', code: 'VIP', name: 'VIP / Дилерская', type: 'Дилерская', status: 'Активен', extra1: '-8%', extra2: 'UZS', description: 'Специальная цена для ключевых сетей и дилеров' },
    { id: 'pt_4', code: 'CREDIT', name: 'Насия (+5% Отсрочка)', type: 'Кредитная', status: 'Активен', extra1: '+5%', extra2: 'UZS', description: 'Надбавка за отсрочку платежа более 14 дней' },
    { id: 'pt_5', code: 'VAN', name: 'Van-selling Борт', type: 'Торговля с колес', status: 'Активен', extra1: '+0%', extra2: 'UZS', description: 'Цена при прямых продажах с борта авто' }
  ]);

  // 11. Refusal Reasons
  const [refusalReasons, setRefusalReasons] = useState<GenericSettingItem[]>([
    { id: 'rr_1', code: 'CLOSED', name: 'Торговая точка закрыта (Ремонт/Выходной)', type: 'Отказ от визита', status: 'Активен', extra1: 'Повторный визит', description: 'Точка не открылась в рабочие часы' },
    { id: 'rr_2', code: 'NO_MONEY', name: 'Нет денег в кассе / Лицо принимающее решение отсутствует', type: 'Отказ от заказа', status: 'Активен', extra1: 'Срочный звонок', description: 'Хозяин магазина отсутствует' },
    { id: 'rr_3', code: 'FULL_STOCK', name: 'Достаточный товарный запас на полке/складе', type: 'Отказ от заказа', status: 'Активен', extra1: 'Норма', description: 'Остатков хватает до следующего планового визита' },
    { id: 'rr_4', code: 'HIGH_PRICE', name: 'Высокая цена / Акция у конкурента', type: 'Возражение', status: 'Активен', extra1: 'Анализ цен', description: 'Конкуренты предлагают более выгодную цену' },
    { id: 'rr_5', code: 'CONFLICT', name: 'Претензия по доставке или долгу', type: 'Проблема', status: 'Активен', extra1: 'Контроль СВ', description: 'Экспедитор опоздал или не довез заказ в прошлый раз' }
  ]);

  // 12. Return / Exchange Reasons
  const [returnReasons, setReturnReasons] = useState<GenericSettingItem[]>([
    { id: 'ret_1', code: 'FACTORY_DEFECT', name: 'Заводской брак (Течь, недолив, дефект крышки)', type: 'Брак завода', status: 'Активен', extra1: '100% замена', description: 'Возврат на завод с актом рекламации' },
    { id: 'ret_2', code: 'EXPIRED', name: 'Истек срок годности (Ротация не помогла)', type: 'Утилизация', status: 'Активен', extra1: 'Акт списания', description: 'Снятие с полки просроченной продукции' },
    { id: 'ret_3', code: 'LOGISTICS_DAMAGE', name: 'Бой тары при транспортировке экспедитором', type: 'Вина логистики', status: 'Активен', extra1: 'Списание на водителя', description: 'Повреждение бутылок или банок в кузове' },
    { id: 'ret_4', code: 'OVERDELIVERY', name: 'Ошибочная отгрузка / Пересортица склада', type: 'Ошибка склада', status: 'Активен', extra1: 'Возврат на склад', description: 'Привезли не тот вкус или объем' }
  ]);

  // 13. Photo Report Categories
  const [photoCategories, setPhotoCategories] = useState<GenericSettingItem[]>([
    { id: 'ph_1', code: 'FACING', name: 'Полка / Лицевой фейсинг бренда', type: 'Обязательный', status: 'Активен', extra1: 'Мин. 1 фото', description: 'Фото основного товарного стеллажа' },
    { id: 'ph_2', code: 'COOLER', name: 'Холодильное оборудование (Планограмма)', type: 'Обязательный', status: 'Активен', extra1: 'Мин. 1 фото', description: 'Заполненность холодильника брендированной продукцией' },
    { id: 'ph_3', code: 'PRICE_TAGS', name: 'Ценники и промо-акции', type: 'Контроль цен', status: 'Активен', extra1: 'Мин. 1 фото', description: 'Проверка соответствия РРЦ' },
    { id: 'ph_4', code: 'FACADE', name: 'Фасад торговой точки и вывеска', type: 'Верификация GPS', status: 'Активен', extra1: 'При создании ТТ', description: 'Внешний вид магазина с улицы' },
    { id: 'ph_5', code: 'COMPETITORS', name: 'Активность и акции конкурентов', type: 'Маркетинг', status: 'Активен', extra1: 'По ситуации', description: 'Новинки и спецпредложения конкурентов' }
  ]);

  // 14. Inventory / Cooler Types
  const [inventoryTypes, setInventoryTypes] = useState<GenericSettingItem[]>([
    { id: 'inv_1', code: 'COOLER-1D', name: 'Холодильник 1-дверный (400-500L)', type: 'Оборудование', status: 'Активен', extra1: 'Серийный номер', extra2: 'Аренда 0 UZS', description: 'Предоставляется под обязательство 100% заполнения' },
    { id: 'inv_2', code: 'COOLER-2D', name: 'Холодильник 2-дверный (800-1000L)', type: 'Оборудование', status: 'Активен', extra1: 'Серийный номер', extra2: 'Аренда 0 UZS', description: 'Для супермаркетов с высоким трафиком' },
    { id: 'inv_3', code: 'STAND-WOOD', name: 'Фирменная торговая стойка / Стеллаж', type: 'POS-материал', status: 'Активен', extra1: 'Инвентарный номер', extra2: 'Бессрочно', description: 'Деревянный или металлический дисплей' },
    { id: 'inv_4', code: 'BANNER', name: 'Лайтбокс / Наружный рекламный баннер', type: 'Реклама', status: 'Активен', extra1: 'Фотоконтроль', extra2: '1 раз в месяц', description: 'Брендирование фасада магазина' }
  ]);

  // 15. Promotions & Discounts
  const [promotionsList, setPromotionsList] = useState<GenericSettingItem[]>([
    { id: 'promo_1', code: '10+1-CC', name: 'Акция "10+1" на Coca-Cola 1.5L', type: 'Товарный бонус', status: 'Активен', extra1: 'Купи 10 блоков -> 1 блок в подарок', extra2: '01.08 - 31.08.2026', description: 'Стимулирование объема продаж газировки' },
    { id: 'promo_2', code: 'VOL-DISC', name: 'Объемная скидка 3% от 10,000,000 UZS', type: 'Процентная скидка', status: 'Активен', extra1: '-3% на весь заказ', extra2: 'Бессрочно', description: 'При единовременном заказе от 10 млн сум' },
    { id: 'promo_3', code: 'PREPAY', name: 'Скидка за 100% предоплату (Cashback)', type: 'Финансовая', status: 'Активен', extra1: '-2% мгновенно', extra2: 'Бессрочно', description: 'При оплате наличными или онлайн при оформлении' },
    { id: 'promo_4', code: 'DENA-NEW', name: 'Промо "Новинка Dena Berry 1.0L"', type: 'Семплинг / Подарок', status: 'Активен', extra1: '2 шт бесплатно при заказе Dena', extra2: '15.08 - 25.08.2026', description: 'Презентация нового вкуса сока рознице' }
  ]);

  // 16. RLP Loyalty Points
  const [loyaltyRules, setLoyaltyRules] = useState<GenericSettingItem[]>([
    { id: 'rlp_1', code: 'BRONZE', name: 'Уровень "Бронза" (Оборот до 5 млн)', type: 'Начисление 1%', status: 'Активен', extra1: '10 баллов за 10,000 сум', extra2: 'Срок: 6 мес', description: 'Базовый кэшбэк баллами в приложении iDokon' },
    { id: 'rlp_2', code: 'SILVER', name: 'Уровень "Серебро" (Оборот 5-15 млн)', type: 'Начисление 2%', status: 'Активен', extra1: '20 баллов за 10,000 сум', extra2: 'Срок: 6 мес', description: 'Повышенный кэшбэк' },
    { id: 'rlp_3', code: 'GOLD', name: 'Уровень "Золото" (Оборот от 15 млн)', type: 'Начисление 3%', status: 'Активен', extra1: '30 баллов за 10,000 сум', extra2: 'Срок: 12 мес', description: 'VIP статус для ключевых партнеров' }
  ]);

  // 17. Users & Roles
  const [usersList, setUsersList] = useState<GenericSettingItem[]>([
    { id: 'u_101', code: 'admin', name: 'Сардор Абдуллаев', type: 'SUPER_ADMIN / Генеральный директор', status: 'Активен', extra1: '+998 99 977 17 11', extra2: 'Полный доступ 100%', description: 'Главный администратор системы' },
    { id: 'u_102', code: 'sv_farhod', name: 'Фарход Каримов', type: 'SUPERVISOR / Руководитель группы', status: 'Активен', extra1: '+998 90 111 22 33', extra2: 'Управление 5 ТП', description: 'Супервайзер городской зоны' },
    { id: 'u_103', code: 'tp_alisher', name: 'Алишер Кодиров (ТП1)', type: 'SALES_AGENT / Торговый представитель', status: 'Активен', extra1: '+998 90 123 45 67', extra2: 'Маршрут: Центр', description: 'Мобильное приложение SFA' },
    { id: 'u_104', code: 'acc_nodira', name: 'Нодира Рахимова', type: 'ACCOUNTANT / Главный бухгалтер', status: 'Активен', extra1: '+998 91 555 77 88', extra2: 'Касса и 1С', description: 'Контроль оплат и актов сверки' },
    { id: 'u_105', code: 'wh_rustam', name: 'Рустам Исмаилов', type: 'WAREHOUSE_MANAGER / Завскладом', status: 'Активен', extra1: '+998 93 444 33 22', extra2: 'Склад №1', description: 'Приемка, отгрузка и сборка заказов' }
  ]);

  // 18. Partners & Suppliers
  const [suppliersList, setSuppliersList] = useState<GenericSettingItem[]>([
    { id: 'sup_1', code: 'CC-UZ', name: 'СП ООО "Coca-Cola Ichimligi Uzbekiston Ltd"', type: 'Генеральный завод', status: 'Активен', extra1: 'ИНН: 201122334', extra2: 'Тел: +998 71 200 00 00', description: 'Поставка Coca-Cola, Fanta, Sprite' },
    { id: 'sup_2', code: 'DENA-UZ', name: 'СП АО "Marwin Brands" (Соки Dena)', type: 'Производитель', status: 'Активен', extra1: 'ИНН: 202233445', extra2: 'Тел: +998 71 230 40 50', description: 'Соковая продукция прямого отжима' },
    { id: 'sup_3', code: 'CHORTOQ', name: 'ООО "Chortoq Mineral Water"', type: 'Завод розлива', status: 'Активен', extra1: 'ИНН: 203344556', extra2: 'Тел: +998 69 412 11 22', description: 'Лечебная минеральная вода в стекле и ПЭТ' }
  ]);

  // 19. Order Notes Templates
  const [orderNotes, setOrderNotes] = useState<GenericSettingItem[]>([
    { id: 'on_1', code: 'URGENT', name: 'Срочная экспресс-доставка до 12:00', type: 'Логистика', status: 'Активен', extra1: 'Высокий приоритет', description: 'Для магазинов с нулевым остатком ходовых позиций' },
    { id: 'on_2', code: 'BACKYARD', name: 'Разгрузка со двора / Задний вход', type: 'Инструкция водителю', status: 'Активен', extra1: 'Ворота со двора', description: 'Не парковаться перед главным входом' },
    { id: 'on_3', code: 'CALL_FIRST', name: 'Позвонить за 30 минут до приезда', type: 'Связь', status: 'Активен', extra1: 'Обязательный звонок', description: 'Чтобы подготовили наличные деньги в кассе' },
    { id: 'on_4', code: 'CERTIFICATE', name: 'Приложить сертификаты соответствия и ГТД', type: 'Документы', status: 'Активен', extra1: 'Печатный сертификат', description: 'Требование аптек и супермаркетов' }
  ]);

  // 20. Closures / Shifts
  const [shiftClosures, setShiftClosures] = useState<GenericSettingItem[]>([
    { id: 'sc_1', code: '2026-08-14', name: 'Закрытие смены 14.08.2026', type: 'Дневное закрытие', status: 'Заблокирован', extra1: 'Заказов: 142 шт', extra2: 'Сумма: 94,500,000 UZS', description: 'Период закрыт главным бухгалтером, редактирование запрещено' },
    { id: 'sc_2', code: '2026-08-13', name: 'Закрытие смены 13.08.2026', type: 'Дневное закрытие', status: 'Заблокирован', extra1: 'Заказов: 138 шт', extra2: 'Сумма: 88,200,000 UZS', description: 'Все накладные проведены в 1С' },
    { id: 'sc_3', code: '2026-08-15', name: 'Текущая смена 15.08.2026', type: 'Открытая смена', status: 'Открыт', extra1: 'Заказов: 86 шт', extra2: 'Сумма: 52,100,000 UZS', description: 'Идет прием заказов и сборка на складе' }
  ]);

  // 21. Task Types
  const [taskTypes, setTaskTypes] = useState<GenericSettingItem[]>([
    { id: 'tt_1', code: 'MERCH', name: 'Мерчандайзинг и выкладка по золотой полке', type: 'Полка', status: 'Активен', extra1: 'Фотоотчет обязателен', description: 'Проверка планограммы и ценников' },
    { id: 'tt_2', code: 'DEBT_COLLECT', name: 'Сбор просроченной дебиторской задолженности', type: 'Финансы', status: 'Активен', extra1: 'Квитанция ПКО', description: 'Взыскание долга по акту сверки' },
    { id: 'tt_3', code: 'PRESENT_NEW', name: 'Презентация новинки и согласование заказа', type: 'Продажи', status: 'Активен', extra1: 'Заказ от 2 блоков', description: 'Ввод нового SKU в торговую точку' },
    { id: 'tt_4', code: 'POSM_INSTALL', name: 'Установка шелфтокеров и воблеров', type: 'Маркетинг', status: 'Активен', extra1: 'Фотоотчет', description: 'Брендирование полочного пространства' }
  ]);

  // 22. Trade Directions
  const [tradeDirections, setTradeDirections] = useState<GenericSettingItem[]>([
    { id: 'td_1', code: 'PRE_SELLING', name: 'Pre-selling (Предварительный сбор заказов)', type: 'Основное направление', status: 'Активен', extra1: 'Доставка на след. день (D+1)', description: 'Агент берет заказ на КПК, доставка на следующий день' },
    { id: 'td_2', code: 'VAN_SELLING', name: 'Van-selling (Прямая торговля с борта авто)', type: 'Экспресс торговля', status: 'Активен', extra1: 'Отгрузка и оплата на месте (D+0)', description: 'Торговля с колес в отдаленных районах' },
    { id: 'td_3', code: 'KEY_ACCOUNTS', name: 'Key Accounts / Национальные сети', type: 'Сетевой ритейл', status: 'Активен', extra1: 'ЭДО Didox + График', description: 'Korzinka, Havas, Makro, Baraka Market' },
    { id: 'td_4', code: 'HORECA_DIR', name: 'HoReCa & Fast Food', type: 'Специальный канал', status: 'Активен', extra1: 'Ежедневные поставки', description: 'Рестораны, бургерные, банкетные залы' }
  ]);

  // 23. Sales Channels
  const [salesChannels, setSalesChannels] = useState<GenericSettingItem[]>([
    { id: 'sch_1', code: 'TT', name: 'Традиционная розница (ТТ)', type: 'B2B Розница', status: 'Активен', extra1: 'Доля: 65%', description: 'Одиночные магазины и павильоны' },
    { id: 'sch_2', code: 'MT', name: 'Современная розница (Modern Trade)', type: 'B2B Сети', status: 'Активен', extra1: 'Доля: 20%', description: 'Сетевые супермаркеты с самообслуживанием' },
    { id: 'sch_3', code: 'WS', name: 'Оптовые рынки и базы', type: 'Wholesale', status: 'Активен', extra1: 'Доля: 10%', description: 'Оптовики на крупных рынках Намангана' },
    { id: 'sch_4', code: 'HC', name: 'HoReCa & Общепит', type: 'HoReCa', status: 'Активен', extra1: 'Доля: 5%', description: 'Отели, рестораны, столовые' }
  ]);

  // 24. Box & Packaging Types
  const [boxTypes, setBoxTypes] = useState<GenericSettingItem[]>([
    { id: 'bt_1', code: 'BOX-12', name: 'Гофрокороб 12 бутылок (ПЭТ 1.5L)', type: 'Картон', status: 'Активен', extra1: 'Вес: 18.5 кг', extra2: 'Габариты: 38x28x32 см', description: 'Усиленный пятислойный картон' },
    { id: 'bt_2', code: 'SHRINK-6', name: 'Термоусадочный блок 6 шт (1.0L / 1.5L)', type: 'Пленка ПЭ', status: 'Активен', extra1: 'Вес: 9.2 кг', extra2: 'Габариты: 28x18x30 см', description: 'Прозрачная плотная пленка' },
    { id: 'bt_3', code: 'CAN-24', name: 'Лоток под баночки 24 шт (0.33L / 0.5L)', type: 'Лоток + пленка', status: 'Активен', extra1: 'Вес: 8.5 кг', extra2: 'Габариты: 40x26x14 см', description: 'Алюминиевые банки в лотке' },
    { id: 'bt_4', code: 'GLASS-20', name: 'Ящик пластиковый под стекло 20 бут (0.5L)', type: 'Оборотная тара', status: 'Активен', extra1: 'Вес: 16.0 кг', extra2: 'Залог: 25,000 UZS', description: 'Многооборотный прочный ящик' }
  ]);

  // 25 & 26. Knowledge Base
  const [knowledgeCategories, setKnowledgeCategories] = useState<GenericSettingItem[]>([
    { id: 'kbc_1', code: 'SCRIPTS', name: 'Скрипты продаж и преодоление возражений', type: 'Обучение ТП', status: 'Активен', extra1: '8 статей', description: 'Работа с возражениями "Дорого", "Нет места", "Долг"' },
    { id: 'kbc_2', code: 'STANDARDS', name: 'Стандарты 7 шагов успешного визита', type: 'Регламент', status: 'Активен', extra1: '5 статей', description: 'Подготовка, приветствие, осмотр полки, заказ, мерчандайзинг' },
    { id: 'kbc_3', code: 'APP_GUIDE', name: 'Инструкция по работе с мобильным SFA', type: 'Техподдержка', status: 'Активен', extra1: '12 статей', description: 'Оформление заявок, печать чеков, GPS, офлайн режим' }
  ]);

  const [knowledgeArticles, setKnowledgeArticles] = useState<GenericSettingItem[]>([
    { id: 'art_1', code: 'ART-01', name: '7 шагов визита торгового представителя в торговую точку', type: 'Регламент SFA', status: 'Активен', extra1: 'Автор: Тренинг-отдел', extra2: 'Обновлено: 10.08.2026', description: '1. Подготовка перед входом в точку. 2. Оценка запасов на полке. 3. Проверка ценников. 4. Предложение рекомендованного заказа. 5. Презентация акций. 6. Проведение мерчандайзинга. 7. Фиксация оплаты и подпись накладной.' },
    { id: 'art_2', code: 'ART-02', name: 'Работа с возражением "У нас уже есть много газировки"', type: 'Скрипт продаж', status: 'Активен', extra1: 'Автор: Шеф-тренер', extra2: 'Обновлено: 05.08.2026', description: 'Техника согласия и аргументации высокой оборачиваемости и маржинальности брендов Coca-Cola и Dena.' },
    { id: 'art_3', code: 'ART-03', name: 'Инструкция по работе в офлайн-режиме без интернета', type: 'Техподдержка', status: 'Активен', extra1: 'Автор: IT-отдел', extra2: 'Обновлено: 12.08.2026', description: 'Приложение автоматически сохраняет заявки в локальную базу данных и отправляет на сервер при появлении сети.' }
  ]);

  // 28. Printers
  const [printersList, setPrintersList] = useState<GenericSettingItem[]>([
    { id: 'pr_1', code: 'XP-58', name: 'Xprinter XP-58IIH (Bluetooth / ESC-POS)', type: 'Мобильный 58мм', status: 'Активен', extra1: 'MAC: 86:67:7A:12:34:56', extra2: 'Экспедитор: Мансур Рахимов', description: 'Печать чеков и товарных чеков на выезде' },
    { id: 'pr_2', code: 'RONGTA-80', name: 'Rongta RPP-300 (Bluetooth / Wi-Fi)', type: 'Мобильный 80мм', status: 'Активен', extra1: 'MAC: 00:1B:44:11:3A:B7', extra2: 'Борт: Van-selling 1', description: 'Печать накладных и актов сверки' },
    { id: 'pr_3', code: 'STAR-80', name: 'Star Micronics SM-L200', type: 'Термопринтер', status: 'Активен', extra1: 'MAC: 44:2C:05:88:99:AA', extra2: 'Экспедитор: Шокир Турсунов', description: 'Компактный принтер на пояс' }
  ]);

  // 29. Returnable Containers
  const [containersList, setContainersList] = useState<GenericSettingItem[]>([
    { id: 'con_1', code: 'KEG-30', name: 'Кег металлический 30L (DIN)', type: 'Оборотная тара', status: 'Активен', extra1: 'Залог: 450,000 UZS', extra2: 'В обороте: 340 шт', description: 'Разливные напитки и квас' },
    { id: 'con_2', code: 'CRATE-PLASTIC', name: 'Ящик полимерный для стеклотары 20 мест', type: 'Оборотная тара', status: 'Активен', extra1: 'Залог: 35,000 UZS', extra2: 'В обороте: 1,850 шт', description: 'Стеклянные бутылки 0.5L' },
    { id: 'con_3', code: 'PALLET-EUR', name: 'Поддон деревянный евростандарт (1200x800)', type: 'Складская тара', status: 'Активен', extra1: 'Залог: 85,000 UZS', extra2: 'В обороте: 420 шт', description: 'Стандартный складской паллет' }
  ]);

  // 30. Inventory Groups
  const [inventoryGroups, setInventoryGroups] = useState<GenericSettingItem[]>([
    { id: 'ig_1', code: 'COOLERS', name: 'Холодильное и морозильное оборудование', type: 'Основные средства', status: 'Активен', extra1: 'Всего: 240 ед.', extra2: 'Оценка: 720,000,000 UZS', description: 'Холодильники, установленные в торговых точках' },
    { id: 'ig_2', code: 'DISPLAYS', name: 'Торговые стойки, стеллажи и дисплеи', type: 'POS оборудование', status: 'Активен', extra1: 'Всего: 520 ед.', extra2: 'Оценка: 180,000,000 UZS', description: 'Брендированные конструкции' },
    { id: 'ig_3', code: 'WAREHOUSE_EQUIP', name: 'Складская техника (Рохли, штабелеры, ТСД)', type: 'Складские активы', status: 'Активен', extra1: 'Всего: 18 ед.', extra2: 'Оценка: 95,000,000 UZS', description: 'Оборудование распределительного центра' }
  ]);

  // Helper to get state list by current section
  const getCurrentList = (): [GenericSettingItem[], React.Dispatch<React.SetStateAction<GenericSettingItem[]>>, string] => {
    switch (selectedSection) {
      case '2': return [paymentMethods, setPaymentMethods, 'Способ оплаты'];
      case '3': return [units, setUnits, 'Единица измерения'];
      case '4': return [territories, setTerritories, 'Территория / Район'];
      case '5': return [clientCategories, setClientCategories, 'Категория клиента'];
      case '6': return [customerTypes, setCustomerTypes, 'Тип клиента'];
      case '7': return [productCategories, setProductCategories, 'Категория номенклатуры'];
      case '9': return [priceTypes, setPriceTypes, 'Тип цены'];
      case '11': return [refusalReasons, setRefusalReasons, 'Причина отказа'];
      case '12': return [returnReasons, setReturnReasons, 'Причина возврата/обмена'];
      case '13': return [photoCategories, setPhotoCategories, 'Категория фотоотчета'];
      case '14': return [inventoryTypes, setInventoryTypes, 'Тип инвентаря / Оборудования'];
      case '15': return [promotionsList, setPromotionsList, 'Бонус и скидка'];
      case '16': return [loyaltyRules, setLoyaltyRules, 'RLP Бонус / Программа лояльности'];
      case '17': return [usersList, setUsersList, 'Пользователь системы'];
      case '18': return [suppliersList, setSuppliersList, 'Партнер / Поставщик'];
      case '19': return [orderNotes, setOrderNotes, 'Примечание к заказу'];
      case '20': return [shiftClosures, setShiftClosures, 'Закрытие смены / Период'];
      case '21': return [taskTypes, setTaskTypes, 'Тип задачи ТП'];
      case '22': return [tradeDirections, setTradeDirections, 'Направление торговли'];
      case '23': return [salesChannels, setSalesChannels, 'Канал сбыта'];
      case '24': return [boxTypes, setBoxTypes, 'Тип коробки / Тары'];
      case '25': return [knowledgeCategories, setKnowledgeCategories, 'Категория базы знаний'];
      case '26': return [knowledgeArticles, setKnowledgeArticles, 'Статья базы знаний'];
      case '28': return [printersList, setPrintersList, 'Bluetooth Принтер'];
      case '29': return [containersList, setContainersList, 'Оборотная тара'];
      case '30': return [inventoryGroups, setInventoryGroups, 'Группа инвентаря'];
      default: return [[], () => {}, 'Запись'];
    }
  };

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormName('');
    setFormCode('AUTO-' + Math.floor(1000 + Math.random() * 9000));
    setFormType('Стандартный');
    setFormStatus('Активен');
    setFormExtra1('');
    setFormExtra2('');
    setFormExtra3('');
    setFormDesc('');
    setIsGenericModalOpen(true);
  };

  const handleOpenEditModal = (item: GenericSettingItem) => {
    setEditingItem(item);
    setFormName(item.name);
    setFormCode(item.code || '');
    setFormType(item.type || '');
    setFormStatus(item.status);
    setFormExtra1(String(item.extra1 || ''));
    setFormExtra2(String(item.extra2 || ''));
    setFormExtra3(String(item.extra3 || ''));
    setFormDesc(item.description || '');
    setIsGenericModalOpen(true);
  };

  const handleSaveGenericItem = () => {
    if (!formName.trim()) {
      showToast('Ошибка', 'Наименование не может быть пустым', 'error');
      return;
    }

    const [list, setList, entityName] = getCurrentList();

    if (editingItem) {
      // Update
      setList((prev) =>
        prev.map((it) =>
          it.id === editingItem.id
            ? {
                ...it,
                name: formName,
                code: formCode,
                type: formType,
                status: formStatus,
                extra1: formExtra1,
                extra2: formExtra2,
                extra3: formExtra3,
                description: formDesc
              }
            : it
        )
      );
      showToast('Обновлено', `${entityName} "${formName}" успешно изменен`, 'success');
    } else {
      // Create
      const newItem: GenericSettingItem = {
        id: 'item_' + Date.now(),
        name: formName,
        code: formCode || 'CODE-' + (list.length + 1),
        type: formType,
        status: formStatus,
        extra1: formExtra1,
        extra2: formExtra2,
        extra3: formExtra3,
        description: formDesc
      };
      setList((prev) => [newItem, ...prev]);
      showToast('Добавлено', `${entityName} "${formName}" успешно добавлен в базу`, 'success');
    }
    setIsGenericModalOpen(false);
  };

  const handleDeleteItem = (id: string, name: string) => {
    if (confirm(`Вы уверены, что хотите удалить "${name}"?`)) {
      const [, setList, entityName] = getCurrentList();
      setList((prev) => prev.filter((it) => it.id !== id));
      showToast('Удалено', `${entityName} "${name}" удален`, 'info');
    }
  };

  const handleToggleStatus = (id: string) => {
    const [, setList] = getCurrentList();
    setList((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, status: it.status === 'Активен' ? 'Отключен' : 'Активен' } : it
      )
    );
  };

  const handleExportCurrentSection = () => {
    const [list, , entityName] = getCurrentList();
    const headers = ['ID', 'Код', 'Наименование', 'Тип / Категория', 'Статус', 'Параметр 1', 'Параметр 2', 'Описание'];
    const rows = list.map((it) => [
      it.id,
      it.code || '',
      `"${it.name}"`,
      `"${it.type || ''}"`,
      it.status,
      `"${it.extra1 || ''}"`,
      `"${it.extra2 || ''}"`,
      `"${it.description || ''}"`
    ]);
    exportToCsv(`SalesDoc_Настройки_${entityName}`, rows, headers);
  };

  const [currentItems, , currentEntityName] = getCurrentList();

  const filteredItems = currentItems.filter((it) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      it.name.toLowerCase().includes(q) ||
      (it.code && it.code.toLowerCase().includes(q)) ||
      (it.type && it.type.toLowerCase().includes(q)) ||
      (it.description && it.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-2.75rem)] bg-white text-xs select-none">
      {/* LEFT COLUMN: 30 Numbered Sections list with instant search */}
      <div className="w-full md:w-64 bg-[#f8fafc] border-r border-slate-200 overflow-y-auto max-h-[calc(100vh-2.75rem)] p-2 shrink-0 custom-scrollbar">
        <div className="flex items-center space-x-2 px-3 py-2 text-slate-800 font-bold border-b border-slate-200 mb-1">
          <Sliders className="w-4 h-4 text-teal-600" />
          <span className="text-sm">Справочники & Настройки</span>
        </div>

        <div className="space-y-0.5">
          {SETTINGS_SECTIONS.map((sec) => {
            const isSelected = selectedSection === sec.id;
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                onClick={() => {
                  setSelectedSection(sec.id);
                  setActiveSubTab('');
                  setSearchQuery('');
                }}
                className={`w-full text-left px-2.5 py-1.5 rounded text-[11px] font-medium transition-colors flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#0d9488] text-white font-bold shadow-xs'
                    : 'text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                <span className="truncate">{sec.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT AREA: Active Section Content with Real CRUD List */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-white max-h-[calc(100vh-2.75rem)] custom-scrollbar">
        {/* SECTION 1: ПРОФИЛЬ КОМПАНИИ */}
        {selectedSection === '1' && (
          <div className="max-w-4xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">1. Профиль компании и мастер-реквизиты</h2>
                <p className="text-slate-500 text-[11px]">Юридические данные, банковские счета и параметры биллинга Namdis</p>
              </div>
              <button
                onClick={() => setIsEditCompanyModalOpen(true)}
                className="bg-[#0d9488] hover:bg-teal-700 text-white font-bold px-3.5 py-1.5 rounded text-xs flex items-center gap-1.5 shadow-2xs transition-colors"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Редактировать профиль</span>
              </button>
            </div>

            {/* Profile Info Table */}
            <div className="border border-slate-200 rounded overflow-hidden shadow-2xs">
              <div className="bg-[#f8fafc] px-4 py-2 font-bold text-slate-800 border-b border-slate-200 text-xs flex justify-between items-center">
                <span>{companyInfo.name}</span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">Лицензия активна (Unlimited)</span>
              </div>

              <div className="divide-y divide-slate-200 text-xs">
                <div className="grid grid-cols-3 p-2.5">
                  <div className="text-slate-500 font-medium">Регион дистрибьюции</div>
                  <div className="col-span-2 text-slate-900 font-semibold">{companyInfo.region}</div>
                </div>

                <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                  <div className="text-slate-500 font-medium">Краткое название</div>
                  <div className="col-span-2 text-slate-900 font-semibold">{companyInfo.name}</div>
                </div>

                <div className="grid grid-cols-3 p-2.5">
                  <div className="text-slate-500 font-medium">Полное юридическое наименование</div>
                  <div className="col-span-2 text-slate-900 font-semibold">{companyInfo.companyName}</div>
                </div>

                <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                  <div className="text-slate-500 font-medium">Контактный телефон</div>
                  <div className="col-span-2 text-slate-900 font-semibold flex items-center gap-1.5">
                    <span>🇺🇿</span>
                    <span>{companyInfo.phone}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 p-2.5">
                  <div className="text-slate-500 font-medium">Электронная почта (Email)</div>
                  <div className="col-span-2 text-slate-900 font-mono">{companyInfo.email}</div>
                </div>

                <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                  <div className="text-slate-500 font-medium">Юридический адрес</div>
                  <div className="col-span-2 text-slate-900">{companyInfo.address}</div>
                </div>

                <div className="grid grid-cols-3 p-2.5">
                  <div className="text-slate-500 font-medium">Генеральный директор</div>
                  <div className="col-span-2 text-slate-900 font-bold">{companyInfo.director}</div>
                </div>

                <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                  <div className="text-slate-500 font-medium">ИНН / МФО / Банк</div>
                  <div className="col-span-2 text-slate-900 font-mono text-[11px]">{companyInfo.bank} (ИНН: {companyInfo.inn})</div>
                </div>

                <div className="grid grid-cols-3 p-2.5">
                  <div className="text-slate-500 font-medium">Ставка НДС / Валюта учета</div>
                  <div className="col-span-2 text-emerald-700 font-bold">{companyInfo.vatPercent}% / {companyInfo.currency}</div>
                </div>
              </div>
            </div>

            {/* Actions Toolbar */}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() => setIsConfigModalOpen(true)}
                className="bg-[#0d9488] hover:bg-teal-700 text-white font-bold px-3.5 py-2 rounded text-xs transition-colors shadow-2xs"
              >
                Торговая конфигурация Namdis
              </button>

              <button
                onClick={() => {
                  showToast('QR-код сформирован', 'QR-код для привязки iDokon POS сгенерирован и скачан', 'success');
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3.5 py-2 rounded text-xs flex items-center gap-1.5 border border-slate-300 transition-colors shadow-2xs"
              >
                <QrCode className="w-3.5 h-3.5 text-teal-600" />
                <span>Скачать QR-код для iDokon B2B</span>
              </button>

              <button
                onClick={() => {
                  showToast('Синхронизация', 'Мастер-справочники синхронизированы с мобильными устройствами агентов', 'success');
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3.5 py-2 rounded text-xs flex items-center gap-1.5 border border-slate-300 transition-colors shadow-2xs"
              >
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Синхронизировать с агентами</span>
              </button>
            </div>
          </div>
        )}

        {/* SECTION 8: ТОВАРЫ (НОМЕНКЛАТУРА) QUICK ACCESS */}
        {selectedSection === '8' && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">8. Номенклатура товаров и прайс-лист</h2>
                <p className="text-slate-500 text-[11px]">Всего позиций в каталоге: {products.length} SKU</p>
              </div>
              <button
                onClick={() => {
                  const headers = ['Артикул', 'Наименование', 'Категория', 'Цена (UZS)', 'Себестоимость', 'Остаток', 'Штрихкод'];
                  const rows = products.map((p) => [p.sku, `"${p.name}"`, p.category, p.basePrice, p.purchasePrice, p.stockQty, p.barcode]);
                  exportToCsv('SalesDoc_Номенклатура', rows, headers);
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded font-bold border border-slate-300 flex items-center gap-1"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>Экспорт в Excel</span>
              </button>
            </div>

            <div className="border border-slate-200 rounded overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2.5">Артикул</th>
                    <th className="p-2.5">Наименование</th>
                    <th className="p-2.5">Категория</th>
                    <th className="p-2.5 text-right">Цена продажи</th>
                    <th className="p-2.5 text-right">Себестоимость</th>
                    <th className="p-2.5 text-right">Остаток на складе</th>
                    <th className="p-2.5">Штрихкод</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-2.5 font-mono font-bold text-teal-800">{p.sku}</td>
                      <td className="p-2.5 font-bold text-slate-900">{p.name}</td>
                      <td className="p-2.5 text-slate-600">{p.category}</td>
                      <td className="p-2.5 text-right font-mono font-bold text-emerald-700">{(p.basePrice || 0).toLocaleString()} UZS</td>
                      <td className="p-2.5 text-right font-mono text-slate-500">{(p.purchasePrice || 0).toLocaleString()} UZS</td>
                      <td className="p-2.5 text-right font-mono font-black">{p.stockQty} шт</td>
                      <td className="p-2.5 font-mono text-slate-500">{p.barcode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION 10: ЦЕНА (ПРАЙС-ЛИСТЫ) MATRIX */}
        {selectedSection === '10' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">10. Матрица цен и прайс-листы</h2>
                <p className="text-slate-500 text-[11px]">Цены по категориям клиентов: Базовая, Оптовая (-5%), VIP (-8%), Насия (+5%)</p>
              </div>
              <button
                onClick={() => showToast('Прайс-листы синхронизированы', 'Новые цены вступили в силу для всех агентов', 'success')}
                className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold"
              >
                Обновить прайс-листы
              </button>
            </div>

            <div className="border border-slate-200 rounded overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2.5">Товар</th>
                    <th className="p-2.5 text-right">Базовая (Асосий)</th>
                    <th className="p-2.5 text-right text-teal-800">Оптовая (-5%)</th>
                    <th className="p-2.5 text-right text-emerald-800">VIP / Дилер (-8%)</th>
                    <th className="p-2.5 text-right text-amber-800">Насия (+5%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((p) => {
                    const wholesale = Math.round(p.basePrice * 0.95);
                    const vip = Math.round(p.basePrice * 0.92);
                    const credit = Math.round(p.basePrice * 1.05);
                    return (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="p-2.5 font-bold text-slate-900">{p.name} ({p.sku})</td>
                        <td className="p-2.5 text-right font-mono font-bold">{(p.basePrice || 0).toLocaleString()} UZS</td>
                        <td className="p-2.5 text-right font-mono font-semibold text-teal-700">{(wholesale || 0).toLocaleString()} UZS</td>
                        <td className="p-2.5 text-right font-mono font-semibold text-emerald-700">{(vip || 0).toLocaleString()} UZS</td>
                        <td className="p-2.5 text-right font-mono font-semibold text-amber-700">{(credit || 0).toLocaleString()} UZS</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION 27: ИНТЕГРАЦИЯ 1C & ASL BELGISI */}
        {selectedSection === '27' && (
          <div className="space-y-4 max-w-4xl">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-base font-bold text-slate-900">27. Внешние интеграции & API</h2>
              <p className="text-slate-500 text-[11px]">Синхронизация с 1С:Предприятие 8.3, Didox ЭДО, Честный Знак / Asl Belgisi и Soliq.uz</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-slate-200 rounded-lg space-y-3 bg-white shadow-2xs">
                <div className="flex justify-between items-center">
                  <div className="font-bold text-slate-900 text-sm">1С:Предприятие 8.3 / ERP</div>
                  <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">Подключено (200 OK)</span>
                </div>
                <p className="text-slate-500 text-[11px]">Автоматический обмен заказами, остатками складов, оплатами и актами сверки</p>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-1">REST API Endpoint URL:</label>
                  <input
                    type="text"
                    defaultValue="https://namdis-erp.uz/hs/salesdoc/v3/sync"
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono bg-slate-50"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => showToast('Синхронизация 1С', 'Тестовое подключение успешно. Пинг 42мс', 'success')}
                    className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs"
                  >
                    Тест связи
                  </button>
                  <button
                    onClick={() => showToast('1С Выгрузка', 'Все 142 заявки выгружены в 1С:Бухгалтерию', 'success')}
                    className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 px-3 py-1.5 rounded font-bold text-xs"
                  >
                    Выгрузить заявки
                  </button>
                </div>
              </div>

              <div className="p-4 border border-slate-200 rounded-lg space-y-3 bg-white shadow-2xs">
                <div className="flex justify-between items-center">
                  <div className="font-bold text-slate-900 text-sm">Asl Belgisi (Честный Знак UZ)</div>
                  <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">Активно</span>
                </div>
                <p className="text-slate-500 text-[11px]">Верификация кодов DataMatrix для маркированных напитков и соков</p>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-1">API Token:</label>
                  <input
                    type="text"
                    defaultValue="TOKEN-UZ-MARKOV-9988-7766-5544-332211"
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono bg-slate-50"
                  />
                </div>
                <button
                  onClick={() => showToast('Asl Belgisi', 'Токен проверен. Статус системы: Норма', 'success')}
                  className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs"
                >
                  Проверить сертификат
                </button>
              </div>

              <div className="p-4 border border-slate-200 rounded-lg space-y-3 bg-white shadow-2xs">
                <div className="flex justify-between items-center">
                  <div className="font-bold text-slate-900 text-sm">Didox.uz (Электронный документооборот)</div>
                  <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">ЭЦП Подключена</span>
                </div>
                <p className="text-slate-500 text-[11px]">Автоматическое подписание электронных счет-фактур (ЭСФ) и ТТН</p>
                <button
                  onClick={() => showToast('Didox', 'ЭСФ синхронизированы с порталом Didox.uz', 'success')}
                  className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs"
                >
                  Синхронизация ЭСФ
                </button>
              </div>

              <div className="p-4 border border-slate-200 rounded-lg space-y-3 bg-white shadow-2xs">
                <div className="flex justify-between items-center">
                  <div className="font-bold text-slate-900 text-sm">Telegram Bot & Webhooks</div>
                  <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">Бот онлайн (@NamdisSfaBot)</span>
                </div>
                <p className="text-slate-500 text-[11px]">Мгновенные уведомления директору и супервайзерам о крупных заказах и долгах</p>
                <button
                  onClick={() => showToast('Telegram Бот', 'Тестовое уведомление отправлено в канал @Namdis_Alerts', 'success')}
                  className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded font-bold text-xs"
                >
                  Отправить тест в Telegram
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ALL OTHER 26 SECTIONS: COMPLETE INTERACTIVE CRUD TABLE LIST */}
        {selectedSection !== '1' && selectedSection !== '8' && selectedSection !== '10' && selectedSection !== '27' && (
          <div className="space-y-3">
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-200 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <span>{SETTINGS_SECTIONS.find((s) => s.id === selectedSection)?.title}</span>
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-mono">
                    {filteredItems.length} записей
                  </span>
                </h2>
                <p className="text-slate-500 text-[11px]">Справочник синхронизирован с мобильными агентами и 1С</p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder={`Поиск в "${currentEntityName}"...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <button
                  onClick={handleExportCurrentSection}
                  className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 px-2.5 py-1.5 rounded font-bold text-xs flex items-center gap-1"
                  title="Экспорт в Excel"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                </button>

                <button
                  onClick={handleOpenAddModal}
                  className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Добавить</span>
                </button>
              </div>
            </div>

            {/* TABULAR LIST (CRUD TABLE) */}
            <div className="border border-slate-200 rounded overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 font-bold border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="p-2.5">Код</th>
                    <th className="p-2.5">Наименование / Значение</th>
                    <th className="p-2.5">Тип / Категория</th>
                    <th className="p-2.5">Параметры / Условия</th>
                    <th className="p-2.5 text-center">Статус</th>
                    <th className="p-2.5 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredItems.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-slate-500">
                        Записи не найдены. Нажмите «Добавить», чтобы создать первую запись.
                      </td>
                    </tr>
                  ) : (
                    filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-2.5 font-mono text-teal-800 font-bold">{item.code || item.id}</td>
                        <td className="p-2.5">
                          <div className="font-bold text-slate-900">{item.name}</div>
                          {item.description && (
                            <div className="text-[11px] text-slate-500 line-clamp-1">{item.description}</div>
                          )}
                        </td>
                        <td className="p-2.5 text-slate-600">{item.type || '—'}</td>
                        <td className="p-2.5 text-slate-700 font-medium">
                          {item.extra1 ? <span className="mr-2 text-emerald-700 font-semibold">{item.extra1}</span> : null}
                          {item.extra2 ? <span className="text-slate-500 text-[11px]">({item.extra2})</span> : null}
                          {item.extra3 ? <span className="ml-1 text-teal-700 text-[11px]">[{item.extra3}]</span> : null}
                          {!item.extra1 && !item.extra2 && !item.extra3 && <span className="text-slate-400">—</span>}
                        </td>
                        <td className="p-2.5 text-center">
                          <button
                            onClick={() => handleToggleStatus(item.id)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                              item.status === 'Активен' || item.status === 'Открыт'
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {item.status}
                          </button>
                        </td>
                        <td className="p-2.5 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleOpenEditModal(item)}
                              className="p-1 hover:bg-slate-100 text-teal-700 rounded"
                              title="Редактировать"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(item.id, item.name)}
                              className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded"
                              title="Удалить"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* MODAL 1: EDIT COMPANY PROFILE */}
      {isEditCompanyModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl border border-slate-300 w-full max-w-lg overflow-hidden animate-in fade-in">
            <div className="bg-[#0d9488] text-white px-4 py-3 font-bold flex justify-between items-center text-sm">
              <span>Редактирование реквизитов компании</span>
              <button onClick={() => setIsEditCompanyModalOpen(false)} className="text-white hover:opacity-80">✕</button>
            </div>
            <div className="p-4 space-y-3 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Краткое название:</label>
                <input
                  type="text"
                  value={companyInfo.name}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, name: e.target.value })}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Полное наименование компании:</label>
                <input
                  type="text"
                  value={companyInfo.companyName}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, companyName: e.target.value })}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Телефон:</label>
                  <input
                    type="text"
                    value={companyInfo.phone}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, phone: e.target.value })}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Email:</label>
                  <input
                    type="email"
                    value={companyInfo.email}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, email: e.target.value })}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Юридический адрес:</label>
                <input
                  type="text"
                  value={companyInfo.address}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, address: e.target.value })}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Руководитель (Директор):</label>
                  <input
                    type="text"
                    value={companyInfo.director}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, director: e.target.value })}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">ИНН предприятия:</label>
                  <input
                    type="text"
                    value={companyInfo.inn}
                    onChange={(e) => setCompanyInfo({ ...companyInfo, inn: e.target.value })}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Банковские реквизиты (Р/С, МФО, Банк):</label>
                <textarea
                  rows={2}
                  value={companyInfo.bank}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, bank: e.target.value })}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2 border-t border-slate-200">
                <button
                  onClick={() => setIsEditCompanyModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 text-xs"
                >
                  Отмена
                </button>
                <button
                  onClick={() => {
                    setIsEditCompanyModalOpen(false);
                    showToast('Профиль сохранен', 'Реквизиты компании обновлены', 'success');
                  }}
                  className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-1.5 rounded font-bold text-xs"
                >
                  Сохранить изменения
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CONFIGURATION TRADING RULES */}
      {isConfigModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl border border-slate-300 w-full max-w-lg overflow-hidden animate-in fade-in">
            <div className="bg-[#0d9488] text-white px-4 py-3 font-bold flex justify-between items-center text-sm">
              <span>Торговая конфигурация Namdis SFA</span>
              <button onClick={() => setIsConfigModalOpen(false)} className="text-white hover:opacity-80">✕</button>
            </div>
            <div className="p-4 space-y-3">
              <label className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-teal-600 focus:ring-teal-500" />
                <span className="text-slate-800 font-medium">Запрет оформления заявки при превышении лимита долга</span>
              </label>

              <label className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-teal-600 focus:ring-teal-500" />
                <span className="text-slate-800 font-medium">Обязательное GPS сканирование торговой точки при визите (радиус 150м)</span>
              </label>

              <label className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-teal-600 focus:ring-teal-500" />
                <span className="text-slate-800 font-medium">Автоматический расчет рекомендованного заказа (OOS Protection)</span>
              </label>

              <label className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-teal-600 focus:ring-teal-500" />
                <span className="text-slate-800 font-medium">Печать чека и накладной через Bluetooth принтер</span>
              </label>

              <label className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded text-teal-600 focus:ring-teal-500" />
                <span className="text-slate-800 font-medium">Запрет редактирования подтвержденных и собранных заказов</span>
              </label>

              <div className="pt-2 flex justify-end space-x-2 border-t border-slate-200">
                <button
                  onClick={() => setIsConfigModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 text-xs"
                >
                  Закрыть
                </button>
                <button
                  onClick={() => {
                    setIsConfigModalOpen(false);
                    showToast('Конфигурация сохранена', 'Параметры вступили в силу для всех агентов', 'success');
                  }}
                  className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-1.5 rounded font-bold text-xs"
                >
                  Применить параметры
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: GENERIC CRUD MODAL (ADD / EDIT ANY SECTION ITEM) */}
      {isGenericModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl border border-slate-300 w-full max-w-md overflow-hidden animate-in fade-in">
            <div className="bg-[#0d9488] text-white px-4 py-3 font-bold flex justify-between items-center text-sm">
              <span>{editingItem ? `Редактирование: ${currentEntityName}` : `Добавление: ${currentEntityName}`}</span>
              <button onClick={() => setIsGenericModalOpen(false)} className="text-white hover:opacity-80">✕</button>
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Код / Артикул:</label>
                  <input
                    type="text"
                    value={formCode}
                    onChange={(e) => setFormCode(e.target.value)}
                    placeholder="Например: CAT-01"
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Статус:</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                  >
                    <option value="Активен">Активен</option>
                    <option value="Отключен">Отключен</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Наименование / Название *:</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Введите наименование..."
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Тип / Категория / Группа:</label>
                <input
                  type="text"
                  value={formType}
                  onChange={(e) => setFormType(e.target.value)}
                  placeholder="Например: Основной / Сегмент А"
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Параметр 1 (Лимит/Скидка/Значение):</label>
                  <input
                    type="text"
                    value={formExtra1}
                    onChange={(e) => setFormExtra1(e.target.value)}
                    placeholder="Например: 5%"
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-semibold text-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Параметр 2 (Доп. инфо):</label>
                  <input
                    type="text"
                    value={formExtra2}
                    onChange={(e) => setFormExtra2(e.target.value)}
                    placeholder="Например: Условие"
                    className="w-full border border-slate-300 rounded p-1.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Описание / Примечание:</label>
                <textarea
                  rows={2}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Дополнительное описание правила или настройки..."
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2 border-t border-slate-200">
                <button
                  onClick={() => setIsGenericModalOpen(false)}
                  className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 text-xs"
                >
                  Отмена
                </button>
                <button
                  onClick={handleSaveGenericItem}
                  className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-1.5 rounded font-bold text-xs shadow-2xs"
                >
                  {editingItem ? 'Сохранить' : 'Создать'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
