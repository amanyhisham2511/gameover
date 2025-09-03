import { Details } from "./details.module.js";
import { Ui } from "./ui.module.js";

export class Home {
  constructor() {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        this.changeActiveLink(link);
      });
    });
  this.loading = document.querySelector('.loading');
        this.details = document.getElementById('details');
        this.games =   document.getElementById('games');

    this.ui = new Ui();
    this.detailsSection = new Details();
   



    this.getGames("mmorpg").then(data => {
      this.ui.displayGames(data);
    });
  }

  async changeActiveLink(link) {
    document.querySelector('.navbar-nav .active').classList.remove("active");
    link.classList.add("active");

    const category = link.getAttribute('data-category');
    const categoryData = await this.getGames(category);

    this.ui.displayGames(categoryData);
  }
async getGames(cat) {
  this.loading.classList.remove('d-none');

  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'f614458d5dmshd20dc681e8b0c00p181274jsn8945252c9904',
      'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
    }
  };

  const api = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${cat}`, options);
  const response = await api.json();

  this.loading.classList.add('d-none');

  this.ui.displayGames(response)

  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener("click", () => {
    
        this.details.classList.remove("d-none");
       this.games.classList.add("d-none");

       new Details(card.data-id)
    });
  });

  
}

}

// import { Details } from "./details.module.js";
// import { Ui } from "./ui.module.js";

// export class Home {
//   constructor() {
//     document.querySelectorAll('.nav-link').forEach(link => {
//       link.addEventListener('click', () => {
//         this.changeActiveLink(link);
//       });
//     });
//  this.loading = document.querySelector('.loading');
//     this.details = document.getElementById('details');
//     this.games   = document.getElementById('games');
//     this.ui      = new Ui();

//     // عرض أول كاتيجوري (mmorpg)
//     this.getGames("mmorpg");
//   }

//   async changeActiveLink(link) {
//     document.querySelector('.navbar-nav .active').classList.remove("active");
//     link.classList.add("active");

//     const category = link.getAttribute('data-category');
//     await this.getGames(category);
//   }

//  async getGames(cat) {
//   this.loading.classList.remove('d-none');   // يظهر اللودنج

//   const options = {
//     method: 'GET',
//     headers: {
//       'x-rapidapi-key': 'f614458d5dmshd20dc681e8b0c00p181274jsn8945252c9904',
//       'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
//     }
//   };

//   try {
//     const api = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${cat}`, options);
//     const response = await api.json();

//     this.ui.displayGames(response);

//     // لما أضغط على أي كارت
//     document.querySelectorAll('.card').forEach((card) => {
//       card.addEventListener("click", () => {
//         const id = card.getAttribute("data-id");
//         this.details.classList.remove("d-none");
//         this.games.classList.add("d-none");
//        new Details( ui);

//       });
//     });

//   } catch (err) {
//     console.error("Error fetching games:", err);
//   } finally {
//     this.loading.classList.add('d-none');   // يخفي اللودنج في الآخر
//   }
// }

// }
