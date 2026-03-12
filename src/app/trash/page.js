"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Trash() {

  const [files, setFiles] = useState([]);

  useEffect(() => {
    fetchTrash();
  }, []);

  const fetchTrash = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await api.get("/trash", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setFiles(res.data.trash || []);

    } catch (err) {

      console.log("Error loading trash", err);

    }

  };

  const restoreFile = async (fileId) => {

    try {

      const token = localStorage.getItem("token");

      await api.post(
        "/trash/restore",
        { fileId },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchTrash();

    } catch (err) {

      console.log("Restore error", err);

    }

  };

  const deletePermanent = async (fileId) => {

    try {

      const token = localStorage.getItem("token");

      await api.delete(`/trash/${fileId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      fetchTrash();

    } catch (err) {

      console.log("Permanent delete error", err);

    }

  };

  return (

    <div className="p-10 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-8">
        Trash
      </h1>

      {files.length === 0 ? (

        <p className="text-gray-500 italic">
          No deleted files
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
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    onClick={() => restoreFile(file.id)}
                  >
                    Restore
                  </button>

                  <button
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    onClick={() => deletePermanent(file.id)}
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