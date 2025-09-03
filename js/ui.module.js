// export class Ui {
//   constructor() {}
//   displayGames(data) {
//     let gameBox = '';

//     for (let i = 0; i < data.length; i++) {
//       gameBox += `
//       <div class="col">
//         <div data-id="${data[i].id}" class="h-100 card bg-transparent" role="button">
//           <div class="card-body text-white">
//             <figure class="position-relative">
//               <img src="${data[i].thumbnail}" class="card-img-top object-fit-cover h-100" alt="">
//             </figure>
//             <figcaption>
//               <div class="hstack justify-content-between">
//                 <h3 class="h6 small">${data[i].title}</h3>
//                 <span class="badge text-bg-primary p-2">Free</span>
//               </div>
//               <p class="card-text small text-center opacity-50">
//                 ${data[i].short_description.split(" ", 8).join(" ")}
//               </p>
//             </figcaption>
//           </div>
//           <footer class="card-footer small hstack justify-content-between">
//             <span class="badge badge-color">${data[i].genre}</span>
//             <span class="badge badge-color">${data[i].platform}</span>
//           </footer>
//         </div>
//       </div>
//       `;
//     }

//     document.getElementById("gameData").innerHTML = gameBox;
//   }

//   // عرض تفاصيل اللعبة
//   displayDetails(data) {
//     const detailsBox = `
//       <div class="col-md-4">
//         <img src="${data.thumbnail}" class="w-100" alt="image details">
//       </div>
//       <div class="col-md-8">
//         <h3> Title : ${data.title} </h3>
//         <p>Category : <span class="badge text-bg-info">${data.genre}</span></p> 
//         <p>Platform : <span class="badge text-bg-info">${data.platform}</span></p> 
//         <p>Status : <span class="badge text-bg-info">${data.status}</span></p> 
//         <p class="small">${data.description}</p>
//         <a class="btn btn-outline-warning" target="_blank" href="${data.game_url}">Show Game</a>
//       </div>
//     `;

//     document.getElementById("detailscontent").innerHTML = detailsBox;

//     // إظهار صفحة التفاصيل وإخفاء الألعاب
//     document.getElementById("details").classList.remove("d-none");
//     document.getElementById("games").classList.add("d-none");
//   }
// }





export class Ui {
  constructor() {}

  // عرض الألعاب
  displayGames(data) {
    let gameBox = '';

    for (let i = 0; i < data.length; i++) {
      gameBox += `
      <div class="col">
        <div data-id="${data[i].id}" class="h-100 card bg-transparent game-card" role="button">
          <div class="card-body text-white">
            <figure class="position-relative">
              <img src="${data[i].thumbnail}" class="card-img-top object-fit-cover h-100" alt="">
            </figure>
            <figcaption>
              <div class="hstack justify-content-between">
                <h3 class="h6 small">${data[i].title}</h3>
                <span class="badge text-bg-primary p-2">Free</span>
              </div>
              <p class="card-text small text-center opacity-50">
                ${data[i].short_description.split(" ", 8).join(" ")}
              </p>
            </figcaption>
          </div>
          <footer class="card-footer small hstack justify-content-between">
            <span class="badge badge-color">${data[i].genre}</span>
            <span class="badge badge-color">${data[i].platform}</span>
          </footer>
        </div>
      </div>
      `;
    }

    document.getElementById("gameData").innerHTML = gameBox;
  }

  // عرض تفاصيل اللعبة
  displayDetails(data) {
    const detailsBox = `
      <div class="col-md-4">
        <img src="${data.thumbnail}" class="w-100" alt="image details">
      </div>
      <div class="col-md-8">
        <h3> Title : ${data.title} </h3>
        <p>Category : <span class="badge text-bg-info">${data.genre}</span></p> 
        <p>Platform : <span class="badge text-bg-info">${data.platform}</span></p> 
        <p>Status : <span class="badge text-bg-info">${data.status}</span></p> 
        <p class="small">${data.description}</p>
        <a class="btn btn-outline-warning" target="_blank" href="${data.game_url}">Show Game</a>
      </div>
    `;

    document.getElementById("detailscontent").innerHTML = detailsBox;

    // إظهار صفحة التفاصيل وإخفاء الألعاب
    document.getElementById("details").classList.remove("d-none");
    document.getElementById("games").classList.add("d-none");
  }
}


