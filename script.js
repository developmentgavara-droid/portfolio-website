const movies = [
  { title: "Avengers", desc: "Action | English" },
  { title: "RRR", desc: "Action | Telugu" },
  { title: "KGF", desc: "Drama | Kannada" },
  { title: "Pushpa", desc: "Action | Telugu" },
  { title: "Inception", desc: "Sci-Fi | English" },
  { title: "Bahubali", desc: "Epic | Telugu" }
];

const grid = document.getElementById("movieGrid");
const modal = document.getElementById("modal");

if (grid) {
  movies.forEach(movie => {
    const div = document.createElement("div");
    div.className = "movie-card";
    div.innerHTML = `
      <h3>${movie.title}</h3>
      <p>${movie.desc}</p>
      <button onclick="openModal('${movie.title}','${movie.desc}')">
        Book Now
      </button>
    `;
    grid.appendChild(div);
  });
}

function openModal(title, desc) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  modal.style.display = "block";
}

function closeModal() {
  modal.style.display = "none";
}
