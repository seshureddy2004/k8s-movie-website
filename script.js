const movies = [
  {
    title: "Inception",
    desc: "A mind-bending thriller about dream invasion directed by Christopher Nolan.",
    poster: "https://m.media-amazon.com/images/I/51s+O7eA0EL._AC_.jpg"
  },
  {
    title: "The Dark Knight",
    desc: "Batman faces his greatest challenge against the Joker in this epic superhero film.",
    poster: "https://m.media-amazon.com/images/I/51EbJjlF8XL._AC_.jpg"
  },
  {
    title: "Interstellar",
    desc: "Exploring space and time to save humanity, another Nolan masterpiece.",
    poster: "https://m.media-amazon.com/images/I/71y6+OeSfdL._AC_SL1024_.jpg"
  },
  {
    title: "The Shawshank Redemption",
    desc: "Hope and friendship blossom inside a prison in this classic drama.",
    poster: "https://m.media-amazon.com/images/I/81OQis5UgRL._AC_SL1500_.jpg"
  },
  {
    title: "Avengers: Endgame",
    desc: "The Avengers assemble for the ultimate battle to save the universe.",
    poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg"
  },
  {
    title: "Joker",
    desc: "A gritty character study exploring the origins of the infamous villain.",
    poster: "https://m.media-amazon.com/images/I/71aIvQ1wrOL._AC_SY679_.jpg"
  }
];

const carousel = document.getElementById("movieCarousel");

// Render movie cards
function renderCarousel(list) {
  carousel.innerHTML = "";
  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}">
      <div class="overlay">
        <h3>${movie.title}</h3>
      </div>
    `;
    carousel.appendChild(card);
  });
}

renderCarousel(movies);

// Search functionality
document.getElementById("searchBox").addEventListener("input", (e) => {
  const filtered = movies.filter(m => m.title.toLowerCase().includes(e.target.value.toLowerCase()));
  renderCarousel(filtered);
});

// Random movie modal
const randomBtn = document.getElementById("randomBtn");
const modal = document.getElementById("randomMovie");
const closeBtn = document.getElementById("closeBtn");

randomBtn.addEventListener("click", () => {
  const randomMovie = movies[Math.floor(Math.random() * movies.length)];
  document.getElementById("randomTitle").innerText = randomMovie.title;
  document.getElementById("randomPoster").src = randomMovie.poster;
  document.getElementById("randomDesc").innerText = randomMovie.desc;
  modal.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});
