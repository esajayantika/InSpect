import { useState, useEffect } from "react";
import type { ItemData, Report } from "../types";
import { analizeVariance } from "../utils/analyzeVariance";

const useReports = (dataitem: ItemData[]) => {
  const [reports, setReports] = useState<Report[] | null>(null);
  // Jangkar saat dataitem berubah/direset maka report juga direset ke kosong dulu
  useEffect(() => {
    setReports(null);
  }, [dataitem]);

  const handleGenerateReport = () => {
    // cek satu2 objek aray data item menggunakan analizevariance
    const checkItems = dataitem.map((item) => {
      return analizeVariance(item);
    });

    // masukin ke dalam aray report
    setReports(checkItems);
  };

  return {
    reports,
    handleGenerateReport,
  };
};

export default useReports;
