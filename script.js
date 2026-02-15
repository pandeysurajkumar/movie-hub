const movies = [
  {
    id: 1,
    title: "Pushpa",
    rating: "8.0",
    poster: "https://m.media-amazon.com/images/I/51ov9G1JLML._AC_UF894,1000_QL80_.jpg",
    desc: "A labourer rises in the world of red sandalwood smuggling.",
    trailer: "https://youtu.be/1kVK0MZlbI4?si=dAFeUbbRM9LmgVTX"
  },
  {
    id: 2,
    title: "RRR",
    rating: "8.7",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFQYsqU-rXEu67F9ZM4LtZ_Js-hwHm1qyCP486DmXibStYznDHoH8W3othHqf_KQRkvwofg9uZI7Ub6EgnEmHxwEk3V0G0_MQdpfRmwQ&s",
    desc: "Two revolutionaries fight against British rule.",
    trailer: "https://www.youtube.com/embed/f_vbAtFSEc0"
  },
  {
    id: 3,
    title: "Jawan",
    rating: "7.5",
    poster: "https://i.ytimg.com/vi/sFZ95FH_iAw/hqdefault.jpg",
    desc: "A man fights corruption with a personal vendetta.",
    trailer: "https://www.youtube.com/embed/MWOlnZSnXJo"
  },
  {
    id: 4,
    title: "Pathaan",
    rating: "7.0",
    poster: "https://m.media-amazon.com/images/M/MV5BNDdkNTY1MDQtY2I5MC00OTFlLTg5OWQtZWE2YzE5NWFiMDgzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    desc: "An exiled spy returns for a deadly mission.",
    trailer: "https://www.youtube.com/embed/vqu4z34wENw"
  },
  {
    id: 5,
    title: "KGF Chapter 1",
    rating: "8.2",
    poster: "https://m.media-amazon.com/images/M/MV5BM2M0YmIxNzItOWI4My00MmQzLWE0NGYtZTM3NjllNjIwZjc5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    desc: "A gangster rises to power in the Kolar Gold Fields.",
    trailer: "https://www.youtube.com/embed/-KfsY-qwBS0"
  },
  {
    id: 6,
    title: "KGF Chapter 2",
    rating: "8.4",
    poster: "https://m.media-amazon.com/images/S/pv-target-images/ef222e4c367082c8f94315fbf5b62d350547c5e2589a97f12d5414979c64a9fc.jpg",
    desc: "Rocky faces new enemies and political challenges.",
    trailer: "https://www.youtube.com/embed/JKa05nyUmuQ"
  },
  {
    id: 7,
    title: "Bahubali",
    rating: "8.0",
    poster: "https://i.ytimg.com/vi/32VzaaXSij0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBeuFUaCZHZN7a02R8sJS8p-Hc82w",
    desc: "A warrior learns about his royal heritage.",
    trailer: "https://www.youtube.com/embed/sOEg_YZQsTI"
  },
  {
    id: 8,
    title: "Bahubali 2",
    rating: "8.2",
    poster: "https://m.media-amazon.com/images/I/81T4v8GOhBL._AC_UF1000,1000_QL80_.jpg",
    desc: "The conclusion of Amarendra Baahubali's story.",
    trailer: "https://www.youtube.com/embed/G62HrubdD6o"
  },
  {
    id: 9,
    title: "Dangal",
    rating: "8.4",
    poster: "https://m.media-amazon.com/images/M/MV5BMTQ4MzQzMzM2Nl5BMl5BanBnXkFtZTgwMTQ1NzU3MDI@._V1_.jpg",
    desc: "A father trains his daughters to become wrestlers.",
    trailer: "https://www.youtube.com/embed/x_7YlGv9u1g"
  },
  {
    id: 10,
    title: "3 Idiots",
    rating: "8.4",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/d/df/3_idiots_poster.jpg/250px-3_idiots_poster.jpg",
    desc: "Three friends navigate engineering college life.",
    trailer: "https://www.youtube.com/embed/xvszmNXdM4w"
  },
  {
    id: 11,
    title: "War",
    rating: "6.5",
    poster: "https://m.media-amazon.com/images/S/pv-target-images/5a6414a52fa4d1a9ebff7ba6ad24a5153f859cf2362548e9db6a13e4453cae67.jpg",
    desc: "An agent must chase his former mentor.",
    trailer: "https://www.youtube.com/embed/tQ0mzXRk-oM"
  },
  {
    id: 12,
    title: "Tiger Zinda Hai",
    rating: "6.0",
    poster: "https://upload.wikimedia.org/wikipedia/en/2/22/Tiger_Zinda_Hai_poster.jpg",
    desc: "Tiger returns for a rescue mission.",
    trailer: "https://www.youtube.com/embed/ePO5M5DE01I"
  },
  {
    id: 13,
    title: "Drishyam",
    rating: "8.2",
    poster: "https://upload.wikimedia.org/wikipedia/en/8/8a/Drishyam_2015_film.jpg",
    desc: "A man protects his family from the law.",
    trailer: "https://www.youtube.com/embed/AuuX2j14NBg"
  },
  {
    id: 14,
    title: "PK",
    rating: "8.1",
    poster: "https://m.media-amazon.com/images/M/MV5BMTYzOTE2NjkxN15BMl5BanBnXkFtZTgwMDgzMTg0MzE@._V1_.jpg",
    desc: "An alien questions religious beliefs.",
    trailer: "https://www.youtube.com/embed/SOXWc32k4zA"
  }
];

