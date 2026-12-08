import React, { useState } from "react";
import { Search } from "lucide-react";
//import { BrowserRouter as Router, Route, Link, Routes } from "react-router-dom";
import { HashRouter as Router, Route, NavLink, Routes } from "react-router-dom";
//import { NavLink } from "react-router-dom";
import RecommendationsPage from "./RecommendationsPage"; // Nouvel import

const Navigation: React.FC = () => (
  <nav className="bg-gray-700 p-4">
    <ul className="flex space-x-4 justify-center">
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `text-lg font-semibold px-3 py-2 rounded transition-colors ${
              isActive
                ? "text-gray-700 bg-white underline"
                : "text-white hover:text-gray-700 hover:bg-white"
            }`
          }
        >
          Accueil
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/recommandations"
          className={({ isActive }) =>
            `text-lg font-semibold px-3 py-2 rounded transition-colors ${
              isActive
                ? "text-gray-700 bg-white underline"
                : "text-white hover:text-gray-700 hover:bg-white"
            }`
          }
        >
          Recommandations
        </NavLink>
      </li>
    </ul>
  </nav>
);

const CategoryGrid: React.FC<{ title: string; items: any[] }> = ({
  title,
  items,
}) => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold mb-4 pb-2 border-b border-gray-300">
      {title}
    </h2>
    {items.length > 0 ? (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gray-700 transition-colors"
          >
            <div className="bg-gray-700 w-16 h-16 mx-auto mb-2 rounded-full flex items-center justify-center">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 object-contain"
              />
            </div>
            <span className="text-sm">{item.name}</span>
          </a>
        ))}
      </div>
    ) : (
      <p>Aucun résultat trouvé</p>
    )}
  </div>
);
const HomePage: React.FC<{ searchTerm: string }> = ({ searchTerm }) => {
  const reseaux = [
    {
      name: "Twitch",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/w_1000,ar_1:1,c_fill,g_auto,e_art:hokusai/v1723994237/twitch_e4tgod.png",
      link: "https://www.twitch.tv/le7emestream",
    },
    {
      name: "Instagram",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/w_1000,ar_1:1,c_fill,g_auto,e_art:hokusai/v1723994237/instagram_dlcjdk.png",
      link: "https://www.instagram.com/le7emestream/",
    },
    {
      name: "TikTok",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1793051975/canva-ic%C3%B4ne-tik-tok-MAGzNtv5p7o_hjw2cg.webp",
      link: "https://www.tiktok.com/@le7emestream",
    },
    {
      name: "YouTube",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/w_1000,ar_1:1,c_fill,g_auto,e_art:hokusai/v1723994237/youtube_ydfurt.jpg",
      link: "https://www.youtube.com/@le7emestream",
    },
  ];


  const jeux = [
    {
      name: "Le 7ème Buzzer",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1758307886/pngtree-round-big-warning-buzzer-red-alarm-signal-png-image_13060358_pyvi8f.png",
      link: "https://le7emebuzzer.netlify.app/",
    },
    {
      name: "Le 7ème Robot",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1763585898/robot_kn7rgm.png",
      link: "https://le7emerobot.netlify.app/",
    },
    {
      name: "Skribbl.io",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1723994237/skribbl_jm3y1d.png",
      link: "https://skribbl.io/",
    },
    {
      name: "Gartic Phone",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/w_1000,ar_1:1,c_fill,g_auto,e_art:hokusai/v1723994236/garticphone_rtlr9u.png",
      link: "https://garticphone.com/fr",
    },
    {
      name: "Mr. Troove",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1723994236/mrtrouve_sxwvfe.png",
      link: "https://www.mrtroove.com/fr",
    },
    {
      name: "1 Jour 1 Film",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1723994237/1jour1film_cwhff2.jpg",
      link: "https://1jour1film.fr/",
    },
    {
      name: "Pixel Movie",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725992309/png-clipart-computer-icons-clapperboard-domain-name-internet-reel-angle-text-thumbnail_jmuqxp.png",
      link: "https://pixelmovie.github.io/",
    },
    {
      name: "Bandes Rythmo - Romandub",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1732646877/rythmo.webp",
      link: "https://www.youtube.com/@RomandubCH",
    },
    {
      name: "Binge Watcher",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1780422032/binge_xbqkhi.jpg",
      link: "https://bingewatcher.org/fr/",
    },
    {
      name: "Movie Guessr",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1790616367/Capture_d_%C3%A9cran_2026-09-28_192545_yxoi6e.png",
      link: "https://movieguessr.fr/",
    },
    {
      name: "Moviespot",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1790616222/images_qzuqv3.png",
      link: "https://allspot.net/moviespot",
    }
  ];

  const outils = [
    {
      name: "Allociné",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1723994236/allocine_txqku0.png",
      link: "https://www.allocine.fr/",
    },
    {
      name: "SensCritique",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1723994236/senscritique_zcptyn.png",
      link: "https://www.senscritique.com/",
    },
    {
      name: "Box Office",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1723994236/boxoffice_qnhctz.png",
      link: "http://cine-directors.net/boxoff.html",
    },
    {
      name: "La 7ème Roulette",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1793047963/419465_tncpgu.png",
      link: "https://ayoublk.github.io/la7emeroulette/",
    },
  ];

  const letterboxd = [
    {
      name: "Lilian",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1759870005/lettre-l_jfntyq.png",
      link: "https://letterboxd.com/le7emestream/",
    },
    {
      name: "Gaétan",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1759870002/lettre-g_o67kox.png",
      link: "https://letterboxd.com/goutegoute/",
    },
    {
      name: "Jacou",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1759870000/lettre-j_arak3d.png",
      link: "https://letterboxd.com/larrylerappeur/",
    },
    {
      name: "Zuko",
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1759870137/lettre-z_zlspxh.png",
      link: "https://letterboxd.com/ayoubllk/",
    },
  ];

  const filterItems = (items: any[]) => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  };

  return (
    <main className="container mx-auto p-4">
      <CategoryGrid title="Réseaux" items={filterItems(reseaux)} />
      <CategoryGrid title="Jeux" items={filterItems(jeux)} />
      <CategoryGrid title="Outils" items={filterItems(outils)} />
      <CategoryGrid title="Nos Letterboxd" items={filterItems(letterboxd)} />
    </main>
  );
};

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Router>
      <div className="bg-gray-900 text-gray-100 min-h-screen">
        <header className="bg-gray-800 shadow-md">
          <div className="container mx-auto px-4 py-3 flex items-center">
            <img
              src="https://res.cloudinary.com/dlctcsxdg/image/upload/v1723994809/Design_sans_titre_5_wpdiwv.png"
              alt="Le 7ème Stream Logo"
              className="h-10"
            />
            <nav className="flex-grow">
              <ul className="flex justify-center space-x-8">
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `px-4 py-2 rounded-full transition-all duration-300 text-sm uppercase tracking-wide ${
                        isActive
                          ? "bg-white text-gray-800 font-bold shadow-lg"
                          : "text-gray-300 hover:bg-gray-700 hover:text-white"
                      }`
                    }
                  >
                    Accueil
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/recommandations"
                    className={({ isActive }) =>
                      `px-4 py-2 rounded-full transition-all duration-300 text-sm uppercase tracking-wide ${
                        isActive
                          ? "bg-white text-gray-800 font-bold shadow-lg"
                          : "text-gray-300 hover:bg-gray-700 hover:text-white"
                      }`
                    }
                  >
                    Recommandations
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="container mx-auto px-4 py-4">
                  <div className="flex justify-end">
                    <div className="relative w-64">
                      <input
                        type="text"
                        placeholder="Rechercher..."
                        className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-700 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                </div>
                <HomePage searchTerm={searchTerm} />
              </>
            }
          />
          <Route path="/recommandations" element={<RecommendationsPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
