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

  document.querySelector(".info-text > h2").textContent = "Dinosaurerne Kommer";
  document.querySelector(".info-text > article > p").textContent = "Distrahere dinosaureren med romerlys og flygt dernæste til et gemmested";
  document.querySelector("#efficiency").innerHTML = `<h3>Sara</h3> <p>blabla</p>`;
  document.querySelector("#requirement").innerHTML = `<h3>hej</h3> <p>10hi</p>`;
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

  document.querySelector(".info-text > h2").textContent = "En medstuderende fra dit Multimediehold";
  document.querySelector(".info-text > article > p").textContent = "Distrahere dinosaureren med romerlys og flygt dernæste til et gemmested";
  document.querySelector("#efficiency").innerHTML = `<h3>Sara</h3> <p>blabla</p>`;
  document.querySelector("#requirement").innerHTML = `<h3>hej</h3> <p>10hi</p>`;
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

  document.querySelector(".info-text > h2").textContent = "En medstuderende fra dit Multimediehold";
  document.querySelector(".info-text > article > p").textContent = "Distrahere dinosaureren med romerlys og flygt dernæste til et gemmested";
  document.querySelector("#efficiency").innerHTML = `<h3>Sara</h3> <p>blabla</p>`;
  document.querySelector("#requirement").innerHTML = `<h3>hej</h3> <p>10hi</p>`;

  document.querySelector(".hide").classList.remove("hide").add("fadeIn");
}

function cleanup() {
  console.log("cleanup");
  document.querySelector("#requirement").removeEventListener("animationend", cleanup);
  document.querySelector("#efficiency").classList.remove("fadeIn");
  document.querySelector("#requirement").classList.remove("fadeIn");
}
