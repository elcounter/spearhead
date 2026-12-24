// Spearhead : Forts Khazalites – Fyrd Magmatique
(window.SPEARHEADS = window.SPEARHEADS || []).push({
 "id": "fyrd-magmatique",
 "name": "Fyrd Magmatique",
 "faction": "Forts Khazalites",
 "units": [
  {
   "id": "runefather",
   "en": "Père des Runes Aurique sur Magmadroth",
   "stats": {"M": "10\"", "S": 14, "C": 5, "Sv": "4+"},
   "weapons": [
    {"n": "Torrent de Feu Rugissant", "range": "10\"", "a": 4, "h": 3, "w": 3, "r": 1, "d": "D3", "crit": "none", "extra": ["Compagnon"]},
    {"n": "Grande Clef-merlin", "range": "Mêlée", "a": 4, "h": 3, "w": 3, "r": 2, "d": "3", "crit": "none"},
    {"n": "Gueule, Griffes et Cornes de Magmadroth", "range": "Mêlée", "a": 6, "h": 4, "w": 2, "r": 2, "d": "3", "crit": "none", "extra": ["Compagnon"]}
   ],
   "abilities": [
    {
     "c": "passive",
     "t": "Passif",
     "n": "Sang Volcanique",
     "x": [
      "Effet : Soustrayez 1 aux scores de contrôle des unités ennemies tant qu'elles sont en mêlée avec cette unité."
     ]
    },
    {
     "c": "passive",
     "t": "Passif",
     "n": "Stigmates de Guerre",
     "x": [
      "Effet : Tant que cette unité a 10 dégâts ou plus, la caractéristique d'Attaques de ses Gueule, Griffes et Cornes de Magmadroth est 4."
     ]
    }
   ],
   "kw": "HÉROS, MONSTRE, PROTECTION (6+)"
  },
  {
   "id": "runesmiter",
   "en": "Frapperune Aurique",
   "stats": {"M": "4\"", "S": 5, "C": 2, "Sv": "5+"},
   "weapons": [
    {"n": "Clef-merlin", "range": "Mêlée", "a": 4, "h": 3, "w": 3, "r": 1, "d": "2", "crit": "none"}
   ],
   "abilities": [
    {
     "c": "hero",
     "t": "Votre Phase des Héros",
     "n": "Éveiller les Runes",
     "x": [
      "Annonce : Choisissez comme cible une unité amie visible et entièrement à 12\" de ce HÉROS, puis faites un jet de récitation d'un D6.",
      "Effet : Sur 3+, soustrayez 1 aux jets de blessure pour les attaques de mêlée qui ciblent cette unité amie jusqu'au début de votre prochain tour."
     ]
    }
   ],
   "kw": "HÉROS, PRÊTRE, INFANTERIE, PROTECTION (6+)"
  },
  {
   "id": "flameseekers",
   "en": "Traqueflammes Vulkyns (8 + 1 Basaldroth)",
   "stats": {"M": "4\"", "S": 2, "C": 1, "Sv": "5+"},
   "weapons": [
    {"n": "Armes de Vulkyn", "range": "Mêlée", "a": 3, "h": 3, "w": 3, "r": 1, "d": "1", "crit": "none"},
    {"n": "Crocs de Basaldroth", "range": "Mêlée", "a": 1, "h": 3, "w": 3, "r": 0, "d": "2", "crit": "none", "extra": ["Compagnon"]}
   ],
   "abilities": [
    {
     "c": "fight",
     "t": "N'importe Quelle Phase de Mêlée",
     "n": "Maudite Bête !",
     "x": [
      "Annonce : Si cette unité a un Basaldroth, choisissez comme cible une unité ennemie qui est en mêlée avec elle.",
      "Effet : Jetez un dé. Sur 3+, soustrayez 1 aux jets de touche pour les attaques de mêlée de la cible pour le restant du tour."
     ]
    }
   ],
   "kw": "INFANTERIE, PROTECTION (6+)"
  },
  {
   "id": "hearthguard",
   "en": "Âtregardes Auriques",
   "stats": {"M": "4\"", "S": 2, "C": 1, "Sv": "6+"},
   "weapons": [
    {"n": "Magmapique", "range": "12\"", "a": 2, "h": 4, "w": 3, "r": 1, "d": "1", "crit": "none"},
    {"n": "Magmapique", "range": "Mêlée", "a": 1, "h": 3, "w": 3, "r": 1, "d": "1", "crit": "none"}
   ],
   "abilities": [
    {
     "c": "shoot",
     "t": "Votre Phase de Tir",
     "n": "Pierres en Fusion",
     "x": [
      "Annonce : Choisissez comme cible une unité ennemie à laquelle un ou plusieurs dégâts ont été alloués à ce tour par les attaques de tir de cette unité.",
      "Effet : Jetez un dé. Sur 3+, soustrayez 1\" à la caractéristique de Mouvement de la cible jusqu'au début de votre prochain tour."
     ]
    },
    {
     "c": "start",
     "t": "Début de Votre Tour (à partir du 3e round)",
     "n": "Renforts Ardents",
     "x": [
      "Votre unité d'Âtregardes Auriques n'est pas placée à la phase de déploiement.",
      "Effet : À partir du troisième round de bataille, placez cette unité sur le champ de bataille, à 1\" du bord du champ de bataille et à plus de 6\" des unités ennemies."
     ]
    }
   ],
   "kw": "INFANTERIE, PROTECTION (6+)"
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
      "n": "Fureur pour les Défunts",
      "x": [
       "Effet : Ajoutez 1 à la caractéristique d'Attaques des armes de mêlée utilisées par vos unités de Traqueflammes Vulkyns et d'Âtregardes Auriques tant qu'elles ont la moitié ou moins de leur nombre initial de figurines. Ajoutez 1 à la caractéristique d'Attaques des armes de mêlée de votre Frapperune Aurique tant qu'il a au moins 3 dégâts. Ajoutez 1 à la caractéristique d'Attaques des armes de mêlée de votre général tant qu'il a au moins 8 dégâts."
      ]
     },
     {
      "c": "charge",
      "t": "Une Fois par Bataille (Armée), Réaction : Vous avez annoncé une aptitude de Charge pour une unité amie",
      "n": "Charge Berserk",
      "x": [
       "Effet : Vous pouvez relancer le jet de charge. Dans ce cas, jusqu'au début de votre prochain tour, l'unité qui utilise l'aptitude de CHARGE a FRAPPE EN PREMIER si elle a chargé au même tour."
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
      "c": "deploy",
      "t": "Une Fois par Bataille (Armée), Phase de Déploiement",
      "n": "Impatients d'en Découdre",
      "x": [
       "Annonce : Choisissez comme cible une unité amie autre qu'un MONSTRE.",
       "Effet : La cible peut utiliser l'aptitude « Mouvement Normal » comme si c'était votre phase de mouvement."
      ]
     },
     {
      "c": "end",
      "t": "Une Fois par Tour (Armée), Fin du Tour Adverse",
      "n": "Runes Enflammées",
      "x": [
       "Annonce : Choisissez une unité amie pour qu'elle utilise cette aptitude, puis choisissez comme cible une unité ennemie en mêlée avec elle.",
       "Effet : Jetez 6 dés. Pour chaque jet de 4+, infligez 1 dégât mortel à la cible. L'unité qui utilise cette aptitude ne peut plus le faire pour le restant de la bataille."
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
      "t": "Une Fois par Bataille, N'importe Quelle Phase de Mêlée",
      "n": "Halo de Flammes",
      "x": [
       "Effet : Votre général a une PROTECTION (4+) pour le restant du tour. Puis, à partir du début du prochain tour, soustrayez 1 aux jets de protection pour votre général pour le restant de la bataille."
      ]
     },
     {
      "c": "shoot",
      "t": "Une Fois par Bataille, Votre Phase de Tir",
      "n": "Attiser le Feu",
      "x": [
       "Effet : Pour le restant de la phase, la caractéristique d'Attaques du Torrent de Feu Rugissant de votre général est D3+4 au lieu de 4. Pour chaque jet de touche non modifié de 1 pour les attaques de tir de votre général, allouez D3 dégâts à votre général après avoir résolu l'aptitude de TIR (on ne peut tenter aucun jet de protection contre ces dégâts)."
      ]
     },
     {
      "c": "end",
      "t": "Fin de N'importe Quel Tour",
      "n": "Pyrocréature",
      "x": [
       "Annonce : Choisissez comme cible une unité ennemie en mêlée avec votre général.",
       "Effet : Infligez 1 dégât mortel à la cible."
      ]
     },
     {
      "c": "passive",
      "t": "Passif",
      "n": "Père de la Loge",
      "x": [
       "Effet : Ajoutez 1 aux jets de protection pour les unités amies autres que des MONSTRES tant qu'elles sont entièrement à 3\" de votre général."
      ]
     }
    ]
   }
  ]
 },
 "when": {
  "Fureur pour les Défunts": ["fight", "fight-opp"],
  "Charge Berserk": ["charge"],
  "Impatients d'en Découdre": ["deploy"],
  "Runes Enflammées": ["end-opp"],
  "Halo de Flammes": ["fight", "fight-opp"],
  "Attiser le Feu": ["shoot"],
  "Pyrocréature": ["end", "end-opp"],
  "Père de la Loge": ["shoot-opp", "fight", "fight-opp"],
  "Sang Volcanique": ["end", "end-opp"],
  "Stigmates de Guerre": ["fight", "fight-opp"],
  "Éveiller les Runes": ["hero"],
  "Maudite Bête !": ["fight", "fight-opp"],
  "Pierres en Fusion": ["shoot"],
  "Renforts Ardents": ["start"]
 }
});
