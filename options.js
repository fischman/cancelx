const h = document.getElementById("h"), s = document.getElementById("s");
getHost().then(v => { h.value = v || DEFAULT_HOST; });
document.getElementById("f").addEventListener("submit", async e => {
  e.preventDefault();
  try { await setHost(h.value.trim()); s.textContent = "Saved."; }
  catch (err) { s.textContent = err.message; }
});
