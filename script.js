const currentYearText = document.getElementById("currentYear");
const nextYearText = document.getElementById("nextYear");

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const milliseconds = document.getElementById("milliseconds");

const currentYear = new Date().getFullYear();
const nextYear = currentYear + 1;

currentYearText.textContent = currentYear;
nextYearText.textContent = nextYear;

const newYearDate = new Date(`January 1 ${nextYear} 00:00:00`).getTime();

function updateTimer(){

const now = new Date().getTime();
const diff = newYearDate - now;

const d = Math.floor(diff / (1000 * 60 * 60 * 24));
const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
const m = Math.floor((diff / (1000 * 60)) % 60);
const s = Math.floor((diff / 1000) % 60);
const ms = diff % 1000;

days.textContent = d;
hours.textContent = h;
minutes.textContent = m;
seconds.textContent = s;
milliseconds.textContent = ms.toString().padStart(3,"0");

}

setInterval(updateTimer,10);