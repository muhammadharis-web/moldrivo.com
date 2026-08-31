(() => {
  "use strict";

  const TOKEN_KEY = "moldrivo_admin_token";
  const $ = (s, r = document) => r.querySelector(s);

  const loginView = $("#login-view");
  const dashView = $("#dash-view");
  const loginForm = $("#login-form");
  const loginError = $("#login-error");
  const leadsBody = $("#leads-body");
  const subsBody = $("#subs-body");
  const meetBody = $("#meet-body");
  const logBody = $("#log-body");
  const showArchived = $("#show-archived");
  const leadsCount = $("#leads-count");
  const subsCount = $("#subs-count");
  const meetCount = $("#meet-count");

  const getToken = () => localStorage.getItem(TOKEN_KEY) || "";
  const setToken = (t) => localStorage.setItem(TOKEN_KEY, t);
  const clearToken = () => localStorage.removeItem(TOKEN_KEY);
  const authHeader = () => ({ "Authorization": "Bearer " + getToken(), "Content-Type": "application/json" });

  function showDash() { loginView.style.display = "none"; dashView.style.display = "block"; loadAll(); }
  function showLogin() { dashView.style.display = "none"; loginView.style.display = "flex"; }

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
  }

  if (getToken()) showDash();
  else showLogin();

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.textContent = "";
    const username = $("#username").value;
    const password = $("#password").value;
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      setToken(data.token);
      showDash();
    } catch (err) {
      loginError.textContent = err.message;
    }
  });

  $("#logout-btn").addEventListener("click", async () => {
    await fetch("/api/admin/logout", { method: "POST", headers: authHeader() }).catch(() => {});
    clearToken();
    showLogin();
  });

  $("#refresh-btn").addEventListener("click", loadAll);
  showArchived.addEventListener("change", loadAll);

  async function loadAll() {
    if (!getToken()) { showLogin(); return; }
    const qs = showArchived.checked ? "?archived=1" : "";
    try {
      const [l, s, m, g] = await Promise.all([
        fetch("/api/admin/leads" + qs, { headers: authHeader() }).then((r) => r.json()),
        fetch("/api/admin/subscribers" + qs, { headers: authHeader() }).then((r) => r.json()),
        fetch("/api/admin/meetings" + qs, { headers: authHeader() }).then((r) => r.json()),
        fetch("/api/admin/logs", { headers: authHeader() }).then((r) => r.json())
      ]);
      if (!l.leads || !s.subscribers || !m.meetings || !g.logs) throw new Error("Unauthorized");
      renderLeads(l.leads);
      renderSubs(s.subscribers);
      renderMeetings(m.meetings);
      renderLogs(g.logs);
    } catch (err) {
      clearToken();
      showLogin();
    }
  }

  function actionBtn(type, id, isViewingArchived) {
    if (!isViewingArchived) {
      return `<button class="del" data-action="archive" data-type="${type}" data-id="${esc(id)}">Archive</button>`;
    }
    return `<button class="del" data-action="restore" data-type="${type}" data-id="${esc(id)}">Restore</button>`;
  }

  function renderLeads(leads) {
    leadsCount.textContent = leads.length;
    if (!leads.length) {
      leadsBody.innerHTML = '<tr><td colspan="7" class="empty">No leads yet</td></tr>';
      return;
    }
    leadsBody.innerHTML = leads.map((r) => `
      <tr>
        <td>${esc(r.name)}</td>
        <td>${esc(r.email)}</td>
        <td>${esc(r.company || "—")}</td>
        <td>${esc(r.budget || "—")}</td>
        <td>${esc(r.service)}</td>
        <td class="msg">${esc(r.message)}</td>
        <td class="actions">${actionBtn("leads", r.id, showArchived.checked)}</td>
      </tr>`).join("");
  }

  function renderSubs(subs) {
    subsCount.textContent = subs.length;
    if (!subs.length) {
      subsBody.innerHTML = '<tr><td colspan="3" class="empty">No subscribers yet</td></tr>';
      return;
    }
    subsBody.innerHTML = subs.map((r) => `
      <tr>
        <td>${esc(r.email)}</td>
        <td>${esc(r.source || "—")}</td>
        <td class="actions">${actionBtn("subscribers", r.id, showArchived.checked)}</td>
      </tr>`).join("");
  }

  function renderMeetings(meetings) {
    meetCount.textContent = meetings.length;
    if (!meetings.length) {
      meetBody.innerHTML = '<tr><td colspan="7" class="empty">No meeting bookings yet</td></tr>';
      return;
    }
    meetBody.innerHTML = meetings.map((r) => `
      <tr>
        <td>${esc(r.name)}</td>
        <td>${esc(r.email)}</td>
        <td>${esc(r.date)}</td>
        <td>${esc(r.time)}</td>
        <td class="msg">${esc(r.notes || "—")}</td>
        <td>${esc(r.status || "requested")}</td>
        <td class="actions">${actionBtn("meetings", r.id, showArchived.checked)}</td>
      </tr>`).join("");
  }

  function renderLogs(logs) {
    if (!logs.length) {
      logBody.innerHTML = '<tr><td colspan="3" class="empty">No activity yet</td></tr>';
      return;
    }
    logBody.innerHTML = logs.map((r) => `
      <tr>
        <td>${esc(r.action)}</td>
        <td>${esc(r.detail || "—")}</td>
        <td style="white-space:nowrap;">${esc(r.created_at)}</td>
      </tr>`).join("");
  }

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("button.del");
    if (!btn) return;
    const type = btn.getAttribute("data-type");
    const id = btn.getAttribute("data-id");
    const action = btn.getAttribute("data-action") === "restore" ? "restore" : "archive";
    if (!confirm(action === "restore" ? "Restore this record?" : "Archive this record?")) return;
    const res = await fetch(`/api/admin/${type}/${id}${action === "restore" ? "/restore" : ""}`, {
      method: action === "restore" ? "POST" : "DELETE",
      headers: authHeader()
    });
    if (res.ok) loadAll();
  });
})();
