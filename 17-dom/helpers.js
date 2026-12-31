import movies from "./movies.js";

export function generateId () {
    const nextId = Math.max(0, ...movies.map((movie) => movie.id)) + 1
    return nextId
};

export function formatMovie (movie) {
    const movieName = `${movie.title} (${movie.year})`;
    return movieName
};
