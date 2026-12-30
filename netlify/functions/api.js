const { getStore } = require("@netlify/blobs");

const PASSWORD = process.env.SURVEY_ACCESS_PASSWORD || "terrapulse2026";
const ALLOWED = {
  energy_source: ["Grid electricity", "Solar power", "Wind power", "Not sure"],
  transport: ["Walk or cycle", "Public transport", "Private vehicle", "Mixed"],
  waste_segregation: ["Always", "Sometimes", "Never"],
  water_saving: ["Yes, regularly", "Sometimes", "No"],
  solar_interest: ["Yes", "Maybe", "No"]
};

function json(status, payload) {
  return {
    statusCode: status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    body: JSON.stringify(payload)
  };
}

function passwordOk(event) {
  const fromHeader = (event.headers["x-access-password"] || event.headers["X-Access-Password"] || "").trim();
  let fromQuery = "";
  try {
    fromQuery = new URLSearchParams(event.rawQuery || event.queryStringParameters ? (event.rawQuery || new URLSearchParams(event.queryStringParameters || {}).toString()) : "").get("password") || "";
  } catch (e) {}
  return fromHeader === PASSWORD || fromQuery === PASSWORD;
}

exports.handler = async function (event) {
  const path = (event.path || "").replace(/^\/\.netlify\/functions\/api/, "").replace(/^\/api/, "");
  const method = event.httpMethod || "GET";
  const store = getStore("terrapulse-survey");

  if (path === "/login" && method === "POST") {
    let body = {};
    try { body = JSON.parse(event.body || "{}"); } catch (e) {}
    return String(body.password || "") === PASSWORD
      ? json(200, { ok: true })
      : json(401, { ok: false, message: "Wrong password." });
  }

  if (path === "/survey" && method === "POST") {
    let data;
    try { data = JSON.parse(event.body || ""); } catch (e) { return json(400, { ok: false, message: "Invalid data." }); }
    const name = String(data.name || "").trim();
    const age = String(data.age || "").trim();
    if (name.length < 2 || name.length > 60) return json(400, { ok: false, message: "Please enter a valid name." });
    if (!/^\d+$/.test(age) || +age < 5 || +age > 100) return json(400, { ok: false, message: "Please enter a valid age." });
    const row = { name, age: +age };
    for (const [field, values] of Object.entries(ALLOWED)) {
      if (!values.includes(data[field])) return json(400, { ok: false, message: "Please answer every question." });
      row[field] = data[field];
    }
    row.habit = String(data.habit || "").trim().slice(0, 300);
    let rows = [];
    try { rows = JSON.parse((await store.get("responses", { type: "json" })) || "[]"); } catch (e) { rows = []; }
    row.id = rows.length ? Math.max(...rows.map(r => Number(r.id) || 0)) + 1 : 1;
    rows.push(row);
    await store.set("responses", JSON.stringify(rows));
    return json(200, { ok: true, message: "Response saved." });
  }

  if (path === "/responses" && method === "GET") {
    if (!passwordOk(event)) return json(401, { ok: false, message: "Password required." });
    let rows = [];
    try { rows = JSON.parse((await store.get("responses", { type: "json" })) || "[]"); } catch (e) { rows = []; }
    return json(200, rows);
  }

  return json(404, { ok: false, message: "Not found." });
};
