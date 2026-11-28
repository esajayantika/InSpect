import "../Styles/HomePage.css";
import useItems from "../hooks/useItems";
import ItemForm from "../components/ItemForm";
// import ItemList from "../components/ItemList";
import GenerateReport from "../components/GenerateReport";
import UploadFile from "../components/UploadFile";
import useReports from "../hooks/useReports";

const HomePage = () => {
  const { handleAdd, dataItem, handleImportCsv } = useItems();
  const { handleGenerateReport, reports } = useReports(dataItem);

  return (
    <div className="container">
      <h1>InSpect</h1>
      <h3>Inventory Validation Layer for Stock Count Activity</h3>
      <ItemForm onAdd={handleAdd} />
      <UploadFile onadd={handleImportCsv} />
      <GenerateReport onGenerate={handleGenerateReport} reports={reports} />
    </div>
  );
};

export default HomePage;
