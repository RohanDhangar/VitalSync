import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const today = () => new Date().toLocaleDateString("en-CA");

function Reports() {
  const [reportType, setReportType] = useState("daily");
  const [date, setDate] = useState(today());
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateReport = async (e) => {
    e.preventDefault();

    setReport(null);
    setError("");
    setLoading(true);

    try {
      let endpoint = "";

      if (reportType === "daily") {
        endpoint = `/reports/daily?date=${date}`;
      } else if (reportType === "mtd") {
        endpoint = `/reports/month-to-date?date=${date}`;
      } else {
        endpoint = "/reports/previous-month";
      }

      const response = await fetch(`${API_URL}${endpoint}`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to generate report.");
      }

      setReport(result.data.report);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const summary = report?.summary;

  const summaryCards = [
    { label: "Highest", value: summary?.highest, unit: "mg/dL" },
    { label: "Lowest", value: summary?.lowest, unit: "mg/dL" },
    { label: "Average", value: summary?.average, unit: "mg/dL" },
    { label: "Total Readings", value: summary?.reading_count, unit: "" },
  ];

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div>
        <p className="text-sm font-semibold text-blue-600">
          HEALTH ANALYTICS
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-800">
          Glucose Reports
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review your glucose readings over different periods.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-slate-800">
          Generate Report
        </h2>

        <form
          onSubmit={generateReport}
          className="grid items-end gap-5 md:grid-cols-3"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">
              Report Type
            </label>

            <select
              value={reportType}
              onChange={(e) => {
                setReportType(e.target.value);
                setReport(null);
                setError("");
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="daily">Daily Report</option>
              <option value="mtd">Month-to-Date Report</option>
              <option value="previous">Previous Month Report</option>
            </select>
          </div>

          {reportType !== "previous" && (
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-600">
                Select Date
              </label>

              <input
                type="date"
                value={date}
                max={today()}
                required
                onChange={(e) => {
                  setDate(e.target.value);
                  setReport(null);
                  setError("");
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Generating..." : "Generate Report"}
          </button>
        </form>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}
      </section>

      {report && (
        <>
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-800">
                Report Summary
              </h2>

              {report.period && (
                <p className="mt-1 text-sm text-slate-500">
                  {report.period.start_date} — {report.period.end_date}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {summaryCards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-sm font-medium text-slate-500">
                    {card.label}
                  </p>

                  <p className="mt-2 text-2xl font-bold text-slate-800">
                    {card.value ?? "—"}
                  </p>

                  {card.unit && (
                    <p className="mt-1 text-xs text-slate-400">
                      {card.unit}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-800">
              Reading Details
            </h2>

            {report.readings?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b bg-slate-50 text-slate-600">
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Time Slot</th>
                      <th className="px-4 py-3">Glucose (mg/dL)</th>
                    </tr>
                  </thead>

                  <tbody>
                    {report.readings.map((reading) => (
                      <tr
                        key={reading.reading_id}
                        className="border-b last:border-0"
                      >
                        <td className="px-4 py-4 text-slate-700">
                          {reading.reading_date}
                        </td>

                        <td className="px-4 py-4 text-slate-700">
                          {reading.time_slot.replaceAll("_", " ")}
                        </td>

                        <td className="px-4 py-4 font-semibold text-slate-800">
                          {reading.glucose_value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 px-4 py-10 text-center">
                <p className="font-medium text-slate-700">
                  No readings found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  There are no readings for this report period.
                </p>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default Reports;