const romerlys = document.querySelector("#HotspotRomerlys");
const ven = document.querySelector("#HotspotVen");
const steak = document.querySelector("#HotspotSteak");

console.log(document.querySelector("#HotspotRomerlys"));
document.querySelector("#HotspotRomerlys").addEventListener("mouseover", mouseOverHeadRomerLys);

function mouseOverHeadRomerLys() {
  console.log("mouseOverHead");
  romerlys.style.fill = "white";
}
document.querySelector("#HotspotRomerlys").addEventListener("mouseout", mouseOutHeadRomerLys);

function mouseOutHeadRomerLys() {
  console.log("mouseOuthead");
  romerlys.style.fill = "green";
}
document.querySelector("#HotspotRomerlys").addEventListener("click", clickHeadRomerLys);

function clickHeadRomerLys() {
  console.log("clickHead");
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#efficiency").classList.add("fadeIn");
  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector("#requirement").classList.add("fadeIn");

  document.querySelector("#requirement").addEventListener("animationend", cleanup);
  document.querySelector("#efficiency").addEventListener("animationend", cleanup);

  document.querySelector(".info-text > h2").textContent = "Romerlys:";
  document.querySelector(".info-text > article > p").textContent = "Distrahere dinosaureren med romerlys og flygt dernæste til et gemmested ( Dinosaueren bliver nemt distraheret, måske bange, af de mange farver og lys.)";
  document.querySelector("#efficiency").innerHTML = `<h3>Fordel:</h3> <p>Dinosaueren har aldrig set romerlys/farvet lys før, så den vil blive betaget og jagte det. PS huske derfor at få den antandt i godtid og kast det så langt væk som muligt. </p>`;
  document.querySelector("#requirement").innerHTML = `<h3>Ulempe:</h3> <p>Det tændes for sent, eller du får ikke kastet det langt nok væk, så dinosauren vil blive ved med at jage dig...</p>`;
}

console.log(ven);

ven.addEventListener("mouseover", mouseOverHeadVen);

function mouseOverHeadVen() {
  console.log("mouseOverHead");
  ven.style.fill = "white";
}
ven.addEventListener("mouseout", mouseOutHeadVen);

function mouseOutHeadVen() {
  console.log("mouseOuthead");
  ven.style.fill = "green";
}
ven.addEventListener("click", clickHeadVen);

function clickHeadVen() {
  console.log("clickHead");
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#efficiency").classList.add("fadeIn");
  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector("#requirement").classList.add("fadeIn");

  document.querySelector("#requirement").addEventListener("animationend", cleanup);
  document.querySelector("#efficiency").addEventListener("animationend", cleanup);

  document.querySelector(".info-text > h2").textContent = "En medstuderende fra dit Multimediehold:";
  document.querySelector(".info-text > article > p").textContent = "Distrahere dinosaureren med en fra dit multimediehold, så du selv kan komme hurtigt væk.";
  document.querySelector("#efficiency").innerHTML = `<h3>Fordel:</h3> <p>Du har selv tid til at komme væk og finde et sted at gemme dig. </p>`;
  document.querySelector("#requirement").innerHTML = `<h3>Ulempe:</h3> <p>Du bliver upopulær hvis den når at få hapset din medstuderende.</p>`;
}

console.log(document.querySelector("#HotspotSteak"));

document.querySelector("#HotspotSteak").addEventListener("mouseover", mouseOverHeadSteak);

function mouseOverHeadSteak() {
  console.log("mouseOverHead");
  document.querySelector("#HotspotSteak").style.fill = "white";
}
document.querySelector("#HotspotSteak").addEventListener("mouseout", mouseOutHeadSteak);

function mouseOutHeadSteak() {
  console.log("mouseOuthead");
  document.querySelector("#HotspotSteak").style.fill = "green";
}

document.querySelector("#HotspotSteak").addEventListener("click", clickHeadSteak);

function clickHeadSteak() {
  console.log("clickHead");
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#efficiency").classList.add("fadeIn");
  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector("#requirement").classList.add("fadeIn");

  document.querySelector("#requirement").addEventListener("animationend", cleanup);
  document.querySelector("#efficiency").addEventListener("animationend", cleanup);

  document.querySelector(".info-text > h2").textContent = "En medium rare steak:";
  document.querySelector(".info-text > article > p").textContent = "Distrahere dinosaureren med en meduim rare steak, så den ikke længere har færden af dig men en lækker saftig steak.";
  document.querySelector("#efficiency").innerHTML = `<h3>Fordel:</h3> <p>Dinosaueren bliver fristet af steaken og glemmer alt om duften af dig.</p>`;
  document.querySelector("#requirement").innerHTML = `<h3>Ulempe:</h3> <p>Duften af kød hænger fast i dit tøj og på dine hænder, så dinosaueren vil bare blive ved med at jagte dig...</p>`;

  document.querySelector(".hide").classList.remove("hide").add("fadeIn");
}

function cleanup() {
  console.log("cleanup");
  document.querySelector("#requirement").removeEventListener("animationend", cleanup);
  document.querySelector("#efficiency").classList.remove("fadeIn");
  document.querySelector("#requirement").classList.remove("fadeIn");
}
