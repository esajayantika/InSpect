import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import "./UploadFile.css";
import Papa from "papaparse";
import type { CsvData } from "../types";

type DataInputProps = {
  onadd: (items: CsvData[]) => void;
  onReset: () => void;
};

const UploadFile = ({ onadd, onReset }: DataInputProps) => {
  const [parsedData, setParsedData] = useState<CsvData[] | null>(null);
  const [fileName, setFileName] = useState("");

  // fungsi reset inputan sebelum masukin data baru
  const handleReset = () => {
    (setParsedData(null), setFileName(""), onReset());
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      // hanya ambil file pertama / mencegah upload multiple file
      const file = acceptedFiles[0];
      if (!file) return;

      setFileName(file.name);
      // reset data jika sebelumnya ada upload
      setParsedData(null);

      // olah file yang diupload dengan papaparse
      Papa.parse<string[]>(file, {
        // tentukan sendiri key, membuat head sendiri
        header: false,
        // lewati baris kosong
        skipEmptyLines: true,

        complete: (results) => {
          // simpan data hasil parsing
          const inputObjects: CsvData[] = results.data.map((row) => ({
            sku: String(row[0] ?? "").trim(),
            name: String(row[1] ?? "").trim(),
            soh: Number(row[2]),
            actualCount: Number(row[3]),
          }));
          console.log("Hasil parsing: ", inputObjects);
          setParsedData(inputObjects);
          onadd(inputObjects);
        },
        error: (error) => {
          console.error("Gagal parsing CSV: ", error);
        },
      });
    },
    [onadd],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] },
    multiple: false,
    maxFiles: 1,
  });

  return (
    <>
      <div {...getRootProps({ className: `dropzone ${isDragActive ? "dropzone-active" : ""}` })}>
        <input {...getInputProps()} />
        {isDragActive ? <p>Lepaskan file CSV disini...</p> : <p>Drag & drop file CSV, atau klik untuk memilih...</p>}
      </div>

      <button type="button" style={{ width: "200px", height: "50px", border: "1px solid #f1f1f1", borderRadius: "10px", backgroundColor: "rgb(74, 101, 253)", cursor: "pointer" }} onClick={handleReset}>
        Reset data
      </button>

      {fileName && <p>File dipilih: {fileName}</p>}

      {/* Preview data yang berhasil di parsing */}
      {parsedData && (
        <div style={{ marginTop: "20px" }}>
          <h5>Pratinjau Data: </h5>
          <pre style={{ background: "#f5f5f5", padding: "10px", maxHeight: "200px", overflow: "auto" }}>{JSON.stringify(parsedData, null, 2)}</pre>
        </div>
      )}
    </>
  );
};

export default UploadFile;
