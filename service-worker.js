let saved = {};

try {
  const parsed = JSON.parse(localStorage.getItem("ben-dog-profile") || "{}");
  if (parsed && typeof parsed === "object") saved = parsed;
} catch (error) {
  console.warn("Spremljeni profil nije valjan; učitavam prazan profil.", error);
}

fields.forEach(id => {
  document.getElementById(id).value = saved[id] ?? "";
});
