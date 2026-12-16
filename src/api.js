// Alleen in het geheugen van deze pagina. Bij vernieuwen log je opnieuw in.
let sessie = "";
const server = "https://port-of-troy-resorts.silkyostrich17.chatgpt.site";

export async function api(pad, data) {
  const headers = {};
  if (data) headers["Content-Type"] = "application/json";
  if (sessie && (pad.startsWith("beheer") || pad === "logout")) {
    headers.Authorization = "Bearer " + sessie;
  }
  const antwoord = await fetch(server + "/api/" + pad, {
    method: data ? "POST" : "GET",
    credentials: "omit",
    headers,
    body: data ? JSON.stringify(data) : undefined
  });
  const inhoud = await antwoord.json();
  if (pad === "logout" || antwoord.status === 401) sessie = "";
  if (!antwoord.ok) {
    const fout = new Error(inhoud.error);
    fout.status = antwoord.status;
    throw fout;
  }
  if (pad === "login") sessie = inhoud.token;
  return inhoud;
}
