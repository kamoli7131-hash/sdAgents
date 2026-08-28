import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { PurchaseDoc, PurchaseDocItem, Product } from '../types';
import {
  FileText,
  Calendar,
  Search,
  Plus,
  ArrowLeft,
  ChevronDown,
  ArrowUpDown,
  FileSpreadsheet,
  Columns,
  Settings,
  Send,
  Save,
  Trash2,
  Check,
  RotateCcw,
  Printer,
  X,
  Package,
  Barcode,
  Truck,
  CheckCircle2,
  Layers,
  Clock
} from 'lucide-react';

export const PurchaseWarehouseView: React.FC = () => {
  const { products, warehouses, exportToCsv, showToast, addStockMovement, updateProductStock } = useApp();

  // Mode: 'list' (Список поступлений) or 'create' (Новый приход)
  const [viewMode, setViewMode] = useState<'list' | 'create'>('list');

  // Selected Doc for View / Inspection Modal
  const [selectedDoc, setSelectedDoc] = useState<PurchaseDoc | null>(null);
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false);

  // Filters State for List View
  const [filterWarehouse, setFilterWarehouse] = useState('all');
  const [filterSupplier, setFilterSupplier] = useState('all');
  const [dateFieldType, setDateFieldType] = useState('Дата поступления');
  const [dateRangeLabel, setDateRangeLabel] = useState('авг 1 - авг 17');
  const [searchQuery, setSearchQuery] = useState('');
  const [pageSize, setPageSize] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);

  // 20 realistic records exactly matching the user's screenshot with rich item data
  const [purchasesList, setPurchasesList] = useState<PurchaseDoc[]>([
    {
      id: 'd0_546',
      code: 'd0_546',
      receiveDate: '17.08.2026, 09:43',
      createDate: '17.08.2026, 09:46',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      priceTypeBuy: 'Келиш Нарх',
      priceTypeSell: 'Базовая (Розница)',
      blocks: 97,
      pieces: 1446,
      volume: 45046,
      sum: 1446.00,
      comment: 'Поставка по накладной СП-8849/26',
      status: 'Проведено',
      items: [
        {
          productId: 'p_1',
          productName: 'Семечка Бабочка 100g (Классика)',
          category: 'Семечка',
          barcode: '4780012340011',
          batchNumber: 'LOT-546-A',
          price: 1000,
          qty: 600,
          blocks: 40,
          volume: 18000,
          sum: 600.00
        },
        {
          productId: 'p_2',
          productName: 'TikToke Хрустящие снеки Сыр 50g',
          category: 'TikToke',
          barcode: '4780012340022',
          batchNumber: 'LOT-546-B',
          price: 1000,
          qty: 446,
          blocks: 30,
          volume: 14046,
          sum: 446.00
        },
        {
          productId: 'p_3',
          productName: 'Сок Dena 1.0L Мультифрукт',
          category: 'Ichimlik Suv',
          barcode: '4780012340033',
          batchNumber: 'LOT-546-C',
          price: 1000,
          qty: 400,
          blocks: 27,
          volume: 13000,
          sum: 400.00
        }
      ]
    },
    {
      id: 'd0_545',
      code: 'd0_545',
      receiveDate: '17.08.2026, 09:40',
      createDate: '17.08.2026, 09:40',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 100,
      pieces: 100,
      volume: 100,
      sum: 100.00,
      comment: 'Допоставка рекламных материалов',
      status: 'Проведено',
      items: [
        {
          productId: 'p_4',
          productName: 'Сырная Соломка Премиум 70g',
          category: 'Сырная Соломка',
          barcode: '4780012340044',
          batchNumber: 'LOT-545-A',
          price: 1000,
          qty: 100,
          blocks: 100,
          volume: 100,
          sum: 100.00
        }
      ]
    },
    {
      id: 'd0_544',
      code: 'd0_544',
      receiveDate: '17.08.2026, 08:58',
      createDate: '17.08.2026, 09:00',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 190,
      pieces: 460,
      volume: 780,
      sum: 460.00,
      comment: 'Утренняя партия кондитерских изделий',
      status: 'Проведено',
      items: [
        {
          productId: 'p_5',
          productName: 'Вафли Шоколадные сливочные 250g',
          category: 'Вафли',
          barcode: '4780012340055',
          batchNumber: 'LOT-544-A',
          price: 1000,
          qty: 260,
          blocks: 110,
          volume: 450,
          sum: 260.00
        },
        {
          productId: 'p_6',
          productName: 'Сладуница Конфеты Ассорти (РОССИЯ)',
          category: 'Сладуница (РОССИЯ)',
          barcode: '4780012340066',
          batchNumber: 'LOT-544-B',
          price: 1000,
          qty: 200,
          blocks: 80,
          volume: 330,
          sum: 200.00
        }
      ]
    },
    {
      id: 'd0_543',
      code: 'd0_543',
      receiveDate: '15.08.2026, 16:25',
      createDate: '15.08.2026, 16:25',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 3,
      pieces: 3,
      volume: 6.5,
      sum: 3.00,
      comment: 'Образцы новинок',
      status: 'Проведено',
      items: [
        {
          productId: 'p_7',
          productName: 'M&M (Янгилик) Драже 45g',
          category: 'M&M (Янгилик)',
          barcode: '4780012340077',
          batchNumber: 'LOT-543-A',
          price: 1000,
          qty: 3,
          blocks: 3,
          volume: 6.5,
          sum: 3.00
        }
      ]
    },
    {
      id: 'd0_542',
      code: 'd0_542',
      receiveDate: '15.08.2026, 14:37',
      createDate: '15.08.2026, 14:38',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 2000,
      pieces: 2000,
      volume: 2000,
      sum: 2000.00,
      comment: 'Основная поставка воды и напитков',
      status: 'Проведено',
      items: [
        {
          productId: 'p_8',
          productName: 'Ichimlik Suv 1.5L Минеральная без газа',
          category: 'Ichimlik Suv',
          barcode: '4780012340088',
          batchNumber: 'LOT-542-A',
          price: 1000,
          qty: 2000,
          blocks: 2000,
          volume: 2000,
          sum: 2000.00
        }
      ]
    },
    {
      id: 'd0_541',
      code: 'd0_541',
      receiveDate: '15.08.2026, 12:04',
      createDate: '15.08.2026, 12:04',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 200,
      pieces: 200,
      volume: 200,
      sum: 100.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_540',
      code: 'd0_540',
      receiveDate: '15.08.2026, 10:33',
      createDate: '15.08.2026, 10:34',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 150,
      pieces: 150,
      volume: 150,
      sum: 150.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_539',
      code: 'd0_539',
      receiveDate: '14.08.2026, 10:33',
      createDate: '15.08.2026, 10:33',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 59,
      pieces: 59,
      volume: 59,
      sum: 59.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_538',
      code: 'd0_538',
      receiveDate: '14.08.2026, 11:15',
      createDate: '14.08.2026, 11:16',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 39,
      pieces: 663,
      volume: 22763,
      sum: 663.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_537',
      code: 'd0_537',
      receiveDate: '14.08.2026, 11:14',
      createDate: '14.08.2026, 11:14',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 500,
      pieces: 500,
      volume: 500,
      sum: 500.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_536',
      code: 'd0_536',
      receiveDate: '14.08.2026, 10:06',
      createDate: '14.08.2026, 10:06',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 200,
      pieces: 200,
      volume: 200,
      sum: 200.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_535',
      code: 'd0_535',
      receiveDate: '14.08.2026, 09:33',
      createDate: '14.08.2026, 09:34',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 130,
      pieces: 130,
      volume: 30.2,
      sum: 130.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_534',
      code: 'd0_534',
      receiveDate: '14.08.2026, 06:38',
      createDate: '14.08.2026, 06:40',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 44,
      pieces: 1800,
      volume: 1800,
      sum: 1800.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_533',
      code: 'd0_533',
      receiveDate: '13.08.2026, 11:18',
      createDate: '13.08.2026, 11:19',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 85,
      pieces: 85,
      volume: 85,
      sum: 85.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_532',
      code: 'd0_532',
      receiveDate: '12.08.2026, 14:10',
      createDate: '12.08.2026, 14:12',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 231.8,
      pieces: 1294,
      volume: 160924,
      sum: 1294.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_531',
      code: 'd0_531',
      receiveDate: '12.08.2026, 11:30',
      createDate: '12.08.2026, 11:30',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 900,
      pieces: 900,
      volume: 900,
      sum: 900.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_530',
      code: 'd0_530',
      receiveDate: '12.08.2026, 10:35',
      createDate: '12.08.2026, 10:36',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 66.75,
      pieces: 653,
      volume: 140.45,
      sum: 653.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_529',
      code: 'd0_529',
      receiveDate: '12.08.2026, 09:03',
      createDate: '12.08.2026, 09:04',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 70,
      pieces: 1800,
      volume: 35600,
      sum: 1800.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_528',
      code: 'd0_528',
      receiveDate: '11.08.2026, 13:36',
      createDate: '11.08.2026, 13:36',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 30,
      pieces: 1100,
      volume: 42500,
      sum: 1100.00,
      comment: '',
      status: 'Проведено'
    },
    {
      id: 'd0_527',
      code: 'd0_527',
      receiveDate: '11.08.2026, 11:44',
      createDate: '11.08.2026, 11:45',
      supplier: 'Основной поставщик',
      warehouse: 'Основной склад',
      blocks: 2000,
      pieces: 2000,
      volume: 502500,
      sum: 2000.00,
      comment: '',
      status: 'Проведено'
    }
  ]);

  // Form State for "Новый приход" (/warehouse/view/createPurchase)
  const [formReceiveDate, setFormReceiveDate] = useState('17.08.2026 16:09:32');
  const [formSupplier, setFormSupplier] = useState('Основной поставщик');
  const [formWarehouse, setFormWarehouse] = useState('Основной склад');
  const [formPriceTypeBuy, setFormPriceTypeBuy] = useState('Келиш Нарх');
  const [formPriceTypeSell, setFormPriceTypeSell] = useState('Тип цены (продажа)');
  const [formComment, setFormComment] = useState('');
  const [formRows, setFormRows] = useState<
    Array<{
      id: string;
      productId: string;
      productName: string;
      category: string;
      price: number;
      qty: number;
      sum: number;
    }>
  >([
    {
      id: 'row_1',
      productId: '',
      productName: '',
      category: '',
      price: 0,
      qty: 0,
      sum: 0
    }
  ]);

  // Form Computed Totals
  const formTotalQty = useMemo(() => formRows.reduce((acc, r) => acc + (Number(r.qty) || 0), 0), [formRows]);
  const formTotalSum = useMemo(() => formRows.reduce((acc, r) => acc + (Number(r.sum) || 0), 0), [formRows]);
  const formTotalVolume = useMemo(() => formRows.reduce((acc, r) => acc + ((Number(r.qty) || 0) * 1.5), 0), [formRows]);

  // Group by category for top-right mini table in "Новый приход"
  const categoryBreakdown = useMemo(() => {
    const cats: Record<string, { qty: number; volume: number; sum: number }> = {};
    formRows.forEach((r) => {
      if (!r.category || !r.qty) return;
      if (!cats[r.category]) {
        cats[r.category] = { qty: 0, volume: 0, sum: 0 };
      }
      cats[r.category].qty += Number(r.qty) || 0;
      cats[r.category].volume += (Number(r.qty) || 0) * 1.5;
      cats[r.category].sum += Number(r.sum) || 0;
    });
    return Object.entries(cats);
  }, [formRows]);

  // Handle row changes in "Новый приход"
  const handleProductSelect = (index: number, prodId: string) => {
    const prod = products.find((p) => p.id === prodId);
    if (!prod) return;

    setFormRows((prev) => {
      const updated = [...prev];
      const defaultPrice = prod.purchasePrice || 1000;
      const currentQty = updated[index].qty || 1;
      updated[index] = {
        ...updated[index],
        productId: prod.id,
        productName: prod.name,
        category: prod.category || 'Общая',
        price: defaultPrice,
        qty: currentQty,
        sum: defaultPrice * currentQty
      };
      return updated;
    });
  };

  const handleQtyChange = (index: number, newQty: number) => {
    setFormRows((prev) => {
      const updated = [...prev];
      const row = updated[index];
      const validQty = Math.max(0, newQty);
      updated[index] = {
        ...row,
        qty: validQty,
        sum: validQty * (row.price || 0)
      };
      return updated;
    });
  };

  const handlePriceChange = (index: number, newPrice: number) => {
    setFormRows((prev) => {
      const updated = [...prev];
      const row = updated[index];
      const validPrice = Math.max(0, newPrice);
      updated[index] = {
        ...row,
        price: validPrice,
        sum: (row.qty || 0) * validPrice
      };
      return updated;
    });
  };

  const handleAddRow = () => {
    setFormRows((prev) => [
      ...prev,
      {
        id: 'row_' + Date.now(),
        productId: '',
        productName: '',
        category: '',
        price: 0,
        qty: 0,
        sum: 0
      }
    ]);
  };

  const handleAddProductFromCatalog = (prod: Product) => {
    setFormRows((prev) => {
      // If first row is empty, fill it, otherwise append
      if (prev.length === 1 && !prev[0].productId) {
        return [
          {
            id: 'row_' + Date.now(),
            productId: prod.id,
            productName: prod.name,
            category: prod.category || 'Общая',
            price: prod.purchasePrice || 1000,
            qty: 100,
            sum: (prod.purchasePrice || 1000) * 100
          }
        ];
      }
      return [
        ...prev,
        {
          id: 'row_' + Date.now(),
          productId: prod.id,
          productName: prod.name,
          category: prod.category || 'Общая',
          price: prod.purchasePrice || 1000,
          qty: 100,
          sum: (prod.purchasePrice || 1000) * 100
        }
      ];
    });
    showToast('Товар добавлен', `"${prod.name}" добавлен в накладную`, 'success');
  };

  const handleRemoveRow = (index: number) => {
    if (formRows.length <= 1) {
      setFormRows([
        {
          id: 'row_' + Date.now(),
          productId: '',
          productName: '',
          category: '',
          price: 0,
          qty: 0,
          sum: 0
        }
      ]);
      return;
    }
    setFormRows((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit create purchase
  const handleSavePurchase = (actionType: 'save' | 'confirm' | 'save_and_new') => {
    const validRows = formRows.filter((r) => r.productId && r.qty > 0);
    if (validRows.length === 0) {
      showToast('Внимание', 'Пожалуйста, выберите хотя бы один товар и укажите количество', 'error');
      return;
    }

    const nextDocNum = 547 + purchasesList.length;
    const newDocId = `d0_${nextDocNum}`;

    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    // Itemized lines
    const itemsList: PurchaseDocItem[] = validRows.map((r, idx) => ({
      productId: r.productId,
      productName: r.productName,
      category: r.category,
      barcode: `47800${1000000 + idx}`,
      batchNumber: `LOT-${nextDocNum}-${idx + 1}`,
      price: r.price,
      qty: r.qty,
      blocks: Math.ceil(r.qty / 10),
      volume: r.qty * 1.5,
      sum: r.sum
    }));

    // Update warehouse stock for all items
    validRows.forEach((item) => {
      updateProductStock(item.productId, item.qty, formWarehouse);
      addStockMovement({
        productId: item.productId,
        productName: item.productName,
        sku: item.productId,
        warehouseId: 'wh_1',
        warehouseName: formWarehouse,
        type: 'Приход (Поставка)',
        qty: item.qty,
        batchNumber: `LOT-${nextDocNum}`,
        documentNo: newDocId,
        userName: 'Оператор склада',
        reason: formComment || 'Поступление от поставщика'
      });
    });

    const newPurchaseDoc: PurchaseDoc = {
      id: newDocId,
      code: newDocId,
      receiveDate: formattedDate,
      createDate: formattedDate,
      supplier: formSupplier,
      warehouse: formWarehouse,
      priceTypeBuy: formPriceTypeBuy,
      priceTypeSell: formPriceTypeSell,
      blocks: Math.ceil(formTotalQty / 10),
      pieces: formTotalQty,
      volume: formTotalVolume,
      sum: formTotalSum,
      comment: formComment,
      status: 'Проведено',
      items: itemsList
    };

    setPurchasesList((prev) => [newPurchaseDoc, ...prev]);

    showToast(
      actionType === 'confirm' ? 'Отправлено на подтверждение' : 'Приход сохранен',
      `Документ ${newDocId} успешно проведен на сумму ${formTotalSum.toLocaleString()} UZS`,
      'success'
    );

    if (actionType === 'save_and_new') {
      setFormRows([
        {
          id: 'row_' + Date.now(),
          productId: '',
          productName: '',
          category: '',
          price: 0,
          qty: 0,
          sum: 0
        }
      ]);
      setFormComment('');
    } else {
      setViewMode('list');
    }
  };

  // Filtered purchases list
  const filteredList = useMemo(() => {
    return purchasesList.filter((item) => {
      const matchSearch =
        searchQuery === '' ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.warehouse.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.comment && item.comment.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchWh = filterWarehouse === 'all' || item.warehouse === filterWarehouse;
      const matchSup = filterSupplier === 'all' || item.supplier === filterSupplier;
      return matchSearch && matchWh && matchSup;
    });
  }, [purchasesList, searchQuery, filterWarehouse, filterSupplier]);

  // Export to Excel
  const handleExportExcel = () => {
    const headers = [
      'ID документа',
      'Дата поступления',
      'Дата создания',
      'Поставщик',
      'Склад',
      'В блоках',
      'В штуках',
      'Объём',
      'Сумма (UZS)',
      'Комментарий'
    ];
    const rows = filteredList.map((doc) => [
      doc.code,
      doc.receiveDate,
      doc.createDate,
      `"${doc.supplier}"`,
      `"${doc.warehouse}"`,
      doc.blocks,
      doc.pieces,
      doc.volume,
      doc.sum,
      `"${doc.comment || ''}"`
    ]);
    exportToCsv('Список_поступлений_Склад', rows, headers);
    showToast('Excel', 'Список поступлений успешно экспортирован', 'success');
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedDocIds(filteredList.map((d) => d.id));
    } else {
      setSelectedDocIds([]);
    }
  };

  const toggleSelectDoc = (id: string) => {
    setSelectedDocIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // -------------------------------------------------------------
  // VIEW 2: НОВЫЙ ПРИХОД (/warehouse/view/createPurchase)
  // -------------------------------------------------------------
  if (viewMode === 'create') {
    return (
      <div className="flex-1 bg-[#f4f6f9] min-h-screen text-slate-800 text-xs font-sans select-none flex flex-col p-3 space-y-3">
        {/* Top bar with back button & mini summary table */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('list')}
              className="p-1 rounded hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              title="Назад к списку"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-base font-bold text-slate-900">Новый приход</h1>
          </div>

          {/* Top Right Mini Summary Table matching screenshot */}
          <div className="bg-white border border-slate-200 rounded shadow-2xs overflow-hidden w-full sm:w-auto">
            <table className="text-xs text-left border-collapse min-w-[340px]">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-1 px-3 border-r border-slate-200">Категория</th>
                  <th className="py-1 px-3 border-r border-slate-200 text-right">Кол-во</th>
                  <th className="py-1 px-3 border-r border-slate-200 text-right">Объём</th>
                  <th className="py-1 px-3 text-right">Сумма</th>
                </tr>
              </thead>
              <tbody>
                {categoryBreakdown.length > 0 ? (
                  categoryBreakdown.map(([cat, vals]) => (
                    <tr key={cat} className="text-slate-700 border-b border-slate-100">
                      <td className="py-1 px-3 border-r border-slate-200 truncate max-w-[140px]">{cat}</td>
                      <td className="py-1 px-3 border-r border-slate-200 text-right font-mono">{vals.qty}</td>
                      <td className="py-1 px-3 border-r border-slate-200 text-right font-mono">{vals.volume.toFixed(1)}</td>
                      <td className="py-1 px-3 text-right font-mono">{vals.sum.toLocaleString()}</td>
                    </tr>
                  ))
                ) : null}
                <tr className="font-bold text-slate-800 bg-slate-50/50">
                  <td className="py-1.5 px-3 border-r border-slate-200">Итого</td>
                  <td className="py-1.5 px-3 border-r border-slate-200 text-right font-mono">{formTotalQty}</td>
                  <td className="py-1.5 px-3 border-r border-slate-200 text-right font-mono">{formTotalVolume.toFixed(1)}</td>
                  <td className="py-1.5 px-3 text-right font-mono">{formTotalSum.toLocaleString()} UZS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Input Form Fields Card */}
        <div className="bg-white border border-slate-200 rounded shadow-2xs p-4 space-y-4">
          {/* Row 1: Дата поступления */}
          <div className="max-w-xs">
            <label className="block text-[11px] text-slate-500 font-medium mb-1">
              Дата поступления
            </label>
            <input
              type="text"
              value={formReceiveDate}
              onChange={(e) => setFormReceiveDate(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-teal-600 font-mono"
            />
          </div>

          {/* Row 2: Поставщик & Склад */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] text-slate-500 font-medium mb-1">
                Поставщик
              </label>
              <select
                value={formSupplier}
                onChange={(e) => setFormSupplier(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-teal-600"
              >
                <option value="Основной поставщик">Основной поставщик</option>
                <option value="ООО СП Самарканд">ООО СП Самарканд</option>
                <option value="ООО Coca-Cola Bottlers">ООО Coca-Cola Bottlers</option>
                <option value="ООО Sweet Life Trade">ООО Sweet Life Trade</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-slate-500 font-medium mb-1">
                Склад
              </label>
              <select
                value={formWarehouse}
                onChange={(e) => setFormWarehouse(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-teal-600"
              >
                <option value="Основной склад">Основной склад</option>
                {warehouses.map((w) => (
                  <option key={w.id} value={w.name}>{w.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 3: Тип цены (закуп) & Тип цены (продажа) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] text-slate-500 font-medium mb-1">
                Тип цены (закуп)
              </label>
              <select
                value={formPriceTypeBuy}
                onChange={(e) => setFormPriceTypeBuy(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-teal-600"
              >
                <option value="Келиш Нарх">Келиш Нарх</option>
                <option value="Оптовая цена закупки">Оптовая цена закупки</option>
                <option value="Заводская себестоимость">Заводская себестоимость</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-slate-500 font-medium mb-1">
                Тип цены (продажа)
              </label>
              <select
                value={formPriceTypeSell}
                onChange={(e) => setFormPriceTypeSell(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-800 outline-none focus:border-teal-600"
              >
                <option value="Тип цены (продажа)">Тип цены (продажа)</option>
                <option value="Базовая (Розница)">Базовая (Розница)</option>
                <option value="Оптовая VIP">Оптовая VIP</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Items Table Card */}
        <div className="bg-white border border-slate-200 rounded shadow-2xs p-4 space-y-3">
          {/* Action Row above Table */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <button
                type="button"
                onClick={() => setIsCatalogModalOpen(true)}
                className="border border-[#00828a] text-[#00828a] hover:bg-teal-50 font-bold px-3 py-1.5 rounded text-xs flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Добавить товары из списка</span>
              </button>

              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                <input
                  type="text"
                  placeholder="Поиск в таблице"
                  className="w-full pl-8 pr-2 py-1 bg-white border border-slate-300 rounded text-xs text-slate-800 outline-none focus:border-teal-600"
                />
              </div>
            </div>

            <div>
              <button
                type="button"
                className="border border-slate-300 hover:bg-slate-50 text-slate-700 px-3 py-1 rounded text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5 text-slate-500" />
                <span>Настройки</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-slate-200 rounded">
            <table className="w-full text-xs text-left border-collapse">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-2 px-3 w-12 border-r border-slate-200 text-center">#</th>
                  <th className="py-2 px-3 border-r border-slate-200">Товар</th>
                  <th className="py-2 px-3 w-36 border-r border-slate-200 text-right">Цена</th>
                  <th className="py-2 px-3 w-32 border-r border-slate-200 text-right">В штуках</th>
                  <th className="py-2 px-3 w-36 border-r border-slate-200 text-right">Сумма</th>
                  <th className="py-2 px-2 w-12 text-center"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {formRows.map((row, idx) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-2 px-3 border-r border-slate-200 text-center font-mono text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="py-1.5 px-2 border-r border-slate-200">
                      <select
                        value={row.productId}
                        onChange={(e) => handleProductSelect(idx, e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs text-slate-800 outline-none focus:border-teal-600"
                      >
                        <option value="">Введите название ▾</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} ({p.sku}) — {p.category}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-1.5 px-2 border-r border-slate-200 text-right">
                      <input
                        type="number"
                        value={row.price || ''}
                        onChange={(e) => handlePriceChange(idx, Number(e.target.value))}
                        placeholder="0"
                        className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs text-right font-mono outline-none focus:border-teal-600"
                      />
                    </td>
                    <td className="py-1.5 px-2 border-r border-slate-200 text-right">
                      <input
                        type="number"
                        value={row.qty || ''}
                        onChange={(e) => handleQtyChange(idx, Number(e.target.value))}
                        placeholder="0"
                        className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs text-right font-mono font-bold text-slate-900 outline-none focus:border-teal-600"
                      />
                    </td>
                    <td className="py-2 px-3 border-r border-slate-200 text-right font-mono font-bold text-slate-900">
                      {(row.sum || 0).toLocaleString()}
                    </td>
                    <td className="py-2 px-2 text-center">
                      <button
                        onClick={() => handleRemoveRow(idx)}
                        className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Удалить строку"
                      >
                        <Trash2 className="w-3.5 h-3.5 mx-auto" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50 font-bold text-slate-800 border-t border-slate-200">
                <tr>
                  <td colSpan={2} className="py-2 px-3 border-r border-slate-200">
                    Итого
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200"></td>
                  <td className="py-2 px-3 border-r border-slate-200 text-right font-mono">
                    {formTotalQty}
                  </td>
                  <td className="py-2 px-3 border-r border-slate-200 text-right font-mono">
                    {formTotalSum.toLocaleString()}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Comment textarea */}
          <div className="pt-2">
            <textarea
              value={formComment}
              onChange={(e) => setFormComment(e.target.value)}
              placeholder="Комментарий к приходу"
              rows={3}
              className="w-full max-w-sm bg-white border border-slate-300 rounded p-2 text-xs text-slate-800 outline-none focus:border-teal-600 placeholder:text-slate-400"
            />
          </div>

          {/* Action Buttons at Bottom Right */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
            <button
              onClick={() => handleSavePurchase('save_and_new')}
              className="text-[#00828a] hover:bg-teal-50 font-bold px-3 py-1.5 rounded text-xs flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Сохранить и создать новый</span>
            </button>

            <button
              onClick={() => handleSavePurchase('save')}
              className="border border-[#00828a] text-[#00828a] hover:bg-teal-50 font-bold px-3.5 py-1.5 rounded text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Сохранить</span>
            </button>

            <button
              onClick={() => handleSavePurchase('confirm')}
              className="bg-[#00828a] hover:bg-[#006f75] text-white font-bold px-4 py-1.5 rounded text-xs flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Отправить на подтверждение</span>
            </button>
          </div>
        </div>

        {/* Modal: Pick products from catalog */}
        {isCatalogModalOpen && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg border border-slate-200 shadow-xl max-w-2xl w-full max-h-[85vh] flex flex-col">
              <div className="p-3 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Package className="w-4 h-4 text-teal-600" />
                  <span>Каталог товаров (Выбор для оприходования)</span>
                </h3>
                <button
                  onClick={() => setIsCatalogModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 overflow-y-auto divide-y divide-slate-100 flex-1">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="py-2.5 px-2 flex items-center justify-between hover:bg-slate-50 rounded transition-colors"
                  >
                    <div>
                      <div className="font-bold text-slate-900 text-xs">{prod.name}</div>
                      <div className="text-[11px] text-slate-500 flex gap-2 mt-0.5">
                        <span>Артикул: {prod.sku}</span>
                        <span>•</span>
                        <span>Категория: {prod.category}</span>
                        <span>•</span>
                        <span>Остаток: {prod.stockQty} шт</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-teal-700 font-mono text-xs">
                        {(prod.purchasePrice || 1000).toLocaleString()} UZS
                      </span>
                      <button
                        onClick={() => {
                          handleAddProductFromCatalog(prod);
                          setIsCatalogModalOpen(false);
                        }}
                        className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-2.5 py-1 rounded text-xs"
                      >
                        Выбрать
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => setIsCatalogModalOpen(false)}
                  className="px-3 py-1 border border-slate-300 rounded text-xs text-slate-700 hover:bg-slate-100"
                >
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW 1: СПИСОК ПОСТУПЛЕНИЙ (/warehouse/view/listPurchase)
  // -------------------------------------------------------------
  return (
    <div className="flex-1 bg-[#f4f6f9] min-h-screen text-slate-800 text-xs font-sans select-none flex flex-col p-3 space-y-3">
      {/* Top Header & Right Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded border border-slate-200 shadow-2xs">
        <h1 className="text-base font-bold text-slate-900">Список поступлений</h1>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div>
            <select
              value={filterWarehouse}
              onChange={(e) => setFilterWarehouse(e.target.value)}
              className="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-700 outline-none"
            >
              <option value="all">Склад</option>
              <option value="Основной склад">Основной склад</option>
              {warehouses.map((w) => (
                <option key={w.id} value={w.name}>{w.name}</option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={filterSupplier}
              onChange={(e) => setFilterSupplier(e.target.value)}
              className="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-700 outline-none"
            >
              <option value="all">Отправитель</option>
              <option value="Основной поставщик">Основной поставщик</option>
              <option value="ООО СП Самарканд">ООО СП Самарканд</option>
            </select>
          </div>

          <div>
            <div className="relative">
              <button
                type="button"
                className="bg-white border border-slate-300 rounded px-2.5 py-1.5 text-slate-700 text-xs flex items-center justify-between gap-1"
              >
                <span>{dateFieldType}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>

          <div>
            <button
              onClick={() => showToast('Период', 'Период: 1 Августа - 17 Августа 2026', 'info')}
              className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-medium py-1.5 px-3 rounded flex items-center justify-center gap-1.5 text-xs shadow-2xs transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{dateRangeLabel}</span>
            </button>
          </div>

          <div>
            <button
              onClick={() => showToast('Загрузка', 'Данные списка поступлений обновлены', 'info')}
              className="bg-[#0275d8] hover:bg-[#025aa5] text-white font-bold py-1.5 px-4 rounded text-xs shadow-2xs transition-colors cursor-pointer"
            >
              Загрузить
            </button>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
        {/* Action Controls Bar */}
        <div className="p-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          {/* + Добавить Dropdown Button */}
          <div>
            <button
              onClick={() => setViewMode('create')}
              className="bg-[#00828a] hover:bg-[#006f75] text-white font-bold px-3 py-1.5 rounded text-xs flex items-center gap-1 shadow-2xs cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Добавить</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          {/* Right side controls */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
              <input
                type="text"
                placeholder="Поиск"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-2 py-1 bg-white border border-slate-300 rounded text-xs text-slate-800 outline-none w-48 focus:border-teal-600"
              />
            </div>

            <div>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="bg-white border border-slate-300 rounded px-2.5 py-1 text-xs text-slate-700 outline-none"
              >
                <option value={20}>Показать по 20</option>
                <option value={50}>Показать по 50</option>
                <option value={100}>Показать по 100</option>
              </select>
            </div>

            <button
              onClick={() => showToast('Колонки', 'Настройка видимости колонок', 'info')}
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 px-2 py-1 rounded text-xs flex items-center gap-1 cursor-pointer"
              title="Настроить столбцы"
            >
              <Columns className="w-3.5 h-3.5 text-slate-500" />
            </button>

            <button
              onClick={handleExportExcel}
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 px-2.5 py-1 rounded text-xs flex items-center gap-1 cursor-pointer font-medium"
            >
              <span>Excel</span>
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            </button>
          </div>
        </div>

        {/* Purchases Table matching exact screenshot columns */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse whitespace-nowrap">
            <thead className="bg-white text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3 w-8 border-r border-slate-100 text-center">
                  <input
                    type="checkbox"
                    onChange={handleSelectAll}
                    checked={selectedDocIds.length === filteredList.length && filteredList.length > 0}
                    className="rounded border-slate-300 text-teal-600 focus:ring-0 cursor-pointer"
                  />
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100">
                  <div className="flex items-center justify-between gap-2 cursor-pointer">
                    <span>ID документа</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100">
                  <div className="flex items-center justify-between gap-2 cursor-pointer">
                    <span>Дата поступления</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100">
                  <div className="flex items-center justify-between gap-2 cursor-pointer">
                    <span>Дата создания</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100">
                  <div className="flex items-center justify-between gap-2 cursor-pointer">
                    <span>Поставщик</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100">
                  <div className="flex items-center justify-between gap-2 cursor-pointer">
                    <span>Склад</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-right">
                  <div className="flex items-center justify-end gap-1.5 cursor-pointer">
                    <span>В блоках</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-right">
                  <div className="flex items-center justify-end gap-1.5 cursor-pointer">
                    <span>В штуках</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-right">
                  <div className="flex items-center justify-end gap-1.5 cursor-pointer">
                    <span>Объём</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-right">
                  <div className="flex items-center justify-end gap-1.5 cursor-pointer">
                    <span>Сумма</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3">
                  <div className="flex items-center justify-between gap-2 cursor-pointer">
                    <span>Комментарий</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11px]">
              {filteredList.slice(0, pageSize).map((doc) => {
                const isSelected = selectedDocIds.includes(doc.id);
                return (
                  <tr
                    key={doc.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isSelected ? 'bg-teal-50/40' : ''
                    }`}
                  >
                    <td className="py-2 px-3 border-r border-slate-100 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectDoc(doc.id)}
                        className="rounded border-slate-300 text-teal-600 focus:ring-0 cursor-pointer"
                      />
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 font-mono">
                      <button
                        onClick={() => setSelectedDoc(doc)}
                        className="text-[#00828a] hover:underline flex items-center gap-1.5 cursor-pointer font-medium"
                      >
                        <FileText className="w-3.5 h-3.5 text-slate-400" />
                        <span>{doc.code}</span>
                      </button>
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-slate-700">
                      <span
                        onClick={() => setSelectedDoc(doc)}
                        className="text-[#00828a] border-b border-dotted border-teal-600 cursor-pointer"
                      >
                        {doc.receiveDate}
                      </span>
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-slate-700">
                      <span
                        onClick={() => setSelectedDoc(doc)}
                        className="text-[#00828a] border-b border-dotted border-teal-600 cursor-pointer"
                      >
                        {doc.createDate}
                      </span>
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-slate-800">
                      {doc.supplier}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-slate-800">
                      {doc.warehouse}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-right font-mono text-slate-800">
                      {doc.blocks.toLocaleString()}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-right font-mono text-slate-800">
                      {doc.pieces.toLocaleString()}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-right font-mono text-slate-800">
                      {doc.volume.toLocaleString()}
                    </td>
                    <td className="py-2 px-3 border-r border-slate-100 text-right font-mono font-medium text-slate-800">
                      {doc.sum.toFixed(2)}
                    </td>
                    <td className="py-2 px-3 text-slate-500">
                      {doc.comment || ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="p-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div>Показаны записи 1 - {Math.min(pageSize, filteredList.length)} из {filteredList.length}</div>
          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-2 py-0.5 border border-slate-300 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50"
            >
              ‹
            </button>
            <button
              onClick={() => setCurrentPage(1)}
              className={`px-2.5 py-0.5 rounded font-bold ${
                currentPage === 1
                  ? 'bg-slate-200 text-slate-800'
                  : 'border border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              1
            </button>
            <button
              onClick={() => setCurrentPage(2)}
              className={`px-2.5 py-0.5 rounded font-bold ${
                currentPage === 2
                  ? 'bg-slate-200 text-slate-800'
                  : 'border border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              2
            </button>
            <button
              onClick={() => setCurrentPage(3)}
              className={`px-2.5 py-0.5 rounded font-bold ${
                currentPage === 3
                  ? 'bg-slate-200 text-slate-800'
                  : 'border border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              3
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(3, p + 1))}
              className="px-2 py-0.5 border border-slate-300 rounded text-slate-500 hover:bg-slate-50 disabled:opacity-50"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* DETAILED MODAL: Inspection of Purchase Document */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-teal-100 flex items-center justify-center text-teal-800 font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900">
                      Приходная накладная {selectedDoc.code}
                    </h2>
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">
                      {selectedDoc.status || 'Проведено'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex gap-2 mt-0.5">
                    <span>Поступление: {selectedDoc.receiveDate}</span>
                    <span>•</span>
                    <span>Создан: {selectedDoc.createDate}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedDoc(null)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-md hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Document Attributes */}
            <div className="p-4 bg-slate-50/50 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <div className="text-[10px] text-slate-500 font-medium">Поставщик</div>
                <div className="font-bold text-slate-900">{selectedDoc.supplier}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-medium">Склад приемки</div>
                <div className="font-bold text-slate-900">{selectedDoc.warehouse}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-medium">Всего единиц</div>
                <div className="font-bold text-slate-900 font-mono">
                  {selectedDoc.pieces.toLocaleString()} шт ({selectedDoc.blocks} бл)
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-medium">Итоговая сумма</div>
                <div className="font-black text-teal-700 font-mono">
                  {selectedDoc.sum.toLocaleString()} UZS
                </div>
              </div>
            </div>

            {/* Itemized lines */}
            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              <h3 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-teal-600" />
                <span>Товарные позиции в накладной</span>
              </h3>

              <div className="border border-slate-200 rounded overflow-hidden">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-3">#</th>
                      <th className="py-2 px-3">Товар</th>
                      <th className="py-2 px-3">Категория</th>
                      <th className="py-2 px-3">Партия</th>
                      <th className="py-2 px-3 text-right">Кол-во</th>
                      <th className="py-2 px-3 text-right">Цена закуп</th>
                      <th className="py-2 px-3 text-right">Сумма</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(selectedDoc.items && selectedDoc.items.length > 0
                      ? selectedDoc.items
                      : [
                          {
                            productId: 'p_1',
                            productName: 'Семечка Бабочка 100g',
                            category: 'Семечка',
                            batchNumber: 'LOT-546',
                            qty: selectedDoc.pieces,
                            price: selectedDoc.sum / (selectedDoc.pieces || 1),
                            sum: selectedDoc.sum
                          }
                        ]
                    ).map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/60">
                        <td className="py-2 px-3 font-mono text-slate-500">{idx + 1}</td>
                        <td className="py-2 px-3 font-bold text-slate-900">{item.productName}</td>
                        <td className="py-2 px-3 text-slate-600">{item.category}</td>
                        <td className="py-2 px-3 font-mono text-slate-500">{item.batchNumber || 'LOT-2026-08'}</td>
                        <td className="py-2 px-3 text-right font-mono font-bold text-slate-900">
                          {item.qty.toLocaleString()} шт
                        </td>
                        <td className="py-2 px-3 text-right font-mono text-slate-700">
                          {(item.price || 0).toLocaleString()} UZS
                        </td>
                        <td className="py-2 px-3 text-right font-mono font-black text-teal-800">
                          {(item.sum || 0).toLocaleString()} UZS
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {selectedDoc.comment && (
                <div className="bg-slate-50 p-2.5 rounded border border-slate-200 text-xs text-slate-600">
                  <span className="font-bold text-slate-700">Примечание: </span>
                  {selectedDoc.comment}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <button
                onClick={() => {
                  showToast('Печать', `Приходный ордер ${selectedDoc.code} отправлен на печать`, 'success');
                }}
                className="border border-slate-300 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Печать (М-4)</span>
              </button>

              <button
                onClick={() => setSelectedDoc(null)}
                className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-1.5 rounded text-xs cursor-pointer"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
