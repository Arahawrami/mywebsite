let isLoggedIn = false;

function goTo(page) {
  if ((page === 'register.html' || page === 'info.html') && !isLoggedIn) {
    alert("تکایە سەرەتا Sign In بکە");
    return;
  }
  window.location.href = page;
}

// ---------------- Sign In ----------------
function signIn(e) {
  e.preventDefault();
  isLoggedIn = true;
  localStorage.setItem("loggedIn", "true");
  window.location.href = "index.html";
}

function signOut() {
  isLoggedIn = false;
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

// ---------------- Register ----------------
function addPerson(e) {
  e.preventDefault();
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let phone = document.getElementById("phone").value;

  if (!name) return alert("ناو پڕبکەوە");

  let people = JSON.parse(localStorage.getItem("people") || "[]");
  people.push({ name, age, phone });
  localStorage.setItem("people", JSON.stringify(people));
  document.getElementById("regForm").reset();
  loadPeople();
}

function loadPeople() {
  let people = JSON.parse(localStorage.getItem("people") || "[]");
  let list = document.getElementById("nameList");
  if (!list) return;
  list.innerHTML = "";
  people.forEach((p, i) => {
    let div = document.createElement("div");
    div.className = "name-item";
    div.innerHTML = 
      ${p.name} - ${p.age} - ${p.phone}
      <span>
        <button onclick="editPerson(${i})">Edit</button>
        <button onclick="deletePerson(${i})">Delete</button>
      </span>
    ;
    list.appendChild(div);
  });
}

function editPerson(i) {
  let people = JSON.parse(localStorage.getItem("people") || "[]");
  let p = people[i];
  let newName = prompt("ناوی نوێ", p.name);
  if (newName) {
    people[i].name = newName;
    localStorage.setItem("people", JSON.stringify(people));
    loadPeople();
  }
}

function deletePerson(i) {
  let people = JSON.parse(localStorage.getItem("people") || "[]");
  people.splice(i, 1);
  localStorage.setItem("people", JSON.stringify(people));
  loadPeople();
}

// ---------------- On Load ----------------
window.onload = () => {
  isLoggedIn = localStorage.getItem("loggedIn") === "true";

  let signBtn = document.getElementById("signBtn");
  if (signBtn) {
    signBtn.innerText = isLoggedIn ? "Sign Out" : "Sign In";
    signBtn.onclick = () => {
      if (isLoggedIn) signOut();
      else goTo("signin.html");
    };
  }

  loadPeople();
};