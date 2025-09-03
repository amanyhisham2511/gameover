// import { Ui } from "./ui.module.js";

// export class Details {
//   constructor(id, ui) {
//     this.ui = ui;

//     document.getElementById("btnClose").addEventListener("click", () => {
//       document.getElementById("details").classList.add("d-none");
//       document.getElementById("games").classList.remove("d-none");
//     });

//     this.getDetails(id);
//   }

//   async getDetails(id) {
//     document.getElementById("loading").classList.remove("d-none");

//     const options = {
//       method: "GET",
//       headers: {
//         "x-rapidapi-key": "f614458d5dmshd20dc681e8b0c00p181274jsn8945252c9904",
//         "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
//       }
//     };

//     const api = await fetch(
//       `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
//       options
//     );

//     const response = await api.json();

//     this.ui.displayDetails(response);

//     document.getElementById("loading").classList.add("d-none");
//   }
// }





// import { Ui } from "./ui.module.js";

// export class Details {
//   constructor(id, ui) {
//     this.ui = ui;
//     this.getDetails(id);

//     // زرار الإغلاق
//     document.getElementById("btnClose").addEventListener("click", () => {
//       document.getElementById("details").classList.add("d-none");
//       document.getElementById("games").classList.remove("d-none");
//     });

//     this.getDetails();
//   }

//   async getDetails(id) {

//       this.loading.classList.remove('d-none');




//   const options = {
//     method: 'GET',
//     headers: {
//       'x-rapidapi-key': 'f614458d5dmshd20dc681e8b0c00p181274jsn8945252c9904',
//       'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
//     }
//   };

//   const api = await fetch(
//     `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
//     options
//   );

//   const response = await api.json();

//     this.loading.classList.add('d-none');

//   console.log(response);
//   this.ui.displayDetails(response);
// }




// }

import { Ui } from "./ui.module.js";

export class Details {
  constructor(ui) {
    this.ui = ui;
    this.loading = document.getElementById("loading"); // عنصر اللودينج

    // زرار الإغلاق
    document.getElementById("btnClose").addEventListener("click", () => {
      document.getElementById("details").classList.add("d-none");
      document.getElementById("games").classList.remove("d-none");
    });
  }

  async getDetails(id) {
    try {
      this.loading.classList.remove("d-none");

      const options = {
        method: "GET",
        headers: {
          "x-rapidapi-key": "f614458d5dmshd20dc681e8b0c00p181274jsn8945252c9904",
          "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
        }
      };

      const api = await fetch(
        `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
        options
      );
      const response = await api.json();

      this.loading.classList.add("d-none");

      this.ui.displayDetails(response);
    } catch (err) {
      this.loading.classList.add("d-none");
      console.error("Error fetching details:", err);
    }
  }
}









