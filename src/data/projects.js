// Importation des images et vidéos des projets
import swiftShopMain from '../projectsImg/SwiftShop_main.png'
import swiftShopSmall from '../projectsImg/SwiftShop_small.png'

import weatherForecastMain from '../projectsImg/Weather_Forecast_main.png'
import weatherForecastVideo from '../projectsImg/Weather_Forecast.mp4'

import godotMain from '../projectsImg/Godot_main.png'
import godotSmall from '../projectsImg/Godot_small.png'

import formaPlusSmall from '../projectsImg/FormaPlus_small.svg'
import formaPlusMain from '../projectsImg/FormaPlus_main.png'

import pollutionMain from '../projectsImg/Analyse_de_donnees.png'


export const projectsData = [
    {
        id: 1,
        name: "FormaPlus",
        descriptionCourte: "Application de gestion de formations pour les bénévoles de l'association Frequencies.",
        description: "Formaplus est une application web dont j'ai participé au développement pour les besoins de l'association Frequencies. Elle permet de récupérer et d'afficher les informations par rapport à différentes formations et webinaires de plusieurs sources différentes.\nLa partie frontend est faite en React et le scraping (récupération automatique des données sur les sites fournisseurs de formation) est fait en Python.\nC'est moi qui ai intégré la carte pour chaque formation disposant d'une adresse via OpenStreetMap, et j'ai traduit lesdites adresses en coordonnées GPS grâce à une API mise à disposition par le gouvernement.\nJ'ai réalisé ce projet dans le cadre de mon stage et il s'agit de la première fois que mon travail se trouve en production.",
        technologies: ["React", "JavaScript", "Python", "Firebase/Firestore", "NoSQL", "Scraping", "OpenStreetMap"],
        mainImg: formaPlusMain,
        smallImg: formaPlusSmall,
        video: "https://www.youtube.com/embed/04UK10lIb4w?si=baca28IolvsL9RXo",
        lien: null
    },
    {
        id: 2,
        name: "SwiftShop",
        descriptionCourte: "Plateforme de e-commerce avec Laravel.",
        description: "SwiftShop est un projet de site e-commerce que j'ai réalisé en PHP avec Laravel. Il permet aux utilisateurs d'acheter et de vendre des produits.\nLes compétences sur lesquelles j'ai été évaluées étaient ma capacité à créer de A à Z un site e-commerce, ainsi que ma capacité à manipuler les bases de données.",
        technologies: ["PHP", "Laravel", "MySQL", "CSS", "HTML", "Javascript"],
        mainImg: swiftShopMain,
        smallImg: swiftShopSmall,
        video: "https://www.youtube.com/embed/_0lOllKfrsQ?si=-H3b7G05QBZ53SxP",
        lien: "https://github.com/aZeDen31/e-commerce-laravel"
    },
    {
        id: 3,
        name: "Weather Forecast",
        descriptionCourte: "Application météo en Flutter.",
        description: "Weather Forecast est une application mobile que j'ai réalisé en Flutter. Elle récupère les informations météo avec OpenWeatherMap et affiche les données des 5 prochains jours.",
        technologies: ["Flutter", "Dart"],
        mainImg: weatherForecastMain,
        smallImg: weatherForecastMain,
        video: weatherForecastVideo,
        lien: "https://github.com/aZeDen31/weather-forecast"
    },
    {
        id: 4,
        name: "Jeu avec Godot",
        descriptionCourte: "Plateformer 3D.",
        description: 'Ce jeu a été réalisé dans le cas d\'un challenge lancé par un de mes professeurs : réaliser un jeu en deux jours avec comme thème "subversif".\nPartant de ce thème j\'ai décidé de faire un plateformer 3D assez simple mais avec un twist : le joueur doit payer pour chaque action. Un saut lui coutera 1€, prendre un assenceur 5€ etc. Et quand il se retrouve à court d\'argent, une popup apparait sur son écran, bloque le jeu, et le redirige vers mon paypal.\nLe challenge était amusant et une belle découverte de Godot.',
        technologies: ["Godot", "GDScript"],
        mainImg: godotMain,
        smallImg: godotSmall,
        video: "https://www.youtube.com/embed/0A37ikT1NB4?si=7-nqKSnlvF5ZSldG",
        lien: null
    },
    {
        id: 5,
        name: "Analyse de données",
        descriptionCourte: "Projet d'application web d'analyse de données en python grace à Pandas et affichage via Matplotlib et Streamlit.",
        description: "Ce projet m'a été demandé par un de mes professeurs. Il consistait en la réalisation d'une application web d'analyse de données en python grace à Pandas et affichage via Matplotlib et Streamlit. J'ai choisi un dataset .csv qui présentait la pollution dans les différents états indiens et j'ai du effectuer plusieurs analyses de données.\n\nPlusieurs graphiques étaient à créer : Un graphique en barre, un tableau avec des données calculées (moyenne, écart type etc.), un camembert avec les sources de pollutions principales etc.\n\nLa barre latérale permet de filtrer les états et le nombre d'entre eux qu'on veut afficher ainsi que les graphiques que l'on veut montrer ou non.",
        technologies: ["Python", "Pandas", "Matplotlib", "Streamlit", "CSV"],
        mainImg: pollutionMain,
        smallImg: pollutionMain,
        video: "https://www.youtube.com/embed/au3JNy_JUCg?si=I0eX6Lv8VHe6u0QA",
        lien: null
    }
]