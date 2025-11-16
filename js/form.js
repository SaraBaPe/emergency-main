const form = document.querySelector("form");
const btn = document.querySelector("#submit_btn");
const summaryContainer = document.querySelector(".summary_placeholder");
console.log(form, btn);

form.addEventListener("submit", handlesubmit);

function handlesubmit(e) {
  e.preventDefault();
  console.log("fucntion called");

  const formData = new FormData(form);

  console.log("form data", formData);

  const firstName = formData.get("name");
  const lastname = formData.get("lastname");
  const email = formData.get("email");
  const phonenumber = formData.get("phonenumber");

  const radio = formData.get("harSetDino");
  const date = formData.get("dato");

  const area = formData.get("omraade");

  const message = formData.get("text");

  summaryContainer.innerHTML = /*html*/ `
  <div>
    <p><strong>Fornavn: </strong> ${firstName}</p>
    <p><strong>Efternavn: </strong> ${lastname}</p>
    <p><strong>Email: </strong> ${email}</p>
    <p><strong>Telefonnummer: </strong> ${phonenumber}</p>
  </div>
  <div>
    <p><strong>Har du set en dino?: </strong> ${radio}</p>
    <p><strong>Dato: </strong> ${date}</p>
  </div>
  <div>
    <p><strong>Hvor har du set en dino: </strong> ${area}</p>
  </div>
  <div>
    <p><strong>Besked: </strong> ${message}</p>
  </div>
  `;

  console.log(firstName, lastname, email, phonenumber);

  form.reset();
}
