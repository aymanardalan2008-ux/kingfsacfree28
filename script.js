const modules = [
  "Anatomy",
  "Physiology",
  "Pharmacology"
];

document.querySelector("#modules").innerHTML = modules
  .map(name => `<section class="module"><h3>${name}</h3><p>Original study notes and practice questions.</p></section>`)
  .join("");
