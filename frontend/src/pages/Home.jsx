import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ReadingForm from "../components/ReadingForm";
import ReadingList from "../components/ReadingList";

const API_URL = import.meta.env.VITE_API_URL;

function Home() {
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReading, setSelectedReading] = useState(null);

  const fetchReadings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/readings`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load readings.");
      }

      setReadings(result.data.readings);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReadings();
  }, [fetchReadings]);

  const handleDelete = async (readingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this reading?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/readings/${readingId}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete reading.");
      }

      await fetchReadings();
    } catch (err) {
      setError(err.message);
    }
  };


  const handleEdit = (reading) => {
    setSelectedReading(reading);

    window.screenTop({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setSelectedReading(null);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            YOUR HEALTH OVERVIEW
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-800">
            My Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Keep track of your daily blood glucose readings.
          </p>
        </div>

        <Link
          to="/reports"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          View Reports →
        </Link>
      </div>

      <ReadingForm onReadingAdded={fetchReadings} editingReading={selectedReading} onCancelEdit={handleCancelEdit} />

      <ReadingList
        readings={readings}
        loading={loading}
        error={error}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </main>
  );
}

export default Home;
