const BGS_API = "https://bgs-unified-backend.onrender.com";

async function postJson(path, payload) {
  const res = await fetch(`${BGS_API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    throw new Error(data.message || data.error || `Request failed (${res.status})`);
  }

  return data;
}

export async function bgsMarketplaceOrder(payload) {
  return postJson("/api/orders", payload);
}

export async function bgsCompanySignup(payload) {
  return postJson("/api/auth/signup", payload);
}

export async function bgsCompanyLogin(payload) {
  return postJson("/api/auth/login", payload);
}

export const bgsOrder = bgsMarketplaceOrder;
