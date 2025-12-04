
const API_BASE = ""; // same origin on Vercel

// Router: show selected page
const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav button");

function showPage(route) {
  pages.forEach((p) => p.classList.remove("active"));
  const page = document.getElementById(`page-${route}`);
  if (page) page.classList.add("active");
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const route = btn.getAttribute("data-route");
    showPage(route);
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Login form logic
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginMessage.classList.remove("msg-success", "msg-error");
    loginMessage.classList.remove("hidden");

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      loginMessage.textContent = "Email and password are required";
      loginMessage.classList.add("msg-error");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (res.ok) {
        loginMessage.textContent = `Login successful. Role: ${data.role}`;
        loginMessage.classList.add("msg-success");
      } else {
        loginMessage.textContent = data.message || "Login failed";
        loginMessage.classList.add("msg-error");
      }
    } catch (err) {
      loginMessage.textContent = "Network error";
      loginMessage.classList.add("msg-error");
    }
  });
}

// Forms logic
const practiceForm = document.getElementById("practice-form");
const formSummary = document.getElementById("form-summary");
const formSummaryContent = document.getElementById("form-summary-content");

if (practiceForm) {
  practiceForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const gender = (document.querySelector("input[name='gender']:checked") || {}).value || "";

    const tools = Array.from(
      document.querySelectorAll("input[name='tools']:checked")
    ).map((el) => el.value);

    const experience = document.getElementById("experience").value;
    const comments = document.getElementById("comments").value;

    const data = {
      fullName,
      gender,
      tools,
      experience,
      comments
    };

    formSummaryContent.textContent = JSON.stringify(data, null, 2);
    formSummary.classList.remove("hidden");
  });
}

// API Playground logic
const btnFetchUsers = document.getElementById("btn-fetch-users");
const usersLoading = document.getElementById("users-loading");
const usersTable = document.getElementById("users-table");
const usersTbody = document.getElementById("users-tbody");

if (btnFetchUsers) {
  btnFetchUsers.addEventListener("click", async () => {
    usersLoading.classList.remove("hidden");
    usersTable.classList.add("hidden");
    usersTbody.innerHTML = "";

    const res = await fetch(`${API_BASE}/api/users`);
    const data = await res.json();

    data.forEach((u) => {
      const tr = document.createElement("tr");
      tr.setAttribute("data-testid", `user-row-${u.id}`);

      const tdId = document.createElement("td");
      tdId.textContent = u.id;
      const tdName = document.createElement("td");
      tdName.textContent = u.name;
      const tdEmail = document.createElement("td");
      tdEmail.textContent = u.email;
      const tdRole = document.createElement("td");
      tdRole.textContent = u.role;

      tr.appendChild(tdId);
      tr.appendChild(tdName);
      tr.appendChild(tdEmail);
      tr.appendChild(tdRole);

      usersTbody.appendChild(tr);
    });

    usersLoading.classList.add("hidden");
    usersTable.classList.remove("hidden");
  });
}

const btnDelayedApi = document.getElementById("btn-delayed-api");
const delayLoading = document.getElementById("delay-loading");
const delayMessage = document.getElementById("delay-message");

if (btnDelayedApi) {
  btnDelayedApi.addEventListener("click", async () => {
    delayLoading.classList.remove("hidden");
    delayMessage.classList.add("hidden");
    delayMessage.textContent = "";

    const res = await fetch(`${API_BASE}/api/delayed`);
    const data = await res.json();

    delayLoading.classList.add("hidden");
    delayMessage.textContent = data.message;
    delayMessage.classList.remove("hidden");
  });
}

// Default page
showPage("home");
