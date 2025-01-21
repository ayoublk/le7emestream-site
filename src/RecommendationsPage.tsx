import { Search, Filter, ChevronDown } from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";

type ContentType =
  | "Tous"
  | "Films"
  | "Séries"
  | "Animés"
  | "Vidéos"
  | "Sites"
  | "Podcasts"
  | "Livres";
type Tag = string;

type Recommendation = {
  id: number;
  title: string;
  type: ContentType;
  tags: Tag[];
  image: string;
  addedDate: Date;
  link: string;
};

const typeColors: Record<ContentType, string> = {
  Tous: "bg-gradient-to-r from-gray-600 to-gray-500",
  Films: "bg-gradient-to-r from-red-600 to-red-500",
  Séries: "bg-gradient-to-r from-blue-600 to-blue-500",
  Animés: "bg-gradient-to-r from-green-600 to-green-500",
  Vidéos: "bg-gradient-to-r from-yellow-600 to-yellow-500",
  Sites: "bg-gradient-to-r from-orange-600 to-orange-500",
  Podcasts: "bg-gradient-to-r from-purple-600 to-purple-500",
  Livres: "bg-gradient-to-r from-pink-600 to-pink-500",
};

const truncateTag = (tag: string, maxLength: number = 15) => {
  return tag.length > maxLength ? tag.substring(0, maxLength - 3) + "..." : tag;
};

const RecommendationCard: React.FC<{ recommendation: Recommendation }> = ({
  recommendation,
}) => (
  <a
    href={recommendation.link}
    target="_blank"
    rel="noopener noreferrer"
    className="block rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 
               bg-gradient-to-br from-gray-800 to-gray-900 backdrop-blur-sm
               border border-white/20 group cursor-pointer transform hover:scale-105
               w-full h-88 relative"
  >
    <div className="relative h-44">
      {" "}
      {/* Augmentation légère de la hauteur de l'image */}
      <img
        src={recommendation.image}
        alt={recommendation.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    <div className="p-5 h-44 flex flex-col justify-between">
      {" "}
      {/* Augmentation du padding et ajustement de la hauteur */}
      <div className="flex flex-col h-full">
        <h3
          className="text-xl font-bold mb-2 text-white group-hover:text-white/90 transition-colors duration-300 line-clamp-2"
          title={recommendation.title}
        >
          {recommendation.title}
        </h3>
        <div
          className="mt-auto flex flex-wrap gap-2 overflow-hidden"
          style={{ maxHeight: "4.5em" }}
        >
          {" "}
          {/* Ajustement de l'espacement des tags */}
          {recommendation.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="inline-block bg-black/50 text-white rounded-full px-3 py-1 text-sm font-semibold backdrop-blur-sm truncate hover:bg-black/70"
              style={{ maxWidth: "100%" }}
              title={tag}
            >
              {truncateTag(tag)}
            </span>
          ))}
        </div>
      </div>
      <p className="text-sm text-white/80 group-hover:text-white transition-colors duration-300 mt-2">
        Ajouté le {recommendation.addedDate.toLocaleDateString()}
      </p>
    </div>
    <div
      className={`absolute bottom-0 right-0 w-10 h-28 flex items-center justify-center 
                     bg-gradient-to-t ${typeColors[recommendation.type]} rounded-tl-lg`}
    >
      <span
        className="transform -rotate-90 text-white text-sm font-bold whitespace-nowrap 
                       uppercase tracking-wider"
        style={{ textShadow: "0 0 3px rgba(0,0,0,0.5)" }}
      >
        {recommendation.type}
      </span>
    </div>
  </a>
);

const RecommendationsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ContentType>("Tous");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTags, setActiveTags] = useState<Tag[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(15);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const observer = useRef<IntersectionObserver | null>(null);

  // Exemple de données
  const recommendations: Recommendation[] = [
    {
      id: 1,
      title: "Raging Grace",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975693/raginggrace_jlgw9n.webp",
      addedDate: new Date("2024-07-23"),
      link: "https://www.youtube.com/watch?v=pLAG8Qs2w1c",
    },
    {
      id: 2,
      title: "Chungking Express",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975767/chungkingexpress_tsamwz.webp",
      addedDate: new Date("2024-07-16"),
      link: "https://www.youtube.com/watch?v=OPCug9jyG9k",
    },
    {
      id: 3,
      title: "Les garçons et Guillaume à table !",
      type: "Films",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975718/garcons-guillaume1_abie9n.webp",
      addedDate: new Date("2024-06-04"),
      link: "https://www.youtube.com/watch?v=t6ED2tWZJGc",
    },
    {
      id: 4,
      title: "Furiosa & Mad Max : la recette secrète de leur succès",
      type: "Vidéos",
      tags: ["Documentaire"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975794/madmaxlemonde_aarv5c.webp",
      addedDate: new Date("2024-04-21"),
      link: "https://www.youtube.com/watch?v=Z9rNLM8e2KI&t=3s",
    },
    {
      id: 5,
      title: "A Wounded Fawn",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975738/woundedfawn_xjuyc5.webp",
      addedDate: new Date("2024-05-14"),
      link: "https://www.youtube.com/watch?v=Ddx78lV-fps&ab_channel=Shudder",
    },
    {
      id: 6,
      title: "DVDFilmsBonus",
      type: "Vidéos",
      tags: ["Documentaire"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975709/dvdfilmsbonus_fcp4j7.webp",
      addedDate: new Date("2024-04-23"),
      link: "https://www.youtube.com/@dvdfilmbonus3677",
    },
    {
      id: 7,
      title: "L'heure du loup",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975714/8549-cover_large_erh5tm.webp",
      addedDate: new Date("2024-04-16"),
      link: "https://www.youtube.com/watch?v=i1M61nFZLGQ&t=33s",
    },
    {
      id: 8,
      title: "Redline",
      type: "Films",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975694/redline_i8r0dt.webp",
      addedDate: new Date("2024-04-09"),
      link: "https://www.youtube.com/watch?v=2LlO6ikwTVI",
    },
    {
      id: 9,
      title: "Attack in the Block",
      type: "Films",
      tags: ["S-F"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975745/attackintheblock_jajhck.webp",
      addedDate: new Date("2024-04-02"),
      link: "https://www.youtube.com/watch?v=iqEDIsBpiac",
    },
    {
      id: 10,
      title: "Slumdog Millionaire",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975696/slumdog-millionaire_xn2axd.webp",
      addedDate: new Date("2024-03-26"),
      link: "https://www.youtube.com/watch?v=mpAlersIApg",
    },
    {
      id: 11,
      title: "Duel",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975709/duel_cmhzpm.webp",
      addedDate: new Date("2024-03-19"),
      link: "https://www.youtube.com/watch?v=8m9aeCeHbiQ",
    },
    {
      id: 12,
      title: "Shogun",
      type: "Séries",
      tags: ["Historique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975695/shogun_xhou6p.webp",
      addedDate: new Date("2024-03-19"),
      link: "https://www.youtube.com/watch?v=zDHrR28wvUo",
    },
    {
      id: 13,
      title: "Jujutsu Kaisen - Saison 2",
      type: "Animés",
      tags: ["Fantastique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975778/jujutsukaisen_y80gig.webp",
      addedDate: new Date("2024-03-05"),
      link: "https://www.youtube.com/watch?v=tyHJnam1XrA",
    },
    {
      id: 14,
      title: "Good Time",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975744/good_time_sr9abq.webp",
      addedDate: new Date("2024-02-20"),
      link: "https://www.youtube.com/watch?v=AVyGCxHZ_Ko",
    },
    {
      id: 15,
      title: "Soyez sympas, rembobinez",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975697/soyez-sympas-rembobinez_omcaqw.webp",
      addedDate: new Date("2024-02-13"),
      link: "https://www.youtube.com/watch?v=YEuXX1mVIHY",
    },
    {
      id: 16,
      title: "Arnaques, Crimes et Botanique",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975701/arnaquescrimesbotanique_cflij8.webp",
      addedDate: new Date("2024-01-30"),
      link: "https://www.youtube.com/watch?v=QFDeG0RF-tU",
    },
    {
      id: 17,
      title: "Jawan",
      type: "Films",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975783/jawan_g4s0yk.webp",
      addedDate: new Date("2024-01-23"),
      link: "https://www.youtube.com/watch?v=MWOlnZSnXJo&t=17s",
    },
    {
      id: 18,
      title: "Happy Together",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975720/happytogether_ufdobu.webp",
      addedDate: new Date("2024-01-16"),
      link: "https://www.youtube.com/watch?v=5VPvFaAWX9U",
    },
    {
      id: 19,
      title: "Paddington",
      type: "Films",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975778/paddington_xbu25j.webp",
      addedDate: new Date("2023-12-19"),
      link: "https://www.youtube.com/watch?v=07Um1PY_P4o",
    },
    {
      id: 20,
      title: "I Love You Philip Morris",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975734/iloveyouphilippmorris_ilgsnc.webp",
      addedDate: new Date("2023-12-12"),
      link: "https://www.youtube.com/watch?v=wzWB9KHgaiE",
    },
    {
      id: 21,
      title: "Mademoiselle",
      type: "Films",
      tags: ["Romance"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975726/Mademoiselle_gokkzp.webp",
      addedDate: new Date("2023-12-12"),
      link: "https://www.youtube.com/watch?v=kPb2XzlRVj8&t=1s",
    },
    {
      id: 22,
      title: "The Bear",
      type: "Séries",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975781/thebear_kcgcgg.webp",
      addedDate: new Date("2023-12-12"),
      link: "https://www.youtube.com/watch?v=y-cqqAJIXhs",
    },
    {
      id: 23,
      title: "The Visit",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975758/thevisit_z272jf.webp",
      addedDate: new Date("2023-12-05"),
      link: "https://www.youtube.com/watch?v=YfQnRjkuvaY",
    },
    {
      id: 24,
      title: "Pride",
      type: "Films",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975693/pride_hnlolk.webp",
      addedDate: new Date("2023-12-05"),
      link: "https://www.youtube.com/watch?v=kZfFvsKDuUU",
    },
    {
      id: 25,
      title: "Crisis Jung",
      type: "Séries",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975708/crisisjung_cdd1e5.webp",
      addedDate: new Date("2023-12-05"),
      link: "https://www.youtube.com/watch?v=idb6piuKIug",
    },
    {
      id: 26,
      title: "Père Nöel : Origines",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975800/pere-noel-origines_lkk8bn.webp",
      addedDate: new Date("2023-12-05"),
      link: "https://www.youtube.com/watch?v=I0FlgQ9XXkM",
    },
    {
      id: 27,
      title: "Hunt for the Wilderpeople",
      type: "Films",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975755/huntforthewilderpeople_lop5eu.webp",
      addedDate: new Date("2023-11-21"),
      link: "https://www.youtube.com/watch?v=dPaU4Gymt3E",
    },
    {
      id: 28,
      title: "After Life",
      type: "Séries",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975699/afterlife_fdb6yt.webp",
      addedDate: new Date("2023-11-21"),
      link: "https://www.youtube.com/watch?v=eIGGKSHMQOM&ab_channel=Netflix",
    },
    {
      id: 29,
      title: "Inside Jamel Comedy Club",
      type: "Séries",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975712/insidejamelcomedyclub_zbhuzx.webp",
      addedDate: new Date("2023-11-14"),
      link: "https://www.youtube.com/watch?v=BRUS4B29NKU",
    },
    {
      id: 30,
      title: "La nuit où Laurent Gaudreault s'est reveillé",
      type: "Séries",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975763/lanuitoulaurentgaudreaultsestreveille_opx4sp.webp",
      addedDate: new Date("2023-11-14"),
      link: "https://youtu.be/aMQPGbowIAg?si=-P4jBe0q4N81uGjO",
    },
    {
      id: 31,
      title: "Le Théorème de Marguerite",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975735/theorememarguerite_rvmnuz.webp",
      addedDate: new Date("2023-11-14"),
      link: "https://www.youtube.com/watch?v=u355hd20X50",
    },
    {
      id: 32,
      title: "Master & Commander : De l'autre côté du Monde",
      type: "Films",
      tags: ["Historique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975800/masterandcommander_hmafb5.webp",
      addedDate: new Date("2023-11-14"),
      link: "https://www.youtube.com/watch?v=9kfnms64D7c",
    },
    {
      id: 33,
      title: "It Follows",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975713/itfollows_i0ackx.webp",
      addedDate: new Date("2023-10-31"),
      link: "https://www.youtube.com/watch?v=HkZYbOH0ujw",
    },
    {
      id: 34,
      title: "Men",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975794/menhorreur_mj3rsp.webp",
      addedDate: new Date("2023-10-31"),
      link: "https://www.youtube.com/watch?v=HKJ4Thgk1Js",
    },
    {
      id: 35,
      title: "En Place",
      type: "Séries",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975710/enplace_x2fjvt.webp",
      addedDate: new Date("2023-10-24"),
      link: "https://www.youtube.com/watch?v=pfnDDf3Aeqk",
    },
    {
      id: 36,
      title: "La femme de mon frère",
      type: "Films",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975747/la-femme-de-mon-frere-1_v7ndfz.webp",
      addedDate: new Date("2023-10-24"),
      link: "https://www.youtube.com/watch?v=6D1Rv2yOplU",
    },
    {
      id: 37,
      title: "Andor",
      type: "Séries",
      tags: ["S-F"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975700/andor_ozjtl6.webp",
      addedDate: new Date("2023-10-24"),
      link: "https://youtu.be/cKOegEuCcfw",
    },
    {
      id: 38,
      title: "Underwater",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975717/underwater_delyfh.webp",
      addedDate: new Date("2023-10-17"),
      link: "https://www.youtube.com/watch?v=jCFWEzIVILc",
    },
    {
      id: 39,
      title: "Ratatoing",
      type: "Films",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975693/ratatoing_ietgnf.webp",
      addedDate: new Date("2023-10-17"),
      link: "https://www.youtube.com/watch?v=rEH5Pa93_AQ",
    },
    {
      id: 40,
      title: "Love, Death & Robots",
      type: "Séries",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975790/lovedeathrobots_nvnm6n.webp",
      addedDate: new Date("2023-10-17"),
      link: "https://www.youtube.com/watch?v=wUFwunMKa4E",
    },
    {
      id: 41,
      title: "Le Bon, la Brute et le Cinglé",
      type: "Films",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975767/le_bon_la_brute_et_le_cingle_dgzjdg.webp",
      addedDate: new Date("2023-10-10"),
      link: "https://www.youtube.com/watch?v=6Tk80iXCspM",
    },
    {
      id: 42,
      title: "Deux Soeurs",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975742/2_soeurs_ip4scc.webp",
      addedDate: new Date("2023-10-10"),
      link: "https://www.youtube.com/watch?v=4YmCIp4qlGg",
    },
    {
      id: 43,
      title: "Apocalypto",
      type: "Films",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975701/apocalypto_s1sd0b.webp",
      addedDate: new Date("2023-09-19"),
      link: "https://www.youtube.com/watch?v=ngWBddVNVZs",
    },
    {
      id: 44,
      title: "I See You",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975743/iseeyou_mmqblm.webp",
      addedDate: new Date("2023-09-19"),
      link: "https://www.youtube.com/watch?v=Rpi3kXhhces&t=79s",
    },
    {
      id: 45,
      title: "Sur le chemin de la rédemption",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975716/surlechemindelaredemption_krbcjh.webp",
      addedDate: new Date("2023-09-19"),
      link: "https://www.youtube.com/watch?v=hCF5Y8dQpR4",
    },
    {
      id: 46,
      title: "Erased",
      type: "Animés",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975711/erased_psw7px.webp",
      addedDate: new Date("2023-08-29"),
      link: "https://www.youtube.com/watch?v=Fjm2Y8qvzns",
    },
    {
      id: 47,
      title: "Le Dernier Duel",
      type: "Films",
      tags: ["Historique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975782/Le_Dernier_Duel_qngdr9.webp",
      addedDate: new Date("2023-08-29"),
      link: "https://www.youtube.com/watch?v=pzk42o_7y5c",
    },
    {
      id: 48,
      title: "La Favorite",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975762/lafavorite_wqysle.webp",
      addedDate: new Date("2023-07-04"),
      link: "https://www.youtube.com/watch?v=ouookVWF7yI",
    },
    {
      id: 49,
      title: "500 jours ensemble",
      type: "Films",
      tags: ["Romance"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975725/500joursensemble_vjkdtv.webp",
      addedDate: new Date("2023-07-04"),
      link: "https://www.youtube.com/watch?v=DLbCGDcPr5Q",
    },
    {
      id: 50,
      title: "La Ligne Rouge",
      type: "Films",
      tags: ["Guerre"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975784/lalignerouge_z38wvd.webp",
      addedDate: new Date("2023-07-04"),
      link: "https://www.youtube.com/watch?v=y4ChQPbqlKw",
    },
    {
      id: 51,
      title: "Les Chatouilles",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975789/leschatouilles_zum7mv.webp",
      addedDate: new Date("2023-07-04"),
      link: "https://www.youtube.com/watch?v=yUH9uzAh_wc&t=1s",
    },
    {
      id: 52,
      title: "Le Daim",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975787/ledaim_swm5oe.webp",
      addedDate: new Date("2023-06-20"),
      link: "https://www.youtube.com/watch?v=Js5wxmlGqio",
    },
    {
      id: 53,
      title: "Virgin Suicides",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975727/virginsuicides_uebhgb.webp",
      addedDate: new Date("2023-06-20"),
      link: "https://www.youtube.com/watch?v=oEt-YazAoOI",
    },
    {
      id: 54,
      title: "The Beauty Of",
      type: "Vidéos",
      tags: ["Culture"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975729/thebeeautyof_egjn3y.webp",
      addedDate: new Date("2023-06-20"),
      link: "https://www.youtube.com/watch?v=PZgamsxGtiM",
    },
    {
      id: 55,
      title: "Snow Therapy",
      type: "Films",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975697/snowtherapy_ffwoua.webp",
      addedDate: new Date("2023-06-13"),
      link: "https://www.youtube.com/watch?v=4PaBVyzC_H4",
    },
    {
      id: 56,
      title: "La Cité de Dieu",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975765/lacit%C3%A9dedieu_ij2kdo.webp",
      addedDate: new Date("2023-06-13"),
      link: "https://www.youtube.com/watch?v=XJwVYdCt6h0",
    },
    {
      id: 57,
      title: "Jusqu'à la garde",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975741/jusqua-la-garde_rpnhhr.webp",
      addedDate: new Date("2023-06-13"),
      link: "https://www.youtube.com/watch?v=3y1xokc7FeE",
    },
    {
      id: 58,
      title: "Goodnight Mommy",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975770/goodnightmommy_cgj7mp.webp",
      addedDate: new Date("2023-06-13"),
      link: "https://www.youtube.com/watch?v=DzSsE5t7JNk",
    },
    {
      id: 59,
      title: "Omerta",
      type: "Séries",
      tags: ["Documentaire"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975752/omerta_f3zx7k.webp",
      addedDate: new Date("2023-06-06"),
      link: "https://www.youtube.com/watch?v=WW_wcLTWlS0",
    },
    {
      id: 60,
      title: "Bojack Horseman",
      type: "Séries",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975704/bojackhorseman_qrb5fd.webp",
      addedDate: new Date("2023-06-06"),
      link: "https://www.youtube.com/watch?v=HEZJKqeJI7s",
    },
    {
      id: 61,
      title: "La fille du train",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975784/lafilledutrain_wmvgps.webp",
      addedDate: new Date("2023-06-06"),
      link: "https://www.youtube.com/watch?v=KkoEE1i0CX8",
    },
    {
      id: 62,
      title: "Samuraï Champloo",
      type: "Animés",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975715/Samurai-Champloo02_nhzllp.webp",
      addedDate: new Date("2023-05-30"),
      link: "https://www.youtube.com/watch?v=xWKzbhAUeZE",
    },
    {
      id: 63,
      title: "Sakamoto Days",
      type: "Livres",
      tags: ["Manga", "Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975758/sakamotodays_fmlcij.webp",
      addedDate: new Date("2023-05-30"),
      link: "https://www.youtube.com/watch?v=9qT_AQor5Vw",
    },
    {
      id: 64,
      title: "Bugsy Malone",
      type: "Films",
      tags: ["Comédie musicale"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975705/bugsymalone_rqfv25.webp",
      addedDate: new Date("2023-05-30"),
      link: "https://www.youtube.com/watch?v=Xf5z6KsOg8s",
    },
    {
      id: 65,
      title: "Summertime",
      type: "Films",
      tags: ["Comédie musicale"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975749/summertime_g1ooer.webp",
      addedDate: new Date("2023-05-23"),
      link: "https://youtu.be/T4V_3Nzx0Kg",
    },
    {
      id: 66,
      title: "The White Lotus",
      type: "Séries",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725976043/thewhitelotus_g9dm4z.webp",
      addedDate: new Date("2023-05-23"),
      link: "https://youtu.be/TGLq7_MonZ4",
    },
    {
      id: 67,
      title: "La fabrique du mensonge : affaire Johnny Depp / Amber Heard",
      type: "Séries",
      tags: ["Documentaire"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975762/lafabriquedumensonge_xn8v4o.webp",
      addedDate: new Date("2023-05-09"),
      link: "https://www.youtube.com/watch?v=tfrOEkOJcdQ",
    },
    {
      id: 68,
      title: "Mr Robot",
      type: "Séries",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975721/mrrobot_gbampn.webp",
      addedDate: new Date("2023-05-09"),
      link: "https://www.youtube.com/watch?v=uml6bz9ygxA",
    },
    {
      id: 69,
      title: "Ludoc",
      type: "Vidéos",
      tags: ["Documentaire"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975797/ludoc_dhvo1p.webp",
      addedDate: new Date("2023-05-09"),
      link: "https://www.youtube.com/watch?v=k7-AaZnjdpw",
    },
    {
      id: 70,
      title: "L'exorcisme d'Emily Rose",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975721/lexorcismeemilyrose_idy9fa.webp",
      addedDate: new Date("2023-05-09"),
      link: "https://www.youtube.com/watch?v=Bs5IUEVXQ9k",
    },
    {
      id: 71,
      title: "The Eric Andre Show",
      type: "Séries",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975730/theericandreshow_ms7z4f.webp",
      addedDate: new Date("2023-05-02"),
      link: "https://www.youtube.com/watch?v=bSYcjS3Gysk&t=56s",
    },
    {
      id: 72,
      title: "La légende de Beowulf",
      type: "Films",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975744/lalegendedebeowulf_ai5tc3.webp",
      addedDate: new Date("2023-05-02"),
      link: "https://www.youtube.com/watch?v=L2R6Tpi9XcM",
    },
    {
      id: 73,
      title: "Mad God",
      type: "Films",
      tags: ["Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975792/madgod_heekkx.webp",
      addedDate: new Date("2023-05-02"),
      link: "https://www.youtube.com/watch?v=iPScwQ-FAbI",
    },
    {
      id: 74,
      title: "Worldskills la série",
      type: "Séries",
      tags: ["Culture"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975737/worldskills_vdgcvz.webp",
      addedDate: new Date("2023-05-02"),
      link: "https://www.youtube.com/watch?v=mW2iuVGsnMs",
    },
    {
      id: 75,
      title: "Acharnés",
      type: "Séries",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975698/acharn%C3%A9s_xmeh5x.webp",
      addedDate: new Date("2023-04-25"),
      link: "https://www.youtube.com/watch?v=UtI9GfplrN0",
    },
    {
      id: 76,
      title: "NARVALO",
      type: "Séries",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975775/narvalo_irqktx.webp",
      addedDate: new Date("2023-04-25"),
      link: "https://www.youtube.com/watch?v=_hIgkZL0BTU",
    },
    {
      id: 77,
      title: "Brimstone",
      type: "Films",
      tags: ["Western"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975754/brimstone_qqcnvb.webp",
      addedDate: new Date("2023-04-25"),
      link: "https://www.youtube.com/watch?v=_OHCnMu7_po",
    },
    {
      id: 78,
      title: "Ne dis rien",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975776/nedisrien_sg7xdj.webp",
      addedDate: new Date("2023-04-25"),
      link: "https://www.youtube.com/watch?v=UhWiiDhmBCM",
    },
    {
      id: 79,
      title: "The Simpsons Park",
      type: "Sites",
      tags: ["Site"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975732/thesimpsonspark_mm8xlf.webp",
      addedDate: new Date("2023-04-18"),
      link: "https://www.simpsonspark.com/",
    },
    {
      id: 80,
      title: "Réalisé sans trucages",
      type: "Podcasts",
      tags: ["Culture"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975693/realisesanstrucage_jksp3r.webp",
      addedDate: new Date("2023-04-18"),
      link: "https://www.youtube.com/watch?v=Xg3G70zIXIk",
    },
    {
      id: 81,
      title: "Les frères Pétoux",
      type: "Séries",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975790/lesfrerespetoux_zvhlwt.webp",
      addedDate: new Date("2023-04-11"),
      link: "https://youtu.be/ogKArEKqo4o",
    },
    {
      id: 82,
      title: "Valhalla Rising : le guerrier silencieux",
      type: "Films",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975734/valhalla-rising_dkc57d.webp",
      addedDate: new Date("2023-04-11"),
      link: "https://youtu.be/3GJMVeJ7KLw",
    },
    {
      id: 83,
      title: "Invisible Man",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975779/invisible_man_sevoka.webp",
      addedDate: new Date("2023-04-11"),
      link: "https://youtu.be/y6-jVKwHiHA",
    },
    {
      id: 84,
      title: "The Chainsaw Man",
      type: "Animés",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975705/chainsaw-man_ryy59b.webp",
      addedDate: new Date("2023-04-11"),
      link: "https://www.youtube.com/watch?v=LD40dFHsJps",
    },
    {
      id: 85,
      title: "The Raid",
      type: "Films",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975765/theraid_upqalw.webp",
      addedDate: new Date("2023-04-04"),
      link: "https://youtu.be/m6Q7KnXpNOg",
    },
    {
      id: 86,
      title: "Athena : le making-of",
      type: "Vidéos",
      tags: ["Culture"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975702/athena_making_of_owhcip.webp",
      addedDate: new Date("2023-04-04"),
      link: "https://youtu.be/4VH79jvnJTE",
    },
    {
      id: 87,
      title: "Rushmore",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975754/rushmore_a9cukx.webp",
      addedDate: new Date("2023-04-04"),
      link: "https://youtu.be/6ZVdXXG3KN8",
    },
    {
      id: 88,
      title: "Arcane",
      type: "Animés",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975781/arcane_avqbqf.webp",
      addedDate: new Date("2023-03-14"),
      link: "https://www.youtube.com/watch?v=v-dgpzE7txk",
    },
    {
      id: 89,
      title: "The Host",
      type: "Films",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975731/thehost_tlex9h.webp",
      addedDate: new Date("2023-03-07"),
      link: "https://www.youtube.com/watch?v=T6TFtZwH6XM",
    },
    {
      id: 90,
      title: "Invasion Los Angeles",
      type: "Films",
      tags: ["S-F"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975724/invasion-los-angeles_r6uyjo.webp",
      addedDate: new Date("2023-03-07"),
      link: "https://www.youtube.com/watch?v=b6WER_nxA2M",
    },
    {
      id: 91,
      title: "Strappare Lungo I Bordi",
      type: "Séries",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975751/strappare_lungo_i_bordi_tius9e.webp",
      addedDate: new Date("2023-03-07"),
      link: "https://www.youtube.com/watch?v=k6CYziZBOqg",
    },
    {
      id: 92,
      title: "Saint Maud",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975695/saint_maud_x6q4cu.webp",
      addedDate: new Date("2023-02-21"),
      link: "https://www.youtube.com/watch?v=CbRpGrPMHTw",
    },
    {
      id: 93,
      title: "Gangs of London",
      type: "Séries",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975717/gangsoflondon_gnach0.webp",
      addedDate: new Date("2023-02-21"),
      link: "https://www.youtube.com/watch?v=fD6grBBnGog",
    },
    {
      id: 94,
      title: "Le journal de Bridget Jones",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975771/lejournaldebridgetjones_rcgdfg.webp",
      addedDate: new Date("2023-02-14"),
      link: "https://www.youtube.com/watch?v=VJdR7YFvFM4",
    },
    {
      id: 95,
      title: "Les enfants du paradis",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975731/lesenfantsduparadis_iviptg.webp",
      addedDate: new Date("2023-02-14"),
      link: "https://youtu.be/b2ZNXOi8g0A",
    },
    {
      id: 96,
      title: "Bo Burnham : Inside",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975703/boburnhaminside_x1oyse.webp",
      addedDate: new Date("2023-01-31"),
      link: "https://www.youtube.com/watch?v=Bs-GdcUfl0Q&ab_channel=NetflixIsAJoke",
    },
    {
      id: 97,
      title: "Vinland Saga",
      type: "Animés",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975768/vinlandsaga_vo33lo.webp",
      addedDate: new Date("2023-01-31"),
      link: "https://www.youtube.com/watch?v=0zKjV6vtuv4&ab_channel=CrunchyrollExtrasFR",
    },
    {
      id: 98,
      title: "Tucker et Dale fightent le mal",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975756/tucker_et_dale_fightent_le_mal_cp06la.webp",
      addedDate: new Date("2023-01-31"),
      link: "https://youtu.be/l1t8OZn_uhE",
    },
    {
      id: 99,
      title: "La Nuée",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975773/la-nuee_gvba8o.webp",
      addedDate: new Date("2023-01-24"),
      link: "https://www.youtube.com/watch?v=c3l9x-QYw5Y&ab_channel=AuCin%C3%A9",
    },
    {
      id: 100,
      title: "Le nom de la Rose",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975719/le-nom-de-la-rose1_det6fe.webp",
      addedDate: new Date("2023-01-24"),
      link: "https://www.youtube.com/watch?v=fn_OFdvYzQI&ab_channel=ChristopheLucas",
    },
    {
      id: 101,
      title: "Onoda",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975798/onoda_ttixgl.webp",
      addedDate: new Date("2023-01-24"),
      link: "https://youtu.be/h8Gg7GzkBgs",
    },
    {
      id: 102,
      title: "OZ",
      type: "Séries",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975795/oz_nbnjyi.webp",
      addedDate: new Date("2023-01-17"),
      link: "https://www.youtube.com/watch?v=h9_7kF-ctEo",
    },
    {
      id: 103,
      title: "Palm Springs",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975797/palmsprings_dgny25.webp",
      addedDate: new Date("2023-01-17"),
      link: "https://www.youtube.com/watch?v=CpBLtXduh_k",
    },
    {
      id: 104,
      title: "Animal Kingdom",
      type: "Séries",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975765/animalkingdom_dyh4u9.webp",
      addedDate: new Date("2023-01-17"),
      link: "https://youtu.be/Xeh6zQNQNMU",
    },
    {
      id: 105,
      title: "Karim Debbache",
      type: "Vidéos",
      tags: ["Culture"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975739/karimdebbache_bz2tww.webp",
      addedDate: new Date("2023-01-10"),
      link: "https://www.youtube.com/watch?v=9UNsQ5nsf44&t=7s",
    },
    {
      id: 106,
      title: "Hell hole",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975775/hellhole_hjsy8r.webp",
      addedDate: new Date("2023-01-10"),
      link: "https://www.youtube.com/watch?v=w95EA9X0FVs",
    },
    {
      id: 107,
      title: "Come and see",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975740/come_and_see_w0satw.webp",
      addedDate: new Date("2023-01-10"),
      link: "https://youtu.be/UHaSQU-4wss",
    },
    {
      id: 108,
      title: "Junk Head",
      type: "Films",
      tags: ["S-F"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975759/junk_head_cq2fzu.webp",
      addedDate: new Date("2022-12-27"),
      link: "https://www.youtube.com/watch?v=O2ygfn-WqF8",
    },
    {
      id: 109,
      title: "Starship Troopers",
      type: "Films",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975697/starship_troopers_pdibuh.webp",
      addedDate: new Date("2022-12-27"),
      link: "https://www.youtube.com/watch?v=zPYuV_jGk7M",
    },
    {
      id: 110,
      title: "The strangers",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975752/the_nightingale_gvv7cr.webp",
      addedDate: new Date("2022-12-20"),
      link: "https://www.youtube.com/watch?v=djZxuG57e8g",
    },
    {
      id: 111,
      title: "Colour Out of Space",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975707/color-out-of-space-1_ozaktt.webp",
      addedDate: new Date("2022-12-20"),
      link: "https://www.youtube.com/watch?v=RfYAXMwCpk0",
    },
    {
      id: 112,
      title: "Gangs of New York",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975769/gagngsofnewyork_zeabfv.webp",
      addedDate: new Date("2022-12-20"),
      link: "https://www.youtube.com/watch?v=qHVUPri5tjA",
    },
    {
      id: 113,
      title: "L'assassinat de Jesse James par le lâche Robert Ford",
      type: "Films",
      tags: ["Western"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975786/lassassinat_de_jesse_james_wcgyry.webp",
      addedDate: new Date("2022-12-13"),
      link: "https://youtu.be/PNvGTjzhNVo",
    },
    {
      id: 114,
      title: "Pig",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975723/pig_ezlbrp.webp",
      addedDate: new Date("2022-12-13"),
      link: "https://www.youtube.com/watch?v=gH6vhlNTLUk",
    },
    {
      id: 115,
      title: "Lastman",
      type: "Séries",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975773/lastman_emvkmx.webp",
      addedDate: new Date("2022-12-13"),
      link: "https://www.youtube.com/watch?v=1Z4yuUJ9T0I",
    },
    {
      id: 116,
      title: "Lilyhammer",
      type: "Séries",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975791/lillyhammer_ko0bm9.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://youtu.be/RknOi6nUD4o",
    },
    {
      id: 117,
      title: "Freaks Out",
      type: "Films",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975713/freaksout_dgkk9t.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://www.youtube.com/watch?v=cvmBlNI-Two",
    },
    {
      id: 118,
      title: "Thelma",
      type: "Films",
      tags: ["Horreur"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975750/thelma_ryxq1p.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://youtu.be/N4RbuLRFFmQ",
    },
    {
      id: 119,
      title: "Ping Pong the Animation",
      type: "Animés",
      tags: ["Sport"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975723/pingpongtheanimation_nl5ogj.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://www.youtube.com/watch?v=ItlDaDfLBn8",
    },
    {
      id: 120,
      title: "The Great Review",
      type: "Vidéos",
      tags: ["Culture"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975728/the_great_review_yzhfu5.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://www.youtube.com/watch?v=FJFHyOXSOaI&t=412s",
    },
    {
      id: 121,
      title: "After Yang",
      type: "Films",
      tags: ["S-F"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975699/afteryang_xvhz1h.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://www.youtube.com/watch?v=AfLV-wIUYiE",
    },
    {
      id: 122,
      title: "Chroma par Karim Debbache",
      type: "Vidéos",
      tags: ["Culture"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975706/chroma_xq2mmp.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://www.youtube.com/watch?v=1907o2ICh-Y&list=PLzJmUFA3hxF6caad0_GL2_miU9ChIfr_l&index=1",
    },
    {
      id: 123,
      title: "Le Diner de Cons",
      type: "Films",
      tags: ["Comédie"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975788/ledinerdecons_c91ywn.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://www.youtube.com/watch?v=wx0mwd9l93Q",
    },
    {
      id: 124,
      title: "Chronik Fiction",
      type: "Vidéos",
      tags: ["Culture"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975760/chronik_fiction_mr7jdn.webp",
      addedDate: new Date("2022-12-06"),
      link: "https://www.youtube.com/watch?v=Ywi84nZ1XiM",
    },
    {
      id: 125,
      title: "EO",
      type: "Films",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975746/EO_fxos9a.webp",
      addedDate: new Date("2022-11-29"),
      link: "https://www.youtube.com/watch?v=b-2ocsUWGQs",
    },
    {
      id: 126,
      title: "The night of",
      type: "Séries",
      tags: ["Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975748/thenightof_1_geudav.webp",
      addedDate: new Date("2022-11-29"),
      link: "https://www.youtube.com/watch?v=Z5uv7_ysu9M",
    },
    {
      id: 127,
      title: "Blue Lock",
      type: "Animés",
      tags: ["Sport"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975703/bluelock_ycasya.webp",
      addedDate: new Date("2022-11-29"),
      link: "https://www.youtube.com/watch?v=dwHYQ_QOm1s",
    },
    {
      id: 128,
      title: "Clone Wars (2003-2005)",
      type: "Séries",
      tags: ["Action"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975737/clone_wars_omjbfi.webp",
      addedDate: new Date("2022-11-29"),
      link: "https://www.youtube.com/watch?v=UK4IRLysIKo",
    },
    {
      id: 129,
      title: "Swiss Army Man",
      type: "Films",
      tags: ["Comédie dramatique"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975757/swiss_army_man_pps32k.webp",
      addedDate: new Date("2022-03-14"),
      link: "https://www.youtube.com/watch?v=yrK1f4TsQfM",
    },
    {
      id: 130,
      title: "The Nightingale",
      type: "Films",
      tags: ["Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1725975752/the_nightingale_gvv7cr.webp",
      addedDate: new Date("2022-03-14"),
      link: "https://www.youtube.com/watch?v=YuP8g_GQIgI",
    },
    {
      id: 131,
      title: "Ripley",
      type: "Séries",
      tags: ["Thriller", "Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1726004638/ripley_zsomc2.webp",
      addedDate: new Date("2024-09-10"),
      link: "https://www.youtube.com/watch?v=0ri2biYLeaI&ab_channel=Netflix",
    },
    {
      id: 132,
      title: "Speak No Evil",
      type: "Films",
      tags: ["Horreur", "Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1726604785/6320435c33c1b-Speak-No-Evil1_n8vgoe.webp",
      addedDate: new Date("2024-09-17"),
      link: "https://www.youtube.com/watch?v=INHM--6XQzQ&ab_channel=RottenTomatoesIndie",
    },
    {
      id: 133,
      title: "Le parfum d'Irak",
      type: "Films",
      tags: ["Documentaire", "Animation"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1726605003/maxresdefault-_1__xyvimq.webp",
      addedDate: new Date("2024-09-17"),
      link: "https://www.youtube.com/watch?v=mKgl5ckx1jw&ab_channel=ARTE",
    },
    {
      id: 134,
      title: "The First Slam Dunk",
      type: "Films",
      tags: ["Animation", "Sport"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1727196336/2400025_ohqxsr.webp",
      addedDate: new Date("2024-09-24"),
      link: "https://www.youtube.com/watch?v=lcDgm7ceIoc&ab_channel=WildBunchDistribution",
    },
    {
      id: 135,
      title: "Kajillionaire",
      type: "Films",
      tags: ["Comédie", "Drame"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1727804133/EiuBZ2oWsAIHp1P_aceogr.webp",
      addedDate: new Date("2024-10-01"),
      link: "https://www.youtube.com/watch?v=eVn_cH_8HbE&ab_channel=Path%C3%A9France",
    },
    {
      id: 136,
      title: "Les Héros du Gazon",
      type: "Séries",
      tags: ["Sport", "Documentaire"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1728841426/55817537-php6xvuse_oluvhs.webp",
      addedDate: new Date("2024-10-08"),
      link: "https://youtu.be/t59B4WW-KN4?si=ZP_P3dImcWvqJn0A",
    },
    {
      id: 137,
      title: "Joker : comment la couleur transforme un film",
      type: "Vidéos",
      tags: ["Documentaire"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1729022011/maxresdefault-_1__re7lsi.webp",
      addedDate: new Date("2024-10-15"),
      link: "https://youtu.be/nbG2DO6Xsek?si=OQmKqW2N2R7ECiR8",
    },
    {
      id: 138,
      title: "Trigun",
      type: "Animés",
      tags: ["Action", "Steampunk"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1729619840/Trigun-Stampede-min_euv76e.webp",
      addedDate: new Date("2024-10-22"),
      link: "https://youtu.be/PYxLb2FF3GE?si=LSfFNqJHTgpqoCH2",
    },
    {
      id: 139,
      title: "The Lighthouse",
      type: "Films",
      tags: ["Horreur", "Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1730240580/the-lighthouse-movie-622x415_uxxopu.webp",
      addedDate: new Date("2024-10-29"),
      link: "https://youtu.be/Hyag7lR8CPA?si=Shk1_fjsynSOI0SW",
    },
    {
      id: 140,
      title: "Blue Eye Samurai",
      type: "Séries",
      tags: ["Animation", "Action", "Aventure"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1730833772/blue_eye_samurai_z9mldx.webp",
      addedDate: new Date("2024-11-05"),
      link: "https://youtu.be/ZmDCLQQSgww?si=2HmsW4cyDzybXeeu",
    },
    {
      id: 141,
      title: "Au Service de la France",
      type: "Séries",
      tags: ["Comédie", "Espionnage"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1732042334/b698e060ac7e2a466a9e1ed19684b592a35ed328_vbnezr.webp",
      addedDate: new Date("2024-11-19"),
      link: "https://youtu.be/zgsbQ2Qeaco?si=1u-ufAijr3v1IDgM",
    },
    {
      id: 142,
      title: "Monster",
      type: "Animés",
      tags: ["Horreur", "Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1732659998/monster-header_1_doocwj.webp",
      addedDate: new Date("2024-11-26"),
      link: "https://youtu.be/9aS-EgdAq6U?si=Vg_3qpC6SyfDriNz",
    },
    {
      id: 143,
      title: "Le Prestige",
      type: "Films",
      tags: ["Drame", "Thriller"],
      image:
        "https://res.cloudinary.com/dlctcsxdg/image/upload/v1733260517/le_prestige_fvvrmn.webp",
      addedDate: new Date("2024-12-03"),
      link: "https://youtu.be/rCxUoDFc9xU?si=ImVDg2eUc4ZzAN8K",
    },
    {
      id: 144,
      title: "Baby Assassins",
      type: "Films",
      tags: ["Action", "Comédie", "Policier"],
      image:
"https://res.cloudinary.com/dlctcsxdg/image/upload/v1734461638/b82f48f215b3b8e31c10827afb64d479866c88444ea627ed17e5d01e8d047631._SX1080_FMjpg__1_q0w6hx.webp",
      addedDate: new Date("2024-12-17"),
      link: "https://youtu.be/BXTWQxqdKo8?si=kJCG9ZqtSbYTs_br",
    },
  ];

  const filteredAndSortedRecommendations = recommendations
    .filter(
      (rec) =>
        (activeTab === "Tous" || rec.type === activeTab) &&
        rec.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (activeTags.length === 0 ||
          activeTags.every((tag) => rec.tags.includes(tag))),
    )
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.addedDate.getTime() - a.addedDate.getTime()
        : a.addedDate.getTime() - b.addedDate.getTime(),
    );

  const visibleRecommendations = filteredAndSortedRecommendations.slice(
    0,
    visibleCount,
  );

  const lastCardRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (
          entries[0].isIntersecting &&
          visibleCount < filteredAndSortedRecommendations.length
        ) {
          setVisibleCount((prev) => prev + 15);
        }
      });
      if (node) observer.current.observe(node);
    },
    [visibleCount, filteredAndSortedRecommendations.length],
  );

  const toggleTag = (tag: Tag) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
    setVisibleCount(15);
  };

  useEffect(() => {
    setVisibleCount(15);
  }, [activeTab, searchTerm, activeTags, sortOrder]);

  const allTags = Array.from(
    new Set(recommendations.flatMap((rec) => rec.tags)),
  );

  return (
    <div className="container mx-auto p-2 sm:p-4">
      <div className="flex flex-col space-y-4 mb-6">
        <div className="flex flex-wrap justify-center sm:justify-start gap-2">
          {(
            [
              "Tous",
              "Films",
              "Séries",
              "Animés",
              "Vidéos",
              "Sites",
              "Podcasts",
              "Livres",
            ] as ContentType[]
          ).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                          ${
                            activeTab === tab
                              ? `${typeColors[tab]} text-white shadow-lg`
                              : "bg-white/10 text-gray-200 hover:bg-white/20"
                          } 
                          backdrop-blur-sm border border-white/20`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Recherche..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-300" />
          </div>

          <div className="flex items-center gap-2">
            <button
              className={`p-2 rounded-full transition-all duration-300 ${isFilterOpen ? "bg-white text-gray-800" : "bg-white/10 text-white"}`}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <Filter />
            </button>
            <div className="relative">
              <select
                className="bg-gray-800 text-white rounded-full px-4 py-2 pr-10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 appearance-none cursor-pointer"
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "newest" | "oldest")
                }
                style={{ WebkitAppearance: "none", MozAppearance: "none" }}
              >
                <option value="newest">Plus récent</option>
                <option value="oldest">Plus ancien</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {isFilterOpen && (
        <div className="mb-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
          <p className="text-white font-semibold mb-2">Filtrer par tag :</p>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300
                            ${
                              activeTags.includes(tag)
                                ? "bg-white text-gray-800"
                                : "bg-white/10 text-white hover:bg-white/20"
                            }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {visibleRecommendations.map((recommendation, index) => (
          <div
            key={recommendation.id}
            ref={
              index === visibleRecommendations.length - 1 ? lastCardRef : null
            }
          >
            <RecommendationCard recommendation={recommendation} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendationsPage;
