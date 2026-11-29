const slotLabels = {
  morning: "Morning (Fasting)",
  after_breakfast: "After Breakfast",
  after_lunch: "After Lunch",
  after_dinner: "After Dinner",
};

function ReadingList({ readings, loading, error, onDelete, onEdit }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            My Readings
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your recorded glucose readings.
          </p>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
          {readings.length} Total
        </span>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-8 text-center text-sm text-slate-500">
          Loading readings...
        </p>
      ) : readings.length === 0 ? (
        <div className="rounded-xl bg-slate-50 px-4 py-10 text-center">
          <p className="font-medium text-slate-700">
            No readings yet
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Add your first glucose reading using the form above.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b bg-slate-50 text-slate-600">
                <th className="whitespace-nowrap px-4 py-3 font-semibold">
                  Date
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold">
                  Time Slot
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold">
                  Glucose (mg/dL)
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {readings.map((reading) => (
                <tr
                  key={reading.reading_id}
                  className="border-b last:border-0 hover:bg-slate-50"
                >
                  <td className="whitespace-nowrap px-4 py-4 text-slate-700">
                    {reading.reading_date}
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-slate-700">
                    {slotLabels[reading.time_slot] || reading.time_slot}
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-800">
                    {reading.glucose_value}
                  </td>

                  <td className="px-4 py-4 text-right">
                     <button
                      onClick={() => onEdit(reading)}
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-green-600 hover:bg-green-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(reading.reading_id)}
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ReadingList;
