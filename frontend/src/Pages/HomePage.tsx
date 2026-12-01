import "../Styles/HomePage.css";
import useItems from "../hooks/useItems";
// import ItemList from "../components/ItemList";
import GenerateReport from "../components/GenerateReport";
import UploadFile from "../components/UploadFile";
import useReports from "../hooks/useReports";
import Dashboard from "../components/Dashboard";

const HomePage = () => {
  const { dataItem, handleImportCsv, resetItems } = useItems();
  const { handleGenerateReport, reports } = useReports(dataItem);

  return (
    <div className="container">
      <h1>InSpect</h1>
      <h3>Inventory Validation Layer for Stock Count Activity</h3>
      <Dashboard reports={reports} />
      <UploadFile onadd={handleImportCsv} onReset={resetItems} />
      <GenerateReport onGenerate={handleGenerateReport} reports={reports} />
    </div>
  );
};

export default HomePage;
