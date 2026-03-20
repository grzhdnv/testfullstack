import { createSignal, createResource, For, Show } from "solid-js";

interface Item {
  id: number;
  title: string;
  description: string;
}

const API = "/items";

async function fetchItems(): Promise<Item[]> {
  const res = await fetch(API);
  if (!res.ok) throw new Error("Failed to fetch items");
  return res.json();
}

export default function App() {
  const [items, { refetch }] = createResource<Item[]>(fetchItems);
  const [title, setTitle] = createSignal("");
  const [description, setDescription] = createSignal("");
  const [error, setError] = createSignal("");

  async function addItem(e: Event) {
    e.preventDefault();
    if (!title().trim()) {
      setError("Title is required.");
      return;
    }
    setError("");
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title(), description: description() }),
    });
    if (!res.ok) {
      setError("Failed to add item.");
      return;
    }
    setTitle("");
    setDescription("");
    refetch();
  }

  async function deleteItem(id: number) {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setError("Failed to delete item.");
      return;
    }
    refetch();
  }

  return (
    <div style={{ "max-width": "640px", margin: "2rem auto", padding: "0 1rem" }}>
      <h1 style={{ "margin-bottom": "1.5rem", color: "#333" }}>
        SolidJS + FastAPI + SQLite
      </h1>

      <form
        onSubmit={addItem}
        style={{
          background: "#fff",
          padding: "1rem",
          "border-radius": "8px",
          "box-shadow": "0 1px 4px rgba(0,0,0,.1)",
          "margin-bottom": "1.5rem",
          display: "flex",
          "flex-direction": "column",
          gap: "0.5rem",
        }}
      >
        <input
          placeholder="Title"
          value={title()}
          onInput={(e) => setTitle(e.currentTarget.value)}
          style={{ padding: "0.4rem 0.6rem", "border-radius": "4px", border: "1px solid #ccc" }}
        />
        <input
          placeholder="Description (optional)"
          value={description()}
          onInput={(e) => setDescription(e.currentTarget.value)}
          style={{ padding: "0.4rem 0.6rem", "border-radius": "4px", border: "1px solid #ccc" }}
        />
        <Show when={error()}>
          <p style={{ color: "red", "font-size": "0.85rem" }}>{error()}</p>
        </Show>
        <button
          type="submit"
          style={{
            padding: "0.5rem",
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            "border-radius": "4px",
            cursor: "pointer",
          }}
        >
          Add Item
        </button>
      </form>

      <Show when={items.loading}>
        <p>Loading…</p>
      </Show>

      <Show when={items.error}>
        <p style={{ color: "red" }}>Error loading items. Is the backend running?</p>
      </Show>

      <Show when={!items.loading && !items.error}>
        <ul style={{ "list-style": "none", display: "flex", "flex-direction": "column", gap: "0.5rem" }}>
          <For each={items()} fallback={<li>No items yet. Add one above!</li>}>
            {(item) => (
              <li
                style={{
                  background: "#fff",
                  padding: "0.75rem 1rem",
                  "border-radius": "8px",
                  "box-shadow": "0 1px 4px rgba(0,0,0,.1)",
                  display: "flex",
                  "justify-content": "space-between",
                  "align-items": "center",
                }}
              >
                <div>
                  <strong>{item.title}</strong>
                  <Show when={item.description}>
                    <p style={{ "font-size": "0.9rem", color: "#555", "margin-top": "0.2rem" }}>
                      {item.description}
                    </p>
                  </Show>
                </div>
                <button
                  onClick={() => deleteItem(item.id)}
                  style={{
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    "border-radius": "4px",
                    padding: "0.3rem 0.6rem",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </div>
  );
}
