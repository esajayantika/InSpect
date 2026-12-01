import type { Report } from "../types";

type GenerateReportProps = {
  reports: Report[] | null;
};

const Dashboard = ({ reports }: GenerateReportProps) => {
  // perhitungan masing masing flag reason
  const Summary = reports?.reduce(
    (acc, report) => {
      if (report.reasons.includes("Item not scanned!")) {
        acc.NotScanned += 1;
      }
      if (report.reasons.includes("High Value Variance!")) {
        acc.HighValue += 1;
      }
      if (report.reasons.includes("Abnormal Variance!")) {
        acc.AbnormalValue += 1;
      }
      if (report.reasons.includes("Item Stock Control!")) {
        acc.StockControl += 1;
      }
      if (report.reasons.includes("Item Slow & Dead Moving!")) {
        acc.SlowMoving += 1;
      }
      return acc;
    },
    { NotScanned: 0, HighValue: 0, AbnormalValue: 0, StockControl: 0, SlowMoving: 0 },
  );

  return (
    <div>
      <h4>Dashboard</h4>
      <h5>Item Not Scan: {Summary?.NotScanned}</h5>
      <h5>High Value Variance: {Summary?.HighValue}</h5>
      <h5>Abnormal Variance: {Summary?.AbnormalValue}</h5>
      <h5>Stock Control Variance: {Summary?.StockControl}</h5>
      <h5>Item Slow & Dead Moving: {Summary?.SlowMoving}</h5>
    </div>
  );
};

export default Dashboard;
