const countries = [
  { name: "Afghanistan", capital: "Kabul", flag: "🇦🇫", offset: 4.5 },
  { name: "Albania", capital: "Tirana", flag: "🇦🇱", offset: 1 },
  { name: "Algeria", capital: "Algiers", flag: "🇩🇿", offset: 1 },
  { name: "Andorra", capital: "Andorra la Vella", flag: "🇦🇩", offset: 1 },
  { name: "Angola", capital: "Luanda", flag: "🇦🇴", offset: 1 },
  { name: "Argentina", capital: "Buenos Aires", flag: "🇦🇷", offset: -3 },
  { name: "Armenia", capital: "Yerevan", flag: "🇦🇲", offset: 4 },
  { name: "Australia", capital: "Canberra", flag: "🇦🇺", offset: 10 },
  { name: "Austria", capital: "Vienna", flag: "🇦🇹", offset: 1 },
  { name: "Azerbaijan", capital: "Baku", flag: "🇦🇿", offset: 4 },
  { name: "Bangladesh", capital: "Dhaka", flag: "🇧🇩", offset: 6 },
  { name: "Brazil", capital: "Brasília", flag: "🇧🇷", offset: -3 },
  { name: "Canada", capital: "Ottawa", flag: "🇨🇦", offset: -5 },
  { name: "China", capital: "Beijing", flag: "🇨🇳", offset: 8 },
  { name: "France", capital: "Paris", flag: "🇫🇷", offset: 1 },
  { name: "Germany", capital: "Berlin", flag: "🇩🇪", offset: 1 },
  { name: "India", capital: "New Delhi", flag: "🇮🇳", offset: 5.5 },
  { name: "Japan", capital: "Tokyo", flag: "🇯🇵", offset: 9 },
  { name: "Sri Lanka", capital: "Colombo", flag: "🇱🇰", offset: 5.5 },
  { name: "United Kingdom", capital: "London", flag: "🇬🇧", offset: 0 },
  { name: "United States", capital: "Washington D.C.", flag: "🇺🇸", offset: -5 }
];

function createClockCard(country, index) {
  return `
    <div class="clock-card" data-country="${country.name.toLowerCase()}" data-capital="${country.capital.toLowerCase()}" style="animation-delay: ${index * 0.1}s;">
      <div class="flag">${country.flag}</div>
      <div class="country-name">${country.name}</div>
      <div class="capital-name">${country.capital}</div>
      <div class="digital-time" id="time-${country.name.replace(/\s+/g, '')}">--:--:--</div>
      <div class="date-info" id="date-${country.name.replace(/\s+/g, '')}">Loading...</div>
      <div class="day-info" id="day-${country.name.replace(/\s+/g, '')}">Loading...</div>
    </div>
  `;
}

function updateTime() {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);

  countries.forEach(country => {
    const countryTime = new Date(utc + (country.offset * 3600000));

    const hours = countryTime.getHours().toString().padStart(2, '0');
    const minutes = countryTime.getMinutes().toString().padStart(2, '0');
    const seconds = countryTime.getSeconds().toString().padStart(2, '0');

    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const dateString = countryTime.toLocaleDateString('en-US', options);
    const dayString = countryTime.toLocaleDateString('en-US', { weekday: 'long' });

    document.getElementById(`time-${country.name.replace(/\s+/g, '')}`).textContent = `${hours}:${minutes}:${seconds}`;
    document.getElementById(`date-${country.name.replace(/\s+/g, '')}`).textContent = dateString;
    document.getElementById(`day-${country.name.replace(/\s+/g, '')}`).textContent = dayString;
  });
}

function init() {
  const grid = document.getElementById("clocksGrid");
  grid.innerHTML = countries.map((c, i) => createClockCard(c, i)).join("");

  setInterval(updateTime, 1000);
  updateTime();

  document.getElementById("searchInput").addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();
    document.querySelectorAll(".clock-card").forEach(card => {
      const country = card.getAttribute("data-country");
      const capital = card.getAttribute("data-capital");
      card.classList.toggle("hidden", !(country.includes(value) || capital.includes(value)));
    });
  });
}

document.addEventListener("DOMContentLoaded", init);
