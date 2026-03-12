"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Dashboard() {

  const [files, setFiles] = useState([]);
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await api.get("/files", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setFiles(res.data.files || []);

    } catch (err) {

      console.log("Error loading files", err);

    }

  };

  const uploadFile = async () => {

    if (!file) {
      alert("Please select a file first");
      return;
    }

    try {

      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("file", file);

      await api.post("/files/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });

      alert("File uploaded successfully");

      setFile(null);

      fetchFiles();

    } catch (err) {

      console.log("Upload failed", err);

    }

  };

  const downloadFile = async (fileId) => {

    try {

      const token = localStorage.getItem("token");

      const res = await api.get(`/files/${fileId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      window.open(res.data.url, "_blank");

    } catch (err) {

      console.log("Download error", err);

    }

  };

  const deleteFile = async (fileId) => {

    try {

      const token = localStorage.getItem("token");

      await api.delete(`/files/${fileId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      fetchFiles();

    } catch (err) {

      console.log("Delete error", err);

    }

  };

  return (

    <div className="p-10 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="flex items-center gap-4 mb-8">

        <input
          type="file"
          className="border rounded px-3 py-2"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
          onClick={uploadFile}
        >
          Upload
        </button>

      </div>

      {files.length === 0 ? (

        <p className="text-gray-500 italic">
          No files uploaded yet
        </p>

      ) : (

        <table className="w-full bg-white shadow rounded-lg">

          <thead className="bg-gray-100">

            <tr>
              <th className="text-left px-6 py-3">File Name</th>
              <th className="text-left px-6 py-3">Actions</th>
            </tr>

          </thead>

          <tbody>

            {files.map((file) => (

              <tr key={file.id} className="border-t hover:bg-gray-50">

                <td className="px-6 py-3">
                  {file.name}
                </td>

                <td className="px-6 py-3 space-x-3">

                  <button
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                    onClick={() => downloadFile(file.id)}
                  >
                    Download
                  </button>

                  <button
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    onClick={() => deleteFile(file.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>

  );

}