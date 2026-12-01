import { useState } from "react";
import type { ItemData, ItemInput, CsvData } from "../types";
import { STOCK_CONTROL, ITEM_SLOW_DAN_DEADMOVING, ITEM_PRICE } from "../data/ItemReferensi";

// tambah property CsvData -> InputItem
const buildInput = (row: CsvData): ItemInput => ({
  ...row,
  price: ITEM_PRICE.find((item) => item.sku === row.sku)?.price ?? 0,
  stockControl: STOCK_CONTROL.includes(row.sku),
  itemMovement: ITEM_SLOW_DAN_DEADMOVING.includes(row.sku),
});

const useItems = () => {
  const [dataItem, setDataItem] = useState<ItemData[]>([]);

  // Untuk bulk Upload CSV, Reset all data tempel yang baru
  const handleImportCsv = (rows: CsvData[]) => {
    setDataItem(
      rows.map((row, index) => ({
        ...buildInput(row),
        id: index + 1,
      })),
    );
  };

  // Fungsi Reset Manual
  const resetItems = () => setDataItem([]);

  return {
    dataItem,
    handleImportCsv,
    resetItems,
  };
};

export default useItems;
