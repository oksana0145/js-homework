//task 18.4
//Прибери зі сторінки зелені (переглянуті) картки. Решта має залишитися.
// Що зробити
// Знайди всі картки з data-watched="true"
// Видали кожну
{
  const watched = document.querySelectorAll('[data-watched = "true"]');
  watched.forEach((movie) => {
    movie.remove();
  });
}

//task 18.5
// Функція addMovie(title, year) додає фільм у масив і перемальовує список. Її викликають двічі: з «Барбі» і з назвою з одних пробілів.
// Що зробити
// Порожню назву (навіть з пробілів) не додавай
// Новий id — найбільший наявний + 1
// Додай фільм у масив movies
// Виклич renderMovies() — картку руками не дописуй

{
  const movies = [
    { id: 1, title: "Дюна", year: 2021 },
    { id: 2, title: "Інтерстеллар", year: 2014 },
    { id: 3, title: "Тачки", year: 2006 },
  ];

  const list = document.querySelector("#movie-list");

  function renderMovies() {
    list.innerHTML = "";
    movies.forEach((movie) => {
      const card = document.createElement("li");
      card.className = "movie-card";
      card.dataset.id = movie.id;
      card.textContent = `${movie.title} (${movie.year})`;
      list.append(card);
    });
  }

  function addMovie(title, year) {
    if (title.trim() === "") return;
    const nextId = Math.max(0, ...movies.map((movie) => movie.id)) + 1;
    movies.push({
      id: nextId,
      title: title,
      year: year,
    });
    renderMovies();
  }

  renderMovies();
  addMovie("Барбі", 2023);
  addMovie("   ", 2024);
}

//task 20.2

// Як у твоїй домашці: клік закреслює картку. Але після «Додати» позначка зникає. Зроби, щоб вона лишалась. Спробуй у прев'ю: клікни «Дюну», потім «Додати».
// Що зробити в коді
// Клік по картці має змінювати movie.watched у масиві
// Потім — renderMovies()
// У renderMovies() додавай клас watched, якщо movie.watched (як у 19.1)

{
  const movies = [
    { id: 1, title: "Дюна", year: 2021, watched: false },
    { id: 2, title: "Інтерстеллар", year: 2014, watched: false },
    { id: 3, title: "Тачки", year: 2006, watched: false },
  ];

  const list = document.querySelector("#movie-list");

  function renderMovies() {
    list.innerHTML = "";
    movies.forEach((movie) => {
      const card = document.createElement("li");
      card.className = "movie-card";
      card.dataset.id = movie.id;
      card.textContent = `${movie.title} (${movie.year})`;

      if (movie.watched) {
        card.classList.add("watched");
      }

      card.addEventListener("click", () => {
        movie.watched = !movie.watched;
        renderMovies();
      });
      list.append(card);
    });
  }

  document.querySelector("#add-btn").addEventListener("click", () => {
    movies.push({ id: 4, title: "Барбі", year: 2023, watched: false });
    renderMovies();
  });

  renderMovies();
}

//task 20.9
// У кожній картці є кнопка ✕. Клік по ✕ видаляє фільм, клік по назві — ні. Обробник — один, на <ul>, і він працює навіть після renderMovies().
// Що зробити в коді
// Один обробник click на #movie-list
// Якщо клікнули не по .del — нічого не роби
// Знайди картку: event.target.closest("li"), візьми її data-id
// Прибери фільм з масиву (filter) і виклич renderMovies()

{
  let movies = [
    { id: 1, title: "Дюна", year: 2021 },
    { id: 2, title: "Інтерстеллар", year: 2014 },
    { id: 3, title: "Тачки", year: 2006 },
  ];

  const list = document.querySelector("#movie-list");

  function renderMovies() {
    list.innerHTML = "";
    movies.forEach((movie) => {
      const card = document.createElement("li");
      card.className = "movie-card";
      card.dataset.id = movie.id;
      card.innerHTML =
        '<span class="title"></span> <button class="del">✕</button>';
      card.querySelector(".title").textContent = movie.title;
      list.append(card);
    });
  }

  list.addEventListener("click", (event) => {
    if (event.target.classList.contains("del")) {
      const movieCard = event.target.closest("li");
      const movieId = Number(movieCard.dataset.id);
      movies = movies.filter((movie) => movie.id !== movieId);
      renderMovies();
    }
  });

  renderMovies();
}