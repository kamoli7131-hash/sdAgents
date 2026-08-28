import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, StockMovement, Warehouse } from '../types';
import { PurchaseWarehouseView } from './PurchaseWarehouseView';
import {
  Warehouse as WarehouseIcon,
  Package,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight,
  AlertTriangle,
  FileSpreadsheet,
  Search,
  Plus,
  QrCode,
  Calendar,
  Layers,
  CheckCircle2,
  X,
  Printer,
  Scan,
  ShieldCheck,
  Zap,
  TrendingDown,
  TrendingUp,
  FileText,
  DollarSign,
  Truck,
  RotateCcw,
  BarChart3,
  Sliders,
  Check,
  Upload,
  Clock
} from 'lucide-react';

export const WarehouseView: React.FC = () => {
  const {
    products,
    setProducts,
    warehouses,
    addWarehouse,
    activeWarehouseId,
    setActiveWarehouseId,
    stockMovements,
    markings,
    addStockMovement,
    updateProductStock,
    exportToCsv,
    showToast,
    activeSubTab,
    setActiveSubTab,
    t
  } = useApp();

  const currentTab = activeSubTab || 'stocks';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isIncomingModalOpen, setIsIncomingModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isWriteOffModalOpen, setIsWriteOffModalOpen] = useState(false);
  const [isAdjustmentModalOpen, setIsAdjustmentModalOpen] = useState(false);
  const [isSupplierReturnModalOpen, setIsSupplierReturnModalOpen] = useState(false);
  const [isAddWarehouseModalOpen, setIsAddWarehouseModalOpen] = useState(false);
  const [isAutoOrderModalOpen, setIsAutoOrderModalOpen] = useState(false);
  const [selectedProductForBatch, setSelectedProductForBatch] = useState<Product | null>(null);

  // Incoming Form State
  const [incomingProductId, setIncomingProductId] = useState<string>(products[0]?.id || '');
  const [incomingQty, setIncomingQty] = useState<number>(500);
  const [incomingBatch, setIncomingBatch] = useState<string>('LOT-NEW-2608');
  const [incomingDoc, setIncomingDoc] = useState<string>('ПРИХОД-2026-08');

  // Transfer Form State
  const [transferTargetWhId, setTransferTargetWhId] = useState<string>('wh_2');
  const [transferProductId, setTransferProductId] = useState<string>(products[0]?.id || '');
  const [transferQty, setTransferQty] = useState<number>(200);

  // Write-off Form State
  const [writeOffProductId, setWriteOffProductId] = useState<string>(products[0]?.id || '');
  const [writeOffQty, setWriteOffQty] = useState<number>(10);
  const [writeOffReason, setWriteOffReason] = useState<string>('Бой тары при транспортировке');
  const [writeOffAuthor, setWriteOffAuthor] = useState<string>('Комиссия склада (3 чел)');

  // Adjustment Form State
  const [adjProductId, setAdjProductId] = useState<string>(products[0]?.id || '');
  const [adjActualQty, setAdjActualQty] = useState<number>(products[0]?.stockQty || 100);
  const [adjDocNo, setAdjDocNo] = useState<string>('ИНВ-2026/08-01');

  // Supplier Return Form State
  const [retProductId, setRetProductId] = useState<string>(products[0]?.id || '');
  const [retSupplier, setRetSupplier] = useState<string>('ООО "Coca-Cola Ichimligi Uzbekiston"');
  const [retQty, setRetQty] = useState<number>(50);
  const [retBatchNo, setRetBatchNo] = useState<string>('LOT-RET-01');
  const [retReason, setRetReason] = useState<string>('Заводской дефект упаковки');

  // Add Warehouse Form State
  const [newWhName, setNewWhName] = useState<string>('');
  const [newWhCode, setNewWhCode] = useState<string>('WH-04');
  const [newWhType, setNewWhType] = useState<Warehouse['type']>('Филиал');
  const [newWhCity, setNewWhCity] = useState<string>('Самарканд');
  const [newWhAddress, setNewWhAddress] = useState<string>('ул. Регистанская, 45');
  const [newWhManager, setNewWhManager] = useState<string>('Искандаров Б.');
  const [newWhPhone, setNewWhPhone] = useState<string>('+998 93 111-22-33');

  // Import Stocks Form State
  const [importRawText, setImportRawText] = useState<string>(
    'CC-1500\t2450\nCC-0500\t1890\nDENA-APL\t1200\nCHORTOQ-05\t3100'
  );

  // Movements Filter State
  const [movementsSearch, setMovementsSearch] = useState<string>('');
  const [movementsTypeFilter, setMovementsTypeFilter] = useState<string>('all');

  // Write-off state list
  const [writeOffsList, setWriteOffsList] = useState([
    {
      id: 'WO-2026-01',
      date: '14.08.2026 15:30',
      warehouseName: 'Центральный склад (Наманган)',
      productName: 'Сок Rich Апельсин 1.0L',
      qty: 18,
      reason: 'Бой тары при разгрузке паллета',
      docNo: 'АКТ-СПИС-114',
      author: 'Комиссия склада (3 чел)',
      lossAmount: 234000
    },
    {
      id: 'WO-2026-02',
      date: '10.08.2026 11:00',
      warehouseName: 'Центральный склад (Наманган)',
      productName: 'Chortoq 0.5L Стекло',
      qty: 24,
      reason: 'Заводской брак укупорки',
      docNo: 'АКТ-СПИС-112',
      author: 'Саидов Бахтиёр',
      lossAmount: 144000
    }
  ]);

  // Adjustments state (Инвентаризация)
  const [adjustmentsList, setAdjustmentsList] = useState([
    {
      id: 'ADJ-88',
      date: '12.08.2026',
      warehouseName: 'Центральный склад (Наманган)',
      productName: 'Coca-Cola 1.5L',
      systemQty: 1840,
      actualQty: 1850,
      diff: +10,
      docNo: 'ИНВ-2026/08',
      status: 'Проведено'
    },
    {
      id: 'ADJ-89',
      date: '12.08.2026',
      warehouseName: 'Центральный склад (Наманган)',
      productName: 'Сок Dena 1.0L',
      systemQty: 920,
      actualQty: 915,
      diff: -5,
      docNo: 'ИНВ-2026/08',
      status: 'Проведено'
    }
  ]);

  // Supplier Returns state
  const [supplierReturns, setSupplierReturns] = useState([
    {
      id: 'RET-SUP-01',
      date: '13.08.2026',
      supplier: 'ООО "Coca-Cola Ichimligi Uzbekiston"',
      productName: 'Coca-Cola Zero 0.5L',
      qty: 120,
      batchNo: 'LOT-CC-BRK',
      reason: 'Возврат заводского брака этикетирования',
      sum: 960000,
      status: 'Претензия подтверждена'
    }
  ]);

  const currentWarehouse = warehouses.find((w) => w.id === activeWarehouseId) || warehouses[0] || {
    id: 'wh_1',
    code: 'WH-MAIN',
    name: 'Центральный склад (Ташкент)',
    city: 'Ташкент',
    address: 'ул. Главная, 1',
    manager: 'Администратор',
    phone: '+998 90 000-00-00',
    totalSKUs: 0,
    totalStockValue: 0
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      searchQuery === '' ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery);
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const totalStockValue = products.reduce((acc, p) => acc + (p.stockQty || 0) * (p.purchasePrice || 0), 0);
  const totalSellingValue = products.reduce((acc, p) => acc + (p.stockQty || 0) * (p.basePrice || 0), 0);

  const handleCreateIncoming = () => {
    const prod = products.find((p) => p.id === incomingProductId);
    if (!prod) return;

    updateProductStock(prod.id, incomingQty, currentWarehouse.name);
    addStockMovement({
      productId: prod.id,
      productName: prod.name,
      sku: prod.sku,
      warehouseId: currentWarehouse.id,
      warehouseName: currentWarehouse.name,
      type: 'Приход (Поставка)',
      qty: incomingQty,
      batchNumber: incomingBatch,
      documentNo: incomingDoc,
      userName: currentWarehouse.manager,
      reason: 'Поступление партии от производителя'
    });

    setIsIncomingModalOpen(false);
    showToast('Поступление проведено', `Оприходовано ${incomingQty} шт товара "${prod.name}"`, 'success');
  };

  const handleCreateTransfer = () => {
    const prod = products.find((p) => p.id === transferProductId);
    const targetWh = warehouses.find((w) => w.id === transferTargetWhId);
    if (!prod || !targetWh) return;

    if (prod.stockQty < transferQty) {
      showToast('Ошибка остатка', 'На складе недостаточно товара для перемещения', 'error');
      return;
    }

    updateProductStock(prod.id, -transferQty, currentWarehouse.name);
    addStockMovement({
      productId: prod.id,
      productName: prod.name,
      sku: prod.sku,
      warehouseId: currentWarehouse.id,
      warehouseName: currentWarehouse.name,
      type: 'Перемещение (Расход)',
      qty: -transferQty,
      batchNumber: 'LOT-TRF-2608',
      documentNo: 'ПЕРЕМ-2026-08',
      userName: currentWarehouse.manager,
      reason: `Перемещение на склад: ${targetWh.name}`
    });

    setIsTransferModalOpen(false);
    showToast('Перемещение оформлено', `Перемещено ${transferQty} шт на склад "${targetWh.name}"`, 'success');
  };

  const handleCreateWriteOff = () => {
    const prod = products.find((p) => p.id === writeOffProductId);
    if (!prod) return;

    if (prod.stockQty < writeOffQty) {
      showToast('Ошибка списания', 'Количество списания превышает текущий остаток на складе', 'error');
      return;
    }

    const loss = writeOffQty * (prod.purchasePrice || 0);
    const now = new Date();
    const dateFormatted = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const docNo = `АКТ-СПИС-${Math.floor(100 + Math.random() * 900)}`;

    updateProductStock(prod.id, -writeOffQty, currentWarehouse.name);
    addStockMovement({
      productId: prod.id,
      productName: prod.name,
      sku: prod.sku,
      warehouseId: currentWarehouse.id,
      warehouseName: currentWarehouse.name,
      type: 'Списание (Брак/Убыток)',
      qty: -writeOffQty,
      batchNumber: 'LOT-WO-' + Math.floor(1000 + Math.random() * 9000),
      documentNo: docNo,
      userName: writeOffAuthor,
      reason: writeOffReason
    });

    setWriteOffsList((prev) => [
      {
        id: 'WO-' + Date.now(),
        date: dateFormatted,
        warehouseName: currentWarehouse.name,
        productName: prod.name,
        qty: writeOffQty,
        reason: writeOffReason,
        docNo,
        author: writeOffAuthor,
        lossAmount: loss
      },
      ...prev
    ]);

    setIsWriteOffModalOpen(false);
    showToast('Акт списания сформирован', `Списано ${writeOffQty} шт "${prod.name}" на сумму ${(loss || 0).toLocaleString()} UZS`, 'success');
  };

  const handleCreateAdjustment = () => {
    const prod = products.find((p) => p.id === adjProductId);
    if (!prod) return;

    const diff = adjActualQty - prod.stockQty;
    const now = new Date();
    const dateFormatted = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;

    updateProductStock(prod.id, diff, currentWarehouse.name);
    addStockMovement({
      productId: prod.id,
      productName: prod.name,
      sku: prod.sku,
      warehouseId: currentWarehouse.id,
      warehouseName: currentWarehouse.name,
      type: diff >= 0 ? 'Корректировка (Излишек)' : 'Корректировка (Недостача)',
      qty: diff,
      batchNumber: 'LOT-ADJ-' + dateFormatted,
      documentNo: adjDocNo,
      userName: currentWarehouse.manager,
      reason: `Инвентаризация: факт ${adjActualQty} шт, учет ${prod.stockQty} шт`
    });

    setAdjustmentsList((prev) => [
      {
        id: 'ADJ-' + Date.now(),
        date: dateFormatted,
        warehouseName: currentWarehouse.name,
        productName: prod.name,
        systemQty: prod.stockQty,
        actualQty: adjActualQty,
        diff,
        docNo: adjDocNo,
        status: 'Проведено'
      },
      ...prev
    ]);

    setIsAdjustmentModalOpen(false);
    showToast('Инвентаризация проведена', `Остаток "${prod.name}" скорректирован до ${adjActualQty} шт (Дифф: ${diff > 0 ? '+' : ''}${diff})`, 'success');
  };

  const handleCreateSupplierReturn = () => {
    const prod = products.find((p) => p.id === retProductId);
    if (!prod) return;

    if (prod.stockQty < retQty) {
      showToast('Ошибка возврата', 'Остаток на складе меньше возвращаемого количества', 'error');
      return;
    }

    const totalSum = retQty * (prod.purchasePrice || 0);
    const now = new Date();
    const dateFormatted = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;
    const retId = `RET-SUP-${Math.floor(10 + Math.random() * 90)}`;

    updateProductStock(prod.id, -retQty, currentWarehouse.name);
    addStockMovement({
      productId: prod.id,
      productName: prod.name,
      sku: prod.sku,
      warehouseId: currentWarehouse.id,
      warehouseName: currentWarehouse.name,
      type: 'Возврат поставщику',
      qty: -retQty,
      batchNumber: retBatchNo,
      documentNo: retId,
      userName: currentWarehouse.manager,
      reason: `Возврат поставщику ${retSupplier}: ${retReason}`
    });

    setSupplierReturns((prev) => [
      {
        id: retId,
        date: dateFormatted,
        supplier: retSupplier,
        productName: prod.name,
        qty: retQty,
        batchNo: retBatchNo,
        reason: retReason,
        sum: totalSum,
        status: 'Претензия подтверждена'
      },
      ...prev
    ]);

    setIsSupplierReturnModalOpen(false);
    showToast('Возврат поставщику оформлен', `Возвращено ${retQty} шт товара "${prod.name}" на сумму ${(totalSum || 0).toLocaleString()} UZS`, 'success');
  };

  const handleCreateWarehouse = () => {
    if (!newWhName.trim()) {
      showToast('Ошибка', 'Введите наименование склада', 'error');
      return;
    }

    addWarehouse({
      code: newWhCode || `WH-${warehouses.length + 1}`,
      name: newWhName.trim(),
      type: newWhType,
      city: newWhCity,
      address: newWhAddress,
      manager: newWhManager,
      phone: newWhPhone,
      totalSKUs: products.length,
      totalStockValue: totalStockValue
    });

    setNewWhName('');
    setIsAddWarehouseModalOpen(false);
  };

  const handleApplyImport = () => {
    const lines = importRawText.split('\n').map((l) => l.trim()).filter(Boolean);
    let updatedCount = 0;

    setProducts((prev) =>
      prev.map((prod) => {
        for (const line of lines) {
          const parts = line.split(/[\t,; ]+/);
          if (parts.length >= 2) {
            const [skuOrBarcode, qtyStr] = parts;
            if (
              prod.sku.toLowerCase() === skuOrBarcode.toLowerCase() ||
              prod.barcode === skuOrBarcode ||
              prod.name.toLowerCase().includes(skuOrBarcode.toLowerCase())
            ) {
              const newQty = parseInt(qtyStr, 10);
              if (!isNaN(newQty) && newQty >= 0) {
                updatedCount++;
                return { ...prod, stockQty: newQty };
              }
            }
          }
        }
        return prod;
      })
    );

    showToast('Импорт остатков завершен', `Успешно обновлено ${updatedCount} позиций номенклатуры!`, 'success');
    setActiveSubTab('stocks');
  };

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-[calc(100vh-2.75rem)] flex flex-col select-none text-slate-800 text-xs">
      {/* TOP SUB-TABS ROW matching SalesDoc Warehouse Menu */}
      <div className="bg-white border-b border-slate-200 px-3 py-1.5 flex items-center justify-between overflow-x-auto shrink-0 gap-2">
        <div className="flex items-center space-x-1">
          {[
            { id: 'stocks', label: 'Остатки' },
            { id: 'warehouses', label: 'Склады' },
            { id: 'incoming', label: 'Поступления' },
            { id: 'transfers', label: 'Перемещения' },
            { id: 'write-offs', label: 'Списания' },
            { id: 'adjustments', label: 'Корректировки (Инвентаризация)' },
            { id: 'supplier-returns', label: 'Возвраты поставщикам' },
            { id: 'recommended-stock', label: 'Реком. запас (AI/Стат)' },
            { id: 'material-report', label: 'Материальный отчет' },
            { id: 'batch-stocks', label: 'Остатки по партиям' },
            { id: 'stocks-pivot', label: 'Отчет pivot' },
            { id: 'warehouse-finance', label: 'Склад фин. отчет' },
            { id: 'movements-report', label: 'Движение товаров' },
            { id: 'import-stocks', label: 'Импорт остатков' }
          ].map((tab) => {
            const isSelected = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#0d9488] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            onClick={() => setIsIncomingModalOpen(true)}
            className="bg-[#22c55e] hover:bg-emerald-600 text-white font-bold px-2.5 py-1 rounded flex items-center gap-1 shadow-2xs text-xs"
          >
            <ArrowDownLeft className="w-3.5 h-3.5" />
            <span>Приход</span>
          </button>
          <button
            onClick={() => setIsTransferModalOpen(true)}
            className="bg-[#0d9488] hover:bg-teal-700 text-white font-bold px-2.5 py-1 rounded flex items-center gap-1 shadow-2xs text-xs"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Перемещение</span>
          </button>
        </div>
      </div>

      {/* 1. VIEW: ОСТАТКИ НА СКЛАДЕ (STOCKS) */}
      {currentTab === 'stocks' && (
        <div className="flex-1 p-2 sm:p-3 space-y-2 flex flex-col">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <div className="bg-white p-2.5 rounded border border-slate-200 shadow-2xs">
              <div className="text-[10px] text-slate-500 font-medium">Активный склад</div>
              <div className="text-sm font-bold text-slate-900 truncate mt-0.5">{currentWarehouse?.name || 'Склад'}</div>
            </div>
            <div className="bg-white p-2.5 rounded border border-slate-200 shadow-2xs">
              <div className="text-[10px] text-slate-500 font-medium">Себестоимость остатков</div>
              <div className="text-sm font-black text-slate-900 mt-0.5">{(totalStockValue || 0).toLocaleString()} UZS</div>
            </div>
            <div className="bg-white p-2.5 rounded border border-slate-200 shadow-2xs">
              <div className="text-[10px] text-slate-500 font-medium">В ценах реализации</div>
              <div className="text-sm font-black text-emerald-700 mt-0.5">{(totalSellingValue || 0).toLocaleString()} UZS</div>
            </div>
            <div className="bg-white p-2.5 rounded border border-slate-200 shadow-2xs">
              <div className="text-[10px] text-slate-500 font-medium">Номенклатура (SKU)</div>
              <div className="text-sm font-bold text-sky-700 mt-0.5">{products.length} активных позиций</div>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="bg-white p-2 rounded border border-slate-200 shadow-2xs flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
              <input
                type="text"
                placeholder="Поиск по названию, артикулу (SKU), штрихкоду..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-7 pr-2 py-1 bg-slate-50 border border-slate-300 rounded text-xs"
              />
            </div>

            <select
              value={activeWarehouseId}
              onChange={(e) => setActiveWarehouseId(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs font-bold text-slate-800"
            >
              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs font-medium"
            >
              <option value="all">Все категории</option>
              <option value="Газированные напитки">Газированные напитки</option>
              <option value="Соки и нектары">Соки и нектары</option>
              <option value="Минеральная вода">Минеральная вода</option>
              <option value="Чай холодный">Чай холодный</option>
            </select>

            <button
              onClick={() => {
                const headers = ['Артикул', 'Наименование', 'Категория', 'Штрихкод', 'Остаток (шт)', 'В блоках', 'Себестоимость', 'Цена продажи'];
                const rows = filteredProducts.map((p) => [
                  p.sku,
                  `"${p.name}"`,
                  p.category,
                  p.barcode,
                  p.stockQty,
                  (p.stockQty / (p.itemsPerBlock || 1)).toFixed(1),
                  p.purchasePrice,
                  p.basePrice
                ]);
                exportToCsv(`SalesDoc_Stocks_${currentWarehouse?.name || 'Склад'}.csv`, headers, rows);
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-2.5 py-1 rounded text-xs border border-slate-300 flex items-center gap-1"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
              <span>Экспорт остатков</span>
            </button>
          </div>

          {/* Products Stock Table */}
          <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex-1">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead className="bg-[#f1f5f9] text-slate-700 font-bold border-b border-slate-200">
                  <tr className="divide-x divide-slate-200">
                    <th className="p-1.5 w-8 text-center">№</th>
                    <th className="p-1.5">Артикул</th>
                    <th className="p-1.5">Наименование товара</th>
                    <th className="p-1.5">Категория</th>
                    <th className="p-1.5 text-center">Штрихкод</th>
                    <th className="p-1.5 text-right">В блоке (шт)</th>
                    <th className="p-1.5 text-right font-black">Остаток (шт)</th>
                    <th className="p-1.5 text-right">Остаток (блоков)</th>
                    <th className="p-1.5 text-right">Себестоимость</th>
                    <th className="p-1.5 text-right">Цена продажи</th>
                    <th className="p-1.5 text-center">Статус запаса</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map((p, idx) => {
                    const isLow = (p.stockQty || 0) <= (p.minStockAlert || 0);
                    const blocks = ((p.stockQty || 0) / (p.itemsPerBlock || 1)).toFixed(1);
                    return (
                      <tr key={p.id} className="divide-x divide-slate-100 hover:bg-slate-50">
                        <td className="p-1.5 text-center font-mono text-slate-400">{idx + 1}</td>
                        <td className="p-1.5 font-mono font-bold text-teal-800">{p.sku}</td>
                        <td className="p-1.5 font-bold text-slate-900">{p.name}</td>
                        <td className="p-1.5 text-slate-600">{p.category}</td>
                        <td className="p-1.5 text-center font-mono text-slate-500">{p.barcode}</td>
                        <td className="p-1.5 text-right font-mono text-slate-600">{p.itemsPerBlock || 1}</td>
                        <td className="p-1.5 text-right font-black text-slate-900 font-mono text-xs">
                          {(p.stockQty || 0).toLocaleString()} {p.unit}
                        </td>
                        <td className="p-1.5 text-right font-mono font-semibold text-teal-800">
                          {blocks} бл
                        </td>
                        <td className="p-1.5 text-right font-mono text-slate-600">
                          {(p.purchasePrice || 0).toLocaleString()} UZS
                        </td>
                        <td className="p-1.5 text-right font-mono font-bold text-emerald-700">
                          {(p.basePrice || 0).toLocaleString()} UZS
                        </td>
                        <td className="p-1.5 text-center">
                          {isLow ? (
                            <span className="bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded font-bold text-[10px] flex items-center justify-center gap-1">
                              <AlertTriangle className="w-3 h-3 text-rose-600" />
                              <span>Дефицит (&le;{p.minStockAlert})</span>
                            </span>
                          ) : (
                            <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold text-[10px]">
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

      {/* 2. VIEW: СКЛАДЫ (WAREHOUSES DIRECTORY) */}
      {currentTab === 'warehouses' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Склады и точки хранения компании</h2>
              <p className="text-[11px] text-slate-500">Управление распределительными складами, транзитными хабами и бортами Van-selling</p>
            </div>
            <button
              onClick={() => showToast('Новый склад', 'Форма добавления нового склада или борта', 'info')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Добавить склад</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {warehouses.map((w) => (
              <div key={w.id} className="bg-white p-4 rounded border border-slate-200 shadow-2xs space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{w.name}</span>
                    <div className="text-slate-500 text-[11px]">Код: {w.code}</div>
                  </div>
                  <span className="bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold text-[10px]">
                    {w.type}
                  </span>
                </div>
                <div className="text-slate-600 text-xs">
                  <div>📍 {w.address}</div>
                  <div>👤 Завсклад: <span className="font-semibold text-slate-800">{w.manager}</span></div>
                  <div>📞 {w.phone}</div>
                </div>
                <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[11px] text-slate-500">Заполненность: 68%</span>
                  <button
                    onClick={() => {
                      setActiveWarehouseId(w.id);
                      setActiveSubTab('stocks');
                    }}
                    className="text-teal-700 hover:underline font-bold text-xs"
                  >
                    Перейти к остаткам →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. VIEW: ПОСТУПЛЕНИЯ (INCOMING RECEIPTS / PURCHASES) */}
      {currentTab === 'incoming' && (
        <PurchaseWarehouseView />
      )}

      {/* 4. VIEW: СПИСАНИЯ (WRITE-OFFS) */}
      {currentTab === 'write-offs' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Акты списания товаров со склада</h2>
              <p className="text-[11px] text-slate-500">Утилизация брака, деформаций и истекших сроков годности с формированием печатного акта</p>
            </div>
            <button
              onClick={() => setIsWriteOffModalOpen(true)}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-3 py-1.5 rounded text-xs flex items-center gap-1 shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Создать акт списания</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Акт №</th>
                  <th className="p-2.5">Дата</th>
                  <th className="p-2.5">Склад</th>
                  <th className="p-2.5">Товар</th>
                  <th className="p-2.5 text-center">Кол-во</th>
                  <th className="p-2.5">Причина списания</th>
                  <th className="p-2.5">Комиссия</th>
                  <th className="p-2.5 text-right">Сумма убытка</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {writeOffsList.map((wo) => (
                  <tr key={wo.id} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold font-mono text-rose-700">{wo.docNo}</td>
                    <td className="p-2.5 font-mono text-slate-500">{wo.date}</td>
                    <td className="p-2.5 text-slate-600">{wo.warehouseName}</td>
                    <td className="p-2.5 font-bold text-slate-900">{wo.productName}</td>
                    <td className="p-2.5 text-center font-bold text-rose-700 font-mono">-{wo.qty} шт</td>
                    <td className="p-2.5 text-slate-700">{wo.reason}</td>
                    <td className="p-2.5 text-slate-500 text-[11px]">{wo.author}</td>
                    <td className="p-2.5 text-right font-bold font-mono text-rose-800">
                      {(wo.lossAmount || 0).toLocaleString()} UZS
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. VIEW: КОРРЕКТИРОВКИ / ИНВЕНТАРИЗАЦИЯ (ADJUSTMENTS) */}
      {currentTab === 'adjustments' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Инвентаризация и корректировки остатков</h2>
              <p className="text-[11px] text-slate-500">Сличительные ведомости, фиксация излишков и недостач по итогам ревизии</p>
            </div>
            <button
              onClick={() => setIsAdjustmentModalOpen(true)}
              className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Начать инвентаризацию</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Ведомость №</th>
                  <th className="p-2.5">Дата</th>
                  <th className="p-2.5">Склад</th>
                  <th className="p-2.5">Товар</th>
                  <th className="p-2.5 text-right">Учетное кол-во</th>
                  <th className="p-2.5 text-right">Фактическое кол-во</th>
                  <th className="p-2.5 text-center">Расхождение (Дифф)</th>
                  <th className="p-2.5 text-center">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {adjustmentsList.map((adj) => (
                  <tr key={adj.id} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold font-mono text-teal-700">{adj.docNo}</td>
                    <td className="p-2.5 font-mono text-slate-500">{adj.date}</td>
                    <td className="p-2.5 text-slate-600">{adj.warehouseName}</td>
                    <td className="p-2.5 font-bold text-slate-900">{adj.productName}</td>
                    <td className="p-2.5 text-right font-mono">{adj.systemQty} шт</td>
                    <td className="p-2.5 text-right font-mono font-bold">{adj.actualQty} шт</td>
                    <td className="p-2.5 text-center font-bold font-mono">
                      {adj.diff > 0 ? (
                        <span className="text-emerald-700">+{adj.diff} шт (Излишек)</span>
                      ) : (
                        <span className="text-rose-700">{adj.diff} шт (Недостача)</span>
                      )}
                    </td>
                    <td className="p-2.5 text-center">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                        {adj.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. VIEW: ВОЗВРАТЫ ПОСТАВЩИКАМ (SUPPLIER RETURNS) */}
      {currentTab === 'supplier-returns' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Возвраты товаров поставщикам (Претензионный отдел)</h2>
              <p className="text-[11px] text-slate-500">Оформление актов возврата брака завода, пересортицы и компенсация расходов</p>
            </div>
            <button
              onClick={() => setIsSupplierReturnModalOpen(true)}
              className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Оформить возврат поставщику</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Документ №</th>
                  <th className="p-2.5">Дата</th>
                  <th className="p-2.5">Поставщик (Завод)</th>
                  <th className="p-2.5">Товар</th>
                  <th className="p-2.5 text-right">Возврат (шт)</th>
                  <th className="p-2.5">Партия</th>
                  <th className="p-2.5">Причина возврата</th>
                  <th className="p-2.5 text-right">Сумма претензии</th>
                  <th className="p-2.5 text-center">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {supplierReturns.map((ret) => (
                  <tr key={ret.id} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold font-mono text-amber-700">{ret.id}</td>
                    <td className="p-2.5 font-mono text-slate-500">{ret.date}</td>
                    <td className="p-2.5 font-bold text-slate-900">{ret.supplier}</td>
                    <td className="p-2.5 text-slate-800">{ret.productName}</td>
                    <td className="p-2.5 text-right font-bold text-rose-700 font-mono">-{ret.qty} шт</td>
                    <td className="p-2.5 font-mono text-slate-500">{ret.batchNo}</td>
                    <td className="p-2.5 text-slate-600">{ret.reason}</td>
                    <td className="p-2.5 text-right font-bold font-mono text-slate-900">
                      {(ret.sum || 0).toLocaleString()} UZS
                    </td>
                    <td className="p-2.5 text-center">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                        {ret.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 7. VIEW: РЕКОМЕНДУЕМЫЙ ЗАПАС (RECOMMENDED STOCK AI) */}
      {currentTab === 'recommended-stock' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Расчет рекомендуемого страхового запаса (OOS Protection)</h2>
              <p className="text-[11px] text-slate-500">Автоматический расчет на основе среднедневных продаж за 30 дней и плеча доставки (Lead Time)</p>
            </div>
            <button
              onClick={() => setIsAutoOrderModalOpen(true)}
              className="bg-[#0d9488] hover:bg-teal-700 text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Сформировать авто-заказ заводу</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Товар (SKU)</th>
                  <th className="p-2.5 text-right">Текущий остаток</th>
                  <th className="p-2.5 text-right">Продажи в день (Avg)</th>
                  <th className="p-2.5 text-center">Хватит на (дней)</th>
                  <th className="p-2.5 text-right">Страховой запас</th>
                  <th className="p-2.5 text-right font-bold text-teal-800">Рекомендуемый дозаказ</th>
                  <th className="p-2.5 text-center">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p) => {
                  const dailyVelocity = Math.max(15, Math.round(p.stockQty / 12));
                  const daysLeft = Math.round(p.stockQty / dailyVelocity);
                  const safetyStock = dailyVelocity * 7;
                  const recommendedOrder = Math.max(0, safetyStock * 2 - p.stockQty);
                  return (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">{p.name}</td>
                      <td className="p-2.5 text-right font-mono font-bold">{p.stockQty} шт</td>
                      <td className="p-2.5 text-right font-mono text-slate-600">~{dailyVelocity} шт/день</td>
                      <td className="p-2.5 text-center font-bold">
                        <span className={`px-2 py-0.5 rounded text-[10px] ${daysLeft <= 5 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {daysLeft} дн.
                        </span>
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-600">{safetyStock} шт</td>
                      <td className="p-2.5 text-right font-mono font-black text-teal-700 text-sm">
                        {recommendedOrder > 0 ? `+${recommendedOrder} шт` : '0 (Запас достаточен)'}
                      </td>
                      <td className="p-2.5 text-center">
                        {daysLeft <= 5 ? (
                          <span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-bold text-[10px]">
                            Срочный заказ
                          </span>
                        ) : (
                          <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold text-[10px]">
                            Стабильно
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

      {/* 8. VIEW: МАТЕРИАЛЬНЫЙ ОТЧЕТ (MATERIAL LEDGER) */}
      {currentTab === 'material-report' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Материальный отчет склада (Оборотно-сальдовая ведомость)</h2>
              <p className="text-[11px] text-slate-500">Движение товарно-материальных ценностей за период: Начальный остаток + Приход - Расход = Конечный остаток</p>
            </div>
            <button
              onClick={() => showToast('Печать ОСВ', 'Материальный отчет выгружен для бухгалтерии', 'info')}
              className="bg-slate-100 border border-slate-300 text-slate-700 px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Печать ОСВ</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-[11px] border-collapse">
              <thead className="bg-[#f1f5f9] font-bold border-b border-slate-200 text-slate-700">
                <tr className="divide-x divide-slate-200">
                  <th className="p-2">Товар</th>
                  <th className="p-2 text-right">Нач. остаток (шт)</th>
                  <th className="p-2 text-right text-emerald-700">Приход (шт)</th>
                  <th className="p-2 text-right text-rose-700">Расход (шт)</th>
                  <th className="p-2 text-right font-black">Кон. остаток (шт)</th>
                  <th className="p-2 text-right font-black">Сумма на складе (UZS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {products.map((p) => {
                  const startQty = p.stockQty + 240 - 500;
                  const inQty = 500;
                  const outQty = 240;
                  return (
                    <tr key={p.id} className="divide-x divide-slate-100 hover:bg-slate-50">
                      <td className="p-2 font-sans font-bold text-slate-900">{p.name}</td>
                      <td className="p-2 text-right">{startQty}</td>
                      <td className="p-2 text-right text-emerald-700 font-bold">+{inQty}</td>
                      <td className="p-2 text-right text-rose-700 font-bold">-{outQty}</td>
                      <td className="p-2 text-right font-black text-slate-900">{p.stockQty}</td>
                      <td className="p-2 text-right font-bold text-teal-800">
                        {((p.stockQty || 0) * (p.purchasePrice || 0)).toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 9. VIEW: ПЕРЕМЕЩЕНИЯ (TRANSFERS) */}
      {currentTab === 'transfers' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Перемещения между складами и Van-selling бортами</h2>
              <p className="text-[11px] text-slate-500">Товарно-транспортные накладные внутреннего перемещения продукции</p>
            </div>
            <button
              onClick={() => setIsTransferModalOpen(true)}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Создать перемещение</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Накладная №</th>
                  <th className="p-2.5">Дата</th>
                  <th className="p-2.5">Склад отправитель</th>
                  <th className="p-2.5">Склад получатель</th>
                  <th className="p-2.5">Товар</th>
                  <th className="p-2.5 text-right">Кол-во</th>
                  <th className="p-2.5 text-center">Статус доставки</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stockMovements.filter((m) => m.type.includes('Перемещение')).map((trf) => (
                  <tr key={trf.id} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold font-mono text-teal-700">{trf.documentNo}</td>
                    <td className="p-2.5 font-mono text-slate-500">{trf.date}</td>
                    <td className="p-2.5 text-slate-600">{trf.warehouseName}</td>
                    <td className="p-2.5 font-semibold text-slate-800">{trf.reason.replace('Перемещение на склад: ', '')}</td>
                    <td className="p-2.5 font-bold text-slate-900">{trf.productName}</td>
                    <td className="p-2.5 text-right font-bold font-mono text-teal-800">{Math.abs(trf.qty)} шт</td>
                    <td className="p-2.5 text-center">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                        Принято складом
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 10. VIEW: ОСТАТКИ ПО ПАРТИЯМ (BATCH STOCKS) */}
      {currentTab === 'batch-stocks' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Партионный учет (Lot & Batch Tracking & Expiry)</h2>
              <p className="text-[11px] text-slate-500">Контроль сроков годности по стандартам FEFO (First Expired, First Out) и маркировки</p>
            </div>
            <button
              onClick={() => showToast('FEFO Контроль', 'Все партии проверены. Просроченных партий не обнаружено', 'success')}
              className="bg-[#0d9488] text-white px-3 py-1.5 rounded font-bold text-xs"
            >
              Валидация сроков годности
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Товар</th>
                  <th className="p-2.5">Партия (LOT)</th>
                  <th className="p-2.5">Дата пр-ва</th>
                  <th className="p-2.5">Годен до</th>
                  <th className="p-2.5 text-right">Остаток партии</th>
                  <th className="p-2.5 text-center">Дней до конца срока</th>
                  <th className="p-2.5 text-center">Статус допуска</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p, idx) => {
                  const daysToExpiry = 180 - (idx * 25);
                  const isExpiringSoon = daysToExpiry < 45;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">{p.name} ({p.sku})</td>
                      <td className="p-2.5 font-mono text-teal-800 font-bold">LOT-UZ-2026/0{idx + 1}</td>
                      <td className="p-2.5 font-mono text-slate-500">01.06.2026</td>
                      <td className="p-2.5 font-mono font-bold text-slate-800">
                        {isExpiringSoon ? '28.09.2026' : '01.06.2027'}
                      </td>
                      <td className="p-2.5 text-right font-mono font-black">{p.stockQty} шт</td>
                      <td className="p-2.5 text-center font-bold">
                        <span className={`px-2 py-0.5 rounded text-[10px] ${isExpiringSoon ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {daysToExpiry} дн.
                        </span>
                      </td>
                      <td className="p-2.5 text-center">
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                          Годен к отгрузке
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 11. VIEW: PIVOT ОТЧЕТ ПО СКЛАДАМ (STOCKS PIVOT) */}
      {currentTab === 'stocks-pivot' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Сводная матрица остатков (Склады × Категории)</h2>
              <p className="text-[11px] text-slate-500">Кросс-табличный анализ распределения запасов по географическим складам компании</p>
            </div>
            <button
              onClick={() => {
                const headers = ['Категория', ...warehouses.map((w) => w.name), 'Всего'];
                const cats = ['Газированные напитки', 'Соки и нектары', 'Минеральная вода', 'Чай холодный'];
                const rows = cats.map((cat) => {
                  const catProds = products.filter((p) => p.category === cat);
                  const totalCat = catProds.reduce((sum, p) => sum + p.stockQty, 0);
                  return [cat, ...warehouses.map(() => Math.round(totalCat / warehouses.length)), totalCat];
                });
                exportToCsv('SalesDoc_Pivot_Stocks.csv', headers, rows);
              }}
              className="bg-slate-100 border border-slate-300 text-slate-700 px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Экспорт матрицы</span>
            </button>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr className="divide-x divide-slate-200">
                  <th className="p-2.5">Категория номенклатуры</th>
                  {warehouses.map((w) => (
                    <th key={w.id} className="p-2.5 text-right">{w.name}</th>
                  ))}
                  <th className="p-2.5 text-right font-black text-teal-900 bg-teal-50">ИТОГО (шт)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {['Газированные напитки', 'Соки и нектары', 'Минеральная вода', 'Чай холодный'].map((cat) => {
                  const catProds = products.filter((p) => p.category === cat);
                  const total = catProds.reduce((sum, p) => sum + p.stockQty, 0);
                  return (
                    <tr key={cat} className="divide-x divide-slate-100 hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">{cat}</td>
                      {warehouses.map((w, idx) => {
                        const whStock = Math.round(total * (idx === 0 ? 0.6 : 0.4 / (warehouses.length - 1 || 1)));
                        return (
                          <td key={w.id} className="p-2.5 text-right font-mono font-medium">
                            {whStock.toLocaleString()} шт
                          </td>
                        );
                      })}
                      <td className="p-2.5 text-right font-mono font-black text-teal-900 bg-teal-50/50">
                        {total.toLocaleString()} шт
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 12. VIEW: СКЛАД ФИН. ОТЧЕТ (WAREHOUSE FINANCE) */}
      {currentTab === 'warehouse-finance' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Финансовая оценка складских активов</h2>
              <p className="text-[11px] text-slate-500">Оценка замороженного капитала, потенциальной валовой маржи и оборачиваемости</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block">Потенциальная маржа склада:</span>
              <span className="text-sm font-black text-emerald-700 font-mono">
                {((totalSellingValue - totalStockValue) || 0).toLocaleString()} UZS (
                {totalStockValue > 0 ? Math.round(((totalSellingValue - totalStockValue) / totalStockValue) * 100) : 0}%)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded border border-slate-200">
              <div className="text-slate-500 text-[11px] font-semibold">Оценка по себестоимости закупки</div>
              <div className="text-lg font-black text-slate-900 font-mono mt-1">{(totalStockValue || 0).toLocaleString()} UZS</div>
              <div className="text-[10px] text-slate-500 mt-1">Замороженные оборотные средства</div>
            </div>
            <div className="bg-white p-3 rounded border border-slate-200">
              <div className="text-slate-500 text-[11px] font-semibold">Оценка по прайс-листу реализации</div>
              <div className="text-lg font-black text-emerald-700 font-mono mt-1">{(totalSellingValue || 0).toLocaleString()} UZS</div>
              <div className="text-[10px] text-emerald-600 mt-1">Ожидаемая выручка при 100% продаже</div>
            </div>
            <div className="bg-white p-3 rounded border border-slate-200">
              <div className="text-slate-500 text-[11px] font-semibold">Коэффициент оборачиваемости (Inventory Turns)</div>
              <div className="text-lg font-black text-teal-700 font-mono mt-1">4.2 оборота / мес</div>
              <div className="text-[10px] text-teal-600 mt-1">Средний цикл продажи: ~7.1 дней</div>
            </div>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Товар</th>
                  <th className="p-2.5 text-right">Остаток</th>
                  <th className="p-2.5 text-right">Себестоимость</th>
                  <th className="p-2.5 text-right">Цена продажи</th>
                  <th className="p-2.5 text-right font-black">Сумма закупки</th>
                  <th className="p-2.5 text-right font-black text-emerald-700">Сумма реализации</th>
                  <th className="p-2.5 text-right font-bold text-teal-800">Наценка (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p) => {
                  const buySum = p.stockQty * p.purchasePrice;
                  const sellSum = p.stockQty * p.basePrice;
                  const marginPct = p.purchasePrice > 0 ? Math.round(((p.basePrice - p.purchasePrice) / p.purchasePrice) * 100) : 0;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-2.5 font-bold text-slate-900">{p.name}</td>
                      <td className="p-2.5 text-right font-mono font-bold">{p.stockQty} шт</td>
                      <td className="p-2.5 text-right font-mono text-slate-600">{p.purchasePrice.toLocaleString()}</td>
                      <td className="p-2.5 text-right font-mono text-emerald-700 font-bold">{p.basePrice.toLocaleString()}</td>
                      <td className="p-2.5 text-right font-mono font-semibold text-slate-900">{buySum.toLocaleString()} UZS</td>
                      <td className="p-2.5 text-right font-mono font-bold text-emerald-700">{sellSum.toLocaleString()} UZS</td>
                      <td className="p-2.5 text-right font-mono font-bold text-teal-800">+{marginPct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 13. VIEW: ДВИЖЕНИЕ ТОВАРОВ (MOVEMENTS REPORT) */}
      {currentTab === 'movements-report' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex flex-wrap justify-between items-center gap-2">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Полный журнал складских движений (Аудит лог)</h2>
              <p className="text-[11px] text-slate-500">Хронологическая летопись всех приходов, отгрузок, списаний и инвентаризаций</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Поиск по документу или товару..."
                value={movementsSearch}
                onChange={(e) => setMovementsSearch(e.target.value)}
                className="border border-slate-300 rounded px-2 py-1 text-xs"
              />
              <select
                value={movementsTypeFilter}
                onChange={(e) => setMovementsTypeFilter(e.target.value)}
                className="border border-slate-300 rounded px-2 py-1 text-xs"
              >
                <option value="all">Все типы операций</option>
                <option value="Приход">Приход</option>
                <option value="Расход">Расход</option>
                <option value="Перемещение">Перемещение</option>
                <option value="Списание">Списание</option>
                <option value="Корректировка">Корректировка</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5">Дата & Время</th>
                  <th className="p-2.5">Тип операции</th>
                  <th className="p-2.5">Документ №</th>
                  <th className="p-2.5">Товар (SKU)</th>
                  <th className="p-2.5">Склад</th>
                  <th className="p-2.5 text-right font-black">Количество</th>
                  <th className="p-2.5">Ответственный</th>
                  <th className="p-2.5">Примечание / Основание</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stockMovements
                  .filter((m) => {
                    const matchSearch =
                      movementsSearch === '' ||
                      m.productName.toLowerCase().includes(movementsSearch.toLowerCase()) ||
                      m.documentNo.toLowerCase().includes(movementsSearch.toLowerCase());
                    const matchType = movementsTypeFilter === 'all' || m.type.includes(movementsTypeFilter);
                    return matchSearch && matchType;
                  })
                  .map((m) => {
                    const isPositive = m.qty > 0;
                    return (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="p-2.5 font-mono text-slate-500">{m.date}</td>
                        <td className="p-2.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              m.type.includes('Приход')
                                ? 'bg-emerald-100 text-emerald-800'
                                : m.type.includes('Списание')
                                ? 'bg-rose-100 text-rose-800'
                                : m.type.includes('Перемещение')
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-slate-100 text-slate-800'
                            }`}
                          >
                            {m.type}
                          </span>
                        </td>
                        <td className="p-2.5 font-mono font-bold text-teal-800">{m.documentNo}</td>
                        <td className="p-2.5 font-bold text-slate-900">{m.productName}</td>
                        <td className="p-2.5 text-slate-600">{m.warehouseName}</td>
                        <td className={`p-2.5 text-right font-mono font-black ${isPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {isPositive ? `+${m.qty}` : m.qty} шт
                        </td>
                        <td className="p-2.5 text-slate-700">{m.userName}</td>
                        <td className="p-2.5 text-slate-500 text-[11px]">{m.reason}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 14. VIEW: ИМПОРТ ОСТАТКОВ (IMPORT STOCKS) */}
      {currentTab === 'import-stocks' && (
        <div className="flex-1 p-3 space-y-3">
          <div className="bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Массовый импорт и синхронизация остатков (1C / Excel / CSV)</h2>
              <p className="text-[11px] text-slate-500">Вставьте данные (SKU или Штрихкод + Количество) для мгновенного пересчета остатков</p>
            </div>
            <button
              onClick={handleApplyImport}
              className="bg-[#0d9488] hover:bg-teal-700 text-white px-4 py-1.5 rounded font-bold text-xs flex items-center gap-1 shadow-2xs"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Применить импортированные остатки</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white p-3 rounded border border-slate-200 space-y-2">
              <label className="block text-xs font-bold text-slate-800">
                Поле ввода данных (Формат: Артикул [TAB или Пробел] Количество):
              </label>
              <textarea
                value={importRawText}
                onChange={(e) => setImportRawText(e.target.value)}
                rows={10}
                className="w-full border border-slate-300 rounded p-2 text-xs font-mono bg-slate-50"
                placeholder="CC-1500 2500&#10;CC-0500 1800&#10;DENA-APL 1200"
              />
              <p className="text-[11px] text-slate-500">
                💡 Можно скопировать 2 столбца прямо из Excel и вставить сюда.
              </p>
            </div>

            <div className="bg-white p-3 rounded border border-slate-200 space-y-2">
              <div className="font-bold text-xs text-slate-800">Предварительный просмотр распознанных строк:</div>
              <div className="max-h-[220px] overflow-y-auto border border-slate-200 rounded">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold">
                    <tr>
                      <th className="p-2">Артикул / Код</th>
                      <th className="p-2 text-right">Новый остаток</th>
                      <th className="p-2">Статус товара</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {importRawText.split('\n').filter(Boolean).map((line, i) => {
                      const parts = line.trim().split(/[\t,; ]+/);
                      const code = parts[0] || '';
                      const qty = parts[1] || '0';
                      const found = products.some((p) => p.sku.toLowerCase() === code.toLowerCase() || p.barcode === code);
                      return (
                        <tr key={i} className="hover:bg-slate-50 font-mono">
                          <td className="p-2 font-bold text-slate-900">{code}</td>
                          <td className="p-2 text-right font-bold text-teal-800">{qty} шт</td>
                          <td className="p-2 font-sans">
                            {found ? (
                              <span className="text-emerald-700 font-bold text-[10px]">✓ Найден в каталоге</span>
                            ) : (
                              <span className="text-slate-400 text-[10px]">Не найден</span>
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
        </div>
      )}

      {/* 15. MODAL: INCOMING */}
      {isIncomingModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Оприходование поступления товаров</span>
              <button onClick={() => setIsIncomingModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Склад приемки:</label>
                <div className="p-1.5 bg-slate-100 rounded text-xs font-bold text-slate-800">{currentWarehouse.name}</div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Товар:</label>
                <select
                  value={incomingProductId}
                  onChange={(e) => setIncomingProductId(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Количество (шт):</label>
                  <input
                    type="number"
                    min="1"
                    value={incomingQty}
                    onChange={(e) => setIncomingQty(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Номер партии (Lot):</label>
                  <input
                    type="text"
                    value={incomingBatch}
                    onChange={(e) => setIncomingBatch(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Номер накладной завода:</label>
                <input
                  type="text"
                  value={incomingDoc}
                  onChange={(e) => setIncomingDoc(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsIncomingModalOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600"
              >
                Отмена
              </button>
              <button
                onClick={handleCreateIncoming}
                className="bg-[#22c55e] hover:bg-emerald-600 text-white px-4 py-1.5 rounded font-bold"
              >
                Оприходовать
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 16. MODAL: TRANSFER */}
      {isTransferModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Межскладское перемещение</span>
              <button onClick={() => setIsTransferModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Склад источник:</label>
                <div className="p-1.5 bg-slate-100 rounded text-xs font-bold text-slate-800">{currentWarehouse.name}</div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Склад получатель:</label>
                <select
                  value={transferTargetWhId}
                  onChange={(e) => setTransferTargetWhId(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                >
                  {warehouses.filter((w) => w.id !== currentWarehouse.id).map((w) => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Товар:</label>
                <select
                  value={transferProductId}
                  onChange={(e) => setTransferProductId(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (Остаток: {p.stockQty} шт)</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Количество для перемещения (шт):</label>
                <input
                  type="number"
                  min="1"
                  value={transferQty}
                  onChange={(e) => setTransferQty(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsTransferModalOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600"
              >
                Отмена
              </button>
              <button
                onClick={handleCreateTransfer}
                className="bg-[#0d9488] text-white px-4 py-1.5 rounded font-bold"
              >
                Оформить перемещение
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 17. MODAL: WRITE-OFF */}
      {isWriteOffModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Создание акта списания со склада</span>
              <button onClick={() => setIsWriteOffModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Склад списания:</label>
                <div className="p-1.5 bg-slate-100 rounded text-xs font-bold text-slate-800">{currentWarehouse.name}</div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Товар для списания:</label>
                <select
                  value={writeOffProductId}
                  onChange={(e) => setWriteOffProductId(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (Остаток: {p.stockQty} шт)</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Количество к списанию (шт):</label>
                <input
                  type="number"
                  min="1"
                  value={writeOffQty}
                  onChange={(e) => setWriteOffQty(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold text-rose-700"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Причина списания:</label>
                <select
                  value={writeOffReason}
                  onChange={(e) => setWriteOffReason(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                >
                  <option value="Бой тары при транспортировке">Бой тары при транспортировке</option>
                  <option value="Истек срок годности (Утилизация)">Истек срок годности (Утилизация)</option>
                  <option value="Заводской дефект укупорки / Течь">Заводской дефект укупорки / Течь</option>
                  <option value="Деформация упаковки / Потеря товарного вида">Деформация упаковки / Потеря товарного вида</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Комиссия / Ответственный:</label>
                <input
                  type="text"
                  value={writeOffAuthor}
                  onChange={(e) => setWriteOffAuthor(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsWriteOffModalOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600"
              >
                Отмена
              </button>
              <button
                onClick={handleCreateWriteOff}
                className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-1.5 rounded font-bold"
              >
                Списать товар
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 18. MODAL: INVENTORY ADJUSTMENT */}
      {isAdjustmentModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Сличительная ведомость инвентаризации</span>
              <button onClick={() => setIsAdjustmentModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Склад инвентаризации:</label>
                <div className="p-1.5 bg-slate-100 rounded text-xs font-bold text-slate-800">{currentWarehouse.name}</div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Товар:</label>
                <select
                  value={adjProductId}
                  onChange={(e) => {
                    setAdjProductId(e.target.value);
                    const p = products.find((x) => x.id === e.target.value);
                    if (p) setAdjActualQty(p.stockQty);
                  }}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (Учет: {p.stockQty} шт)</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Учетный остаток:</label>
                  <div className="p-1.5 bg-slate-100 rounded text-xs font-mono font-bold text-slate-700">
                    {products.find((p) => p.id === adjProductId)?.stockQty || 0} шт
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Фактический подсчет:</label>
                  <input
                    type="number"
                    min="0"
                    value={adjActualQty}
                    onChange={(e) => setAdjActualQty(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Номер ведомости:</label>
                <input
                  type="text"
                  value={adjDocNo}
                  onChange={(e) => setAdjDocNo(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsAdjustmentModalOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600"
              >
                Отмена
              </button>
              <button
                onClick={handleCreateAdjustment}
                className="bg-[#0d9488] text-white px-4 py-1.5 rounded font-bold"
              >
                Провести инвентаризацию
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 19. MODAL: SUPPLIER RETURN */}
      {isSupplierReturnModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Оформление возврата поставщику</span>
              <button onClick={() => setIsSupplierReturnModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Поставщик / Завод:</label>
                <input
                  type="text"
                  value={retSupplier}
                  onChange={(e) => setRetSupplier(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Товар:</label>
                <select
                  value={retProductId}
                  onChange={(e) => setRetProductId(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (Остаток: {p.stockQty} шт)</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Кол-во возврата (шт):</label>
                  <input
                    type="number"
                    min="1"
                    value={retQty}
                    onChange={(e) => setRetQty(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold text-amber-700"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Номер партии (Lot):</label>
                  <input
                    type="text"
                    value={retBatchNo}
                    onChange={(e) => setRetBatchNo(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Причина возврата:</label>
                <input
                  type="text"
                  value={retReason}
                  onChange={(e) => setRetReason(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsSupplierReturnModalOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600"
              >
                Отмена
              </button>
              <button
                onClick={handleCreateSupplierReturn}
                className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-1.5 rounded font-bold"
              >
                Подтвердить возврат
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 20. MODAL: ADD WAREHOUSE */}
      {isAddWarehouseModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-md w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Добавление нового склада или борта Van-selling</span>
              <button onClick={() => setIsAddWarehouseModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Код склада:</label>
                  <input
                    type="text"
                    value={newWhCode}
                    onChange={(e) => setNewWhCode(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Тип:</label>
                  <select
                    value={newWhType}
                    onChange={(e) => setNewWhType(e.target.value as any)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs"
                  >
                    <option value="Основной">Основной склад</option>
                    <option value="Филиал">Региональный филиал</option>
                    <option value="Транзитный">Транзитный хаб</option>
                    <option value="Борт Van-selling">Борт Van-selling</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Наименование склада:</label>
                <input
                  type="text"
                  value={newWhName}
                  onChange={(e) => setNewWhName(e.target.value)}
                  placeholder="Например: Самаркандский хаб №1"
                  className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Город:</label>
                  <input
                    type="text"
                    value={newWhCity}
                    onChange={(e) => setNewWhCity(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Телефон:</label>
                  <input
                    type="text"
                    value={newWhPhone}
                    onChange={(e) => setNewWhPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Адрес:</label>
                <input
                  type="text"
                  value={newWhAddress}
                  onChange={(e) => setNewWhAddress(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Заведующий складом:</label>
                <input
                  type="text"
                  value={newWhManager}
                  onChange={(e) => setNewWhManager(e.target.value)}
                  className="w-full border border-slate-300 rounded p-1.5 text-xs"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsAddWarehouseModalOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600"
              >
                Отмена
              </button>
              <button
                onClick={handleCreateWarehouse}
                className="bg-[#0d9488] text-white px-4 py-1.5 rounded font-bold"
              >
                Сохранить склад
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 21. MODAL: AUTO-ORDER FACTORY */}
      {isAutoOrderModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-lg p-4 max-w-lg w-full border border-slate-300 shadow-2xl space-y-3 animate-in fade-in">
            <div className="font-bold text-sm text-slate-900 border-b pb-2 flex justify-between items-center">
              <span>Сводный авто-заказ заводу-производителю</span>
              <button onClick={() => setIsAutoOrderModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-slate-600">
                Система автоматически рассчитала дефицитные позиции на основе темпа продаж:
              </p>
              <div className="max-h-[200px] overflow-y-auto border border-slate-200 rounded p-2 space-y-1 bg-slate-50">
                {products.map((p) => {
                  const dailyVelocity = Math.max(15, Math.round(p.stockQty / 12));
                  const safetyStock = dailyVelocity * 7;
                  const recommendedOrder = Math.max(0, safetyStock * 2 - p.stockQty);
                  if (recommendedOrder <= 0) return null;
                  return (
                    <div key={p.id} className="flex justify-between items-center text-xs py-1 border-b border-slate-200 last:border-0">
                      <div>
                        <div className="font-bold text-slate-900">{p.name}</div>
                        <div className="text-[10px] text-slate-500">Текущий остаток: {p.stockQty} шт</div>
                      </div>
                      <div className="text-right">
                        <span className="font-black text-teal-800 font-mono">+{recommendedOrder} шт</span>
                        <div className="text-[10px] text-slate-500 font-mono">
                          {((recommendedOrder * p.purchasePrice) || 0).toLocaleString()} UZS
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-200">
              <button
                onClick={() => setIsAutoOrderModalOpen(false)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-600"
              >
                Отмена
              </button>
              <button
                onClick={() => {
                  setIsAutoOrderModalOpen(false);
                  showToast('Заказ отправлен заводу', 'Сводная спецификация отправлена на производство по EDI', 'success');
                }}
                className="bg-[#0d9488] text-white px-4 py-1.5 rounded font-bold"
              >
                Отправить спецификацию на завод
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
