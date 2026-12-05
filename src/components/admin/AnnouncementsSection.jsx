import { useEffect, useState } from "react";
import { Loader2, Megaphone, Pencil, Plus, Trash2 } from "lucide-react";
import FormField from "../FormField";
import { inputClass } from "../../utils/themeClasses";
import {
  createAnnouncement,
  deleteAnnouncement,
  getAdminAnnouncements,
  updateAnnouncement,
} from "../../services/api";

const emptyForm = {
  text: "",
  link: "",
  startsAt: "",
  endsAt: "",
  isActive: true,
};

function emptyRow() {
  return { key: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, text: "", link: "" };
}

function toDateInput(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

function formatRange(item) {
  const start = toDateInput(item.startsAt);
  const end = toDateInput(item.endsAt);
  if (!start && !end) return "Always on";
  if (start && end) return `${start} to ${end}`;
  if (start) return `From ${start}`;
  return `Until ${end}`;
}

function AnnouncementsSection({ adminKey }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [rows, setRows] = useState([emptyRow()]);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = () => {
    setLoading(true);
    getAdminAnnouncements(adminKey)
      .then((result) => setItems(Array.isArray(result.data) ? result.data : []))
      .catch((err) => setError(err.message || "Failed to load announcements"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [adminKey]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setForm({
      text: item.text || "",
      link: item.link || "",
      startsAt: toDateInput(item.startsAt),
      endsAt: toDateInput(item.endsAt),
      isActive: item.isActive !== false,
    });
    setError("");
    setNotice("");
  };

  const cancelEdit = () => {
    setEditingId("");
    setForm(emptyForm);
  };

  const updateRow = (key, field, value) => {
    setRows((current) =>
      current.map((row) => (row.key === key ? { ...row, [field]: value } : row))
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    try {
      if (editingId) {
        const result = await updateAnnouncement(
          editingId,
          {
            text: form.text,
            link: form.link,
            startsAt: form.startsAt || null,
            endsAt: form.endsAt || null,
            isActive: form.isActive,
          },
          adminKey
        );
        setItems((current) =>
          current.map((item) => (item._id === editingId ? result.data : item))
        );
        setNotice("Announcement updated");
        cancelEdit();
        return;
      }

      const drafts = rows
        .map((row) => ({ text: row.text.trim(), link: row.link.trim() }))
        .filter((row) => row.text);

      if (!drafts.length) {
        setError("Add at least one announcement");
        return;
      }

      const created = [];
      for (const draft of drafts) {
        const result = await createAnnouncement(
          {
            text: draft.text,
            link: draft.link,
            startsAt: form.startsAt || null,
            endsAt: form.endsAt || null,
            isActive: form.isActive,
          },
          adminKey
        );
        created.push(result.data);
      }

      setItems((current) => [...current, ...created]);
      setRows([emptyRow()]);
      setForm(emptyForm);
      setNotice(
        created.length === 1
          ? "Announcement added"
          : `${created.length} announcements added`
      );
    } catch (err) {
      setError(err.message || "Could not save announcement");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (item) => {
    try {
      const result = await updateAnnouncement(
        item._id,
        {
          text: item.text,
          link: item.link || "",
          startsAt: toDateInput(item.startsAt) || null,
          endsAt: toDateInput(item.endsAt) || null,
          isActive: !item.isActive,
        },
        adminKey
      );
      setItems((current) =>
        current.map((entry) => (entry._id === item._id ? result.data : entry))
      );
    } catch (err) {
      setError(err.message || "Could not update announcement");
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm("Delete this announcement?")) return;

    try {
      await deleteAnnouncement(item._id, adminKey);
      setItems((current) => current.filter((entry) => entry._id !== item._id));
      if (editingId === item._id) cancelEdit();
    } catch (err) {
      setError(err.message || "Could not delete announcement");
    }
  };

  return (
    <div className="space-y-6">
      <div className="theme-card p-6">
        <div className="flex items-center gap-2 mb-2">
          <Megaphone className="text-accent" size={22} />
          <h2 className="text-lg font-medium text-fg">
            {editingId ? "Edit announcement" : "Add announcements"}
          </h2>
        </div>
        <p className="text-muted text-sm mb-5">
          Add one or more messages, then save them together. Every live message scrolls
          under the header. Leave the dates empty to show them every day.
        </p>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
          {editingId ? (
            <>
              <div className="md:col-span-2">
                <FormField label="Message">
                  <input
                    name="text"
                    value={form.text}
                    onChange={handleChange}
                    maxLength={180}
                    placeholder="New internship batches are open"
                    className={inputClass(false)}
                  />
                </FormField>
              </div>
              <FormField label="Link (optional)">
                <input
                  name="link"
                  value={form.link}
                  onChange={handleChange}
                  placeholder="/internships or https://..."
                  className={inputClass(false)}
                />
              </FormField>
            </>
          ) : (
            <div className="md:col-span-2 space-y-3">
              {rows.map((row, index) => (
                <div key={row.key} className="grid md:grid-cols-[1fr_16rem_auto] gap-3 items-end">
                  <FormField label={index === 0 ? "Messages" : undefined}>
                    <input
                      value={row.text}
                      onChange={(event) => updateRow(row.key, "text", event.target.value)}
                      maxLength={180}
                      placeholder={`Announcement ${index + 1}`}
                      className={inputClass(false)}
                    />
                  </FormField>
                  <FormField label={index === 0 ? "Link (optional)" : undefined}>
                    <input
                      value={row.link}
                      onChange={(event) => updateRow(row.key, "link", event.target.value)}
                      placeholder="/internships"
                      className={inputClass(false)}
                    />
                  </FormField>
                  <button
                    type="button"
                    onClick={() =>
                      setRows((current) =>
                        current.length === 1 ? [emptyRow()] : current.filter((entry) => entry.key !== row.key)
                      )
                    }
                    className="mb-0.5 p-2 rounded-xl border border-border text-muted hover:text-red-400 hover:border-red-500/40 transition"
                    title="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setRows((current) => [...current, emptyRow()])}
                className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
              >
                <Plus size={16} />
                Add another announcement
              </button>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 md:col-span-2 md:max-w-md">
            <FormField label="Start date">
              <input
                type="date"
                name="startsAt"
                value={form.startsAt}
                onChange={handleChange}
                className={inputClass(false)}
              />
            </FormField>
            <FormField label="End date">
              <input
                type="date"
                name="endsAt"
                value={form.endsAt}
                onChange={handleChange}
                className={inputClass(false)}
              />
            </FormField>
          </div>
          <label className="flex items-center gap-2 text-sm text-muted md:col-span-2">
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
            />
            Show on the website
          </label>
          {error ? <p className="text-red-400 text-sm md:col-span-2">{error}</p> : null}
          {notice ? <p className="text-green-400 text-sm md:col-span-2">{notice}</p> : null}
          <div className="flex gap-3 md:col-span-2">
            <button type="submit" disabled={saving} className="theme-btn-primary disabled:opacity-60">
              {saving
                ? "Saving..."
                : editingId
                  ? "Save changes"
                  : `Add ${Math.max(rows.filter((row) => row.text.trim()).length, 1)} to banner`}
            </button>
            {editingId ? (
              <button type="button" onClick={cancelEdit} className="theme-btn-outline">
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      </div>

      {loading ? (
        <div className="theme-card p-10 text-center">
          <Loader2 className="text-accent mx-auto animate-spin" size={28} />
        </div>
      ) : items.length === 0 ? (
        <div className="theme-card p-12 text-center">
          <Megaphone className="text-subtle mx-auto mb-4" size={40} />
          <p className="text-muted">No announcements yet. The banner stays hidden until you add one.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item._id} className="theme-card p-4 flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-fg font-medium">{item.text}</p>
                <p className="text-muted text-sm mt-1">
                  {item.link || "No link"} · {formatRange(item)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggle(item)}
                  className={`px-3 py-1.5 rounded-full text-xs border ${
                    item.isActive
                      ? "border-green-500/30 text-green-400 bg-green-500/10"
                      : "border-border text-muted"
                  }`}
                >
                  {item.isActive ? "Live" : "Hidden"}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="p-2 rounded-xl bg-card hover:bg-accent/20 text-muted hover:text-accent transition"
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="p-2 rounded-xl bg-card hover:bg-red-500/20 text-muted hover:text-red-400 transition"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AnnouncementsSection;
