// Predefined users
const users = {
  "001": { pass: "001", loginAttempts: 0, quizAttempts: 0, locked: false },
  "555": { pass: "555", loginAttempts: 0, quizAttempts: 0, locked: false },
  "696": { pass: "696", loginAttempts: 0, quizAttempts: 0, locked: false },
  "157": { pass: "157", loginAttempts: 0, quizAttempts: 0, locked: false },
  "133": { pass: "133", loginAttempts: 0, quizAttempts: 0, locked: false }
};

// Load saved state
let saved = JSON.parse(localStorage.getItem("quizUsers"));
if (saved) {
  Object.assign(users, saved);
}

// Save function
function saveUsers() {
  localStorage.setItem("quizUsers", JSON.stringify(users));
}

// LOGIN PAGE
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let id = document.getElementById("userId").value.trim();
    let pass = document.getElementById("password").value.trim();
    let msg = document.getElementById("loginMessage");

    if (!users[id]) {
      msg.textContent = "Invalid ID!";
      return;
    }

    if (users[id].locked) {
      msg.textContent = "❌ Account permanently locked!";
      return;
    }

    if (users[id].pass === pass) {
      localStorage.setItem("loggedInUser", id);
      msg.textContent = "✅ Login successful!";
      saveUsers();
      window.location.href = "quiz.html";
    } else {
      users[id].loginAttempts++;
      if (users[id].loginAttempts >= 5) {
        users[id].locked = true;
        msg.textContent = "❌ Too many failed logins. Account locked!";
      } else {
        msg.textContent = `❌ Wrong password! Attempts left: ${5 - users[id].loginAttempts}`;
      }
      saveUsers();
    }
  });
}

// QUIZ PAGE
if (document.getElementById("options")) {
  let userId = localStorage.getItem("loggedInUser");
  if (!userId || users[userId].locked) {
    alert("You are not authorized or account locked!");
    window.location.href = "index.html";
  }

  const correctAnswers = [
    "lesbo matter",
    "un love",
    "harshitha luv",
    "veda matter",
    "pavithra problem"
  ];

  const dropZone = document.getElementById("dropZone");
  const tiles = document.querySelectorAll(".tile");

  tiles.forEach(tile => {
    tile.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", tile.textContent);
    });
  });

  dropZone.addEventListener("dragover", e => {
    e.preventDefault();
  });

  dropZone.addEventListener("drop", e => {
    e.preventDefault();
    if (dropZone.querySelectorAll(".tile").length >= 5) return;
    let data = e.dataTransfer.getData("text/plain");
    let newTile = document.createElement("div");
    newTile.className = "tile";
    newTile.textContent = data;
    dropZone.appendChild(newTile);
  });

  document.getElementById("submitAnswers").addEventListener("click", function() {
    let selected = Array.from(dropZone.querySelectorAll(".tile")).map(t => t.textContent);
    let msg = document.getElementById("quizMessage");

    if (JSON.stringify(selected) === JSON.stringify(correctAnswers)) {
      msg.textContent = "✅ Correct! You passed!";
    } else {
      users[userId].quizAttempts++;
      if (users[userId].quizAttempts >= 5) {
        users[userId].locked = true;
        msg.textContent = "❌ 5 wrong attempts! Account permanently locked!";
      } else {
        msg.textContent = `❌ Wrong order! Attempts left: ${5 - users[userId].quizAttempts}`;
      }
      saveUsers();
    }
  });
}
