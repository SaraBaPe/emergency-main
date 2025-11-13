console.log(document.querySelector("#HotspotRomerlys"));

document
  .querySelector("#HotspotRomerlys")
  .addEventListener("mouseover", mouseOverHeadRomerLys);

function mouseOverHeadRomerLys() {
  console.log("mouseOverHead");
  document.querySelector("#HotspotRomerlys").style.fill = "white";
}
document
  .querySelector("#HotspotRomerlys")
  .addEventListener("mouseout", mouseOutHeadRomerLys);

function mouseOutHeadRomerLys() {
  console.log("mouseOuthead");
  document.querySelector("#HotspotRomerlys").style.fill = "green";
}
document
  .querySelector("#HotspotRomerlys")
  .addEventListener("click", clickHeadRomerLys);
function clickHeadRomerLys() {
  console.log("clickHead");
  document.querySelector(".info-text > h2").textContent = "Dinosaurerne Kommer";
  document.querySelector(".info-text > article > p").textContent =
    "Distrahere dinosaureren med romerlys og flygt dernæste til et gemmested";
  document.querySelector(
    "#efficiency"
  ).innerHTML = `<h3>Sara</h3> <p>blabla</p>`;
  document.querySelector("#requirement").innerHTML = `<h3>hej</h3> <p>10hi</p>`;
}

console.log(document.querySelector("#HotspotVen"));

document
  .querySelector("#HotspotVen")
  .addEventListener("mouseover", mouseOverHeadVen);

function mouseOverHeadVen() {
  console.log("mouseOverHead");
  document.querySelector("#HotspotVen").style.fill = "white";
}
document
  .querySelector("#HotspotVen")
  .addEventListener("mouseout", mouseOutHeadVen);

function mouseOutHeadVen() {
  console.log("mouseOuthead");
  document.querySelector("#HotspotVen").style.fill = "green";
}
document.querySelector("#HotspotVen").addEventListener("click", clickHeadVen);
function clickHeadVen() {
  console.log("clickHead");
  document.querySelector(".info-text > h2").textContent =
    "En medstuderende fra dit Multimediehold";
  document.querySelector(".info-text > article > p").textContent =
    "Distrahere dinosaureren med romerlys og flygt dernæste til et gemmested";
  document.querySelector(
    "#efficiency"
  ).innerHTML = `<h3>Sara</h3> <p>blabla</p>`;
  document.querySelector("#requirement").innerHTML = `<h3>hej</h3> <p>10hi</p>`;
}

console.log(document.querySelector("#HotspotSteak"));

document
  .querySelector("#HotspotSteak")
  .addEventListener("mouseover", mouseOverHeadSteak);

function mouseOverHeadSteak() {
  console.log("mouseOverHead");
  document.querySelector("#HotspotSteak").style.fill = "white";
}
document
  .querySelector("#HotspotSteak")
  .addEventListener("mouseout", mouseOutHeadSteak);

function mouseOutHeadSteak() {
  console.log("mouseOuthead");
  document.querySelector("#HotspotSteak").style.fill = "green";
}

document
  .querySelector("#HotspotSteak")
  .addEventListener("click", clickHeadSteak);

function clickHeadSteak() {
  console.log("clickHead");
  document.querySelector(".info-text > h2").textContent =
    "En medstuderende fra dit Multimediehold";
  document.querySelector(".info-text > article > p").textContent =
    "Distrahere dinosaureren med romerlys og flygt dernæste til et gemmested";
  document.querySelector(
    "#efficiency"
  ).innerHTML = `<h3>Sara</h3> <p>blabla</p>`;
  document.querySelector("#requirement").innerHTML = `<h3>hej</h3> <p>10hi</p>`;
}
