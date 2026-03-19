// let btn = document.getElementById("btn");
// let login = document.getElementById("login");
// let password = document.getElementById("password");

// function checkInputs() {
//   if (login.value.trim() !== "" && password.value.trim() !== "") {
//     btn.disabled = false; // ishlaydi
//   } else {
//     btn.disabled = true; // ishlamaydi
//   }
// }

// // har yozilganda tekshiradi
// login.addEventListener("input", checkInputs);
// password.addEventListener("input", checkInputs);

const login = document.getElementById("login");
const password = document.getElementById("password");
const btn = document.getElementById("btn");

// boshida o‘chirib qo‘yamiz
btn.disabled = true;

function check() {
  if (login.value.trim() !== "" && password.value.trim() !== "") {
    btn.disabled = false; // ishlaydi
  } else {
    btn.disabled = true; // ishlamaydi
  }
}

login.addEventListener("input", check);
password.addEventListener("input", check);
