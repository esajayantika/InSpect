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
// inisiasi id untuk dimasukkan ke format itemdata (report)
const newId = (items: ItemData[]) => (items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1);

const useItems = () => {
  const [dataItem, setDataItem] = useState<ItemData[]>([]);

  // Fungsi Tambah data dengan State, untuk itemform(1 item)
  const handleAdd = (newItem: ItemInput) => {
    setDataItem((prev) => [...prev, { ...newItem, id: newId(prev) }]);
  };

  // Untuk bulk Upload CSV
  const handleImportCsv = (rows: CsvData[]) => {
    setDataItem((prev) => {
      const dataId = newId(prev);
      const buildData = rows.map((row, index) => ({
        ...buildInput(row),
        id: dataId + index,
      }));
      return [...prev, ...buildData];
    });
  };

  return {
    dataItem,
    handleAdd,
    handleImportCsv,
  };
};

export default useItems;
