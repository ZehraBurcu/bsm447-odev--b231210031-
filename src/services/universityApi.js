// Üniversite verisini çeken servis. React'tan bağımsız, saf JavaScript.
const API_URL =
  "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json";

export async function fetchTurkishUniversities() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Sunucu hatası: ${response.status}`);
  }
  const data = await response.json();

  // Ülke adı "Turkiye" yazdığı için alpha_two_code ile süzüyoruz.
  const turkish = data.filter((u) => u.alpha_two_code === "TR");

  // Anahtar "name" olduğu için aynı adla iki kayıt gelirse birini atıyoruz.
  const seen = new Set();
  return turkish.filter((u) => {
    if (seen.has(u.name)) return false;
    seen.add(u.name);
    return true;
  });
}
