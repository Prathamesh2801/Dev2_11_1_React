console.log("Welcome to Movie JS Part ..");

// 1. Types of ways to store data .

// var : Globaly allow  to redeclare & reassign
// var movieName = "Inception";
// var movieName = "Interstellar";

// let :  allow  to  reassign
// let movieName = "Inception";
// movieName = "Interstellar";

// const : not allow to redeclare or reassign. used mainly for constant values in react js
// const movieName = "Inception";
// const movieName2 = "Interstellar";

// console.log("Movie Name : ", movieName);

// 2. Condition ( if - else , switch , ternary operators )

// if - else
// const rating = 1.5;
// if (rating >= 4.5) {
//     console.log("Excellent Movie");
// } else if (rating >= 3.5) {
//     console.log("Good Movie");
// } else {
//     console.log("Average Movie");
// }

// switch
// const rating = 4;
// switch (rating) {
//     case 5:
//         console.log("Excellent Movie");
//         break;
//     case 4:
//         console.log("Good Movie");
//         break;
//     default:
//         console.log("Average Movie");
// }

// ternary operators
// const rating = 4.5;
// const movieRating = rating >= 4.5 ? "Excellent Movie" : rating >= 3.5 ? "Good Movie" : "Average Movie";
// console.log("Movie Rating : ", movieRating);

// 3. Loops ( for , while , do-while )

// for loop
// for (let i = 0; i < 5; i++) {
//     console.log("Movie : ", i);
// }

// while loop
// let i = 0;
// while (i < 5) {
//     console.log("Movie : ", i);
//     i++;
// }

// do-while loop
// let i = 0;
// do {
//     console.log("Movie : ", i);
//     i++;
// } while (i < 5);

// 4. Functions ( Function writing Evolution : function declaration , function expression , arrow functions )
// function declaration
// function greet() {
//     console.log("Hello Movie Lovers!");
// }
// greet();

// function expression
// const greet = function() {
//     console.log("Hello Movie Lovers!");
// }
// greet();

// arrow functions
// const greet = () => {
//     console.log("Hello Movie Lovers!");
// }
// greet();

// 4.2 Functions with parameters and return type
// function add(a, b) {
//     return a + b;
// }
// console.log("Addition : ", add(5, 10));

// 5. Arrays
// const movies = ["Inception", "Interstellar", "The Dark Knight"];
// console.log("Movies : ", movies);
// console.log("First Movie : ", movies[0]);
// movies.push("Dunkirk");
// console.log("Movies after push : ", movies);
// movies.pop();
// console.log("Movies after pop : ", movies);

// 6. Objects
// const movie = {
//     title: "Inception",
//     director: "Christopher Nolan",
//     releaseYear: 2010,
//     rating: 4.8
// };
// console.log("Movie Object : ", movie);
// console.log("Movie Title : ", movie.title);
// movie.rating = 4.9;
// console.log("Updated Movie Object : ", movie);

// 7. Mini example : with functions , arrays , objects , loops and type literals.
// import { movies } from "./data.js";

// function getMovieDetails(movie) {
//   return `${movie.title} directed by ${movie.director} released in ${movie.releaseYear} has a rating of ${movie.rating}`;
// }
// movies.forEach((movie) => {
//   console.log(getMovieDetails(movie));
// });

import { medias } from "./data.js";

const mediaContainer = document.querySelector("#media-container");
const movieContainer = document.querySelector("#movie-container");
const seriesContainer = document.querySelector("#series-container");

const mediaData = medias;

const movieData = medias.filter((media) => media.category === "Movie");
const seriesData = medias.filter((media) => media.category === "Series");

function renderCards(data, container) {
  data.forEach((media) => {
    container.innerHTML += `<div class="card">
          <img src="${media.poster}" alt="${media.title}" />
          <div class="card-content">
            <h3>${media.title}</h3>
            <p> ${media.genre}</p>
          </div></div>`;
  });
}

if (mediaContainer) {
  renderCards(mediaData, mediaContainer);
}

if (movieContainer) {
  renderCards(movieData, movieContainer);
}

if (seriesContainer) {
  renderCards(seriesData, seriesContainer);
}
