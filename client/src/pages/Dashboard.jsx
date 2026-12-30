import { useCallback, useEffect, useState } from "react";
import { api } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const ICONS = { info: "ℹ️", success: "✅", warning: "⚠️", error: "⛔" };
const EMPTY_FORM = { title: "", message: "", type: "info" };

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [data, setData] = useState({ items: [], total: 0, unread: 0 });
  const [filter, setFilter] = useState("all");
  const [type, setType] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filter !== "all") params.set("read", String(filter === "read"));
      if (type) params.set("type", type);
      setData(await api(`/notifications?${params}`));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [filter, type]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action) => {
    try {
      await action();
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const create = (e) => {
    e.preventDefault();
    run(async () => {
      await api("/notifications", { method: "POST", body: form });
      setForm(EMPTY_FORM);
      setShowForm(false);
    });
  };

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="app">
      <header className="topbar card">
        <div className="brand">
          <span className="logo">🔔</span> Notifications
        </div>
        <div className="user">
          <span className="avatar">{user.name[0]}</span>
          <span className="user-name">{user.name}</span>
          <button className="btn btn-ghost btn-sm" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <section className="hero">
        <div>
          <h1>
            {greeting}, {user.name.split(" ")[0]} 👋
          </h1>
          <p className="muted">
            You have <strong>{data.unread}</strong> unread notification
            {data.unread === 1 ? "" : "s"}.
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm((s) => !s)}
        >
          {showForm ? "Cancel" : "+ New notification"}
        </button>
      </section>

      <div className="stats">
        <Stat label="Total" value={data.total} />
        <Stat label="Unread" value={data.unread} accent />
        <Stat label="Read" value={data.total - data.unread} />
      </div>

      {showForm && (
        <form className="card form stack" onSubmit={create}>
          <input
            required
            maxLength={120}
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <textarea
            required
            maxLength={1000}
            rows={3}
            placeholder="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <div className="form-row">
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              {Object.keys(ICONS).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button className="btn btn-primary" type="submit">
              Create
            </button>
          </div>
        </form>
      )}

      {error && <div className="error">{error}</div>}

      <div className="card list-card">
        <div className="toolbar">
          <div className="seg">
            {["all", "unread", "read"].map((f) => (
              <button
                key={f}
                className={filter === f ? "active" : ""}
                onClick={() => setFilter(f)}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="toolbar-right">
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">All types</option>
              {Object.keys(ICONS).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button
              className="btn btn-ghost btn-sm"
              disabled={!data.unread}
              onClick={() =>
                run(() => api("/notifications/read-all", { method: "PATCH" }))
              }
            >
              Mark all read
            </button>
          </div>
        </div>

        {data.items.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">📭</div>
            <p>No notifications match these filters.</p>
          </div>
        ) : (
          <ul className="list">
            {data.items.map((n) => (
              <li
                key={n._id}
                className={`notif type-${n.type} ${n.read ? "" : "unread"}`}
              >
                <div className="notif-icon">{ICONS[n.type]}</div>
                <div className="notif-body">
                  <div className="notif-top">
                    <strong>{n.title}</strong>
                    <span className={`badge badge-${n.type}`}>{n.type}</span>
                    {!n.read && <span className="dot" title="Unread" />}
                  </div>
                  <p>{n.message}</p>
                  <small>{new Date(n.createdAt).toLocaleString()}</small>
                </div>
                <div className="notif-actions">
                  {!n.read && (
                    <button
                      className="btn btn-sm"
                      onClick={() =>
                        run(() =>
                          api(`/notifications/${n._id}/read`, {
                            method: "PATCH",
                          }),
                        )
                      }
                    >
                      Mark read
                    </button>
                  )}
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() =>
                      run(() =>
                        api(`/notifications/${n._id}`, { method: "DELETE" }),
                      )
                    }
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div className={`card stat ${accent ? "accent" : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
