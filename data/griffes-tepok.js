// Spearhead : Séraphons – Griffes de Tepok
(window.SPEARHEADS = window.SPEARHEADS || []).push({
 "id": "griffes-tepok",
 "name": "Griffes de Tepok",
 "faction": "Séraphons",
 "cover": "img/griffes-tepok/armee.webp",
 "photos": {"armee": "img/griffes-tepok/armee.webp", "astromancien-skink": "img/griffes-tepok/astromancien-skink.webp", "chevaucheurs-terradons": "img/griffes-tepok/chevaucheurs-terradons.webp", "chevaucheurs-enterodactyles": "img/griffes-tepok/chevaucheurs-enterodactyles.webp", "skinks": "img/griffes-tepok/skinks.webp"},
 "units": [
  {
   "id": "astromancien-skink",
   "en": "Astromancien Skink",
   "stats": {
    "M": "5\"",
    "S": 6,
    "C": 2,
    "Sv": "4+"
   },
   "weapons": [
    {
     "n": "Bâton d'Astromancien",
     "range": "Mêlée",
     "a": 3,
     "h": 4,
     "w": 4,
     "r": 1,
     "d": "D3",
     "crit": "none"
    }
   ],
   "abilities": [
    {
     "c": "hero",
     "t": "Votre Phase des Héros",
     "n": "Désignés pour Mourir",
     "x": [
      "Annonce : Choisissez comme cibles jusqu'à 3 unités ennemies visibles à 12\" de cette unité, puis faites un jet de récitation d'un D6.",
      "Effet : Sur 3+, jetez 3 dés pour chaque cible. Ajoutez 1 à chaque jet si la cible est à 3\" d'un ou plusieurs pions de Crapaud Tacheté. Pour chaque jet de 4+, infligez 1 dégât mortel à la cible."
     ]
    }
   ],
   "kw": "HÉROS, PRÊTRE, INFANTERIE, VOL"
  },
  {
   "id": "chevaucheurs-terradons",
   "en": "Chevaucheurs de Terradons",
   "stats": {
    "M": "14\"",
    "S": 3,
    "C": 1,
    "Sv": "5+"
   },
   "weapons": [
    {
     "n": "Javelines ou Bolas à Hélio-sangsues",
     "range": "10\"",
     "a": 3,
     "h": 4,
     "w": 5,
     "r": 0,
     "d": "1",
     "crit": "auto"
    },
    {
     "n": "Bec de Terradon",
     "range": "Mêlée",
     "a": 3,
     "h": 4,
     "w": 3,
     "r": 1,
     "d": "1",
     "crit": "none",
     "extra": [
      "Compagnon"
     ]
    }
   ],
   "abilities": [
    {
     "c": "end",
     "t": "Fin de Votre Tour",
     "n": "Attaque en Piqué",
     "x": [
      "Effet : Cette unité peut utiliser l'aptitude \"Repli\" comme si c'était votre phase de mouvement. Aucun dégât mortel n'est infligé à cette unité dans le cadre de cette aptitude."
     ]
    }
   ],
   "kw": "CAVALERIE, VOL, RENFORTS"
  },
  {
   "id": "chevaucheurs-enterodactyles",
   "en": "Chevaucheurs d'Entérodactyles",
   "stats": {
    "M": "14\"",
    "S": 3,
    "C": 1,
    "Sv": "5+"
   },
   "weapons": [
    {
     "n": "Lance de Pierre Lunaire",
     "range": "Mêlée",
     "a": 2,
     "h": 4,
     "w": 4,
     "r": 0,
     "d": "1",
     "crit": "none",
     "extra": [
      "Charge (+1 Dégât)"
     ]
    },
    {
     "n": "Mâchoires et Serres d'Entérodactyle",
     "range": "Mêlée",
     "a": 3,
     "h": 4,
     "w": 3,
     "r": 1,
     "d": "1",
     "crit": "none",
     "extra": [
      "Anti-Cavalerie (+1 Perf.)",
      "Compagnon"
     ]
    }
   ],
   "abilities": [
    {
     "c": "passive",
     "t": "Passif",
     "n": "Rage du Crapaud",
     "x": [
      "Effet : Ajoutez 1 à la caractéristique d'Attaques et de Perforation des Mâchoires d'Entérodactyle de cette unité tant qu'elle est à 3\" d'un ou plusieurs pions de Crapauds Tachetés amis."
     ]
    }
   ],
   "kw": "CAVALERIE, VOL, RENFORTS"
  },
  {
   "id": "skinks",
   "en": "Skinks",
   "stats": {
    "M": "8\"",
    "S": 1,
    "C": 1,
    "Sv": "6+"
   },
   "weapons": [
    {
     "n": "Javeline ou Crache-traits",
     "range": "12\"",
     "a": 2,
     "h": 4,
     "w": 4,
     "r": 0,
     "d": "1",
     "crit": "none",
     "extra": [
      "Tir en Mêlée"
     ]
    },
    {
     "n": "Dague ou Massue de Pierre Lunaire",
     "range": "Mêlée",
     "a": 2,
     "h": 4,
     "w": 5,
     "r": 0,
     "d": "1",
     "crit": "none"
    }
   ],
   "abilities": [
    {
     "c": "fight",
     "t": "Une Fois par Tour (Armée), N'importe Quelle Phase de Mêlée",
     "n": "Criblés d'Hallucinogènes",
     "x": [
      "Annonce : Choisissez comme cible une unité ennemie, autre qu'un Monstre, en mêlée avec cette unité.",
      "Effet : Pour le restant du tour, soustrayez 1 aux jets de touche pour les attaques de la cible tant qu'elle est en mêlée avec cette unité."
     ]
    }
   ],
   "kw": "INFANTERIE, RENFORTS"
  }
 ],
 "army": {
  "id": "armee",
  "en": "Règles de l'armée",
  "sections": [
   {
    "key": "trait",
    "title": "Traits de bataille",
    "who": "Trait de bataille",
    "abilities": [
     {
      "c": "passive",
      "t": "Passif",
      "n": "Formations Dispersées",
      "x": [
       "Effet : Les unités de Chevaucheurs de Terradons et de Chevaucheurs d'Entérodactyles amies ont une portée de cohésion de 2\"."
      ]
     },
     {
      "c": "deploy",
      "t": "Une Fois par Bataille (Armée), Phase de Déploiement",
      "n": "Crapaud Tacheté",
      "x": [
       "Effet : Placez un pion de Crapaud Tacheté ami n'importe où entièrement dans votre territoire. Puis, placez un pion de Crapaud Tacheté ami n'importe où en territoire ennemi à plus de 6\" des unités ennemies.",
       "Les figurines (amies et ennemies) peuvent traverser des pions de Crapauds Tachetés mais ne peuvent pas terminer un mouvement dessus. Les pions de Crapauds Tachetés ne peuvent pas être déplacés autrement qu'en utilisant l'aptitude \"Bond Anodin\" et ne peuvent pas être placés sur des figurines ou des terrains."
      ]
     },
     {
      "c": "hero",
      "t": "Une Fois par Tour (Armée), N'importe Quelle Phase des Héros",
      "n": "Bond Anodin",
      "x": [
       "Annonce : Choisissez comme cible un pion de Crapaud Tacheté ami.",
       "Effet : Choisissez un point du champ de bataille à D6\" de la cible. Retirez la cible du champ de bataille et placez-la avec son socle en contact avec ce point."
      ]
     },
     {
      "c": "hero",
      "t": "Une Fois par Tour (Armée), N'importe Quelle Phase des Héros",
      "n": "Nuées Tournoyantes",
      "x": [
       "Annonce : Choisissez comme cible une unité de Chevaucheurs de Terradons ou d'Entérodactyles amie.",
       "Effet : Ramenez D3 figurines tuées dans l'unité cible. Puis, retirez la cible du champ de bataille et replacez-la entièrement à 6\" du bord du champ de bataille et à plus de 6\" des unités ennemies."
      ]
     }
    ]
   },
   {
    "key": "regiment",
    "pick": true,
    "title": "Aptitude de régiment",
    "who": "Aptitude de régiment",
    "abilities": [
     {
      "c": "passive",
      "t": "Passif",
      "n": "Puanteur de Crapaud",
      "x": [
       "Effet : Soustrayez 3 aux scores de contrôle des unités ennemies tant qu'elles sont à 1\" d'un pion de Crapaud Tacheté."
      ]
     },
     {
      "c": "hero",
      "t": "Une Fois par Bataille (Armée), Réaction : Vous avez annoncé l'aptitude \"Bond Anodin\"",
      "n": "Appât à Crapaud",
      "x": [
       "Effet : Vous pouvez choisir un point du champ de bataille à 6\" de la cible au lieu d'un D6\"."
      ]
     }
    ]
   },
   {
    "key": "opti",
    "pick": true,
    "title": "Optimisation du général",
    "who": "Optimisation (général)",
    "abilities": [
     {
      "c": "defense",
      "t": "Passif",
      "n": "Bouclier de Tepok",
      "x": [
       "Effet : Si le jet de touche non modifié pour une attaque de tir qui cible une unité amie entièrement à 6\" de votre général donne 1-4, l'attaque échoue et la séquence d'attaque s'arrête."
      ]
     },
     {
      "c": "deploy",
      "t": "Une Fois par Bataille, Phase de Déploiement",
      "n": "Prédiction Rapide",
      "x": [
       "Effet : Chaque unité d'Infanterie amie peut utiliser l'aptitude \"Mouvement Normal\" comme si c'était votre phase de mouvement."
      ]
     },
     {
      "c": "hero",
      "t": "Votre Phase des Héros",
      "n": "Fureur de Xapati",
      "x": [
       "Annonce : Choisissez comme cible une unité amie visible et entièrement à 12\" de votre général, puis faites un jet de récitation de 2D6.",
       "Effet : Sur 4+, pour le restant du tour, ajoutez 1 à la caractéristique de Dégâts des armes de mêlée de la cible tant qu'elle est à 6\" d'une ou plusieurs unités ennemies endommagées."
      ]
     },
     {
      "c": "fight",
      "t": "N'importe Quelle Phase de Mêlée",
      "n": "Fureur de la Nuée",
      "x": [
       "Annonce : Choisissez comme cible un pion de Crapaud Tacheté ami à 3\" de votre général.",
       "Effet : Retirez la cible du champ de bataille. Remplacez la caractéristique d'Attaques du Bâton d'Astromancien de cette unité par 2D6 pour le restant du tour."
      ]
     }
    ]
   }
  ]
 },
 "when": {
  "Désignés pour Mourir": [
   "hero"
  ],
  "Attaque en Piqué": [
   "end"
  ],
  "Rage du Crapaud": [
   "fight",
   "fight-opp"
  ],
  "Criblés d'Hallucinogènes": [
   "fight",
   "fight-opp"
  ],
  "Formations Dispersées": [
   "move",
   "charge"
  ],
  "Crapaud Tacheté": [
   "deploy"
  ],
  "Bond Anodin": [
   "hero",
   "hero-opp"
  ],
  "Nuées Tournoyantes": [
   "hero",
   "hero-opp"
  ],
  "Puanteur de Crapaud": [
   "end",
   "end-opp"
  ],
  "Appât à Crapaud": [
   "hero",
   "hero-opp"
  ],
  "Bouclier de Tepok": [
   "shoot-opp"
  ],
  "Prédiction Rapide": [
   "deploy"
  ],
  "Fureur de Xapati": [
   "hero"
  ],
  "Fureur de la Nuée": [
   "fight",
   "fight-opp"
  ]
 }
});
