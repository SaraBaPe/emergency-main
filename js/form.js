const form = document.querySelector("form");
function handlesubmit(event) {
  const formData = new FormData(form);
  const firstName = formData.get("name");
  const lastname = formData.get("lastname");
  const email = formData.get("email");
  const phonenumber = formData.get("phonenumber");
}
form.reset();