// ================= HOME =================
const container = document.getElementById("movieContainer");
if (container) {
  displayMovies(movies);

  document.getElementById("search").addEventListener("keyup", function () {
    const value = this.value.toLowerCase();
    const filtered = movies.filter(m => m.title.toLowerCase().includes(value));
    displayMovies(filtered);
  });
}

function displayMovies(list) {
  container.innerHTML = "";
  list.forEach(movie => {
    const div = document.createElement("div");
    div.classList.add("movie");

    div.innerHTML = `
      <img src="${movie.poster}">
      <h3>${movie.title}</h3>
      <p>⭐ ${movie.rating}</p>
      <button onclick="viewDetails(${movie.id})">Details</button>
      <button onclick="addFav(${movie.id})">❤️</button>
    `;

    container.appendChild(div);
  });
}

function viewDetails(id) {
  localStorage.setItem("movieId", id);
  window.location = "details.html";
}

// ================= DETAILS =================
const details = document.getElementById("details");
if (details) {
  const id = localStorage.getItem("movieId");
  const movie = movies.find(m => m.id == id);

  details.innerHTML = `
    <img src="${movie.poster}" width="200">
    <h2>${movie.title}</h2>
    <p>${movie.desc}</p>
    <button onclick="openTrailer('${movie.trailer}')">▶ Trailer</button>
    <button onclick="addFav(${movie.id})">❤️ Favorite</button>
  `;
}

function openTrailer(link) {
  document.getElementById("trailerPopup").style.display = "flex";
  document.getElementById("trailerFrame").src = link;
}

const close = document.getElementById("close");
if (close) {
  close.onclick = () => {
    document.getElementById("trailerPopup").style.display = "none";
    document.getElementById("trailerFrame").src = "";
  };
}

// ================= FAVORITES =================
function addFav(id) {
  let fav = JSON.parse(localStorage.getItem("fav")) || [];
  if (!fav.includes(id)) fav.push(id);
  localStorage.setItem("fav", JSON.stringify(fav));
  alert("Added to favorites");
}

const favContainer = document.getElementById("favContainer");
if (favContainer) {
  let fav = JSON.parse(localStorage.getItem("fav")) || [];
  const favMovies = movies.filter(m => fav.includes(m.id));
  favMovies.forEach(m => {
    favContainer.innerHTML += `
      <div class="movie">
        <img src="${m.poster}">
        <h3>${m.title}</h3>
      </div>
    `;
  });
}

// ================= AUTH =================
function register() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  localStorage.setItem("user", JSON.stringify({ email, pass }));
  alert("Registered!");
  window.location = "login.html";
}

function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.pass === pass) {
    alert("Login successful");
    window.location = "index.html";
  } else {
    alert("Invalid credentials");
  }
}