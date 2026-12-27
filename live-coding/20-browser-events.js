console.log("Завдання: 20.5");
// «Додати» лише з назвою:
// Кнопка «Додати» неактивна, поки в полі немає назви.
// Пробіли не рахуються.
// Так порожній фільм у список просто не потрапить.

// Що має статися — перевір сама в сторінці нижче
// Відкрий сторінку
// кнопка «Додати» сіра, не клікається
// Надрукуй «Барбі»
// кнопка стане активною
// Зітри все й постав кілька пробілів
// кнопка знову сіра

// Що зробити в коді
// На старті кнопка вимкнена: addBtn.disabled = true
// На подію input поля: вмикай кнопку, лише якщо в полі є текст (без пробілів по краях)
// Перевір у прев'ю: друкуй і стирай

{
  const movies = [
    { id: 1, title: "Дюна", year: 2021 },
    { id: 2, title: "Інтерстеллар", year: 2014 },
    { id: 3, title: "Тачки", year: 2006 },
  ];

  const list = document.querySelector("#movie-list");
  const titleInput = document.querySelector("#title-input");
  const addBtn = document.querySelector("#add-btn");

  addBtn.disabled = true;

  function renderMovies() {
    list.innerHTML = "";
    movies.forEach((movie) => {
      const card = document.createElement("li");
      card.className = "movie-card";
      card.textContent = movie.title;
      list.append(card);
    });
  }

  addBtn.addEventListener("click", () => {
    movies.push({
      id: movies.length + 1,
      title: titleInput.value.trim(),
      year: 2024,
    });
    renderMovies();
  });

  titleInput.addEventListener("input", (event) => {
    const inputValue = event.target.value.trim();
    addBtn.disabled = inputValue === "";
  });

  renderMovies();
}

console.log("Завдання: 20.6");
// Додати на Enter
// Фільм додається і кнопкою, і клавішею Enter у полі. Після додавання поле очищається. Порожню назву не додаємо.

// Що має статися — перевір сама в сторінці нижче
// Надрукуй «Барбі» і натисни Enter
// «Барбі» з'явиться в списку, поле очиститься
// Надрукуй щось і натисни іншу клавішу
// нічого не додасться
// Впиши назву й натисни «Додати»
// фільм теж додасться
// Залиш у полі лише пробіли й натисни Enter
// нічого не додасться

// Що зробити в коді
// Винеси додавання в функцію addMovie(): перевірка на порожнє → push → renderMovies() → очистити поле
// Кнопка: click → addMovie
// Поле: keydown → якщо event.key === "Enter", виклич addMovie()

{
  const movies = [
    { id: 1, title: "Дюна", year: 2021 },
    { id: 2, title: "Інтерстеллар", year: 2014 },
    { id: 3, title: "Тачки", year: 2006 },
  ];

  const list = document.querySelector("#movie-list");
  const titleInput = document.querySelector("#title-input");
  const addBtn = document.querySelector("#add-btn");

  function renderMovies() {
    list.innerHTML = "";
    movies.forEach((movie) => {
      const card = document.createElement("li");
      card.className = "movie-card";
      card.textContent = movie.title;
      list.append(card);
    });
  }

  function addMovie() {
    const title = titleInput.value.trim();
    if (title === "") {
      return;
    } else {
      movies.push({ id: movies.length + 1, title: title });
      renderMovies();
      titleInput.value = "";
    }
  }

  addBtn.addEventListener("click", addMovie);

  titleInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") addMovie();
  });
  renderMovies();
}
