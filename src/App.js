import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [leads, setLeads] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedLeads = JSON.parse(localStorage.getItem("leads")) || [];
    setLeads(savedLeads);
  }, []);

  const save = (data) => {
    setLeads(data);
    localStorage.setItem("leads", JSON.stringify(data));
  };

  const addLead = () => {
    if (!name || !email) return;

    const newLead = {
      id: Date.now(),
      name,
      email,
      status: "new",
      notes: []
    };

    save([...leads, newLead]);
    setName("");
    setEmail("");
  };

  const updateStatus = (id) => {
    const updated = leads.map((lead) =>
      lead.id === id
        ? {
            ...lead,
            status:
              lead.status === "new"
                ? "contacted"
                : lead.status === "contacted"
                ? "converted"
                : "converted"
          }
        : lead
    );
    save(updated);
  };

  const deleteLead = (id) => {
    save(leads.filter((l) => l.id !== id));
  };

  const addNote = (id, note) => {
    if (!note) return;
    const updated = leads.map((l) =>
      l.id === id ? { ...l, notes: [...l.notes, note] } : l
    );
    save(updated);
  };

  // FILTER + SEARCH
  const filteredLeads = leads.filter((lead) => {
    const matchSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "all" ? true : lead.status === filter;

    return matchSearch && matchFilter;
  });

  // STATS
  const total = leads.length;
  const converted = leads.filter(l => l.status === "converted").length;
  const contacted = leads.filter(l => l.status === "contacted").length;

  const bg = dark ? "#111827" : "#f3f4f6";
  const card = dark ? "#1f2937" : "white";
  const text = dark ? "white" : "black";

  return (
    <div style={{ display: "flex", height: "100vh", background: bg, color: text }}>

      {/* Sidebar */}
      <div style={{ width: "220px", background: "#111827", color: "white", padding: "20px" }}>
        <h2>CRM</h2>
        <p style={{ opacity: 0.7 }}>Dashboard</p>
        <p style={{ opacity: 0.7 }}>Leads</p>
        <button onClick={() => setDark(!dark)} style={{ marginTop: "20px" }}>
          Toggle Theme
        </button>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>

        <h1>Dashboard</h1>

        {/* Stats */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <div style={{ background: card, padding: "15px", borderRadius: "10px" }}>
            Total: {total}
          </div>
          <div style={{ background: card, padding: "15px", borderRadius: "10px" }}>
            Contacted: {contacted}
          </div>
          <div style={{ background: card, padding: "15px", borderRadius: "10px" }}>
            Converted: {converted}
          </div>
        </div>

        {/* Form */}
        <div style={{ background: card, padding: "20px", borderRadius: "10px", marginBottom: "20px" }}>
          <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button onClick={addLead}>Add</button>
        </div>

        {/* Search + Filter */}
        <div style={{ marginBottom: "20px" }}>
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select onChange={(e) => setFilter(e.target.value)} value={filter}>
            <option value="all">All</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
          </select>
        </div>

        {/* Leads */}
        {filteredLeads.map((lead) => (
          <div key={lead.id} style={{
            background: card,
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px"
          }}>
            <h3>{lead.name}</h3>
            <p>{lead.email}</p>
            <p>Status: {lead.status}</p>

            <button onClick={() => updateStatus(lead.id)}>Update</button>
            <button onClick={() => deleteLead(lead.id)}>Delete</button>

            <input
              placeholder="Add note"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addNote(lead.id, e.target.value);
                  e.target.value = "";
                }
              }}
            />

            <ul>
              {lead.notes.map((note, i) => (
                <li key={i}>{note}</li>
              ))}
            </ul>
          </div>
        ))}

      </div>
    </div>
  );
}

export default App;