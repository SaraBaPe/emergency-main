/******** Dialog 1 ********/

const infoBox = document.querySelector(".info-text");
const btn_open = document.querySelector("#cta_open1");
const btn_close = document.querySelector("#close_btn1");

btn_close.addEventListener("click", closeModal);

btn_open.addEventListener("click", openModal);

function openModal() {
  document.querySelector("#dialog1").classList.add("fadeIn");
  document.querySelector("#dialog1").showModal();
}

function closeModal() {
  document.querySelector("#dialog1").closest();
}

/****** Dialog 2 ******/

const btn_open2 = document.querySelector("#cta_open2");
const btn_close2 = document.querySelector("#close_btn2");

btn_close.addEventListener("click", closeModal);

btn_open.addEventListener("click", openModal);

function openModal() {
  document.querySelector("#dialog2").classList.add("fadeIn");
  document.querySelector("#dialog2").showModal();
}

function closeModal() {
  document.querySelector("#dialog2").closest();
}

/***** Dialog 3 *****/

const btn_open3 = document.querySelector("#cta_open3");
const btn_close3 = document.querySelector("#close_btn3");

btn_close.addEventListener("click", closeModal);

btn_open.addEventListener("click", openModal);

function openModal() {
  document.querySelector("#dialog3").classList.add("fadeIn");
  document.querySelector("#dialog3").showModal();
}

function closeModal() {
  document.querySelector("#dialog3").closest();
}
