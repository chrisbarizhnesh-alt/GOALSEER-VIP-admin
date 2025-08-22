// ========== Firebase Setup (replace with your config) ==========
/*
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-app.js";
import { getDatabase, ref, set, push, onValue } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "YOUR-KEY",
  authDomain: "YOUR-DOMAIN",
  databaseURL: "YOUR-DATABASE",
  projectId: "YOUR-ID",
  storageBucket: "YOUR-BUCKET",
  messagingSenderId: "YOUR-SENDER-ID",
  appId: "YOUR-APP-ID"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
*/

// ========== DEMO (without Firebase) ==========
let demoGames = [];
let todayTips = [];
let yesterdayTips = [];
let vip = { bronze: [], silver: [], platinum: [], gold: [] };

// --- Matches ---
function renderGames() {
  const list = document.getElementById("gamesList");
  list.innerHTML = demoGames.map((g, i) =>
    `<div>${g.match} - Odds ${g.odds} <button onclick="deleteGame(${i})">❌</button></div>`
  ).join("");
}

function deleteGame(i) {
  demoGames.splice(i, 1);
  renderGames();
  // Firebase: update db
}

document.getElementById("addGameBtn").addEventListener("click", () => {
  const match = document.getElementById("matchInput").value;
  const odds = document.getElementById("oddsInput").value;
  if (match && odds) {
    demoGames.push({ match, odds });
    renderGames();
    document.getElementById("matchInput").value = "";
    document.getElementById("oddsInput").value = "";
    // Firebase: push to db
  }
});

// --- Tips ---
document.getElementById("saveTodayBtn").addEventListener("click", () => {
  todayTips = document.getElementById("todayTipsInput").value.split("\n");
  alert("Today’s tips saved!");
  // Firebase: set(ref(db, "todayTips"), todayTips);
});

document.getElementById("saveYesterdayBtn").addEventListener("click", () => {
  yesterdayTips = document.getElementById("yesterdayTipsInput").value.split("\n");
  alert("Yesterday’s results saved!");
  // Firebase: set(ref(db, "yesterdayTips"), yesterdayTips);
});

// --- VIP Packages ---
document.getElementById("saveVIPBtn").addEventListener("click", () => {
  vip.bronze = document.getElementById("bronzeInput").value.split("\n");
  vip.silver = document.getElementById("silverInput").value.split("\n");
  vip.platinum = document.getElementById("platinumInput").value.split("\n");
  vip.gold = document.getElementById("goldInput").value.split("\n");
  alert("VIP Packages saved!");
  // Firebase: set(ref(db, "vip"), vip);
});

// --- Init render ---
renderGames();
