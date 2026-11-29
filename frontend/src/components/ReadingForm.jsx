import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const today = () => new Date().toLocaleDateString("en-CA");

const initialForm = {
  reading_date: today(),
  time_slot: "morning",
  glucose_value: "",
};

function ReadingForm({ onReadingAdded, editingReading, onCancelEdit }) {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (editingReading) {
      setFormData({
        reading_date: editingReading.reading_date,
        time_slot: editingReading.time_slot,
        glucose_value: String(editingReading.glucose_value),
      });

      setError("");
      setSuccess("");
    }
    else {
      setFormData({
        reading_date: today(),
        time_slot: "morning",
        glucose_value: "",
      });
    }
  }, [editingReading])

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isEditing = Boolean(editingReading);

    const glucose = Number(formData.glucose_value);

    if (!formData.reading_date) {
      setError("Please select a reading date.");
      return;
    }

    if (formData.reading_date > today()) {
      setError("Future dates are not allowed.");
      return;
    }

    if (
      formData.glucose_value.trim() === "" ||
      !Number.isInteger(glucose) ||
      glucose < 40 ||
      glucose > 600
    ) {
      setError("Glucose value must be an integer between 40 and 600.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    console.log("Submitting reading:", formData);

    const url = isEditing
      ? `${API_URL}/readings/${editingReading.reading_id}`
      : `${API_URL}/readings`;

    try {
      const response = await fetch(url, {
        method: isEditing ? "PATCH" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reading_date: formData.reading_date,
          time_slot: formData.time_slot,
          glucose_value: glucose,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to add reading.");
      }

      setFormData({
        ...initialForm,
        reading_date: today(),
      });

      setSuccess(
        isEditing
          ? "Reading updated successfully."
          : "Reading added successfully."
      );
      onCancelEdit();
      await onReadingAdded();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-800">
          {editingReading ? "Edit Glucose Reading" : "Add Glucose Reading"}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Record your blood glucose level.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Reading Date
          </label>
          <input
            type="date"
            name="reading_date"
            value={formData.reading_date}
            max={today()}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Time Slot
          </label>
          <select
            name="time_slot"
            value={formData.time_slot}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="morning">Morning (Fasting)</option>
            <option value="after_breakfast">After Breakfast</option>
            <option value="after_lunch">After Lunch</option>
            <option value="after_dinner">After Dinner</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Glucose Value (mg/dL)
          </label>
          <input
            type="number"
            name="glucose_value"
            min="40"
            max="600"
            step="1"
            value={formData.glucose_value}
            onChange={handleChange}
            placeholder="e.g. 110"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="md:col-span-3">
          {error && (
            <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {success && (
            <p className="mb-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading
              ? "Saving..."
              : editingReading
                ? "Update Reading"
                : "Add Reading"}
          </button>

          {editingReading && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="ml-3 rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ReadingForm;