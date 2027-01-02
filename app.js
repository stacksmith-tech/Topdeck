/* ==========================================================================
   Topdeck — Card-Art-First MTG Deck Builder (Build from Scratch + Live Scryfall)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'topdeck_decks_v1';
  const LEGACY_DECKS_KEY = 'aetherbench_decks_v3';
  const ROLE_TAGS = ['Ramp', 'Removal', 'Draw', 'Enabler', 'Synergy', 'Finisher'];
  const WUBRG_ORDER = ['W', 'U', 'B', 'R', 'G'];

  const BASIC_LANDS = {
  "W": {
    "id": "plains",
    "name": "Plains",
    "cost": "",
    "cmc": 0,
    "type": "Land",
    "typeLine": "Basic Land — Plains",
    "qty": 1,
    "isBasic": true,
    "produces": [
      "W"
    ],
    "imgPath": "front/0/9/09ac862f-0a51-44dd-b86f-9412b8218b13.jpg?1791578423",
    "tags": [],
    "oracle": "({T}: Add {W}.)"
  },
  "U": {
    "id": "island",
    "name": "Island",
    "cost": "",
    "cmc": 0,
    "type": "Land",
    "typeLine": "Basic Land — Island",
    "qty": 1,
    "isBasic": true,
    "produces": [
      "U"
    ],
    "imgPath": "front/1/3/1335d293-3dd2-4f13-bd2c-22181f4528ee.jpg?1791578424",
    "tags": [],
    "oracle": "({T}: Add {U}.)"
  },
  "B": {
    "id": "swamp",
    "name": "Swamp",
    "cost": "",
    "cmc": 0,
    "type": "Land",
    "typeLine": "Basic Land — Swamp",
    "qty": 1,
    "isBasic": true,
    "produces": [
      "B"
    ],
    "imgPath": "front/b/2/b233b117-9369-45c1-80c5-cc857386b6be.jpg?1791578437",
    "tags": [],
    "oracle": "({T}: Add {B}.)"
  },
  "R": {
    "id": "mountain",
    "name": "Mountain",
    "cost": "",
    "cmc": 0,
    "type": "Land",
    "typeLine": "Basic Land — Mountain",
    "qty": 1,
    "isBasic": true,
    "produces": [
      "R"
    ],
    "imgPath": "front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439",
    "tags": [],
    "oracle": "({T}: Add {R}.)"
  },
  "G": {
    "id": "forest",
    "name": "Forest",
    "cost": "",
    "cmc": 0,
    "type": "Land",
    "typeLine": "Basic Land — Forest",
    "qty": 1,
    "isBasic": true,
    "produces": [
      "G"
    ],
    "imgPath": "front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317",
    "tags": [],
    "oracle": "({T}: Add {G}.)"
  }
};
  const COMMAND_TOWER_CARD = {"id":"command-tower","name":"Command Tower","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/a/7/a73297d2-580c-4174-a427-265f6916d09f.jpg?1793021256","tags":[],"produces":["W","U","B"],"oracle":"{T}: Add one mana of any color in your commander's color identity."};
  const SOL_RING_CARD = {"id":"sol-ring","name":"Sol Ring","cost":"{1}","cmc":1,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/f/c/fc817e07-c1f3-469f-9cf7-0945dea7400f.jpg?1793021181","tags":["Ramp"],"produces":["C"],"oracle":"{T}: Add {C}{C}."};
  const ARCANE_SIGNET_CARD = {"id":"arcane-signet","name":"Arcane Signet","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/7/9/795df2ee-fbfc-4961-852c-e3ec50cc52da.jpg?1793021117","tags":["Ramp"],"produces":["W","U","B"],"oracle":"{T}: Add one mana of any color in your commander's color identity."};

  const STARTER_COMMANDERS = [
    {"id":"atraxa","name":"Atraxa, Praetors' Voice","cost":"{G}{W}{U}{B}","cmc":4,"type":"Creature","typeLine":"Legendary Creature — Phyrexian Angel Horror","colors":["W","U","B","G"],"imgPath":"front/d/0/d0d33d52-3d28-4635-b985-51e126289259.jpg?1783930136","tags":["Synergy","Finisher"],"isCommander":true,"qty":1,"oracle":"Flying, vigilance, deathtouch, lifelink\nAt the beginning of your end step, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)","pt":"4/4"},
    {"id":"yuriko","name":"Yuriko, the Tiger's Shadow","cost":"{1}{U}{B}","cmc":3,"type":"Creature","typeLine":"Legendary Creature — Human Ninja","colors":["U","B"],"imgPath":"front/f/e/fe9be3e0-076c-4703-9750-2a6b0a178bc9.jpg?1791803568","tags":["Draw","Synergy"],"isCommander":true,"qty":1,"oracle":"Commander ninjutsu {U}{B} ({U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand or the command zone tapped and attacking.)\nWhenever a Ninja you control deals combat damage to a player, reveal the top card of your library and put that card into your hand. Each opponent loses life equal to that card's mana value.","pt":"1/3"},
    {"id":"korvold","name":"Korvold, Fae-Cursed King","cost":"{2}{B}{R}{G}","cmc":5,"type":"Creature","typeLine":"Legendary Creature — Dragon Noble","colors":["B","R","G"],"imgPath":"front/6/0/607c1793-8e5a-4ebf-87c6-7f9c99bbd29a.jpg?1783906027","tags":["Draw","Finisher"],"isCommander":true,"qty":1,"oracle":"Flying\nWhenever Korvold enters or attacks, sacrifice another permanent.\nWhenever you sacrifice a permanent, put a +1/+1 counter on Korvold and draw a card.","pt":"4/4"},
    {"id":"isshin","name":"Isshin, Two Heavens as One","cost":"{R}{W}{B}","cmc":3,"type":"Creature","typeLine":"Legendary Creature — Human Samurai","colors":["W","B","R"],"imgPath":"front/a/0/a062a004-984e-4b62-960c-af7288f7a3e9.jpg?1783923833","tags":["Synergy","Enabler"],"isCommander":true,"qty":1,"oracle":"If a creature attacking causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.","pt":"3/4"},
    {"id":"aesi","name":"Aesi, Tyrant of Gyre Strait","cost":"{4}{G}{U}","cmc":6,"type":"Creature","typeLine":"Legendary Creature — Serpent","colors":["U","G"],"imgPath":"front/6/7/673c21f8-02b6-4ac4-b2fc-df065b4ac662.jpg?1783909597","tags":["Ramp","Draw"],"isCommander":true,"qty":1,"oracle":"You may play an additional land on each of your turns.\nLandfall — Whenever a land you control enters, you may draw a card.","pt":"5/5"},
    {"id":"krenko","name":"Krenko, Mob Boss","cost":"{2}{R}{R}","cmc":4,"type":"Creature","typeLine":"Legendary Creature — Goblin Warrior","colors":["R"],"imgPath":"front/8/2/824b2d73-2151-4e5e-9f05-8f63e2bdcaa9.jpg?1783909065","tags":["Synergy","Finisher"],"isCommander":true,"qty":1,"oracle":"{T}: Create X 1/1 red Goblin creature tokens, where X is the number of Goblins you control.","pt":"3/3"}
  ];

  const SAMPLE_RAFFINE_MAINBOARD = [
    {"id":"raffine","name":"Raffine, Scheming Seer","cost":"{W}{U}{B}","cmc":3,"type":"Creature","typeLine":"Legendary Creature — Sphinx Demon","qty":1,"imgPath":"front/7/1/716a44b4-f6b0-4f14-a270-6442aed3251f.jpg?1783923074","tags":["Draw","Synergy","Finisher"],"isCommander":true,"oracle":"Flying, ward {1}\nWhenever you attack, target attacking creature connives X, where X is the number of attacking creatures. (Draw X cards, then discard X cards. Put a +1/+1 counter on that creature for each nonland card discarded this way.)","pt":"1/4"},
    {"id":"command-tower","name":"Command Tower","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/a/7/a73297d2-580c-4174-a427-265f6916d09f.jpg?1793021256","tags":[],"produces":["W","U","B"],"oracle":"{T}: Add one mana of any color in your commander's color identity."},
    {"id":"raffines-tower","name":"Raffine's Tower","cost":"","cmc":0,"type":"Land","typeLine":"Land — Plains Island Swamp","qty":1,"imgPath":"front/a/2/a2c56479-4bee-4edb-80d7-4af010b7c793.jpg?1783923055","tags":[],"produces":["W","U","B"],"oracle":"({T}: Add {W}, {U}, or {B}.)\nThis land enters tapped.\nCycling {3} ({3}, Discard this card: Draw a card.)"},
    {"id":"hallowed-fountain","name":"Hallowed Fountain","cost":"","cmc":0,"type":"Land","typeLine":"Land — Plains Island","qty":1,"imgPath":"front/b/7/b7285986-7e08-4969-86ef-452dc5bfdd9f.jpg?1784036830","tags":[],"produces":["W","U"],"oracle":"({T}: Add {W} or {U}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped."},
    {"id":"watery-grave","name":"Watery Grave","cost":"","cmc":0,"type":"Land","typeLine":"Land — Island Swamp","qty":1,"imgPath":"front/5/5/5525d6a6-e532-4047-9da4-bfae7927fecc.jpg?1784036860","tags":[],"produces":["U","B"],"oracle":"({T}: Add {U} or {B}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped."},
    {"id":"godless-shrine","name":"Godless Shrine","cost":"","cmc":0,"type":"Land","typeLine":"Land — Plains Swamp","qty":1,"imgPath":"front/8/f/8fbd1ae0-3d4c-492a-a1ea-85a95fa3d7b6.jpg?1784036826","tags":[],"produces":["W","B"],"oracle":"({T}: Add {W} or {B}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped."},
    {"id":"flooded-strand","name":"Flooded Strand","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/8/f/8f85e12c-196b-4459-b81f-0c9c854e9f57.jpg?1783911240","tags":[],"produces":["W","U","B"],"oracle":"{T}, Pay 1 life, Sacrifice this land: Search your library for a Plains or Island card, put it onto the battlefield, then shuffle."},
    {"id":"polluted-delta","name":"Polluted Delta","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/6/e/6e288374-2b71-4ace-b1d2-a19fee6cb4af.jpg?1783911240","tags":[],"produces":["W","U","B"],"oracle":"{T}, Pay 1 life, Sacrifice this land: Search your library for an Island or Swamp card, put it onto the battlefield, then shuffle."},
    {"id":"marsh-flats","name":"Marsh Flats","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/9/d/9db3ba6d-eb7f-4f5b-9a3b-c6239c3baa42.jpg?1783926796","tags":[],"produces":["W","U","B"],"oracle":"{T}, Pay 1 life, Sacrifice this land: Search your library for a Plains or Swamp card, put it onto the battlefield, then shuffle."},
    {"id":"morphic-pool","name":"Morphic Pool","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/5/6/5667b84e-38d1-4583-80ec-2c4584a81ee8.jpg?1793021331","tags":[],"produces":["U","B"],"oracle":"This land enters tapped unless you have two or more opponents.\n{T}: Add {U} or {B}."},
    {"id":"sea-of-clouds","name":"Sea of Clouds","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/f/7/f74c8ecf-cc03-40b5-9fad-15a2952727f7.jpg?1793281488","tags":[],"produces":["W","U"],"oracle":"This land enters tapped unless you have two or more opponents.\n{T}: Add {W} or {U}."},
    {"id":"vault-of-champions","name":"Vault of Champions","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/0/3/0365631c-8b38-4cc6-a237-a049daad67a8.jpg?1793197625","tags":[],"produces":["W","B"],"oracle":"This land enters tapped unless you have two or more opponents.\n{T}: Add {W} or {B}."},
    {"id":"adarkar-wastes","name":"Adarkar Wastes","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/4/2/42e0aa15-639a-4e88-9bd8-ce5e7c7d7649.jpg?1783906017","tags":[],"produces":["W","U"],"oracle":"{T}: Add {C}.\n{T}: Add {W} or {U}. This land deals 1 damage to you."},
    {"id":"underground-river","name":"Underground River","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/e/0/e0747d8a-c878-496f-bdb0-0dddae536e7c.jpg?1793021401","tags":[],"produces":["U","B"],"oracle":"{T}: Add {C}.\n{T}: Add {U} or {B}. This land deals 1 damage to you."},
    {"id":"caves-of-koilos","name":"Caves of Koilos","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/c/a/ca814c7c-9908-4727-b556-3f85bfd653ca.jpg?1789599896","tags":[],"produces":["W","B"],"oracle":"{T}: Add {C}.\n{T}: Add {W} or {B}. This land deals 1 damage to you."},
    {"id":"deserted-beach","name":"Deserted Beach","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/5/6/56dae4c4-3e71-4a32-979b-4e26d9c9e96c.jpg?1788878239","tags":[],"produces":["W","U"],"oracle":"This land enters tapped unless you control two or more other lands.\n{T}: Add {W} or {U}."},
    {"id":"shipwreck-marsh","name":"Shipwreck Marsh","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/9/e/9e944c5b-68ac-4a30-bbd4-09a4288319ce.jpg?1788878245","tags":[],"produces":["U","B"],"oracle":"This land enters tapped unless you control two or more other lands.\n{T}: Add {U} or {B}."},
    {"id":"shattered-sanctum","name":"Shattered Sanctum","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/5/a/5aa0c810-3b7d-4661-979e-e84fb327742d.jpg?1783903618","tags":[],"produces":["W","B"],"oracle":"This land enters tapped unless you control two or more other lands.\n{T}: Add {W} or {B}."},
    {"id":"glacial-fortress","name":"Glacial Fortress","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/d/3/d306154a-7adb-4b35-b0cf-9c8d2fc1f72f.jpg?1793021313","tags":[],"produces":["W","U"],"oracle":"This land enters tapped unless you control a Plains or an Island.\n{T}: Add {W} or {U}."},
    {"id":"drowned-catacomb","name":"Drowned Catacomb","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/7/f/7f6615d6-4307-43fe-a9a1-d2ef956246d0.jpg?1793021277","tags":[],"produces":["U","B"],"oracle":"This land enters tapped unless you control an Island or a Swamp.\n{T}: Add {U} or {B}."},
    {"id":"isolated-chapel","name":"Isolated Chapel","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/e/9/e992b8e8-1d0c-4c44-b413-10d6596c9b23.jpg?1793021328","tags":[],"produces":["W","B"],"oracle":"This land enters tapped unless you control a Plains or a Swamp.\n{T}: Add {W} or {B}."},
    {"id":"exotic-orchard","name":"Exotic Orchard","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/0/a/0a4a51a3-fb8b-4611-8f94-fbcab547423c.jpg?1793021293","tags":[],"produces":["W","U","B"],"oracle":"{T}: Add one mana of any color that a land an opponent controls could produce."},
    {"id":"mana-confluence","name":"Mana Confluence","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/5/0/504a69eb-3c2d-4bb1-b117-252b15acf0c2.jpg?1783939402","tags":[],"produces":["W","U","B"],"oracle":"{T}, Pay 1 life: Add one mana of any color."},
    {"id":"silent-clearing","name":"Silent Clearing","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/a/c/ac07e230-0297-4e1d-bdfe-119010e0ad8e.jpg?1783933066","tags":[],"produces":["W","B"],"oracle":"{T}, Pay 1 life: Add {W} or {B}.\n{1}, {T}, Sacrifice this land: Draw a card."},
    {"id":"otawara","name":"Otawara, Soaring City","cost":"","cmc":0,"type":"Land","typeLine":"Legendary Land","qty":1,"imgPath":"front/4/8/486d7edc-d983-41f0-8b78-c99aecd72996.jpg?1783923816","tags":[],"produces":["U"],"oracle":"{T}: Add {U}.\nChannel — {3}{U}, Discard this card: Return target artifact, creature, enchantment, or planeswalker to its owner's hand. This ability costs {1} less to activate for each legendary creature you control."},
    {"id":"takenuma","name":"Takenuma, Abandoned Mire","cost":"","cmc":0,"type":"Land","typeLine":"Legendary Land","qty":1,"imgPath":"front/4/9/499037cc-a577-41cb-8ca2-5e117945634f.jpg?1783923812","tags":[],"produces":["B"],"oracle":"{T}: Add {B}.\nChannel — {3}{B}, Discard this card: Mill three cards, then return a creature or planeswalker card from your graveyard to your hand. This ability costs {1} less to activate for each legendary creature you control."},
    {"id":"eiganjo","name":"Eiganjo, Seat of the Empire","cost":"","cmc":0,"type":"Land","typeLine":"Legendary Land","qty":1,"imgPath":"front/c/3/c375a022-5b57-496d-a802-e4ea8376e9e4.jpg?1783923818","tags":[],"produces":["W"],"oracle":"{T}: Add {W}.\nChannel — {2}{W}, Discard this card: It deals 4 damage to target attacking or blocking creature. This ability costs {1} less to activate for each legendary creature you control."},
    {"id":"bojuka-bog","name":"Bojuka Bog","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/5/5/55b5b094-9d2d-4d96-b90c-78fecdae725a.jpg?1783903734","tags":[],"produces":["B"],"oracle":"This land enters tapped.\nWhen this land enters, exile target player's graveyard.\n{T}: Add {B}."},
    {"id":"cephalid-coliseum","name":"Cephalid Coliseum","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/0/3/03b9c9ed-fb6f-4f8d-bb1d-7999dec4245c.jpg?1783906997","tags":[],"produces":["U"],"oracle":"{T}: Add {U}. This land deals 1 damage to you.\nThreshold — {U}, {T}, Sacrifice this land: Target player draws three cards, then discards three cards. Activate only if there are seven or more cards in your graveyard."},
    {"id":"reliquary-tower","name":"Reliquary Tower","cost":"","cmc":0,"type":"Land","typeLine":"Land","qty":1,"imgPath":"front/1/3/13caa07e-3b72-4ee2-92c6-f119d02341f9.jpg?1793112056","tags":[],"produces":["C"],"cutCandidate":true,"oracle":"You have no maximum hand size.\n{T}: Add {C}."},
    {"id":"plains","name":"Plains","cost":"","cmc":0,"type":"Land","typeLine":"Basic Land — Plains","qty":2,"imgPath":"front/0/9/09ac862f-0a51-44dd-b86f-9412b8218b13.jpg?1791578423","tags":[],"isBasic":true,"produces":["W"],"oracle":"({T}: Add {W}.)"},
    {"id":"island","name":"Island","cost":"","cmc":0,"type":"Land","typeLine":"Basic Land — Island","qty":3,"imgPath":"front/1/3/1335d293-3dd2-4f13-bd2c-22181f4528ee.jpg?1791578424","tags":[],"isBasic":true,"produces":["U"],"oracle":"({T}: Add {U}.)"},
    {"id":"swamp","name":"Swamp","cost":"","cmc":0,"type":"Land","typeLine":"Basic Land — Swamp","qty":2,"imgPath":"front/b/2/b233b117-9369-45c1-80c5-cc857386b6be.jpg?1791578437","tags":[],"isBasic":true,"produces":["B"],"oracle":"({T}: Add {B}.)"},
    {"id":"esper-sentinel","name":"Esper Sentinel","cost":"{W}","cmc":1,"type":"Creature","typeLine":"Artifact Creature — Human Soldier","qty":1,"imgPath":"front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg?1783926893","tags":["Enabler","Draw","Synergy"],"oracle":"Whenever an opponent casts their first noncreature spell each turn, draw a card unless that player pays {X}, where X is this creature's power.","pt":"1/1"},
    {"id":"siren-stormtamer","name":"Siren Stormtamer","cost":"{U}","cmc":1,"type":"Creature","typeLine":"Creature — Siren Pirate Wizard","qty":1,"imgPath":"front/0/7/073c301e-5bb6-49fa-bf61-2f662030540f.jpg?1783913883","tags":["Enabler","Removal"],"oracle":"Flying\n{U}, Sacrifice this creature: Counter target spell or ability that targets you or a creature you control.","pt":"1/1"},
    {"id":"mausoleum-wanderer","name":"Mausoleum Wanderer","cost":"{U}","cmc":1,"type":"Creature","typeLine":"Creature — Spirit","qty":1,"imgPath":"front/f/4/f47bda42-8eb7-49c5-8f3b-e988e377a7f5.jpg?1783908159","tags":["Enabler","Removal"],"oracle":"Flying\nWhenever another Spirit you control enters, this creature gets +1/+1 until end of turn.\nSacrifice this creature: Counter target instant or sorcery spell unless its controller pays {X}, where X is this creature's power.","pt":"1/1"},
    {"id":"changeling-outcast","name":"Changeling Outcast","cost":"{B}","cmc":1,"type":"Creature","typeLine":"Creature — Shapeshifter","qty":1,"imgPath":"front/a/b/ab499df5-ed76-43ad-81b3-70afd0487ccd.jpg?1783911932","tags":["Enabler"],"oracle":"Changeling (This card is every creature type.)\nThis creature can't block and can't be blocked.","pt":"1/1"},
    {"id":"faerie-mastermind","name":"Faerie Mastermind","cost":"{1}{U}","cmc":2,"type":"Creature","typeLine":"Creature — Faerie Rogue","qty":1,"imgPath":"front/b/c/bc9a7599-3c7d-4b83-bff3-e3d1f20f1b0f.jpg?1783903820","tags":["Enabler","Draw"],"oracle":"Flash\nFlying\nWhenever an opponent draws their second card each turn, you draw a card.\n{3}{U}: Each player draws a card.","pt":"2/1"},
    {"id":"ledger-shredder","name":"Ledger Shredder","cost":"{1}{U}","cmc":2,"type":"Creature","typeLine":"Creature — Bird Advisor","qty":1,"imgPath":"front/7/e/7ea4b5bc-18a4-45db-a56a-ab3f8bd2fb0d.jpg?1783923147","tags":["Enabler","Draw","Synergy"],"oracle":"Flying\nWhenever a player casts their second spell each turn, this creature connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)","pt":"1/3"},
    {"id":"dauthi-voidwalker","name":"Dauthi Voidwalker","cost":"{B}{B}","cmc":2,"type":"Creature","typeLine":"Creature — Dauthi Rogue","qty":1,"imgPath":"front/3/5/3573b9a2-7911-475c-8ae7-25bd0dbb7159.jpg?1783907090","tags":["Enabler","Removal"],"oracle":"Shadow (This creature can block or be blocked by only creatures with shadow.)\nIf a card would be put into an opponent's graveyard from anywhere, instead exile it with a void counter on it.\n{T}, Sacrifice this creature: Choose an exiled card an opponent owns with a void counter on it. You may play it this turn without paying its mana cost.","pt":"3/2"},
    {"id":"lotho","name":"Lotho, Corrupt Shirriff","cost":"{W}{B}","cmc":2,"type":"Creature","typeLine":"Legendary Creature — Halfling Rogue","qty":1,"imgPath":"front/c/e/ce01ff8f-a037-484f-9148-c847ffaabc5a.jpg?1783916251","tags":["Ramp","Enabler"],"oracle":"Whenever a player casts their second spell each turn, you lose 1 life and create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")","pt":"2/1"},
    {"id":"malcolm-alluring","name":"Malcolm, Alluring Scoundrel","cost":"{1}{U}","cmc":2,"type":"Creature","typeLine":"Legendary Creature — Siren Pirate","qty":1,"imgPath":"front/1/9/19d6834d-afa3-4747-a62d-0654f4d9729f.jpg?1783913793","tags":["Enabler","Draw","Synergy"],"oracle":"Flash\nFlying\nWhenever Malcolm deals combat damage to a player, put a chorus counter on it. Draw a card, then discard a card. If there are four or more chorus counters on Malcolm, you may cast the discarded card without paying its mana cost.","pt":"2/1"},
    {"id":"orzhov-enforcer","name":"Orzhov Enforcer","cost":"{1}{B}","cmc":2,"type":"Creature","typeLine":"Creature — Human Rogue","qty":1,"imgPath":"front/a/f/aff4247a-c4b0-4a1a-a9b1-c948db21ec10.jpg?1783913321","tags":["Enabler"],"cutCandidate":true,"oracle":"Deathtouch\nAfterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)","pt":"1/2"},
    {"id":"breena","name":"Breena, the Demagogue","cost":"{1}{W}{B}","cmc":3,"type":"Creature","typeLine":"Legendary Creature — Bird Warlock","qty":1,"imgPath":"front/5/9/599f87c8-643e-4224-93a5-853c0bd4e497.jpg?1783903756","tags":["Enabler","Draw","Finisher"],"oracle":"Flying\nWhenever a player attacks one of your opponents, if that opponent has more life than another of your opponents, that attacking player draws a card and you put two +1/+1 counters on a creature you control.","pt":"1/3"},
    {"id":"kaito-shizuki","name":"Kaito Shizuki","cost":"{1}{U}{B}","cmc":3,"type":"Planeswalker","typeLine":"Legendary Planeswalker — Kaito","qty":1,"imgPath":"front/2/d/2d35a710-3008-4e27-8afd-6e83329f9917.jpg?1783923832","tags":["Enabler","Draw","Synergy"],"oracle":"At the beginning of your end step, if Kaito entered this turn, he phases out.\n+1: Draw a card. Then discard a card unless you attacked this turn.\n−2: Create a 1/1 blue Ninja creature token with \"This token can't be blocked.\"\n−7: You get an emblem with \"Whenever a creature you control deals combat damage to a player, search your library for a blue or black creature card, put it onto the battlefield, then shuffle.\"","pt":"Loyalty 3"},
    {"id":"psychic-frog","name":"Psychic Frog","cost":"{U}{B}","cmc":2,"type":"Creature","typeLine":"Creature — Frog","qty":1,"imgPath":"front/6/8/68924203-c3d9-41ce-8ca8-c6dd491eb3ca.jpg?1783911246","tags":["Enabler","Draw","Synergy"],"oracle":"Whenever this creature deals combat damage to a player or planeswalker, draw a card.\nDiscard a card: Put a +1/+1 counter on this creature.\nExile three cards from your graveyard: This creature gains flying until end of turn.","pt":"1/2"},
    {"id":"mockingbird","name":"Mockingbird","cost":"{X}{U}","cmc":1,"type":"Creature","typeLine":"Creature — Bird Bard","qty":1,"imgPath":"front/a/d/ade32396-8841-4ba4-8852-d11146607f21.jpg?1783910846","tags":["Enabler","Removal"],"oracle":"Flying\nYou may have this creature enter as a copy of any creature on the battlefield with mana value less than or equal to the amount of mana spent to cast this creature, except it's a Bird in addition to its other types and it has flying.","pt":"1/1"},
    {"id":"selfless-spirit","name":"Selfless Spirit","cost":"{1}{W}","cmc":2,"type":"Creature","typeLine":"Creature — Spirit Cleric","qty":1,"imgPath":"front/9/c/9cd16dac-3bf9-4a71-a906-0cfbf98cdca5.jpg?1783903802","tags":["Enabler","Removal"],"oracle":"Flying\nSacrifice this creature: Creatures you control gain indestructible until end of turn.","pt":"2/1"},
    {"id":"deep-cavern-bat","name":"Deep-Cavern Bat","cost":"{1}{B}","cmc":2,"type":"Creature","typeLine":"Creature — Bat","qty":1,"imgPath":"front/6/9/69c68c95-b788-43b1-9f22-1b22c5a00b25.jpg?1783913780","tags":["Enabler","Removal"],"oracle":"Flying, lifelink\nWhen this creature enters, look at target opponent's hand. You may exile a nonland card from it until this creature leaves the battlefield.","pt":"1/1"},
    {"id":"sol-ring","name":"Sol Ring","cost":"{1}","cmc":1,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/f/c/fc817e07-c1f3-469f-9cf7-0945dea7400f.jpg?1793021181","tags":["Ramp"],"produces":["C"],"oracle":"{T}: Add {C}{C}."},
    {"id":"arcane-signet","name":"Arcane Signet","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/7/9/795df2ee-fbfc-4961-852c-e3ec50cc52da.jpg?1793021117","tags":["Ramp"],"produces":["W","U","B"],"oracle":"{T}: Add one mana of any color in your commander's color identity."},
    {"id":"talisman-progress","name":"Talisman of Progress","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/5/f/5fd601c4-44a9-45d0-a2a4-03a2eca700c7.jpg?1793021219","tags":["Ramp"],"produces":["W","U"],"oracle":"{T}: Add {C}.\n{T}: Add {W} or {U}. This artifact deals 1 damage to you."},
    {"id":"talisman-dominance","name":"Talisman of Dominance","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/4/c/4cfcaacc-216d-4872-8a7a-27eace8039ed.jpg?1793021208","tags":["Ramp"],"produces":["U","B"],"oracle":"{T}: Add {C}.\n{T}: Add {U} or {B}. This artifact deals 1 damage to you."},
    {"id":"talisman-hierarchy","name":"Talisman of Hierarchy","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/6/6/66490fc8-3378-4283-a107-f631787133ea.jpg?1793021207","tags":["Ramp"],"produces":["W","B"],"oracle":"{T}: Add {C}.\n{T}: Add {W} or {B}. This artifact deals 1 damage to you."},
    {"id":"azorius-signet","name":"Azorius Signet","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/a/f/af690536-b0bc-4d85-8bb8-f6856b9f927b.jpg?1789599829","tags":["Ramp"],"produces":["W","U"],"oracle":"{1}, {T}: Add {W}{U}."},
    {"id":"dimir-signet","name":"Dimir Signet","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/0/8/0862060d-3198-4eeb-af8c-efeb27f42a99.jpg?1789599833","tags":["Ramp"],"produces":["U","B"],"oracle":"{1}, {T}: Add {U}{B}."},
    {"id":"orzhov-signet","name":"Orzhov Signet","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/9/0/90894726-1940-4291-a05c-b85cefbfa344.jpg?1783907008","tags":["Ramp"],"produces":["W","B"],"oracle":"{1}, {T}: Add {W}{B}."},
    {"id":"smothering-tithe","name":"Smothering Tithe","cost":"{3}{W}","cmc":4,"type":"Enchantment","typeLine":"Enchantment","qty":1,"imgPath":"front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg?1783915712","tags":["Ramp"],"produces":["W","U","B"],"oracle":"Whenever an opponent draws a card, that player may pay {2}. If the player doesn't, you create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")"},
    {"id":"commanders-sphere","name":"Commander's Sphere","cost":"{3}","cmc":3,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/a/1/a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13.jpg?1793021131","tags":["Ramp","Draw"],"produces":["W","U","B"],"cutCandidate":true,"oracle":"{T}: Add one mana of any color in your commander's color identity.\nSacrifice this artifact: Draw a card."},
    {"id":"swords-to-plowshares","name":"Swords to Plowshares","cost":"{W}","cmc":1,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/4/6/4645eebf-c9fc-4ee7-b646-61dc1205b4b0.jpg?1793111861","tags":["Removal"],"oracle":"Exile target creature. Its controller gains life equal to its power."},
    {"id":"path-to-exile","name":"Path to Exile","cost":"{W}","cmc":1,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/c/b/cba7cf86-a9e7-4022-bb46-d9b0f136f3ca.jpg?1793197463","tags":["Removal"],"oracle":"Exile target creature. Its controller may search their library for a basic land card, put that card onto the battlefield tapped, then shuffle."},
    {"id":"swan-song","name":"Swan Song","cost":"{U}","cmc":1,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/8/3/83d0b761-d694-4232-9f40-5bd8c82a05f1.jpg?1783906053","tags":["Removal"],"oracle":"Counter target enchantment, instant, or sorcery spell. Its controller creates a 2/2 blue Bird creature token with flying."},
    {"id":"an-offer","name":"An Offer You Can't Refuse","cost":"{U}","cmc":1,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/a/8/a829747f-cf9b-4d81-ba66-9f0630ed4565.jpg?1783909078","tags":["Removal"],"oracle":"Counter target noncreature spell. Its controller creates two Treasure tokens. (They're artifacts with \"{T}, Sacrifice this token: Add one mana of any color.\")"},
    {"id":"counterspell","name":"Counterspell","cost":"{U}{U}","cmc":2,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630","tags":["Removal"],"oracle":"Counter target spell."},
    {"id":"arcane-denial","name":"Arcane Denial","cost":"{1}{U}","cmc":2,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242","tags":["Removal","Draw"],"oracle":"Counter target spell. Its controller may draw up to two cards at the beginning of the next turn's upkeep.\nYou draw a card at the beginning of the next turn's upkeep."},
    {"id":"dovins-veto","name":"Dovin's Veto","cost":"{W}{U}","cmc":2,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/5/d/5d6b5054-2224-4f68-9d82-3ed17c5dacc4.jpg?1783933400","tags":["Removal"],"oracle":"This spell can't be countered.\nCounter target noncreature spell."},
    {"id":"void-rend","name":"Void Rend","cost":"{W}{U}{B}","cmc":3,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/2/d/2daab74d-d66b-4164-aa19-24e8d5536f7d.jpg?1783923066","tags":["Removal"],"oracle":"This spell can't be countered.\nDestroy target nonland permanent."},
    {"id":"anguished-unmaking","name":"Anguished Unmaking","cost":"{1}{W}{B}","cmc":3,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/8/a/8a6357d2-f77c-4df7-90cd-6e416e6405cc.jpg?1793021105","tags":["Removal"],"oracle":"Exile target nonland permanent. You lose 3 life."},
    {"id":"generous-gift","name":"Generous Gift","cost":"{2}{W}","cmc":3,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/c/3/c3f9b454-97e9-4c77-b37a-e974221ae385.jpg?1783903247","tags":["Removal"],"cutCandidate":true,"oracle":"Destroy target permanent. Its controller creates a 3/3 green Elephant creature token."},
    {"id":"toxic-deluge","name":"Toxic Deluge","cost":"{2}{B}","cmc":3,"type":"Sorcery","typeLine":"Sorcery","qty":1,"imgPath":"front/1/d/1df2c2a6-94a9-4365-9bd5-dd5f2854c562.jpg?1793023039","tags":["Removal"],"oracle":"As an additional cost to cast this spell, pay X life.\nAll creatures get -X/-X until end of turn."},
    {"id":"farewell","name":"Farewell","cost":"{4}{W}{W}","cmc":6,"type":"Sorcery","typeLine":"Sorcery","qty":1,"imgPath":"front/1/1/114d2180-093b-4838-97ad-badbc8ee50b0.jpg?1783913032","tags":["Removal"],"oracle":"Choose one or more —\n• Exile all artifacts.\n• Exile all creatures.\n• Exile all enchantments.\n• Exile all graveyards."},
    {"id":"malakir-rebirth","name":"Malakir Rebirth","cost":"{B}","cmc":1,"type":"Instant","typeLine":"Instant // Land","qty":1,"imgPath":"front/6/0/609d3ecf-f88d-4268-a8d3-4bf2bcf5df60.jpg?1783929378","tags":["Removal"],"isMDFC":true,"produces":["B"],"oracle":"Malakir Rebirth (Instant):\nChoose target creature. You lose 2 life. Until end of turn, that creature gains \"When this creature dies, return it to the battlefield tapped under its owner's control.\"\n\n// Back: Malakir Mire (Land):\nThis land enters tapped.\n{T}: Add {B}."},
    {"id":"sink-into-stupor","name":"Sink into Stupor","cost":"{1}{U}{U}","cmc":3,"type":"Instant","typeLine":"Instant // Land","qty":1,"imgPath":"front/5/3/5358b87a-1a29-426d-b165-40c97da2c14d.jpg?1783911236","tags":["Removal"],"isMDFC":true,"produces":["U"],"oracle":"Sink into Stupor (Instant):\nReturn target spell or nonland permanent an opponent controls to its owner's hand.\n\n// Back: Soporific Springs (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {U}."},
    {"id":"loran","name":"Loran of the Third Path","cost":"{2}{W}","cmc":3,"type":"Creature","typeLine":"Legendary Creature — Human Artificer","qty":1,"imgPath":"front/e/5/e58c2b2c-4206-4e9c-97c4-4b58baa554de.jpg?1793111849","tags":["Removal","Draw","Enabler"],"oracle":"Vigilance\nWhen Loran enters, destroy up to one target artifact or enchantment.\n{T}: You and target opponent each draw a card.","pt":"2/1"},
    {"id":"rhystic-study","name":"Rhystic Study","cost":"{2}{U}","cmc":3,"type":"Enchantment","typeLine":"Enchantment","qty":1,"imgPath":"front/9/f/9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b.jpg?1783919146","tags":["Draw"],"oracle":"Whenever an opponent casts a spell, you may draw a card unless that player pays {1}."},
    {"id":"mystic-remora","name":"Mystic Remora","cost":"{U}","cmc":1,"type":"Enchantment","typeLine":"Enchantment","qty":1,"imgPath":"front/4/0/40140991-cffa-4b52-9a25-37e9a8aa9ddd.jpg?1783918491","tags":["Draw"],"oracle":"Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)\nWhenever an opponent casts a noncreature spell, you may draw a card unless that player pays {4}."},
    {"id":"teferis-ageless-insight","name":"Teferi's Ageless Insight","cost":"{2}{U}{U}","cmc":4,"type":"Enchantment","typeLine":"Legendary Enchantment","qty":1,"imgPath":"front/b/4/b4077e58-a497-4c8f-8e58-919c3204ad52.jpg?1783908752","tags":["Draw","Synergy"],"oracle":"If you would draw a card except the first one you draw in each of your draw steps, draw two cards instead."},
    {"id":"bone-miser","name":"Bone Miser","cost":"{4}{B}","cmc":5,"type":"Creature","typeLine":"Creature — Zombie Wizard","qty":1,"imgPath":"front/a/7/a7fa6901-e74f-448c-9d26-99a692092512.jpg?1783932810","tags":["Draw","Ramp","Synergy"],"oracle":"Whenever you discard a creature card, create a 2/2 black Zombie creature token.\nWhenever you discard a land card, add {B}{B}.\nWhenever you discard a noncreature, nonland card, draw a card.","pt":"4/4"},
    {"id":"alhammarrets-archive","name":"Alhammarret's Archive","cost":"{5}","cmc":5,"type":"Artifact","typeLine":"Legendary Artifact","qty":1,"imgPath":"front/a/b/abe6d2a2-3bc7-4998-bd46-50af74344b5d.jpg?1793111932","tags":["Draw","Synergy"],"cutCandidate":true,"oracle":"If you would gain life, you gain twice that much life instead.\nIf you would draw a card except the first one you draw in each of your draw steps, draw two cards instead."},
    {"id":"queza","name":"Queza, Augur of Agonies","cost":"{1}{W}{U}{B}","cmc":4,"type":"Creature","typeLine":"Legendary Creature — Octopus Advisor","qty":1,"imgPath":"front/7/e/7edb7a26-82be-4efd-9a5c-a3816e1ee2d6.jpg?1783923073","tags":["Synergy","Finisher"],"oracle":"Whenever you draw a card, target opponent loses 1 life and you gain 1 life.","pt":"3/4"},
    {"id":"teferi-master","name":"Teferi, Master of Time","cost":"{2}{U}{U}","cmc":4,"type":"Planeswalker","typeLine":"Legendary Planeswalker — Teferi","qty":1,"imgPath":"front/9/c/9c0c61e3-9f3d-4e7f-9046-0ea336dd8a2d.jpg?1783930718","tags":["Draw","Synergy","Removal"],"oracle":"You may activate loyalty abilities of Teferi on any player's turn any time you could cast an instant.\n+1: Draw a card, then discard a card.\n−3: Target creature you don't control phases out. (Treat it and anything attached to it as though they don't exist until its controller's next turn.)\n−10: Take two extra turns after this one.","pt":"Loyalty 3"},
    {"id":"chasm-skulker","name":"Chasm Skulker","cost":"{2}{U}","cmc":3,"type":"Creature","typeLine":"Creature — Squid Horror","qty":1,"imgPath":"front/7/9/794e01e7-430c-43cf-ba2b-1028cd088148.jpg?1783917173","tags":["Synergy","Enabler"],"oracle":"Whenever you draw a card, put a +1/+1 counter on this creature.\nWhen this creature dies, create X 1/1 blue Squid creature tokens with islandwalk, where X is the number of +1/+1 counters on this creature. (They can't be blocked as long as defending player controls an Island.)","pt":"1/1"},
    {"id":"oskar","name":"Oskar, Rubbish Reclaimer","cost":"{3}{U}{B}","cmc":5,"type":"Creature","typeLine":"Legendary Creature — Human Wizard","qty":1,"imgPath":"front/e/d/ed87e25f-9dad-4858-92bc-e859fd2be2a4.jpg?1783923348","tags":["Synergy","Draw"],"oracle":"This spell costs {1} less to cast for each different mana value among cards in your graveyard.\nWhenever you discard a nonland card, you may cast it from your graveyard.","pt":"3/3"},
    {"id":"reconnaissance-mission","name":"Reconnaissance Mission","cost":"{2}{U}{U}","cmc":4,"type":"Enchantment","typeLine":"Enchantment","qty":1,"imgPath":"front/9/f/9fdd83d4-b473-498f-b45e-174f025e1259.jpg?1783903238","tags":["Draw","Synergy"],"oracle":"Whenever a creature you control deals combat damage to a player, you may draw a card.\nCycling {2} ({2}, Discard this card: Draw a card.)"},
    {"id":"bident-of-thassa","name":"Bident of Thassa","cost":"{2}{U}{U}","cmc":4,"type":"Artifact","typeLine":"Legendary Enchantment Artifact","qty":1,"imgPath":"front/9/4/94751d5e-7693-44af-b1b5-e440677dc7a2.jpg?1783913890","tags":["Draw"],"oracle":"Whenever a creature you control deals combat damage to a player, you may draw a card.\n{1}{U}, {T}: Creatures your opponents control attack this turn if able."},
    {"id":"library-of-leng","name":"Library of Leng","cost":"{1}","cmc":1,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/c/2/c2fbf45f-9599-42e2-8510-7e20731e6c68.jpg?1783941412","tags":["Synergy"],"cutCandidate":true,"oracle":"You have no maximum hand size.\nIf an effect causes you to discard a card, discard it, but you may put it on top of your library instead of into your graveyard."},
    {"id":"animate-dead","name":"Animate Dead","cost":"{1}{B}","cmc":2,"type":"Enchantment","typeLine":"Enchantment — Aura","qty":1,"imgPath":"front/c/c/cc0c2bab-4392-4e7b-9d14-2901f4ffbae8.jpg?1783903787","tags":["Synergy"],"oracle":"Enchant creature card in a graveyard\nWhen this Aura enters, if it's on the battlefield, it loses \"enchant creature card in a graveyard\" and gains \"enchant creature put onto the battlefield with this Aura.\" Return enchanted creature card to the battlefield under your control and attach this Aura to it. When this Aura leaves the battlefield, that creature's controller sacrifices it.\nEnchanted creature gets -1/-0."},
    {"id":"reanimate","name":"Reanimate","cost":"{B}","cmc":1,"type":"Sorcery","typeLine":"Sorcery","qty":1,"imgPath":"front/3/6/368b6903-5fc4-43e7-bd44-46b8107c8bb4.jpg?1783909614","tags":["Synergy"],"oracle":"Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value."},
    {"id":"necromancy","name":"Necromancy","cost":"{2}{B}","cmc":3,"type":"Enchantment","typeLine":"Enchantment","qty":1,"imgPath":"front/3/d/3dd34a1a-e76b-46ee-be8d-5f7f4a092648.jpg?1783913006","tags":["Synergy"],"oracle":"You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.\nWhen this enchantment enters, if it's on the battlefield, it becomes an Aura with \"enchant creature put onto the battlefield with Necromancy.\" Put target creature card from a graveyard onto the battlefield under your control and attach this enchantment to it. When this enchantment leaves the battlefield, that creature's controller sacrifices it."},
    {"id":"persist","name":"Persist","cost":"{1}{B}","cmc":2,"type":"Sorcery","typeLine":"Sorcery","qty":1,"imgPath":"front/b/7/b7a56356-91bf-42f5-ab21-af2c48e78fc3.jpg?1783904558","tags":["Synergy"],"oracle":"Return target nonlegendary creature card from your graveyard to the battlefield with a -1/-1 counter on it."},
    {"id":"sevinnes-reclamation","name":"Sevinne's Reclamation","cost":"{2}{W}","cmc":3,"type":"Sorcery","typeLine":"Sorcery","qty":1,"imgPath":"front/8/d/8deab1ef-4219-4767-a3c4-b61250d0ebe0.jpg?1783903800","tags":["Synergy","Ramp","Draw"],"oracle":"Return target permanent card with mana value 3 or less from your graveyard to the battlefield. If this spell was cast from a graveyard, you may copy this spell and may choose a new target for the copy.\nFlashback {4}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)"},
    {"id":"sun-titan","name":"Sun Titan","cost":"{4}{W}{W}","cmc":6,"type":"Creature","typeLine":"Creature — Giant","qty":1,"imgPath":"front/f/0/f03f6cab-3800-4b90-921a-01f384cef35f.jpg?1793281319","tags":["Synergy","Finisher"],"oracle":"Vigilance\nWhenever this creature enters or attacks, you may return target permanent card with mana value 3 or less from your graveyard to the battlefield.","pt":"6/6"},
    {"id":"abdel-adrian","name":"Abdel Adrian, Gorion's Ward","cost":"{4}{W}","cmc":5,"type":"Creature","typeLine":"Legendary Creature — Human Warrior","qty":1,"imgPath":"front/3/9/396f9198-67b6-45d8-91b4-dc853bff9623.jpg?1783922823","tags":["Synergy","Finisher"],"oracle":"When Abdel Adrian enters, exile any number of other nonland permanents you control until Abdel Adrian leaves the battlefield. Create a 1/1 white Soldier creature token for each permanent exiled this way.\nChoose a Background (You can have a Background as a second commander.)","pt":"4/4"},
    {"id":"corpse-knight","name":"Corpse Knight","cost":"{W}{B}","cmc":2,"type":"Creature","typeLine":"Creature — Zombie Knight","qty":1,"imgPath":"front/7/a/7aa3f166-c5d1-40f0-9b23-352424b8e13a.jpg?1783917131","tags":["Synergy","Finisher","Enabler"],"oracle":"Whenever another creature you control enters, each opponent loses 1 life.","pt":"2/2"},
    {"id":"archfiend-of-ifnir","name":"Archfiend of Ifnir","cost":"{3}{B}{B}","cmc":5,"type":"Creature","typeLine":"Creature — Demon","qty":1,"imgPath":"front/8/3/83057af6-cb88-4401-92ef-5b5d10463140.jpg?1788460948","tags":["Synergy","Removal","Finisher"],"oracle":"Flying\nWhenever you cycle or discard another card, put a -1/-1 counter on each creature your opponents control.\nCycling {2} ({2}, Discard this card: Draw a card.)","pt":"5/4"},
    {"id":"elesh-norn","name":"Elesh Norn, Grand Cenobite","cost":"{5}{W}{W}","cmc":7,"type":"Creature","typeLine":"Legendary Creature — Phyrexian Praetor","qty":1,"imgPath":"front/7/8/78c2bfef-06a5-4c7f-8283-ea3fb673b7a1.jpg?1783935557","tags":["Finisher","Synergy","Removal"],"oracle":"Vigilance\nOther creatures you control get +2/+2.\nCreatures your opponents control get -2/-2.","pt":"4/7"},
    {"id":"sheoldred","name":"Sheoldred, the Apocalypse","cost":"{2}{B}{B}","cmc":4,"type":"Creature","typeLine":"Legendary Creature — Phyrexian Praetor","qty":1,"imgPath":"front/d/6/d67be074-cdd4-41d9-ac89-0a0456c4e4b2.jpg?1783921327","tags":["Finisher","Draw"],"oracle":"Deathtouch\nWhenever you draw a card, you gain 2 life.\nWhenever an opponent draws a card, they lose 2 life.","pt":"4/5"},
    {"id":"toxrill","name":"Toxrill, the Corrosive","cost":"{5}{B}{B}","cmc":7,"type":"Creature","typeLine":"Legendary Creature — Slug Horror","qty":1,"imgPath":"front/8/4/84e64f38-b1f3-47cd-8cfb-a4861369aca3.jpg?1783924850","tags":["Finisher","Synergy","Removal"],"oracle":"At the beginning of each end step, put a slime counter on each creature you don't control.\nCreatures you don't control get -1/-1 for each slime counter on them.\nWhenever a creature you don't control with a slime counter on it dies, create a 1/1 black Slug creature token.\n{U}{B}, Sacrifice a Slug: Draw a card.","pt":"7/7"},
    {"id":"consecrated-sphinx","name":"Consecrated Sphinx","cost":"{4}{U}{U}","cmc":6,"type":"Creature","typeLine":"Creature — Sphinx","qty":1,"imgPath":"front/c/9/c9bd60fc-2777-44bc-b314-a792e8e48360.jpg?1783921921","tags":["Draw","Synergy","Finisher"],"oracle":"Flying\nWhenever an opponent draws a card, you may draw two cards.","pt":"4/6"},
    {"id":"demonic-tutor","name":"Demonic Tutor","cost":"{1}{B}","cmc":2,"type":"Sorcery","typeLine":"Sorcery","qty":1,"imgPath":"front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg?1783915679","tags":["Synergy"],"oracle":"Search your library for a card, put that card into your hand, then shuffle."}
  ];
  const SAMPLE_RAFFINE_CONSIDERING = [
    {"id":"fierce-guardianship","name":"Fierce Guardianship","cost":"{2}{U}","cmc":3,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg?1783915698","tags":["Removal"],"oracle":"If you control a commander, you may cast this spell without paying its mana cost.\nCounter target noncreature spell."},
    {"id":"the-one-ring","name":"The One Ring","cost":"{4}","cmc":4,"type":"Artifact","typeLine":"Legendary Artifact","qty":1,"imgPath":"front/d/5/d5806e68-1054-458e-866d-1f2470f682b2.jpg?1790212038","tags":["Draw","Removal"],"oracle":"Indestructible\nWhen The One Ring enters, if you cast it, you gain protection from everything until your next turn.\nAt the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring.\n{T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring."},
    {"id":"gix-praetor","name":"Gix, Yawgmoth Praetor","cost":"{1}{B}{B}","cmc":3,"type":"Creature","typeLine":"Legendary Creature — Phyrexian Praetor","qty":1,"imgPath":"front/1/3/135c5948-4c95-4f24-b648-eda55ab637c8.jpg?1783907088","tags":["Draw","Enabler"],"oracle":"Whenever a creature deals combat damage to one of your opponents, its controller may pay 1 life. If they do, they draw a card.\n{4}{B}{B}{B}, Discard X cards: Exile the top X cards of target opponent's library. You may play lands and cast spells from among cards exiled this way without paying their mana costs.","pt":"3/3"},
    {"id":"serra-ascendant","name":"Serra Ascendant","cost":"{W}","cmc":1,"type":"Creature","typeLine":"Creature — Human Monk","qty":1,"imgPath":"front/0/a/0a22ee47-fc56-436d-8570-88fbff421027.jpg?1783935554","tags":["Enabler","Finisher"],"oracle":"Lifelink (Damage dealt by this creature also causes you to gain that much life.)\nAs long as you have 30 or more life, this creature gets +5/+5 and has flying.","pt":"1/1"},
    {"id":"fellwar-stone","name":"Fellwar Stone","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/3/e/3ef87948-0ad9-4757-a692-2262c8e24367.jpg?1785759354","tags":["Ramp"],"produces":["W","U","B"],"oracle":"{T}: Add one mana of any color that a land an opponent controls could produce."},
    {"id":"waterlogged-teachings","name":"Waterlogged Teachings","cost":"{3}{U/B}","cmc":4,"type":"Instant","typeLine":"Instant // Land","qty":1,"imgPath":"front/0/6/060f9675-4921-4cbb-bae2-54c85c679fd4.jpg?1783911223","tags":["Synergy"],"isMDFC":true,"produces":["U","B"],"oracle":"Waterlogged Teachings (Instant):\nSearch your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.\n\n// Back: Inundated Archive (Land):\nThis land enters tapped.\n{T}: Add {U} or {B}."}
  ];
  const EXTRA_CATALOG = [
    {"id":"flusterstorm","name":"Flusterstorm","cost":"{U}","cmc":1,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/f/9/f900eeb7-7c45-44bc-ad3a-0bbe594ecf50.jpg?1783935548","tags":["Removal"],"oracle":"Counter target instant or sorcery spell unless its controller pays {1}.\nStorm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)"},
    {"id":"fell-the-profane","name":"Fell the Profane","cost":"{2}{B}{B}","cmc":4,"type":"Instant","typeLine":"Instant // Land","qty":1,"imgPath":"front/a/3/a3cb782d-c459-468d-9779-9b5669abc337.jpg?1783911234","tags":["Removal"],"isMDFC":true,"produces":["B"],"oracle":"Fell the Profane (Instant):\nDestroy target creature or planeswalker.\n\n// Back: Fell Mire (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {B}."},
    {"id":"witch-enchanter","name":"Witch Enchanter","cost":"{3}{W}","cmc":4,"type":"Creature","typeLine":"Creature — Human Warlock // Land","qty":1,"imgPath":"front/6/2/62061e7c-cf19-4f03-b8fa-2bdba62d6b0b.jpg?1783911236","tags":["Removal"],"isMDFC":true,"produces":["W"],"oracle":"Witch Enchanter (Creature — Human Warlock):\nWhen this creature enters, destroy target artifact or enchantment an opponent controls.\n\n// Back: Witch-Blessed Meadow (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {W}.","pt":"2/2"},
    {"id":"scholar-lost-trove","name":"Scholar of the Lost Trove","cost":"{5}{U}{U}","cmc":7,"type":"Creature","typeLine":"Creature — Sphinx","qty":1,"imgPath":"front/a/a/aa254a86-3c30-408d-9c14-befd472f9740.jpg?1783930505","tags":["Synergy","Finisher"],"oracle":"Flying\nWhen this creature enters, you may cast target instant, sorcery, or artifact card from your graveyard without paying its mana cost. If an instant or sorcery spell cast this way would be put into your graveyard, exile it instead.","pt":"5/5"},
    {"id":"syr-konrad","name":"Syr Konrad, the Grim","cost":"{3}{B}{B}","cmc":5,"type":"Creature","typeLine":"Legendary Creature — Human Knight","qty":1,"imgPath":"front/4/4/443a4eac-f972-4027-aed4-552d4edc2ce1.jpg?1783909613","tags":["Synergy","Finisher"],"oracle":"Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.\n{1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)","pt":"5/4"},
    {"id":"cyclonic-rift","name":"Cyclonic Rift","cost":"{1}{U}","cmc":2,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/d/f/dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe.jpg?1783913339","tags":["Removal","Finisher"],"oracle":"Return target nonland permanent you don't control to its owner's hand.\nOverload {6}{U} (You may cast this spell for its overload cost. If you do, change \"target\" in its text to \"each.\")"},
    {"id":"vampiric-tutor","name":"Vampiric Tutor","cost":"{B}","cmc":1,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg?1796038383","tags":["Synergy"],"oracle":"Search your library for a card, then shuffle and put that card on top. You lose 2 life."},
    {"id":"entomb","name":"Entomb","cost":"{B}","cmc":1,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/3/c/3caa9c55-5e3b-436b-84a9-b7ccebf63799.jpg?1783918480","tags":["Synergy"],"oracle":"Search your library for a card, put that card into your graveyard, then shuffle."},
    {"id":"chrome-mox","name":"Chrome Mox","cost":"{0}","cmc":0,"type":"Artifact","typeLine":"Artifact","qty":1,"imgPath":"front/f/3/f340cbf7-5bbe-45b9-a4bf-d1caa500ff93.jpg?1783930116","tags":["Ramp"],"produces":["W","U","B"],"oracle":"Imprint — When this artifact enters, you may exile a nonartifact, nonland card from your hand.\n{T}: Add one mana of any of the exiled card's colors."},
    {"id":"frantic-search","name":"Frantic Search","cost":"{2}{U}","cmc":3,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/4/5/4547db5f-f031-4dc1-8a61-532c9be4533a.jpg?1793111872","tags":["Draw","Synergy","Ramp"],"oracle":"Draw two cards, then discard two cards. Untap up to three lands."},
    {"id":"windfall","name":"Windfall","cost":"{2}{U}","cmc":3,"type":"Sorcery","typeLine":"Sorcery","qty":1,"imgPath":"front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933","tags":["Draw","Synergy"],"oracle":"Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way."},
    {"id":"teferis-protection","name":"Teferi's Protection","cost":"{2}{W}","cmc":3,"type":"Instant","typeLine":"Instant","qty":1,"imgPath":"front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg?1783921926","tags":["Removal"],"oracle":"Until your next turn, your life total can't change and you gain protection from everything. All permanents you control phase out. (While they're phased out, they're treated as though they don't exist. They phase in before you untap during your untap step.)\nExile Teferi's Protection."},
    {"id":"baleful-strix","name":"Baleful Strix","cost":"{U}{B}","cmc":2,"type":"Creature","typeLine":"Artifact Creature — Bird","qty":1,"imgPath":"front/b/e/be8439e6-f779-49f0-806a-b04995697a6a.jpg?1783911902","tags":["Enabler","Draw"],"oracle":"Flying, deathtouch\nWhen this creature enters, draw a card.","pt":"1/1"},
    {"id":"containment-construct","name":"Containment Construct","cost":"{2}","cmc":2,"type":"Creature","typeLine":"Artifact Creature — Construct","qty":1,"imgPath":"front/f/e/feb09084-0fdb-4226-b536-56d856354b5a.jpg?1783903740","tags":["Synergy","Draw"],"oracle":"Whenever you discard a card, you may exile that card from your graveyard. If you do, you may play that card this turn.","pt":"2/1"},
    {"id":"drannith-magistrate","name":"Drannith Magistrate","cost":"{1}{W}","cmc":2,"type":"Creature","typeLine":"Creature — Human Wizard","qty":1,"imgPath":"front/9/8/98b0a4a8-9319-451b-9b79-b0bca7a41e91.jpg?1783931091","tags":["Removal"],"oracle":"Your opponents can't cast spells from anywhere other than their hands.","pt":"1/3"},
    {"id":"sejiri-shelter","name":"Sejiri Shelter","cost":"{1}{W}","cmc":2,"type":"Instant","typeLine":"Instant // Land","qty":1,"imgPath":"front/f/2/f25d56f9-aa54-4657-9ac9-e93fbba3e715.jpg?1783929413","tags":["Removal"],"isMDFC":true,"produces":["W"],"oracle":"Sejiri Shelter (Instant):\nTarget creature you control gains protection from the color of your choice until end of turn.\n\n// Back: Sejiri Glacier (Land):\nThis land enters tapped.\n{T}: Add {W}."}
  ];

  const LOCAL_CATALOG = [
    ...SAMPLE_RAFFINE_CONSIDERING,
    ...EXTRA_CATALOG,
    SOL_RING_CARD,
    ARCANE_SIGNET_CARD,
    COMMAND_TOWER_CARD,
    ...Object.values(BASIC_LANDS)
  ];

  // Role / Type -> clean Scryfall query templates for Build Checklist & Add Card chips
  const ROLE_SCRYFALL_QUERIES = {
    All: '',
    Lands: 't:land',
    Ramp: '(o:"add {" t:artifact or o:"search your library for a" t:sorcery or o:"treasure token") cmc<=4',
    Draw: '(o:"draw a card" or o:"draw two" or o:"draw cards") cmc<=5',
    Removal: '(o:"destroy target" or o:"exile target" or o:"counter target")',
    'Board Wipes': '(o:"destroy all" or o:"exile all" or o:"all creatures get -")',
    Core: 't:creature',
    Creatures: 't:creature',
    Artifacts: 't:artifact',
    Enchantments: 't:enchantment',
    Instants: 't:instant',
    Sorceries: 't:sorcery',
    Spells: '(t:instant or t:sorcery)'
  };

  const QA_PAGE_CHUNK = 48;
  const CMDR_PAGE_SIZE = 6;

  // Start Screen Playstyle Suggestions for picking a Commander
  const PLAYSTYLE_PRESETS = {
    popular: {
      query: '',
      tip: 'Most popular legal Commanders across all playstyles — pick a theme above to narrow your options.'
    },
    equipment: {
      query: '(o:equipment or o:equipped or o:aura)',
      tip: 'Equipment / Voltron: Suit up your Commander with swords & aura buffs — great match for Limit Break (Cloud)!'
    },
    big: {
      query: '(t:dinosaur or t:dragon or o:"power 4 or greater" or o:"power 5 or greater")',
      tip: 'Big Creatures & Stompy: Ramp into massive Dinosaurs, Dragons, and power-matters finishers like Veloci-Ramp-Tor.'
    },
    counters: {
      query: '(o:"+1/+1 counter" or o:proliferate)',
      tip: '+1/+1 Counters & Proliferate: Grow an unstoppable board every turn — great match for Counter Blitz (Tidus)!'
    },
    graveyard: {
      query: '(o:graveyard or o:mill or o:"return target creature card")',
      tip: 'Graveyard & Reanimator: Treat your graveyard as a second hand and cheat massive threats back into play.'
    },
    tokens: {
      query: '(o:"create a" o:"token" or o:"creature token")',
      tip: 'Go-Wide Tokens: Flood the battlefield with creature tokens and close out pods with anthems or burn.'
    },
    spellslinger: {
      query: '(o:"instant or sorcery" or o:prowess or o:magecraft)',
      tip: 'Spellslinger: Chain cheap instants & sorceries for explosive card draw, tokens, and storm payoffs.'
    },
    tribal: {
      query: '(t:elf or t:goblin or t:merfolk or t:vampire or t:zombie or t:dragon or t:dinosaur)',
      tip: 'Kindred / Tribal: Build around an iconic creature type with lords, cost reducers, and synergy payoffs.'
    }
  };

  const ORACLE_BY_NAME = {"Raffine, Scheming Seer":{"oracle":"Flying, ward {1}\nWhenever you attack, target attacking creature connives X, where X is the number of attacking creatures. (Draw X cards, then discard X cards. Put a +1/+1 counter on that creature for each nonland card discarded this way.)","typeLine":"Legendary Creature — Sphinx Demon","pt":"1/4"},"Command Tower":{"oracle":"{T}: Add one mana of any color in your commander's color identity.","typeLine":"Land","pt":""},"Raffine's Tower":{"oracle":"({T}: Add {W}, {U}, or {B}.)\nThis land enters tapped.\nCycling {3} ({3}, Discard this card: Draw a card.)","typeLine":"Land — Plains Island Swamp","pt":""},"Hallowed Fountain":{"oracle":"({T}: Add {W} or {U}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.","typeLine":"Land — Plains Island","pt":""},"Watery Grave":{"oracle":"({T}: Add {U} or {B}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.","typeLine":"Land — Island Swamp","pt":""},"Godless Shrine":{"oracle":"({T}: Add {W} or {B}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.","typeLine":"Land — Plains Swamp","pt":""},"Flooded Strand":{"oracle":"{T}, Pay 1 life, Sacrifice this land: Search your library for a Plains or Island card, put it onto the battlefield, then shuffle.","typeLine":"Land","pt":""},"Polluted Delta":{"oracle":"{T}, Pay 1 life, Sacrifice this land: Search your library for an Island or Swamp card, put it onto the battlefield, then shuffle.","typeLine":"Land","pt":""},"Marsh Flats":{"oracle":"{T}, Pay 1 life, Sacrifice this land: Search your library for a Plains or Swamp card, put it onto the battlefield, then shuffle.","typeLine":"Land","pt":""},"Morphic Pool":{"oracle":"This land enters tapped unless you have two or more opponents.\n{T}: Add {U} or {B}.","typeLine":"Land","pt":""},"Sea of Clouds":{"oracle":"This land enters tapped unless you have two or more opponents.\n{T}: Add {W} or {U}.","typeLine":"Land","pt":""},"Vault of Champions":{"oracle":"This land enters tapped unless you have two or more opponents.\n{T}: Add {W} or {B}.","typeLine":"Land","pt":""},"Adarkar Wastes":{"oracle":"{T}: Add {C}.\n{T}: Add {W} or {U}. This land deals 1 damage to you.","typeLine":"Land","pt":""},"Underground River":{"oracle":"{T}: Add {C}.\n{T}: Add {U} or {B}. This land deals 1 damage to you.","typeLine":"Land","pt":""},"Caves of Koilos":{"oracle":"{T}: Add {C}.\n{T}: Add {W} or {B}. This land deals 1 damage to you.","typeLine":"Land","pt":""},"Deserted Beach":{"oracle":"This land enters tapped unless you control two or more other lands.\n{T}: Add {W} or {U}.","typeLine":"Land","pt":""},"Shipwreck Marsh":{"oracle":"This land enters tapped unless you control two or more other lands.\n{T}: Add {U} or {B}.","typeLine":"Land","pt":""},"Shattered Sanctum":{"oracle":"This land enters tapped unless you control two or more other lands.\n{T}: Add {W} or {B}.","typeLine":"Land","pt":""},"Glacial Fortress":{"oracle":"This land enters tapped unless you control a Plains or an Island.\n{T}: Add {W} or {U}.","typeLine":"Land","pt":""},"Drowned Catacomb":{"oracle":"This land enters tapped unless you control an Island or a Swamp.\n{T}: Add {U} or {B}.","typeLine":"Land","pt":""},"Isolated Chapel":{"oracle":"This land enters tapped unless you control a Plains or a Swamp.\n{T}: Add {W} or {B}.","typeLine":"Land","pt":""},"Exotic Orchard":{"oracle":"{T}: Add one mana of any color that a land an opponent controls could produce.","typeLine":"Land","pt":""},"Mana Confluence":{"oracle":"{T}, Pay 1 life: Add one mana of any color.","typeLine":"Land","pt":""},"Silent Clearing":{"oracle":"{T}, Pay 1 life: Add {W} or {B}.\n{1}, {T}, Sacrifice this land: Draw a card.","typeLine":"Land","pt":""},"Otawara, Soaring City":{"oracle":"{T}: Add {U}.\nChannel — {3}{U}, Discard this card: Return target artifact, creature, enchantment, or planeswalker to its owner's hand. This ability costs {1} less to activate for each legendary creature you control.","typeLine":"Legendary Land","pt":""},"Takenuma, Abandoned Mire":{"oracle":"{T}: Add {B}.\nChannel — {3}{B}, Discard this card: Mill three cards, then return a creature or planeswalker card from your graveyard to your hand. This ability costs {1} less to activate for each legendary creature you control.","typeLine":"Legendary Land","pt":""},"Eiganjo, Seat of the Empire":{"oracle":"{T}: Add {W}.\nChannel — {2}{W}, Discard this card: It deals 4 damage to target attacking or blocking creature. This ability costs {1} less to activate for each legendary creature you control.","typeLine":"Legendary Land","pt":""},"Bojuka Bog":{"oracle":"This land enters tapped.\nWhen this land enters, exile target player's graveyard.\n{T}: Add {B}.","typeLine":"Land","pt":""},"Cephalid Coliseum":{"oracle":"{T}: Add {U}. This land deals 1 damage to you.\nThreshold — {U}, {T}, Sacrifice this land: Target player draws three cards, then discards three cards. Activate only if there are seven or more cards in your graveyard.","typeLine":"Land","pt":""},"Reliquary Tower":{"oracle":"You have no maximum hand size.\n{T}: Add {C}.","typeLine":"Land","pt":""},"Plains":{"oracle":"({T}: Add {W}.)","typeLine":"Basic Land — Plains","pt":""},"Island":{"oracle":"({T}: Add {U}.)","typeLine":"Basic Land — Island","pt":""},"Swamp":{"oracle":"({T}: Add {B}.)","typeLine":"Basic Land — Swamp","pt":""},"Esper Sentinel":{"oracle":"Whenever an opponent casts their first noncreature spell each turn, draw a card unless that player pays {X}, where X is this creature's power.","typeLine":"Artifact Creature — Human Soldier","pt":"1/1"},"Siren Stormtamer":{"oracle":"Flying\n{U}, Sacrifice this creature: Counter target spell or ability that targets you or a creature you control.","typeLine":"Creature — Siren Pirate Wizard","pt":"1/1"},"Mausoleum Wanderer":{"oracle":"Flying\nWhenever another Spirit you control enters, this creature gets +1/+1 until end of turn.\nSacrifice this creature: Counter target instant or sorcery spell unless its controller pays {X}, where X is this creature's power.","typeLine":"Creature — Spirit","pt":"1/1"},"Changeling Outcast":{"oracle":"Changeling (This card is every creature type.)\nThis creature can't block and can't be blocked.","typeLine":"Creature — Shapeshifter","pt":"1/1"},"Faerie Mastermind":{"oracle":"Flash\nFlying\nWhenever an opponent draws their second card each turn, you draw a card.\n{3}{U}: Each player draws a card.","typeLine":"Creature — Faerie Rogue","pt":"2/1"},"Ledger Shredder":{"oracle":"Flying\nWhenever a player casts their second spell each turn, this creature connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)","typeLine":"Creature — Bird Advisor","pt":"1/3"},"Dauthi Voidwalker":{"oracle":"Shadow (This creature can block or be blocked by only creatures with shadow.)\nIf a card would be put into an opponent's graveyard from anywhere, instead exile it with a void counter on it.\n{T}, Sacrifice this creature: Choose an exiled card an opponent owns with a void counter on it. You may play it this turn without paying its mana cost.","typeLine":"Creature — Dauthi Rogue","pt":"3/2"},"Lotho, Corrupt Shirriff":{"oracle":"Whenever a player casts their second spell each turn, you lose 1 life and create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")","typeLine":"Legendary Creature — Halfling Rogue","pt":"2/1"},"Malcolm, Alluring Scoundrel":{"oracle":"Flash\nFlying\nWhenever Malcolm deals combat damage to a player, put a chorus counter on it. Draw a card, then discard a card. If there are four or more chorus counters on Malcolm, you may cast the discarded card without paying its mana cost.","typeLine":"Legendary Creature — Siren Pirate","pt":"2/1"},"Orzhov Enforcer":{"oracle":"Deathtouch\nAfterlife 1 (When this creature dies, create a 1/1 white and black Spirit creature token with flying.)","typeLine":"Creature — Human Rogue","pt":"1/2"},"Breena, the Demagogue":{"oracle":"Flying\nWhenever a player attacks one of your opponents, if that opponent has more life than another of your opponents, that attacking player draws a card and you put two +1/+1 counters on a creature you control.","typeLine":"Legendary Creature — Bird Warlock","pt":"1/3"},"Kaito Shizuki":{"oracle":"At the beginning of your end step, if Kaito entered this turn, he phases out.\n+1: Draw a card. Then discard a card unless you attacked this turn.\n−2: Create a 1/1 blue Ninja creature token with \"This token can't be blocked.\"\n−7: You get an emblem with \"Whenever a creature you control deals combat damage to a player, search your library for a blue or black creature card, put it onto the battlefield, then shuffle.\"","typeLine":"Legendary Planeswalker — Kaito","pt":"Loyalty 3"},"Psychic Frog":{"oracle":"Whenever this creature deals combat damage to a player or planeswalker, draw a card.\nDiscard a card: Put a +1/+1 counter on this creature.\nExile three cards from your graveyard: This creature gains flying until end of turn.","typeLine":"Creature — Frog","pt":"1/2"},"Mockingbird":{"oracle":"Flying\nYou may have this creature enter as a copy of any creature on the battlefield with mana value less than or equal to the amount of mana spent to cast this creature, except it's a Bird in addition to its other types and it has flying.","typeLine":"Creature — Bird Bard","pt":"1/1"},"Selfless Spirit":{"oracle":"Flying\nSacrifice this creature: Creatures you control gain indestructible until end of turn.","typeLine":"Creature — Spirit Cleric","pt":"2/1"},"Deep-Cavern Bat":{"oracle":"Flying, lifelink\nWhen this creature enters, look at target opponent's hand. You may exile a nonland card from it until this creature leaves the battlefield.","typeLine":"Creature — Bat","pt":"1/1"},"Sol Ring":{"oracle":"{T}: Add {C}{C}.","typeLine":"Artifact","pt":""},"Arcane Signet":{"oracle":"{T}: Add one mana of any color in your commander's color identity.","typeLine":"Artifact","pt":""},"Talisman of Progress":{"oracle":"{T}: Add {C}.\n{T}: Add {W} or {U}. This artifact deals 1 damage to you.","typeLine":"Artifact","pt":""},"Talisman of Dominance":{"oracle":"{T}: Add {C}.\n{T}: Add {U} or {B}. This artifact deals 1 damage to you.","typeLine":"Artifact","pt":""},"Talisman of Hierarchy":{"oracle":"{T}: Add {C}.\n{T}: Add {W} or {B}. This artifact deals 1 damage to you.","typeLine":"Artifact","pt":""},"Azorius Signet":{"oracle":"{1}, {T}: Add {W}{U}.","typeLine":"Artifact","pt":""},"Dimir Signet":{"oracle":"{1}, {T}: Add {U}{B}.","typeLine":"Artifact","pt":""},"Orzhov Signet":{"oracle":"{1}, {T}: Add {W}{B}.","typeLine":"Artifact","pt":""},"Smothering Tithe":{"oracle":"Whenever an opponent draws a card, that player may pay {2}. If the player doesn't, you create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")","typeLine":"Enchantment","pt":""},"Commander's Sphere":{"oracle":"{T}: Add one mana of any color in your commander's color identity.\nSacrifice this artifact: Draw a card.","typeLine":"Artifact","pt":""},"Swords to Plowshares":{"oracle":"Exile target creature. Its controller gains life equal to its power.","typeLine":"Instant","pt":""},"Path to Exile":{"oracle":"Exile target creature. Its controller may search their library for a basic land card, put that card onto the battlefield tapped, then shuffle.","typeLine":"Instant","pt":""},"Swan Song":{"oracle":"Counter target enchantment, instant, or sorcery spell. Its controller creates a 2/2 blue Bird creature token with flying.","typeLine":"Instant","pt":""},"An Offer You Can't Refuse":{"oracle":"Counter target noncreature spell. Its controller creates two Treasure tokens. (They're artifacts with \"{T}, Sacrifice this token: Add one mana of any color.\")","typeLine":"Instant","pt":""},"Counterspell":{"oracle":"Counter target spell.","typeLine":"Instant","pt":""},"Arcane Denial":{"oracle":"Counter target spell. Its controller may draw up to two cards at the beginning of the next turn's upkeep.\nYou draw a card at the beginning of the next turn's upkeep.","typeLine":"Instant","pt":""},"Dovin's Veto":{"oracle":"This spell can't be countered.\nCounter target noncreature spell.","typeLine":"Instant","pt":""},"Void Rend":{"oracle":"This spell can't be countered.\nDestroy target nonland permanent.","typeLine":"Instant","pt":""},"Anguished Unmaking":{"oracle":"Exile target nonland permanent. You lose 3 life.","typeLine":"Instant","pt":""},"Generous Gift":{"oracle":"Destroy target permanent. Its controller creates a 3/3 green Elephant creature token.","typeLine":"Instant","pt":""},"Toxic Deluge":{"oracle":"As an additional cost to cast this spell, pay X life.\nAll creatures get -X/-X until end of turn.","typeLine":"Sorcery","pt":""},"Farewell":{"oracle":"Choose one or more —\n• Exile all artifacts.\n• Exile all creatures.\n• Exile all enchantments.\n• Exile all graveyards.","typeLine":"Sorcery","pt":""},"Malakir Rebirth // Malakir Mire":{"oracle":"Malakir Rebirth (Instant):\nChoose target creature. You lose 2 life. Until end of turn, that creature gains \"When this creature dies, return it to the battlefield tapped under its owner's control.\"\n\n// Back: Malakir Mire (Land):\nThis land enters tapped.\n{T}: Add {B}.","typeLine":"Instant // Land","pt":""},"Malakir Rebirth":{"oracle":"Malakir Rebirth (Instant):\nChoose target creature. You lose 2 life. Until end of turn, that creature gains \"When this creature dies, return it to the battlefield tapped under its owner's control.\"\n\n// Back: Malakir Mire (Land):\nThis land enters tapped.\n{T}: Add {B}.","typeLine":"Instant // Land","pt":""},"Sink into Stupor // Soporific Springs":{"oracle":"Sink into Stupor (Instant):\nReturn target spell or nonland permanent an opponent controls to its owner's hand.\n\n// Back: Soporific Springs (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {U}.","typeLine":"Instant // Land","pt":""},"Sink into Stupor":{"oracle":"Sink into Stupor (Instant):\nReturn target spell or nonland permanent an opponent controls to its owner's hand.\n\n// Back: Soporific Springs (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {U}.","typeLine":"Instant // Land","pt":""},"Loran of the Third Path":{"oracle":"Vigilance\nWhen Loran enters, destroy up to one target artifact or enchantment.\n{T}: You and target opponent each draw a card.","typeLine":"Legendary Creature — Human Artificer","pt":"2/1"},"Rhystic Study":{"oracle":"Whenever an opponent casts a spell, you may draw a card unless that player pays {1}.","typeLine":"Enchantment","pt":""},"Mystic Remora":{"oracle":"Cumulative upkeep {1} (At the beginning of your upkeep, put an age counter on this permanent, then sacrifice it unless you pay its upkeep cost for each age counter on it.)\nWhenever an opponent casts a noncreature spell, you may draw a card unless that player pays {4}.","typeLine":"Enchantment","pt":""},"Teferi's Ageless Insight":{"oracle":"If you would draw a card except the first one you draw in each of your draw steps, draw two cards instead.","typeLine":"Legendary Enchantment","pt":""},"Bone Miser":{"oracle":"Whenever you discard a creature card, create a 2/2 black Zombie creature token.\nWhenever you discard a land card, add {B}{B}.\nWhenever you discard a noncreature, nonland card, draw a card.","typeLine":"Creature — Zombie Wizard","pt":"4/4"},"Alhammarret's Archive":{"oracle":"If you would gain life, you gain twice that much life instead.\nIf you would draw a card except the first one you draw in each of your draw steps, draw two cards instead.","typeLine":"Legendary Artifact","pt":""},"Queza, Augur of Agonies":{"oracle":"Whenever you draw a card, target opponent loses 1 life and you gain 1 life.","typeLine":"Legendary Creature — Octopus Advisor","pt":"3/4"},"Teferi, Master of Time":{"oracle":"You may activate loyalty abilities of Teferi on any player's turn any time you could cast an instant.\n+1: Draw a card, then discard a card.\n−3: Target creature you don't control phases out. (Treat it and anything attached to it as though they don't exist until its controller's next turn.)\n−10: Take two extra turns after this one.","typeLine":"Legendary Planeswalker — Teferi","pt":"Loyalty 3"},"Chasm Skulker":{"oracle":"Whenever you draw a card, put a +1/+1 counter on this creature.\nWhen this creature dies, create X 1/1 blue Squid creature tokens with islandwalk, where X is the number of +1/+1 counters on this creature. (They can't be blocked as long as defending player controls an Island.)","typeLine":"Creature — Squid Horror","pt":"1/1"},"Oskar, Rubbish Reclaimer":{"oracle":"This spell costs {1} less to cast for each different mana value among cards in your graveyard.\nWhenever you discard a nonland card, you may cast it from your graveyard.","typeLine":"Legendary Creature — Human Wizard","pt":"3/3"},"Reconnaissance Mission":{"oracle":"Whenever a creature you control deals combat damage to a player, you may draw a card.\nCycling {2} ({2}, Discard this card: Draw a card.)","typeLine":"Enchantment","pt":""},"Bident of Thassa":{"oracle":"Whenever a creature you control deals combat damage to a player, you may draw a card.\n{1}{U}, {T}: Creatures your opponents control attack this turn if able.","typeLine":"Legendary Enchantment Artifact","pt":""},"Library of Leng":{"oracle":"You have no maximum hand size.\nIf an effect causes you to discard a card, discard it, but you may put it on top of your library instead of into your graveyard.","typeLine":"Artifact","pt":""},"Animate Dead":{"oracle":"Enchant creature card in a graveyard\nWhen this Aura enters, if it's on the battlefield, it loses \"enchant creature card in a graveyard\" and gains \"enchant creature put onto the battlefield with this Aura.\" Return enchanted creature card to the battlefield under your control and attach this Aura to it. When this Aura leaves the battlefield, that creature's controller sacrifices it.\nEnchanted creature gets -1/-0.","typeLine":"Enchantment — Aura","pt":""},"Reanimate":{"oracle":"Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value.","typeLine":"Sorcery","pt":""},"Necromancy":{"oracle":"You may cast this spell as though it had flash. If you cast it any time a sorcery couldn't have been cast, the controller of the permanent it becomes sacrifices it at the beginning of the next cleanup step.\nWhen this enchantment enters, if it's on the battlefield, it becomes an Aura with \"enchant creature put onto the battlefield with Necromancy.\" Put target creature card from a graveyard onto the battlefield under your control and attach this enchantment to it. When this enchantment leaves the battlefield, that creature's controller sacrifices it.","typeLine":"Enchantment","pt":""},"Persist":{"oracle":"Return target nonlegendary creature card from your graveyard to the battlefield with a -1/-1 counter on it.","typeLine":"Sorcery","pt":""},"Sevinne's Reclamation":{"oracle":"Return target permanent card with mana value 3 or less from your graveyard to the battlefield. If this spell was cast from a graveyard, you may copy this spell and may choose a new target for the copy.\nFlashback {4}{W} (You may cast this card from your graveyard for its flashback cost. Then exile it.)","typeLine":"Sorcery","pt":""},"Sun Titan":{"oracle":"Vigilance\nWhenever this creature enters or attacks, you may return target permanent card with mana value 3 or less from your graveyard to the battlefield.","typeLine":"Creature — Giant","pt":"6/6"},"Abdel Adrian, Gorion's Ward":{"oracle":"When Abdel Adrian enters, exile any number of other nonland permanents you control until Abdel Adrian leaves the battlefield. Create a 1/1 white Soldier creature token for each permanent exiled this way.\nChoose a Background (You can have a Background as a second commander.)","typeLine":"Legendary Creature — Human Warrior","pt":"4/4"},"Corpse Knight":{"oracle":"Whenever another creature you control enters, each opponent loses 1 life.","typeLine":"Creature — Zombie Knight","pt":"2/2"},"Archfiend of Ifnir":{"oracle":"Flying\nWhenever you cycle or discard another card, put a -1/-1 counter on each creature your opponents control.\nCycling {2} ({2}, Discard this card: Draw a card.)","typeLine":"Creature — Demon","pt":"5/4"},"Elesh Norn, Grand Cenobite":{"oracle":"Vigilance\nOther creatures you control get +2/+2.\nCreatures your opponents control get -2/-2.","typeLine":"Legendary Creature — Phyrexian Praetor","pt":"4/7"},"Sheoldred, the Apocalypse":{"oracle":"Deathtouch\nWhenever you draw a card, you gain 2 life.\nWhenever an opponent draws a card, they lose 2 life.","typeLine":"Legendary Creature — Phyrexian Praetor","pt":"4/5"},"Toxrill, the Corrosive":{"oracle":"At the beginning of each end step, put a slime counter on each creature you don't control.\nCreatures you don't control get -1/-1 for each slime counter on them.\nWhenever a creature you don't control with a slime counter on it dies, create a 1/1 black Slug creature token.\n{U}{B}, Sacrifice a Slug: Draw a card.","typeLine":"Legendary Creature — Slug Horror","pt":"7/7"},"Consecrated Sphinx":{"oracle":"Flying\nWhenever an opponent draws a card, you may draw two cards.","typeLine":"Creature — Sphinx","pt":"4/6"},"Demonic Tutor":{"oracle":"Search your library for a card, put that card into your hand, then shuffle.","typeLine":"Sorcery","pt":""},"Fierce Guardianship":{"oracle":"If you control a commander, you may cast this spell without paying its mana cost.\nCounter target noncreature spell.","typeLine":"Instant","pt":""},"The One Ring":{"oracle":"Indestructible\nWhen The One Ring enters, if you cast it, you gain protection from everything until your next turn.\nAt the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring.\n{T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring.","typeLine":"Legendary Artifact","pt":""},"Gix, Yawgmoth Praetor":{"oracle":"Whenever a creature deals combat damage to one of your opponents, its controller may pay 1 life. If they do, they draw a card.\n{4}{B}{B}{B}, Discard X cards: Exile the top X cards of target opponent's library. You may play lands and cast spells from among cards exiled this way without paying their mana costs.","typeLine":"Legendary Creature — Phyrexian Praetor","pt":"3/3"},"Serra Ascendant":{"oracle":"Lifelink (Damage dealt by this creature also causes you to gain that much life.)\nAs long as you have 30 or more life, this creature gets +5/+5 and has flying.","typeLine":"Creature — Human Monk","pt":"1/1"},"Fellwar Stone":{"oracle":"{T}: Add one mana of any color that a land an opponent controls could produce.","typeLine":"Artifact","pt":""},"Waterlogged Teachings // Inundated Archive":{"oracle":"Waterlogged Teachings (Instant):\nSearch your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.\n\n// Back: Inundated Archive (Land):\nThis land enters tapped.\n{T}: Add {U} or {B}.","typeLine":"Instant // Land","pt":""},"Waterlogged Teachings":{"oracle":"Waterlogged Teachings (Instant):\nSearch your library for an instant card or a card with flash, reveal it, put it into your hand, then shuffle.\n\n// Back: Inundated Archive (Land):\nThis land enters tapped.\n{T}: Add {U} or {B}.","typeLine":"Instant // Land","pt":""},"Flusterstorm":{"oracle":"Counter target instant or sorcery spell unless its controller pays {1}.\nStorm (When you cast this spell, copy it for each spell cast before it this turn. You may choose new targets for the copies.)","typeLine":"Instant","pt":""},"Fell the Profane // Fell Mire":{"oracle":"Fell the Profane (Instant):\nDestroy target creature or planeswalker.\n\n// Back: Fell Mire (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {B}.","typeLine":"Instant // Land","pt":""},"Fell the Profane":{"oracle":"Fell the Profane (Instant):\nDestroy target creature or planeswalker.\n\n// Back: Fell Mire (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {B}.","typeLine":"Instant // Land","pt":""},"Witch Enchanter // Witch-Blessed Meadow":{"oracle":"Witch Enchanter (Creature — Human Warlock):\nWhen this creature enters, destroy target artifact or enchantment an opponent controls.\n\n// Back: Witch-Blessed Meadow (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {W}.","typeLine":"Creature — Human Warlock // Land","pt":"2/2"},"Witch Enchanter":{"oracle":"Witch Enchanter (Creature — Human Warlock):\nWhen this creature enters, destroy target artifact or enchantment an opponent controls.\n\n// Back: Witch-Blessed Meadow (Land):\nAs this land enters, you may pay 3 life. If you don't, it enters tapped.\n{T}: Add {W}.","typeLine":"Creature — Human Warlock // Land","pt":"2/2"},"Scholar of the Lost Trove":{"oracle":"Flying\nWhen this creature enters, you may cast target instant, sorcery, or artifact card from your graveyard without paying its mana cost. If an instant or sorcery spell cast this way would be put into your graveyard, exile it instead.","typeLine":"Creature — Sphinx","pt":"5/5"},"Syr Konrad, the Grim":{"oracle":"Whenever another creature dies, or a creature card is put into a graveyard from anywhere other than the battlefield, or a creature card leaves your graveyard, Syr Konrad deals 1 damage to each opponent.\n{1}{B}: Each player mills a card. (They each put the top card of their library into their graveyard.)","typeLine":"Legendary Creature — Human Knight","pt":"5/4"},"Cyclonic Rift":{"oracle":"Return target nonland permanent you don't control to its owner's hand.\nOverload {6}{U} (You may cast this spell for its overload cost. If you do, change \"target\" in its text to \"each.\")","typeLine":"Instant","pt":""},"Vampiric Tutor":{"oracle":"Search your library for a card, then shuffle and put that card on top. You lose 2 life.","typeLine":"Instant","pt":""},"Entomb":{"oracle":"Search your library for a card, put that card into your graveyard, then shuffle.","typeLine":"Instant","pt":""},"Chrome Mox":{"oracle":"Imprint — When this artifact enters, you may exile a nonartifact, nonland card from your hand.\n{T}: Add one mana of any of the exiled card's colors.","typeLine":"Artifact","pt":""},"Frantic Search":{"oracle":"Draw two cards, then discard two cards. Untap up to three lands.","typeLine":"Instant","pt":""},"Windfall":{"oracle":"Each player discards their hand, then draws cards equal to the greatest number of cards a player discarded this way.","typeLine":"Sorcery","pt":""},"Teferi's Protection":{"oracle":"Until your next turn, your life total can't change and you gain protection from everything. All permanents you control phase out. (While they're phased out, they're treated as though they don't exist. They phase in before you untap during your untap step.)\nExile Teferi's Protection.","typeLine":"Instant","pt":""},"Baleful Strix":{"oracle":"Flying, deathtouch\nWhen this creature enters, draw a card.","typeLine":"Artifact Creature — Bird","pt":"1/1"},"Containment Construct":{"oracle":"Whenever you discard a card, you may exile that card from your graveyard. If you do, you may play that card this turn.","typeLine":"Artifact Creature — Construct","pt":"2/1"},"Drannith Magistrate":{"oracle":"Your opponents can't cast spells from anywhere other than their hands.","typeLine":"Creature — Human Wizard","pt":"1/3"},"Sejiri Shelter // Sejiri Glacier":{"oracle":"Sejiri Shelter (Instant):\nTarget creature you control gains protection from the color of your choice until end of turn.\n\n// Back: Sejiri Glacier (Land):\nThis land enters tapped.\n{T}: Add {W}.","typeLine":"Instant // Land","pt":""},"Sejiri Shelter":{"oracle":"Sejiri Shelter (Instant):\nTarget creature you control gains protection from the color of your choice until end of turn.\n\n// Back: Sejiri Glacier (Land):\nThis land enters tapped.\n{T}: Add {W}.","typeLine":"Instant // Land","pt":""},"Atraxa, Praetors' Voice":{"oracle":"Flying, vigilance, deathtouch, lifelink\nAt the beginning of your end step, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)","typeLine":"Legendary Creature — Phyrexian Angel Horror","pt":"4/4"},"Yuriko, the Tiger's Shadow":{"oracle":"Commander ninjutsu {U}{B} ({U}{B}, Return an unblocked attacker you control to hand: Put this card onto the battlefield from your hand or the command zone tapped and attacking.)\nWhenever a Ninja you control deals combat damage to a player, reveal the top card of your library and put that card into your hand. Each opponent loses life equal to that card's mana value.","typeLine":"Legendary Creature — Human Ninja","pt":"1/3"},"Korvold, Fae-Cursed King":{"oracle":"Flying\nWhenever Korvold enters or attacks, sacrifice another permanent.\nWhenever you sacrifice a permanent, put a +1/+1 counter on Korvold and draw a card.","typeLine":"Legendary Creature — Dragon Noble","pt":"4/4"},"Isshin, Two Heavens as One":{"oracle":"If a creature attacking causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.","typeLine":"Legendary Creature — Human Samurai","pt":"3/4"},"Aesi, Tyrant of Gyre Strait":{"oracle":"You may play an additional land on each of your turns.\nLandfall — Whenever a land you control enters, you may draw a card.","typeLine":"Legendary Creature — Serpent","pt":"5/5"},"Krenko, Mob Boss":{"oracle":"{T}: Create X 1/1 red Goblin creature tokens, where X is the number of Goblins you control.","typeLine":"Legendary Creature — Goblin Warrior","pt":"3/3"},"Mountain":{"oracle":"({T}: Add {R}.)","typeLine":"Basic Land — Mountain","pt":""},"Forest":{"oracle":"({T}: Add {G}.)","typeLine":"Basic Land — Forest","pt":""},"Skirk Prospector":{"oracle":"Sacrifice a Goblin: Add {R}.","typeLine":"Creature — Goblin","pt":"1/1"},"Goblin Matron":{"oracle":"When this creature enters, you may search your library for a Goblin card, reveal that card, put it into your hand, then shuffle.","typeLine":"Creature — Goblin","pt":"1/1"},"Goblin Chieftain":{"oracle":"Haste (This creature can attack and {T} as soon as it comes under your control.)\nOther Goblin creatures you control get +1/+1 and have haste.","typeLine":"Creature — Goblin","pt":"2/2"},"Goblin Warchief":{"oracle":"Goblin spells you cast cost {1} less to cast.\nGoblins you control have haste.","typeLine":"Creature — Goblin Warrior","pt":"2/2"},"Goblin King":{"oracle":"Other Goblins get +1/+1 and have mountainwalk.","typeLine":"Creature — Goblin","pt":"2/2"},"Pashalik Mons":{"oracle":"Whenever Pashalik Mons or another Goblin you control dies, Pashalik Mons deals 1 damage to any target.\n{3}{R}, Sacrifice a Goblin: Create two 1/1 red Goblin creature tokens.","typeLine":"Legendary Creature — Goblin Warrior","pt":"2/2"},"Conspicuous Snoop":{"oracle":"Play with the top card of your library revealed.\nYou may cast Goblin spells from the top of your library.\nAs long as the top card of your library is a Goblin card, this creature has all activated abilities of that card.","typeLine":"Creature — Goblin Rogue","pt":"2/2"},"Muxus, Goblin Grandee":{"oracle":"When Muxus enters, reveal the top six cards of your library. Put all Goblin creature cards with mana value 5 or less from among them onto the battlefield and the rest on the bottom of your library in a random order.\nWhenever Muxus attacks, it gets +1/+1 until end of turn for each other Goblin you control.","typeLine":"Legendary Creature — Goblin Noble","pt":"4/4"},"Impact Tremors":{"oracle":"Whenever a creature you control enters, this enchantment deals 1 damage to each opponent.","typeLine":"Enchantment","pt":""},"Shared Animosity":{"oracle":"Whenever a creature you control attacks, it gets +1/+0 until end of turn for each other attacking creature that shares a creature type with it.","typeLine":"Enchantment","pt":""},"Chaos Warp":{"oracle":"The owner of target permanent shuffles it into their library, then reveals the top card of their library. If it's a permanent card, they put it onto the battlefield.","typeLine":"Instant","pt":""},"Brightstone Ritual":{"oracle":"Add {R} for each Goblin on the battlefield.","typeLine":"Instant","pt":""},"Lathril, Blade of the Elves":{"oracle":"Menace (This creature can't be blocked except by two or more creatures.)\nWhenever Lathril deals combat damage to a player, create that many 1/1 green Elf Warrior creature tokens.\n{T}, Tap ten untapped Elves you control: Each opponent loses 10 life and you gain 10 life.","typeLine":"Legendary Creature — Elf Noble","pt":"2/3"},"Llanowar Elves":{"oracle":"{T}: Add {G}.","typeLine":"Creature — Elf Druid","pt":"1/1"},"Elvish Mystic":{"oracle":"{T}: Add {G}.","typeLine":"Creature — Elf Druid","pt":"1/1"},"Priest of Titania":{"oracle":"{T}: Add {G} for each Elf on the battlefield.","typeLine":"Creature — Elf Druid","pt":"1/1"},"Elvish Archdruid":{"oracle":"Other Elf creatures you control get +1/+1.\n{T}: Add {G} for each Elf you control.","typeLine":"Creature — Elf Druid","pt":"2/2"},"Marwyn, the Nurturer":{"oracle":"Whenever another Elf you control enters, put a +1/+1 counter on Marwyn.\n{T}: Add an amount of {G} equal to Marwyn's power.","typeLine":"Legendary Creature — Elf Druid","pt":"1/1"},"Beast Whisperer":{"oracle":"Whenever you cast a creature spell, draw a card.","typeLine":"Creature — Elf Druid","pt":"2/3"},"Imperious Perfect":{"oracle":"Other Elves you control get +1/+1.\n{G}, {T}: Create a 1/1 green Elf Warrior creature token.","typeLine":"Creature — Elf Warrior","pt":"2/2"},"Elvish Warmaster":{"oracle":"Whenever one or more other Elves you control enter, create a 1/1 green Elf Warrior creature token. This ability triggers only once each turn.\n{5}{G}{G}: Elves you control get +2/+2 and gain deathtouch until end of turn.","typeLine":"Creature — Elf Warrior","pt":"2/2"},"Shaman of the Pack":{"oracle":"When this creature enters, target opponent loses life equal to the number of Elves you control.","typeLine":"Creature — Elf Shaman","pt":"3/2"},"Tyvar, Jubilant Brawler":{"oracle":"You may activate abilities of creatures you control as though those creatures had haste.\n+1: Untap up to one target creature.\n−2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.","typeLine":"Legendary Planeswalker — Tyvar","pt":"Loyalty 3"},"Assassin's Trophy":{"oracle":"Destroy target permanent an opponent controls. Its controller may search their library for a basic land card, put it onto the battlefield, then shuffle.","typeLine":"Instant","pt":""},"Overgrown Tomb":{"oracle":"({T}: Add {B} or {G}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.","typeLine":"Land — Swamp Forest","pt":""},"Monastery Swiftspear":{"oracle":"Haste\nProwess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)","typeLine":"Creature — Human Monk","pt":"1/2"},"Murktide Regent":{"oracle":"Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)\nFlying\nThis creature enters with a +1/+1 counter on it for each instant and sorcery card exiled with it.\nWhenever an instant or sorcery card leaves your graveyard, put a +1/+1 counter on this creature.","typeLine":"Creature — Dragon","pt":"3/3"},"Lightning Bolt":{"oracle":"Lightning Bolt deals 3 damage to any target.","typeLine":"Instant","pt":""},"Expressive Iteration":{"oracle":"Look at the top three cards of your library. Put one of them into your hand, put one of them on the bottom of your library, and exile one of them. You may play the exiled card this turn.","typeLine":"Sorcery","pt":""},"Opt":{"oracle":"Scry 1. (Look at the top card of your library. You may put that card on the bottom.)\nDraw a card.","typeLine":"Instant","pt":""},"Steam Vents":{"oracle":"({T}: Add {U} or {R}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.","typeLine":"Land — Island Mountain","pt":""}};
  const PRICE_BY_NAME = {"Raffine, Scheming Seer":7.91,"Command Tower":0.37,"Raffine's Tower":16.09,"Hallowed Fountain":6.86,"Watery Grave":8.61,"Godless Shrine":7.26,"Flooded Strand":18.1,"Polluted Delta":21.53,"Marsh Flats":34.84,"Morphic Pool":10.87,"Sea of Clouds":12.51,"Vault of Champions":10.18,"Adarkar Wastes":0.54,"Underground River":0.48,"Caves of Koilos":0.34,"Deserted Beach":2.23,"Shipwreck Marsh":2.32,"Shattered Sanctum":3.19,"Glacial Fortress":0.24,"Drowned Catacomb":0.4,"Isolated Chapel":0.33,"Exotic Orchard":0.29,"Mana Confluence":35.51,"Silent Clearing":3.99,"Otawara, Soaring City":31.93,"Takenuma, Abandoned Mire":12.07,"Eiganjo, Seat of the Empire":6.68,"Bojuka Bog":2.31,"Cephalid Coliseum":0.31,"Reliquary Tower":2.9,"Plains":0,"Island":0,"Swamp":0,"Esper Sentinel":59.32,"Siren Stormtamer":0.38,"Mausoleum Wanderer":0.34,"Changeling Outcast":2.31,"Faerie Mastermind":13.39,"Ledger Shredder":8.94,"Dauthi Voidwalker":5.84,"Lotho, Corrupt Shirriff":8.31,"Malcolm, Alluring Scoundrel":2.79,"Orzhov Enforcer":0.24,"Breena, the Demagogue":0.82,"Kaito Shizuki":1.29,"Psychic Frog":4.5,"Mockingbird":5.37,"Selfless Spirit":0.56,"Deep-Cavern Bat":0.33,"Sol Ring":1.53,"Arcane Signet":0.53,"Talisman of Progress":0.34,"Talisman of Dominance":0.52,"Talisman of Hierarchy":0.39,"Azorius Signet":0.24,"Dimir Signet":0.39,"Orzhov Signet":0.4,"Smothering Tithe":58.68,"Commander's Sphere":0.31,"Swords to Plowshares":1.49,"Path to Exile":1.21,"Swan Song":11.59,"An Offer You Can't Refuse":3.2,"Counterspell":3.68,"Arcane Denial":2.43,"Dovin's Veto":4.06,"Void Rend":0.82,"Anguished Unmaking":0.72,"Generous Gift":1.49,"Toxic Deluge":4.93,"Farewell":5.44,"Malakir Rebirth // Malakir Mire":12.24,"Malakir Rebirth":12.24,"Sink into Stupor // Soporific Springs":8.81,"Sink into Stupor":8.81,"Loran of the Third Path":1.49,"Rhystic Study":69.2,"Mystic Remora":15.9,"Teferi's Ageless Insight":5.63,"Bone Miser":33.42,"Alhammarret's Archive":2.86,"Queza, Augur of Agonies":0.31,"Teferi, Master of Time":12.81,"Chasm Skulker":0.51,"Oskar, Rubbish Reclaimer":0.49,"Reconnaissance Mission":0.37,"Bident of Thassa":0.67,"Library of Leng":0,"Animate Dead":7.63,"Reanimate":11.18,"Necromancy":19.5,"Persist":1.54,"Sevinne's Reclamation":0.44,"Sun Titan":0.24,"Abdel Adrian, Gorion's Ward":0.31,"Corpse Knight":0.56,"Archfiend of Ifnir":0.38,"Elesh Norn, Grand Cenobite":20.11,"Sheoldred, the Apocalypse":107.12,"Toxrill, the Corrosive":15.26,"Consecrated Sphinx":32.47,"Demonic Tutor":68.78,"Fierce Guardianship":63.28,"The One Ring":113.76,"Gix, Yawgmoth Praetor":0.93,"Serra Ascendant":29.5,"Fellwar Stone":3.59,"Waterlogged Teachings // Inundated Archive":0.55,"Waterlogged Teachings":0.55,"Flusterstorm":6.99,"Fell the Profane // Fell Mire":4.69,"Fell the Profane":4.69,"Witch Enchanter // Witch-Blessed Meadow":4.51,"Witch Enchanter":4.51,"Scholar of the Lost Trove":0.41,"Syr Konrad, the Grim":1.69,"Cyclonic Rift":38.28,"Vampiric Tutor":52.58,"Entomb":18.53,"Chrome Mox":164.39,"Frantic Search":0.52,"Windfall":5.67,"Teferi's Protection":48.06,"Baleful Strix":6.6,"Containment Construct":0.32,"Drannith Magistrate":12.79,"Sejiri Shelter // Sejiri Glacier":1.99,"Sejiri Shelter":1.99,"Atraxa, Praetors' Voice":26.43,"Yuriko, the Tiger's Shadow":3.07,"Korvold, Fae-Cursed King":0.56,"Isshin, Two Heavens as One":4.84,"Aesi, Tyrant of Gyre Strait":14.26,"Krenko, Mob Boss":2.63,"Mountain":0,"Forest":0,"Skirk Prospector":0.38,"Goblin Matron":0.26,"Goblin Chieftain":5.19,"Goblin Warchief":1.1,"Goblin King":15.31,"Pashalik Mons":3.09,"Conspicuous Snoop":4.57,"Muxus, Goblin Grandee":9.36,"Impact Tremors":3.15,"Shared Animosity":0.96,"Chaos Warp":1.08,"Brightstone Ritual":3.18,"Lathril, Blade of the Elves":1.47,"Llanowar Elves":0.31,"Elvish Mystic":4.99,"Priest of Titania":0.8,"Elvish Archdruid":9.49,"Marwyn, the Nurturer":5.94,"Beast Whisperer":9.35,"Imperious Perfect":0.36,"Elvish Warmaster":3.46,"Shaman of the Pack":0.82,"Tyvar, Jubilant Brawler":2.45,"Assassin's Trophy":1.28,"Overgrown Tomb":5.95,"Monastery Swiftspear":0.32,"Murktide Regent":5.95,"Lightning Bolt":0.87,"Expressive Iteration":0.53,"Opt":0.31,"Steam Vents":8.19};

  // Hydrate shared deduplicated precon card metadata from starters-data.js
  if (typeof window !== 'undefined' && window.TOPDECK_STARTER_DB) {
    Object.values(window.TOPDECK_STARTER_DB).forEach(card => {
      if (card && card.name) {
        if (!ORACLE_BY_NAME[card.name] && card.oracle) {
          ORACLE_BY_NAME[card.name] = { oracle: card.oracle, typeLine: card.typeLine || '', pt: card.pt || '' };
        }
        if (PRICE_BY_NAME[card.name] === undefined && typeof card.usd === 'number') {
          PRICE_BY_NAME[card.name] = card.usd;
        }
      }
    });
  }

  const STARTER_KRENKO_MAINBOARD = [{"id":"krenko-mob-boss","name":"Krenko, Mob Boss","cost":"{2}{R}{R}","cmc":4,"type":"Creature","typeLine":"Legendary Creature — Goblin Warrior","oracle":"{T}: Create X 1/1 red Goblin creature tokens, where X is the number of Goblins you control.","pt":"3/3","usd":2.63,"colors":["R"],"isBasic":false,"imgPath":"front/8/2/824b2d73-2151-4e5e-9f05-8f63e2bdcaa9.jpg?1783909065","tags":["Synergy"],"qty":1,"isCommander":true},{"id":"skirk-prospector","name":"Skirk Prospector","cost":"{R}","cmc":1,"type":"Creature","typeLine":"Creature — Goblin","oracle":"Sacrifice a Goblin: Add {R}.","pt":"1/1","usd":0.38,"colors":["R"],"isBasic":false,"produces":["R"],"imgPath":"front/7/b/7bc508b3-8b38-4cf0-89a7-a2cb247ed083.jpg?1783918455","tags":["Ramp","Enabler"],"qty":1},{"id":"goblin-matron","name":"Goblin Matron","cost":"{2}{R}","cmc":3,"type":"Creature","typeLine":"Creature — Goblin","oracle":"When this creature enters, you may search your library for a Goblin card, reveal that card, put it into your hand, then shuffle.","pt":"1/1","usd":0.26,"colors":["R"],"isBasic":false,"imgPath":"front/8/e/8ee0fdd4-1fb5-4160-b408-2c51ef4f85d0.jpg?1783903458","tags":["Synergy"],"qty":1},{"id":"goblin-chieftain","name":"Goblin Chieftain","cost":"{1}{R}{R}","cmc":3,"type":"Creature","typeLine":"Creature — Goblin","oracle":"Haste (This creature can attack and {T} as soon as it comes under your control.)\nOther Goblin creatures you control get +1/+1 and have haste.","pt":"2/2","usd":5.19,"colors":["R"],"isBasic":false,"imgPath":"front/8/9/89fcc35b-76fa-4408-8620-a1e11b2caf1f.jpg?1783930390","tags":["Synergy"],"qty":1},{"id":"goblin-warchief","name":"Goblin Warchief","cost":"{1}{R}{R}","cmc":3,"type":"Creature","typeLine":"Creature — Goblin Warrior","oracle":"Goblin spells you cast cost {1} less to cast.\nGoblins you control have haste.","pt":"2/2","usd":1.1,"colors":["R"],"isBasic":false,"imgPath":"front/5/b/5bac033c-dc4e-40a0-b103-4892e4b50249.jpg?1783934992","tags":["Synergy"],"qty":1},{"id":"goblin-king","name":"Goblin King","cost":"{1}{R}{R}","cmc":3,"type":"Creature","typeLine":"Creature — Goblin","oracle":"Other Goblins get +1/+1 and have mountainwalk.","pt":"2/2","usd":15.31,"colors":["R"],"isBasic":false,"imgPath":"front/4/b/4b266935-25ea-49c5-a1da-57c22a4362fd.jpg?1783943019","tags":["Synergy"],"qty":1},{"id":"pashalik-mons","name":"Pashalik Mons","cost":"{2}{R}","cmc":3,"type":"Creature","typeLine":"Legendary Creature — Goblin Warrior","oracle":"Whenever Pashalik Mons or another Goblin you control dies, Pashalik Mons deals 1 damage to any target.\n{3}{R}, Sacrifice a Goblin: Create two 1/1 red Goblin creature tokens.","pt":"2/2","usd":3.09,"colors":["R"],"isBasic":false,"imgPath":"front/c/a/ca20a650-65b0-4714-b7ce-0481af3db377.jpg?1783918458","tags":["Removal"],"qty":1},{"id":"conspicuous-snoop","name":"Conspicuous Snoop","cost":"{R}{R}","cmc":2,"type":"Creature","typeLine":"Creature — Goblin Rogue","oracle":"Play with the top card of your library revealed.\nYou may cast Goblin spells from the top of your library.\nAs long as the top card of your library is a Goblin card, this creature has all activated abilities of that card.","pt":"2/2","usd":4.57,"colors":["R"],"isBasic":false,"imgPath":"front/5/d/5d878dab-5ed2-4ef3-b2c7-472290892854.jpg?1783930693","tags":["Enabler"],"qty":1},{"id":"muxus-goblin-grandee","name":"Muxus, Goblin Grandee","cost":"{4}{R}{R}","cmc":6,"type":"Creature","typeLine":"Legendary Creature — Goblin Noble","oracle":"When Muxus enters, reveal the top six cards of your library. Put all Goblin creature cards with mana value 5 or less from among them onto the battlefield and the rest on the bottom of your library in a random order.\nWhenever Muxus attacks, it gets +1/+1 until end of turn for each other Goblin you control.","pt":"4/4","usd":9.36,"colors":["R"],"isBasic":false,"imgPath":"front/2/c/2c716d10-2130-43b7-a939-349d437e1091.jpg?1783930502","tags":["Finisher"],"qty":1},{"id":"impact-tremors","name":"Impact Tremors","cost":"{1}{R}","cmc":2,"type":"Enchantment","typeLine":"Enchantment","oracle":"Whenever a creature you control enters, this enchantment deals 1 damage to each opponent.","pt":"","usd":3.15,"colors":["R"],"isBasic":false,"imgPath":"front/d/0/d0b7cecf-b51b-4d30-b7e9-cd7976271e07.jpg?1783908891","tags":["Removal"],"qty":1},{"id":"shared-animosity","name":"Shared Animosity","cost":"{2}{R}","cmc":3,"type":"Enchantment","typeLine":"Enchantment","oracle":"Whenever a creature you control attacks, it gets +1/+0 until end of turn for each other attacking creature that shares a creature type with it.","pt":"","usd":0.96,"colors":["R"],"isBasic":false,"imgPath":"front/b/7/b70a4e73-fab1-4ad5-89e9-738f6aaf6a24.jpg?1793197514","tags":["Synergy"],"qty":1},{"id":"chaos-warp","name":"Chaos Warp","cost":"{2}{R}","cmc":3,"type":"Instant","typeLine":"Instant","oracle":"The owner of target permanent shuffles it into their library, then reveals the top card of their library. If it's a permanent card, they put it onto the battlefield.","pt":"","usd":1.08,"colors":["R"],"isBasic":false,"imgPath":"front/f/b/fb8d8106-b9bd-405c-886e-72fc301c65e1.jpg?1787743253","tags":["Synergy"],"qty":1},{"id":"brightstone-ritual","name":"Brightstone Ritual","cost":"{R}","cmc":1,"type":"Instant","typeLine":"Instant","oracle":"Add {R} for each Goblin on the battlefield.","pt":"","usd":3.18,"colors":["R"],"isBasic":false,"produces":["R"],"imgPath":"front/5/b/5b08b0a6-c94e-4407-8a24-c8202497b5f2.jpg?1783945058","tags":["Ramp"],"qty":1},{"id":"sol-ring","name":"Sol Ring","cost":"{1}","cmc":1,"type":"Artifact","typeLine":"Artifact","oracle":"{T}: Add {C}{C}.","pt":"","usd":1.53,"colors":[],"isBasic":false,"produces":["C"],"imgPath":"front/f/c/fc817e07-c1f3-469f-9cf7-0945dea7400f.jpg?1793021181","tags":["Ramp"],"qty":1},{"id":"mountain","name":"Mountain","cost":"","cmc":0,"type":"Land","typeLine":"Basic Land — Mountain","oracle":"({T}: Add {R}.)","pt":"","usd":0,"colors":["R"],"isBasic":true,"produces":["R"],"imgPath":"front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439","tags":[],"qty":10}];
  const STARTER_LATHRIL_MAINBOARD = [{"id":"lathril-blade-of-the-elves","name":"Lathril, Blade of the Elves","cost":"{2}{B}{G}","cmc":4,"type":"Creature","typeLine":"Legendary Creature — Elf Noble","oracle":"Menace (This creature can't be blocked except by two or more creatures.)\nWhenever Lathril deals combat damage to a player, create that many 1/1 green Elf Warrior creature tokens.\n{T}, Tap ten untapped Elves you control: Each opponent loses 10 life and you gain 10 life.","pt":"2/3","usd":1.47,"colors":["B","G"],"isBasic":false,"imgPath":"front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053","tags":["Removal"],"qty":1,"isCommander":true},{"id":"llanowar-elves","name":"Llanowar Elves","cost":"{G}","cmc":1,"type":"Creature","typeLine":"Creature — Elf Druid","oracle":"{T}: Add {G}.","pt":"1/1","usd":0.31,"colors":["G"],"isBasic":false,"produces":["G"],"imgPath":"front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057","tags":["Ramp","Enabler"],"qty":1},{"id":"elvish-mystic","name":"Elvish Mystic","cost":"{G}","cmc":1,"type":"Creature","typeLine":"Creature — Elf Druid","oracle":"{T}: Add {G}.","pt":"1/1","usd":4.99,"colors":["G"],"isBasic":false,"produces":["G"],"imgPath":"front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413","tags":["Ramp","Enabler"],"qty":1},{"id":"priest-of-titania","name":"Priest of Titania","cost":"{1}{G}","cmc":2,"type":"Creature","typeLine":"Creature — Elf Druid","oracle":"{T}: Add {G} for each Elf on the battlefield.","pt":"1/1","usd":0.8,"colors":["G"],"isBasic":false,"produces":["G"],"imgPath":"front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212","tags":["Ramp","Enabler"],"qty":1},{"id":"elvish-archdruid","name":"Elvish Archdruid","cost":"{1}{G}{G}","cmc":3,"type":"Creature","typeLine":"Creature — Elf Druid","oracle":"Other Elf creatures you control get +1/+1.\n{T}: Add {G} for each Elf you control.","pt":"2/2","usd":9.49,"colors":["G"],"isBasic":false,"produces":["G"],"imgPath":"front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593","tags":["Ramp"],"qty":1},{"id":"marwyn-the-nurturer","name":"Marwyn, the Nurturer","cost":"{2}{G}","cmc":3,"type":"Creature","typeLine":"Legendary Creature — Elf Druid","oracle":"Whenever another Elf you control enters, put a +1/+1 counter on Marwyn.\n{T}: Add an amount of {G} equal to Marwyn's power.","pt":"1/1","usd":5.94,"colors":["G"],"isBasic":false,"produces":["G"],"imgPath":"front/4/c/4c92e444-2a33-4e67-a8be-8cf5d564e589.jpg?1783908631","tags":["Synergy"],"qty":1},{"id":"beast-whisperer","name":"Beast Whisperer","cost":"{2}{G}{G}","cmc":4,"type":"Creature","typeLine":"Creature — Elf Druid","oracle":"Whenever you cast a creature spell, draw a card.","pt":"2/3","usd":9.35,"colors":["G"],"isBasic":false,"imgPath":"front/d/a/daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59.jpg?1783912531","tags":["Draw"],"qty":1},{"id":"imperious-perfect","name":"Imperious Perfect","cost":"{2}{G}","cmc":3,"type":"Creature","typeLine":"Creature — Elf Warrior","oracle":"Other Elves you control get +1/+1.\n{G}, {T}: Create a 1/1 green Elf Warrior creature token.","pt":"2/2","usd":0.36,"colors":["G"],"isBasic":false,"imgPath":"front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890","tags":["Synergy"],"qty":1},{"id":"elvish-warmaster","name":"Elvish Warmaster","cost":"{1}{G}","cmc":2,"type":"Creature","typeLine":"Creature — Elf Warrior","oracle":"Whenever one or more other Elves you control enter, create a 1/1 green Elf Warrior creature token. This ability triggers only once each turn.\n{5}{G}{G}: Elves you control get +2/+2 and gain deathtouch until end of turn.","pt":"2/2","usd":3.46,"colors":["G"],"isBasic":false,"imgPath":"front/5/8/58da074a-a776-4e3f-be04-9e7f18320ae1.jpg?1783928215","tags":["Enabler"],"qty":1},{"id":"shaman-of-the-pack","name":"Shaman of the Pack","cost":"{1}{B}{G}","cmc":3,"type":"Creature","typeLine":"Creature — Elf Shaman","oracle":"When this creature enters, target opponent loses life equal to the number of Elves you control.","pt":"3/2","usd":0.82,"colors":["B","G"],"isBasic":false,"imgPath":"front/d/a/da9705e2-40e5-4ec9-8aef-2eab28d5a66f.jpg?1783928301","tags":["Synergy"],"qty":1},{"id":"tyvar-jubilant-brawler","name":"Tyvar, Jubilant Brawler","cost":"{1}{B}{G}","cmc":3,"type":"Planeswalker","typeLine":"Legendary Planeswalker — Tyvar","oracle":"You may activate abilities of creatures you control as though those creatures had haste.\n+1: Untap up to one target creature.\n−2: Mill three cards, then you may return a creature card with mana value 2 or less from your graveyard to the battlefield.","pt":"Loyalty 3","usd":2.45,"colors":["B","G"],"isBasic":false,"imgPath":"front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995","tags":["Synergy"],"qty":1},{"id":"assassin-s-trophy","name":"Assassin's Trophy","cost":"{B}{G}","cmc":2,"type":"Instant","typeLine":"Instant","oracle":"Destroy target permanent an opponent controls. Its controller may search their library for a basic land card, put it onto the battlefield, then shuffle.","pt":"","usd":1.28,"colors":["B","G"],"isBasic":false,"imgPath":"front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757","tags":["Removal"],"qty":1},{"id":"sol-ring","name":"Sol Ring","cost":"{1}","cmc":1,"type":"Artifact","typeLine":"Artifact","oracle":"{T}: Add {C}{C}.","pt":"","usd":1.53,"colors":[],"isBasic":false,"produces":["C"],"imgPath":"front/f/c/fc817e07-c1f3-469f-9cf7-0945dea7400f.jpg?1793021181","tags":["Ramp"],"qty":1},{"id":"arcane-signet","name":"Arcane Signet","cost":"{2}","cmc":2,"type":"Artifact","typeLine":"Artifact","oracle":"{T}: Add one mana of any color in your commander's color identity.","pt":"","usd":0.53,"colors":[],"isBasic":false,"produces":["B","G","R","U","W"],"imgPath":"front/7/9/795df2ee-fbfc-4961-852c-e3ec50cc52da.jpg?1793021117","tags":["Synergy"],"qty":1},{"id":"command-tower","name":"Command Tower","cost":"","cmc":0,"type":"Land","typeLine":"Land","oracle":"{T}: Add one mana of any color in your commander's color identity.","pt":"","usd":0.37,"colors":[],"isBasic":false,"produces":["B","G","R","U","W"],"imgPath":"front/a/7/a73297d2-580c-4174-a427-265f6916d09f.jpg?1793021256","tags":[],"qty":1},{"id":"overgrown-tomb","name":"Overgrown Tomb","cost":"","cmc":0,"type":"Land","typeLine":"Land — Swamp Forest","oracle":"({T}: Add {B} or {G}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.","pt":"","usd":5.95,"colors":["B","G"],"isBasic":false,"produces":["B","G"],"imgPath":"front/a/d/ad7e18e2-c033-4b6c-86e8-d0e5cc824cfd.jpg?1793894789","tags":[],"qty":1},{"id":"forest","name":"Forest","cost":"","cmc":0,"type":"Land","typeLine":"Basic Land — Forest","oracle":"({T}: Add {G}.)","pt":"","usd":0,"colors":["G"],"isBasic":true,"produces":["G"],"imgPath":"front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317","tags":[],"qty":5},{"id":"swamp","name":"Swamp","cost":"","cmc":0,"type":"Land","typeLine":"Basic Land — Swamp","oracle":"({T}: Add {B}.)","pt":"","usd":0,"colors":["B"],"isBasic":true,"produces":["B"],"imgPath":"front/b/2/b233b117-9369-45c1-80c5-cc857386b6be.jpg?1791578437","tags":[],"qty":3}];
  const STARTER_IZZET_MAINBOARD = [{"id":"monastery-swiftspear","name":"Monastery Swiftspear","cost":"{R}","cmc":1,"type":"Creature","typeLine":"Creature — Human Monk","oracle":"Haste\nProwess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)","pt":"1/2","usd":0.32,"colors":["R"],"isBasic":false,"imgPath":"front/d/6/d6bfa227-4309-40ed-952c-279595eab17e.jpg?1783920066","tags":["Enabler"],"qty":4},{"id":"murktide-regent","name":"Murktide Regent","cost":"{5}{U}{U}","cmc":7,"type":"Creature","typeLine":"Creature — Dragon","oracle":"Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)\nFlying\nThis creature enters with a +1/+1 counter on it for each instant and sorcery card exiled with it.\nWhenever an instant or sorcery card leaves your graveyard, put a +1/+1 counter on this creature.","pt":"3/3","usd":5.95,"colors":["U"],"isBasic":false,"imgPath":"front/2/0/20c4aae1-7665-4df7-bd51-a1d95bf8a17d.jpg?1783926875","tags":["Finisher"],"qty":2},{"id":"lightning-bolt","name":"Lightning Bolt","cost":"{R}","cmc":1,"type":"Instant","typeLine":"Instant","oracle":"Lightning Bolt deals 3 damage to any target.","pt":"","usd":0.87,"colors":["R"],"isBasic":false,"imgPath":"front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008","tags":["Removal"],"qty":4},{"id":"expressive-iteration","name":"Expressive Iteration","cost":"{U}{R}","cmc":2,"type":"Sorcery","typeLine":"Sorcery","oracle":"Look at the top three cards of your library. Put one of them into your hand, put one of them on the bottom of your library, and exile one of them. You may play the exiled card this turn.","pt":"","usd":0.53,"colors":["R","U"],"isBasic":false,"imgPath":"front/9/6/96f866ec-a163-4095-b088-d93fa0b6f6f7.jpg?1783903226","tags":["Draw"],"qty":2},{"id":"opt","name":"Opt","cost":"{U}","cmc":1,"type":"Instant","typeLine":"Instant","oracle":"Scry 1. (Look at the top card of your library. You may put that card on the bottom.)\nDraw a card.","pt":"","usd":0.31,"colors":["U"],"isBasic":false,"imgPath":"front/b/b/bbc99a51-1501-4525-a3cc-f48249b64bed.jpg?1783907102","tags":["Draw"],"qty":2},{"id":"steam-vents","name":"Steam Vents","cost":"","cmc":0,"type":"Land","typeLine":"Land — Island Mountain","oracle":"({T}: Add {U} or {R}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.","pt":"","usd":8.19,"colors":["R","U"],"isBasic":false,"produces":["R","U"],"imgPath":"front/a/8/a83903c7-fd51-4526-aed2-359e946fea36.jpg?1784036844","tags":[],"qty":2},{"id":"island","name":"Island","cost":"","cmc":0,"type":"Land","typeLine":"Basic Land — Island","oracle":"({T}: Add {U}.)","pt":"","usd":0,"colors":["U"],"isBasic":true,"produces":["U"],"imgPath":"front/1/3/1335d293-3dd2-4f13-bd2c-22181f4528ee.jpg?1791578424","tags":[],"qty":4},{"id":"mountain","name":"Mountain","cost":"","cmc":0,"type":"Land","typeLine":"Basic Land — Mountain","oracle":"({T}: Add {R}.)","pt":"","usd":0,"colors":["R"],"isBasic":true,"produces":["R"],"imgPath":"front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439","tags":[],"qty":4}];

  function hydrateOracle(card) {
    if (!card) return card;
    const out = { ...card };
    if (typeof cardMetaCache !== 'undefined' && out.name) {
      const cached = cardMetaCache[normCardName(out.name)];
      if (cached) {
        if (!out.oracle && cached.oracle) out.oracle = cached.oracle;
        if (!out.typeLine && cached.typeLine) out.typeLine = cached.typeLine;
        if (!out.pt && cached.pt) out.pt = cached.pt;
        if (!out.imgPath && cached.imgPath) out.imgPath = cached.imgPath;
        if (!out.imgUrl && cached.imgUrl) out.imgUrl = cached.imgUrl;
        if (!out.backImgPath && cached.backImgPath) out.backImgPath = cached.backImgPath;
        if (!out.backImgUrl && cached.backImgUrl) out.backImgUrl = cached.backImgUrl;
        if (!out.fullName && cached.fullName) out.fullName = cached.fullName;
        if (!out.layout && cached.layout) out.layout = cached.layout;
      }
    }
    if (!out.oracle && ORACLE_BY_NAME[out.name]) {
      const info = ORACLE_BY_NAME[out.name];
      out.oracle = info.oracle;
      out.typeLine = info.typeLine || out.typeLine;
      out.pt = out.pt || info.pt || '';
    }
    if (out.usd === undefined && PRICE_BY_NAME[out.name] !== undefined) {
      out.usd = PRICE_BY_NAME[out.name];
    }
    return out;
  }

  function getCardPrice(card) {
    if (!card) return 0;
    if (typeof card.usd === 'number' && !isNaN(card.usd)) return card.usd;
    if (PRICE_BY_NAME[card.name] !== undefined) return PRICE_BY_NAME[card.name];
    return 0;
  }

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  const BASIC_LAND_NAMES = new Set([
    'plains', 'island', 'swamp', 'mountain', 'forest', 'wastes',
    'snow-covered plains', 'snow-covered island', 'snow-covered swamp',
    'snow-covered mountain', 'snow-covered forest', 'snow-covered wastes'
  ]);

  function normCardName(name) {
    return String(name || '').trim().toLowerCase();
  }

  function canonicalCardId(name) {
    return slug(String(name || 'card').trim()) || 'card';
  }

  function isBasicCard(card) {
    if (!card) return false;
    if (card.isBasic) return true;
    const tl = String(card.typeLine || '').toLowerCase();
    if (tl.includes('basic land')) return true;
    return BASIC_LAND_NAMES.has(normCardName(card.name));
  }

  function normalizeCard(raw, format = 'commander', isMainboard = true) {
    const c = clone(raw);
    c.name = String(c.name || '').trim();
    c.id = canonicalCardId(c.name);
    c.isBasic = isBasicCard(c);
    const maxCopies = c.isBasic ? 99 : (format === 'commander' ? 1 : 4);
    const rawQty = Math.max(1, Math.floor(Number(c.qty) || 1));
    c.qty = isMainboard ? Math.min(maxCopies, rawQty) : Math.min(99, rawQty);
    if (!Array.isArray(c.tags)) c.tags = [];
    if (!isMainboard) delete c.isCommander;
    return c;
  }

  function normalizeDeckCards(deck) {
    if (!deck) return deck;
    const fmt = deck.format || 'commander';
    const dedupeList = (list, isMainboard) => {
      const byName = new Map();
      const out = [];
      for (const raw of (Array.isArray(list) ? list : [])) {
        if (!raw || !raw.name || !String(raw.name).trim()) continue;
        const c = normalizeCard(raw, fmt, isMainboard);
        const key = normCardName(c.name);
        const prev = byName.get(key);
        if (prev) {
          if (isMainboard && c.isCommander) prev.isCommander = true;
          const maxCopies = prev.isBasic ? 99 : (fmt === 'commander' ? 1 : 4);
          prev.qty = isMainboard
            ? (prev.isCommander ? 1 : Math.min(maxCopies, (prev.qty || 1) + (c.qty || 1)))
            : Math.min(99, (prev.qty || 1) + (c.qty || 1));
          if (c.wasCut) prev.wasCut = true;
        } else {
          byName.set(key, c);
          out.push(c);
        }
      }
      return out;
    };

    deck.mainboard = dedupeList(deck.mainboard, true);
    deck.considering = dedupeList(deck.considering, false);

    // Guarantee unique IDs across distinct card names even if two different names share a slug
    const idToName = new Map();
    const ensureUniqueId = (c) => {
      const key = normCardName(c.name);
      const base = canonicalCardId(c.name);
      let candidate = base;
      let n = 2;
      while (idToName.has(candidate) && idToName.get(candidate) !== key) {
        candidate = `${base}-${n++}`;
      }
      idToName.set(candidate, key);
      c.id = candidate;
    };
    deck.mainboard.forEach(ensureUniqueId);
    deck.considering.forEach(ensureUniqueId);
    return deck;
  }

  function addCardToConsidering(deck, card, qtyToAdd = 1, wasCut = false) {
    if (!deck || !card || !card.name) return false;
    const norm = normalizeCard(card, deck.format || 'commander', false);
    const key = normCardName(norm.name);
    const addCount = Math.max(1, Math.floor(Number(qtyToAdd) || 1));
    const trayIdx = deck.considering.findIndex(c => normCardName(c.name) === key);
    if (trayIdx !== -1) {
      const existing = deck.considering[trayIdx];
      existing.id = canonicalCardId(existing.name);
      existing.isBasic = isBasicCard(existing);
      const maxTray = existing.isBasic ? 99 : (deck.format === 'commander' ? 1 : 4);
      existing.qty = Math.min(maxTray, (existing.qty || 1) + addCount);
      if (wasCut) {
        existing.wasCut = true;
        deck.considering.splice(trayIdx, 1);
        deck.considering.unshift(existing);
      }
      return true;
    }
    const entry = { ...norm, qty: addCount };
    delete entry.isCommander;
    if (wasCut) entry.wasCut = true;
    else delete entry.wasCut;
    deck.considering.unshift(entry);
    return true;
  }

  const ZIP_STORAGE_KEY = 'topdeck_zip_v1';
  const LEGACY_ZIP_KEY = 'aetherbench_zip_v1';
  const OWNED_STORAGE_KEY = 'topdeck_owned_v1';
  const LEGACY_OWNED_KEY = 'aetherbench_owned_v1';
  const CARD_META_CACHE_KEY = 'topdeck_card_cache_v1';
  const DECK_SCHEMA_VERSION = 2;
  const MAX_HISTORY_SNAPSHOTS = 25;

  function makeUuid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, ch => {
      const r = (Math.random() * 16) | 0;
      const v = ch === 'x' ? r : ((r & 0x3) | 0x8);
      return v.toString(16);
    });
  }

  function isUuid(str) {
    return typeof str === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str);
  }

  function toIsoTime(val) {
    if (typeof val === 'string' && !isNaN(Date.parse(val))) {
      return new Date(val).toISOString();
    }
    if (typeof val === 'number' && !isNaN(val) && val > 0) {
      return new Date(val).toISOString();
    }
    return new Date().toISOString();
  }

  function loadCardMetaCache() {
    try {
      const raw = localStorage.getItem(CARD_META_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {}
    return {};
  }

  const cardMetaCache = loadCardMetaCache();

  function saveCardMetaCache() {
    try {
      localStorage.setItem(CARD_META_CACHE_KEY, JSON.stringify(cardMetaCache));
    } catch (_) {}
  }

  function cacheCardMetadata(card) {
    if (!card || !card.name) return;
    const key = normCardName(card.name);
    const db = (typeof window !== 'undefined' && window.TOPDECK_STARTER_DB) || {};
    if (db[card.name] && (!card.imgPath || card.imgPath === db[card.name].imgPath)) return;
    cardMetaCache[key] = {
      id: canonicalCardId(card.name),
      name: card.name,
      fullName: card.fullName || undefined,
      layout: card.layout || undefined,
      cost: card.cost || '',
      cmc: Number(card.cmc || 0),
      type: card.type || inferCardType(card.typeLine || ''),
      typeLine: card.typeLine || card.type || 'Card',
      oracle: card.oracle || '',
      pt: card.pt || '',
      usd: typeof card.usd === 'number' ? card.usd : getCardPrice(card),
      colors: Array.isArray(card.colors) ? [...card.colors] : [],
      isBasic: isBasicCard(card),
      produces: Array.isArray(card.produces) ? [...card.produces] : undefined,
      imgPath: card.imgPath || undefined,
      imgUrl: card.imgUrl || undefined,
      backImgPath: card.backImgPath || undefined,
      backImgUrl: card.backImgUrl || undefined,
      tags: Array.isArray(card.tags) ? [...card.tags] : []
    };
  }

  function cacheDeckCards(deck) {
    if (!deck) return;
    (deck.mainboard || []).forEach(cacheCardMetadata);
    (deck.considering || []).forEach(cacheCardMetadata);
  }

  function buildCompactSnapshot(deck) {
    cacheDeckCards(deck);
    const cmdr = (deck.mainboard || []).find(c => c.isCommander);
    return {
      format: deck.format || 'commander',
      commanderName: cmdr ? cmdr.name : null,
      cards: (deck.mainboard || []).map(c => ({
        id: c.id || canonicalCardId(c.name),
        name: c.name,
        qty: c.qty || 1,
        roles: Array.isArray(c.tags) ? [...c.tags] : []
      })),
      considering: (deck.considering || []).map(c => ({
        id: c.id || canonicalCardId(c.name),
        name: c.name,
        qty: c.qty || 1,
        roles: Array.isArray(c.tags) ? [...c.tags] : []
      }))
    };
  }

  function diffCardArrays(prevArr, nextArr) {
    const prevMap = new Map();
    const nextMap = new Map();
    (prevArr || []).forEach(c => {
      const k = normCardName(c.name);
      const cur = prevMap.get(k);
      prevMap.set(k, { id: c.id || canonicalCardId(c.name), name: c.name, qty: (cur ? cur.qty : 0) + (c.qty || 1) });
    });
    (nextArr || []).forEach(c => {
      const k = normCardName(c.name);
      const cur = nextMap.get(k);
      nextMap.set(k, { id: c.id || canonicalCardId(c.name), name: c.name, qty: (cur ? cur.qty : 0) + (c.qty || 1) });
    });
    const added = [];
    const removed = [];
    const allKeys = new Set([...prevMap.keys(), ...nextMap.keys()]);
    allKeys.forEach(k => {
      const p = prevMap.get(k);
      const n = nextMap.get(k);
      const pQty = p ? p.qty : 0;
      const nQty = n ? n.qty : 0;
      if (nQty > pQty) {
        added.push({ id: n.id, name: n.name, delta: nQty - pQty, qty: nQty });
      } else if (pQty > nQty) {
        removed.push({ id: p.id, name: p.name, delta: pQty - nQty, qty: pQty });
      }
    });
    added.sort((a, b) => a.name.localeCompare(b.name));
    removed.sort((a, b) => a.name.localeCompare(b.name));
    return { added, removed };
  }

  function computeSnapshotDiff(prevSnap, nextSnap) {
    const main = diffCardArrays(prevSnap?.cards || [], nextSnap?.cards || []);
    const cons = diffCardArrays(prevSnap?.considering || [], nextSnap?.considering || []);
    return {
      added: main.added,
      removed: main.removed,
      consideringAdded: cons.added,
      consideringRemoved: cons.removed
    };
  }

  function countDiffChanges(diff) {
    if (!diff) return 0;
    const sum = arr => (arr || []).reduce((s, x) => s + (x.delta || 1), 0);
    return sum(diff.added) + sum(diff.removed) + sum(diff.consideringAdded) + sum(diff.consideringRemoved);
  }

  function getLatestSnapshot(deck) {
    if (!deck || !Array.isArray(deck.history) || !deck.history.length) return null;
    return deck.history[deck.history.length - 1];
  }

  function getUncommittedDiff(deck) {
    const latest = getLatestSnapshot(deck);
    if (!latest || !latest.snapshot) {
      return { added: [], removed: [], consideringAdded: [], consideringRemoved: [] };
    }
    return computeSnapshotDiff(latest.snapshot, buildCompactSnapshot(deck));
  }

  function ensureDeckSchemaV2(deck, baselineNote = 'Initial decklist') {
    if (!deck) return deck;
    normalizeDeckCards(deck);
    deck.schemaVersion = DECK_SCHEMA_VERSION;
    if (deck.ownerId === undefined) deck.ownerId = null;
    if (!deck.syncState) deck.syncState = 'local';
    const now = toIsoTime();
    deck.createdAt = deck.createdAt ? toIsoTime(deck.createdAt) : toIsoTime(deck.updatedAt || now);
    deck.updatedAt = deck.updatedAt ? toIsoTime(deck.updatedAt) : deck.createdAt;
    if (!Array.isArray(deck.ownedNames)) deck.ownedNames = [];

    if (!Array.isArray(deck.history) || deck.history.length === 0) {
      const snap = buildCompactSnapshot(deck);
      const total = (deck.mainboard || []).reduce((s, c) => s + (c.qty || 1), 0);
      deck.history = [{
        id: makeUuid(),
        parentId: null,
        version: 1,
        createdAt: deck.createdAt,
        note: baselineNote || 'Initial decklist',
        auto: true,
        cardCount: total,
        diff: { added: [], removed: [], consideringAdded: [], consideringRemoved: [] },
        snapshot: snap
      }];
    } else {
      // Normalize existing history entries cleanly
      deck.history.forEach((h, i) => {
        if (!isUuid(h.id)) h.id = makeUuid();
        if (h.parentId === undefined) h.parentId = i > 0 ? deck.history[i - 1].id : null;
        if (typeof h.version !== 'number') h.version = i + 1;
        h.createdAt = toIsoTime(h.createdAt);
        if (!h.diff) h.diff = { added: [], removed: [], consideringAdded: [], consideringRemoved: [] };
      });
    }
    cacheDeckCards(deck);
    return deck;
  }

  function appendDeckSnapshot(deck, { note = '', auto = false } = {}) {
    ensureDeckSchemaV2(deck);
    const prev = getLatestSnapshot(deck);
    const nextSnap = buildCompactSnapshot(deck);
    const diff = prev ? computeSnapshotDiff(prev.snapshot, nextSnap) : { added: [], removed: [], consideringAdded: [], consideringRemoved: [] };
    const nextVer = (prev ? prev.version : 0) + 1;
    const total = (deck.mainboard || []).reduce((s, c) => s + (c.qty || 1), 0);
    const entry = {
      id: makeUuid(),
      parentId: prev ? prev.id : null,
      version: nextVer,
      createdAt: toIsoTime(),
      note: (note || '').trim() || (auto ? `Auto-save v${nextVer}` : `Snapshot v${nextVer}`),
      auto: Boolean(auto),
      cardCount: total,
      diff,
      snapshot: nextSnap
    };
    deck.history.push(entry);
    // Cap at 25 snapshots while always preserving v1 baseline + newest 24
    if (deck.history.length > MAX_HISTORY_SNAPSHOTS) {
      deck.history = [deck.history[0], ...deck.history.slice(-(MAX_HISTORY_SNAPSHOTS - 1))];
    }
    deck.updatedAt = entry.createdAt;
    return entry;
  }

  function resolveCardForSnapshot(entry, deck = null) {
    const name = typeof entry === 'string' ? entry : (entry && entry.name) || '';
    const key = normCardName(name);
    if (!key) return null;

    // 1. Active deck (preserves exact precon printing imgPath and edits)
    if (deck) {
      const fromDeck = (deck.mainboard || []).find(c => normCardName(c.name) === key)
        || (deck.considering || []).find(c => normCardName(c.name) === key);
      if (fromDeck) return clone(fromDeck);
    }

    // 2. Check origin precon artwork override if available
    const db = (typeof window !== 'undefined' && window.TOPDECK_STARTER_DB) || {};
    const preconSpecs = (typeof window !== 'undefined' && Array.isArray(window.TOPDECK_PRECONS)) ? window.TOPDECK_PRECONS : [];
    let preconImgOverride = null;
    if (deck && deck.sourcePreconId) {
      const spec = preconSpecs.find(p => p.id === deck.sourcePreconId);
      const foundEntry = spec && (spec.cards || []).find(c => normCardName(c.name) === key);
      if (foundEntry && foundEntry.imgPath) preconImgOverride = foundEntry.imgPath;
    }

    if (db[name]) {
      const out = clone(db[name]);
      if (preconImgOverride) out.imgPath = preconImgOverride;
      return out;
    }

    // 3. Local starter/sample/basic index
    const localIdx = buildLocalCardIndex();
    if (localIdx.has(key)) {
      const out = clone(localIdx.get(key));
      if (preconImgOverride) out.imgPath = preconImgOverride;
      return out;
    }

    // 4. Persisted card metadata cache (live Scryfall cards)
    if (cardMetaCache[key]) {
      return clone(cardMetaCache[key]);
    }

    // 5. Fallback using ORACLE_BY_NAME / PRICE_BY_NAME + Scryfall named-image fallback
    const meta = ORACLE_BY_NAME[name] || {};
    const typeLine = meta.typeLine || 'Card';
    const type = inferCardType(typeLine);
    return hydrateOracle({
      id: canonicalCardId(name),
      name,
      cost: '',
      cmc: 0,
      type,
      typeLine,
      oracle: meta.oracle || '',
      pt: meta.pt || '',
      usd: PRICE_BY_NAME[name] !== undefined ? PRICE_BY_NAME[name] : 0,
      colors: [],
      isBasic: BASIC_LAND_NAMES.has(key),
      tags: Array.isArray(entry?.roles) ? [...entry.roles] : ['Synergy']
    });
  }

  function hydrateSnapshotIntoDeck(deck, snapshot) {
    if (!deck || !snapshot) return;
    const fmt = snapshot.format || deck.format || 'commander';
    const cmdrKey = snapshot.commanderName ? normCardName(snapshot.commanderName) : '';
    const hydrateList = (items, isMain) => (items || []).map(item => {
      const base = resolveCardForSnapshot(item, deck) || {
        id: canonicalCardId(item.name),
        name: item.name,
        cost: '',
        cmc: 0,
        type: 'Spell',
        typeLine: 'Card',
        oracle: '',
        pt: '',
        usd: 0,
        colors: [],
        tags: []
      };
      base.id = canonicalCardId(base.name);
      base.qty = Math.max(1, Number(item.qty) || 1);
      if (Array.isArray(item.roles)) base.tags = [...item.roles];
      if (isMain && cmdrKey && normCardName(base.name) === cmdrKey) base.isCommander = true;
      else delete base.isCommander;
      delete base.wasCut;
      return base;
    });

    deck.format = fmt;
    deck.targetSize = fmt === 'commander' ? 100 : 60;
    deck.mainboard = hydrateList(snapshot.cards, true);
    deck.considering = hydrateList(snapshot.considering, false);
    normalizeDeckCards(deck);
  }

  async function hydrateMissingDeckCardsFromScryfall(targetDeckId) {
    const targetDeck = state.decks.find(d => d.id === targetDeckId);
    if (!targetDeck) return;
    const isStub = c => c && c.name && !isBasicCard(c) && !c.imgPath && !c.imgUrl && !c.cost && !c.oracle;
    const missingNames = Array.from(new Set([
      ...(targetDeck.mainboard || []).filter(isStub).map(c => c.name),
      ...(targetDeck.considering || []).filter(isStub).map(c => c.name)
    ]));
    if (!missingNames.length) return;

    const resolvedMap = await resolveCardNamesBatch(missingNames);
    const liveDeck = state.decks.find(d => d.id === targetDeckId);
    if (!liveDeck || !resolvedMap || !resolvedMap.size) return;

    let updatedAny = false;
    const patchList = list => (list || []).forEach(c => {
      if (!isStub(c)) return;
      const hit = resolvedMap.get(normCardName(c.name));
      if (!hit) return;
      const keepRoles = Array.isArray(c.tags) && c.tags.length && !(c.tags.length === 1 && c.tags[0] === 'Synergy')
        ? [...c.tags]
        : [...(hit.tags || [])];
      Object.assign(c, {
        fullName: hit.fullName || c.fullName,
        layout: hit.layout || c.layout,
        cost: hit.cost || '',
        cmc: Number(hit.cmc || 0),
        type: hit.type || c.type,
        typeLine: hit.typeLine || c.typeLine,
        oracle: hit.oracle || '',
        pt: hit.pt || '',
        usd: typeof hit.usd === 'number' ? hit.usd : 0,
        colors: Array.isArray(hit.colors) ? [...hit.colors] : [],
        isBasic: isBasicCard(hit),
        produces: Array.isArray(hit.produces) ? [...hit.produces] : c.produces,
        imgPath: hit.imgPath || undefined,
        imgUrl: hit.imgUrl || undefined,
        backImgPath: hit.backImgPath || undefined,
        backImgUrl: hit.backImgUrl || undefined,
        tags: keepRoles
      });
      cacheCardMetadata(c);
      updatedAny = true;
    });

    patchList(liveDeck.mainboard);
    patchList(liveDeck.considering);
    if (updatedAny) {
      persistState({ targetDeckId, preserveTimestamp: true });
      if (state.activeDeckId === targetDeckId) {
        renderAll();
        renderHistoryModal();
      }
    }
  }

  function restoreDeckVersion(deck, entryId) {
    if (!deck) return null;
    if (deck.isSample && deck.id !== 'sample-raffine') {
      deck = ensureEditableDeckCopy();
    }
    ensureDeckSchemaV2(deck);
    const target = (deck.history || []).find(h => h.id === entryId);
    if (!target || !target.snapshot) return null;

    // Auto-save safety snapshot if there are uncommitted changes so work is NEVER lost
    const uncommitted = getUncommittedDiff(deck);
    const hadUnsaved = countDiffChanges(uncommitted) > 0;
    if (hadUnsaved) {
      appendDeckSnapshot(deck, { note: 'Auto-save before restore', auto: true });
    }

    // Hydrate chosen version back into deck
    hydrateSnapshotIntoDeck(deck, target.snapshot);

    // Append-only restore record
    const restoredEntry = appendDeckSnapshot(deck, {
      note: `Restored from v${target.version}`,
      auto: true
    });

    state.undoStack = [];
    state.selectedCardId = deck.mainboard[0]?.id || null;
    state.previewFlippedCardId = null;
    state.history.selectedId = restoredEntry.id;

    persistState();
    renderAll();
    dealHand(0);
    renderHistoryModal();
    hydrateMissingDeckCardsFromScryfall(deck.id);
    showToast(hadUnsaved
      ? `Restored v${target.version} (auto-saved previous edits first).`
      : `Restored v${target.version} cleanly.`);
    return restoredEntry;
  }

  function expandPreconSpec(spec) {
    const db = (typeof window !== 'undefined' && window.TOPDECK_STARTER_DB) || {};
    const mainboard = (spec.cards || []).map(entry => {
      const base = db[entry.name] ? clone(db[entry.name]) : {
        id: slug(entry.name),
        name: entry.name,
        cost: '',
        cmc: 0,
        type: 'Spell',
        typeLine: 'Card',
        oracle: '',
        pt: '',
        usd: 0,
        colors: [],
        tags: ['Synergy']
      };
      base.qty = entry.qty || 1;
      if (entry.imgPath) base.imgPath = entry.imgPath;
      if (entry.isCommander) base.isCommander = true;
      else delete base.isCommander;
      return base;
    });
    return ensureDeckSchemaV2({
      id: spec.id,
      sourcePreconId: spec.id,
      name: spec.name,
      setLabel: spec.setLabel || '100-Card Precon',
      archetype: spec.archetype,
      format: spec.format || 'commander',
      targetSize: spec.targetSize || 100,
      colors: spec.colors || [],
      isSample: true,
      isPrecon: true,
      ownedNames: [],
      mainboard,
      considering: []
    }, 'Official precon list');
  }

  function makeStarterDecks() {
    const preconSpecs = (typeof window !== 'undefined' && Array.isArray(window.TOPDECK_PRECONS))
      ? window.TOPDECK_PRECONS
      : [];
    const precons = preconSpecs.map(expandPreconSpec);

    return [
      ...precons,
      ensureDeckSchemaV2({
        id: 'sample-raffine',
        name: 'Raffine, Scheming Seer',
        setLabel: 'Cut Mode (104→100)',
        archetype: 'Esper Tempo · Cut Mode Showcase',
        format: 'commander',
        targetSize: 100,
        colors: ['W', 'U', 'B'],
        isSample: true,
        isPrecon: false,
        ownedNames: [],
        mainboard: clone(SAMPLE_RAFFINE_MAINBOARD),
        considering: clone(SAMPLE_RAFFINE_CONSIDERING)
      }, '104-card Cut Mode baseline'),
      ensureDeckSchemaV2({
        id: 'starter-krenko',
        name: 'Krenko, Mob Boss',
        setLabel: 'Quick Starter',
        archetype: 'Mono-Red Goblins Starter',
        format: 'commander',
        targetSize: 100,
        colors: ['R'],
        isSample: true,
        isPrecon: false,
        ownedNames: [],
        mainboard: clone(STARTER_KRENKO_MAINBOARD),
        considering: []
      }, 'Starter baseline'),
      ensureDeckSchemaV2({
        id: 'starter-lathril',
        name: 'Lathril, Blade of the Elves',
        setLabel: 'Quick Starter',
        archetype: 'Golgari Elves Starter',
        format: 'commander',
        targetSize: 100,
        colors: ['B', 'G'],
        isSample: true,
        isPrecon: false,
        ownedNames: [],
        mainboard: clone(STARTER_LATHRIL_MAINBOARD),
        considering: []
      }, 'Starter baseline'),
      ensureDeckSchemaV2({
        id: 'starter-izzet',
        name: 'Izzet Tempo',
        setLabel: '60-Card',
        archetype: '60-Card Spellslinger Starter',
        format: 'standard60',
        targetSize: 60,
        colors: ['U', 'R'],
        isSample: true,
        isPrecon: false,
        ownedNames: [],
        mainboard: clone(STARTER_IZZET_MAINBOARD),
        considering: []
      }, 'Starter baseline')
    ];
  }

  function makeSampleDeck() {
    return makeStarterDecks().find(d => d.id === 'sample-raffine') || makeStarterDecks()[0];
  }

  // ==================== PERSISTED MULTI-DECK STATE (WITH LEGACY MIGRATION) ====================
  function loadSavedState() {
    const starters = makeStarterDecks();
    const starterIds = new Set(starters.map(s => s.id));
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      let migratedFromLegacy = false;
      if (!raw) {
        const legacyRaw = localStorage.getItem(LEGACY_DECKS_KEY);
        if (legacyRaw) {
          raw = legacyRaw;
          migratedFromLegacy = true;
        }
      }
      // Migrate standalone legacy owned map if present
      let legacyOwnedMap = null;
      const ownedRaw = localStorage.getItem(OWNED_STORAGE_KEY) || localStorage.getItem(LEGACY_OWNED_KEY);
      if (ownedRaw) {
        try {
          legacyOwnedMap = JSON.parse(ownedRaw);
          if (!localStorage.getItem(OWNED_STORAGE_KEY)) {
            localStorage.setItem(OWNED_STORAGE_KEY, ownedRaw);
            localStorage.removeItem(LEGACY_OWNED_KEY);
          }
        } catch (_) {}
      }
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.decks) && parsed.decks.length) {
          let needsPersist = migratedFromLegacy || parsed.schemaVersion !== DECK_SCHEMA_VERSION;
          const idRemap = new Map();
          // Keep user saved decks intact, and merge fresh starter/precon definitions cleanly in canonical order (Limit Break first!)
          const userDecks = parsed.decks.filter(d => !d.isSample && !starterIds.has(d.id));
          userDecks.forEach(d => {
            if (!isUuid(d.id)) {
              const oldId = d.id;
              d.id = makeUuid();
              idRemap.set(oldId, d.id);
              needsPersist = true;
            }
            if (d.schemaVersion !== DECK_SCHEMA_VERSION || !Array.isArray(d.history) || !d.history.length) {
              needsPersist = true;
            }
            ensureDeckSchemaV2(d, 'Migrated baseline');
          });
          if (parsed.activeDeckId && idRemap.has(parsed.activeDeckId)) {
            parsed.activeDeckId = idRemap.get(parsed.activeDeckId);
          }

          const existingStartersById = new Map(parsed.decks.filter(d => d.isSample || starterIds.has(d.id)).map(d => [d.id, d]));
          const mergedStarters = starters.map(st => {
            const prev = existingStartersById.get(st.id);
            if (prev && st.id === 'sample-raffine') {
              return ensureDeckSchemaV2({
                ...st,
                mainboard: prev.mainboard || st.mainboard,
                considering: prev.considering || st.considering,
                history: Array.isArray(prev.history) && prev.history.length ? prev.history : st.history,
                ownedNames: prev.ownedNames || []
              }, '104-card Cut Mode baseline');
            }
            if (prev && Array.isArray(prev.ownedNames)) {
              return { ...st, ownedNames: prev.ownedNames };
            }
            return st;
          });
          parsed.decks = [...userDecks, ...mergedStarters];
          parsed.schemaVersion = DECK_SCHEMA_VERSION;
          parsed.decks.forEach(d => {
            normalizeDeckCards(d);
            if (!Array.isArray(d.ownedNames)) d.ownedNames = [];
            if (legacyOwnedMap && Array.isArray(legacyOwnedMap[d.id])) {
              d.ownedNames = Array.from(new Set([...d.ownedNames, ...legacyOwnedMap[d.id]]));
            }
          });
          if (needsPersist) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
            saveCardMetaCache();
            if (migratedFromLegacy) localStorage.removeItem(LEGACY_DECKS_KEY);
          }
          return parsed;
        }
      }
    } catch (_) {}
    return {
      decks: starters,
      activeDeckId: null // null -> Default first-load landing is "Start Your Deck"!
    };
  }

  function loadSavedZip() {
    try {
      let z = localStorage.getItem(ZIP_STORAGE_KEY);
      if (!z) {
        const legacyZ = localStorage.getItem(LEGACY_ZIP_KEY);
        if (legacyZ) {
          z = legacyZ;
          localStorage.setItem(ZIP_STORAGE_KEY, z);
          localStorage.removeItem(LEGACY_ZIP_KEY);
        }
      }
      return z || '';
    } catch (_) {
      return '';
    }
  }

  const saved = loadSavedState();

  const state = {
    decks: saved.decks,
    activeDeckId: saved.activeDeckId, // null when on Start screen
    activeView: saved.activeDeckId ? 'deck' : 'start',
    layout: 'grid',
    filter: 'all',
    search: '',
    cutMode: false,
    notesOn: false,
    selectedCardId: null,
    previewFlippedCardId: null,
    selectedCurveMV: 2,
    undoStack: [],
    // Start-from-scratch Commander shelf state (loads all ~3,762 legal Commanders by default!)
    startFormat: 'commander',
    startCmdr: clone(STARTER_COMMANDERS[0]),
    startCmdrResults: clone(STARTER_COMMANDERS),
    startCmdrPage: 0,
    startCmdrTotal: STARTER_COMMANDERS.length,
    startCmdrNextPage: null,
    startCmdrLiveLoaded: false,
    startCmdrLoading: false,
    startCmdrLoadingPage: false,
    startCmdrColors: new Set(),
    startCmdrPlaystyle: 'popular',
    startCmdrSort: 'edhrec',
    startCmdrUserPicked: false,
    startFiltersOpen: false,
    quickFilling: false,
    bracketShowAll: false,
    starterFilter: 'all', // 'all' | 'precons' | 'starters'
    startCmdrTimer: null,
    startCmdrReqId: 0,
    startNameTouched: false,
    // Quick-Add full Scryfall browser state
    qaResults: [],
    qaDisplayCount: QA_PAGE_CHUNK,
    qaTotalCards: 0,
    qaNextPage: null,
    qaLoading: false,
    qaLoadingMore: false,
    qaError: null,
    qaSource: 'scryfall',
    qaActiveChip: 'All',
    qaSort: 'edhrec',
    qaIdx: 0,
    qaTimer: null,
    qaReqId: 0,
    qaScopeColors: true,
    lastDeletedDeck: null,
    buy: {
      focusCardId: null,
      zip: loadSavedZip(),
      location: null,
      stores: [],
      storesStatus: 'idle',
      storesNote: '',
      reqId: 0
    },
    history: {
      selectedId: null
    },
    // Sample Hand & Goldfish state
    hand: {
      deckId: null,
      library: [],
      cards: [],
      played: [],
      turn: 1,
      landsPlayed: 0,
      landPlayedThisTurn: false,
      manaTotal: 0,
      manaAvailable: 0,
      mulligans: 0,
      pendingBottom: 0,
      selectedBottom: new Set(),
      simResult: null
    }
  };

  function getOwnedMap() {
    const ownedMap = {};
    state.decks.forEach(d => {
      if (Array.isArray(d.ownedNames) && d.ownedNames.length) ownedMap[d.id] = [...d.ownedNames];
    });
    return ownedMap;
  }

  function persistState(options = {}) {
    const active = getActiveDeck();
    const targetDeck = options.targetDeckId
      ? state.decks.find(d => d.id === options.targetDeckId)
      : active;
    if (targetDeck && !targetDeck.isSample && !options.preserveTimestamp) {
      targetDeck.updatedAt = toIsoTime();
      cacheDeckCards(targetDeck);
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        schemaVersion: DECK_SCHEMA_VERSION,
        decks: state.decks,
        activeDeckId: state.activeDeckId
      }));
      saveCardMetaCache();
      localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify(getOwnedMap()));
    } catch (_) {}
    const pill = document.getElementById('save-status-pill');
    if (pill) {
      pill.textContent = active && active.isSample
        ? 'Starter'
        : (active && active.syncState === 'synced' ? 'Synced ✓' : 'Saved ✓');
    }
    if (!options.silentSync && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('topdeck:state-changed', {
        detail: {
          reason: options.reason || 'persist',
          deletedDeckId: options.deletedDeckId || null
        }
      }));
    }
  }

  function ensureEditableDeckCopy() {
    const deck = getActiveDeck();
    if (!deck || !deck.isSample) return deck;
    const now = toIsoTime();
    const copy = ensureDeckSchemaV2({
      ...clone(deck),
      id: makeUuid(),
      sourcePreconId: deck.isPrecon ? deck.id : (deck.sourcePreconId || undefined),
      name: `${deck.name} (My Copy)`,
      isSample: false,
      isPrecon: false,
      schemaVersion: DECK_SCHEMA_VERSION,
      ownerId: null,
      syncState: 'local',
      createdAt: now,
      updatedAt: now,
      history: []
    }, `Cloned from ${deck.name}`);
    state.decks.unshift(copy);
    state.activeDeckId = copy.id;
    showToast(`Saved personal copy "${copy.name}" to My Saved Decks.`);
    return copy;
  }

  function duplicateDeck(deckId, openAfter = false) {
    const src = state.decks.find(d => d.id === deckId);
    if (!src) return null;
    const baseName = src.name.replace(/\s*\(Copy(?: \d+)?\)$/, '').replace(/\s*\(My Copy\)$/, '');
    let candidate = `${baseName} (Copy)`;
    let n = 2;
    while (state.decks.some(d => !d.isSample && d.name === candidate)) {
      candidate = `${baseName} (Copy ${n++})`;
    }
    const now = toIsoTime();
    const copy = ensureDeckSchemaV2({
      ...clone(src),
      id: makeUuid(),
      sourcePreconId: src.isPrecon ? src.id : (src.sourcePreconId || undefined),
      name: candidate,
      isSample: false,
      isPrecon: false,
      schemaVersion: DECK_SCHEMA_VERSION,
      ownerId: null,
      syncState: 'local',
      ownedNames: Array.isArray(src.ownedNames) ? [...src.ownedNames] : [],
      createdAt: now,
      updatedAt: now,
      history: src.isSample ? [] : clone(src.history || [])
    }, `Cloned from ${src.name}`);
    state.decks.unshift(copy);
    if (openAfter) {
      state.activeDeckId = copy.id;
      state.activeView = 'deck';
      state.selectedCardId = copy.mainboard[0]?.id || null;
    }
    persistState();
    renderAll();
    showToast(`Saved "${copy.name}" to My Saved Decks.`);
    return copy;
  }

  function deleteDeckById(deckId) {
    const idx = state.decks.findIndex(d => d.id === deckId);
    if (idx === -1 || state.decks[idx].isSample) return;
    const [removed] = state.decks.splice(idx, 1);
    state.lastDeletedDeck = removed;
    if (state.activeDeckId === deckId) {
      state.activeDeckId = null;
      state.activeView = 'start';
    }
    persistState({ reason: 'delete', deletedDeckId: removed.id });
    renderAll();
    showToast(`Deleted "${removed.name}".`);
  }

  function formatRelativeTime(ts, prefix = 'Saved ') {
    if (!ts) return prefix ? prefix.trim() : 'Just now';
    const ms = typeof ts === 'number' ? ts : Date.parse(ts);
    if (isNaN(ms)) return prefix ? prefix.trim() : 'Just now';
    const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
    if (diffSec < 60) return `${prefix}just now`.replace(/^\s+/, '');
    const m = Math.floor(diffSec / 60);
    if (m < 60) return `${prefix}${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${prefix}${h}h ago`;
    return `${prefix}${Math.floor(h / 24)}d ago`;
  }

  function getActiveDeck() {
    if (!state.activeDeckId) return null;
    return state.decks.find(d => d.id === state.activeDeckId) || null;
  }

  // ==================== SCRYFALL HELPERS & IMAGE FALLBACK ====================
  function getCardImgUrl(card, variant = 'normal') {
    if (card && card.imgPath) {
      const folder = variant === 'art' ? 'art_crop' : 'normal';
      return `https://cards.scryfall.io/${folder}/${card.imgPath}`;
    }
    if (card && card.imgUrl) return card.imgUrl;
    const ver = variant === 'art' ? 'art_crop' : 'normal';
    return `https://api.scryfall.com/cards/named?exact=${encodeURIComponent(card?.name || 'Island')}&format=image&version=${ver}`;
  }

  function cardImageHTML(card, cls = 'card-img', eager = false) {
    const src = getCardImgUrl(card, 'normal');
    const loadAttr = eager ? 'eager' : 'lazy';
    return `<img class="${cls}" src="${src}" alt="${esc(card.name)}" loading="${loadAttr}" decoding="async" data-fallback-name="${esc(card.name)}" data-fallback-cost="${esc(card.cost || '')}" data-fallback-type="${esc(card.typeLine || card.type || '')}" />`;
  }

  function attachImageFallbacks(rootEl) {
    rootEl.querySelectorAll('img[data-fallback-name]').forEach(img => {
      if (img.dataset.boundFallback) return;
      img.dataset.boundFallback = '1';
      img.addEventListener('error', () => {
        const div = document.createElement('div');
        div.className = 'card-fallback';
        div.innerHTML = `
          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
              <span class="card-fallback-name">${esc(img.dataset.fallbackName)}</span>
              ${renderManaCost(img.dataset.fallbackCost)}
            </div>
            <div class="card-fallback-type">${esc(img.dataset.fallbackType)}</div>
          </div>
          <div class="card-fallback-text">Offline card preview</div>
        `;
        if (img.parentElement) img.replaceWith(div);
      }, { once: true });
    });
  }

  function inferCardType(typeLine) {
    const tl = (typeLine || '').split('//')[0].toLowerCase();
    if (tl.includes('land')) return 'Land';
    if (tl.includes('creature')) return 'Creature';
    if (tl.includes('instant')) return 'Instant';
    if (tl.includes('sorcery')) return 'Sorcery';
    if (tl.includes('planeswalker')) return 'Planeswalker';
    if (tl.includes('enchantment')) return 'Enchantment';
    if (tl.includes('artifact')) return 'Artifact';
    return 'Spell';
  }

  function inferTagsFromOracle(type, oracle, cmc) {
    if (type === 'Land') return [];
    const o = (oracle || '').toLowerCase();
    const tags = new Set();
    if (o.includes('add {') || o.includes('treasure token') || (o.includes('search your library for a') && o.includes('land'))) tags.add('Ramp');
    if (o.includes('destroy target') || o.includes('exile target') || o.includes('counter target') || o.includes('return target') || o.includes('deals') && o.includes('damage to')) tags.add('Removal');
    if (o.includes('draw a card') || o.includes('draw two') || o.includes('draw three') || o.includes('draw cards')) tags.add('Draw');
    if (type === 'Creature' && cmc <= 2) tags.add('Enabler');
    if (cmc >= 6) tags.add('Finisher');
    if (!tags.size) tags.add('Synergy');
    return Array.from(tags);
  }

  function getCardFaceImgUrl(card, showBack = false) {
    if (showBack && card) {
      if (card.backImgPath) return `https://cards.scryfall.io/normal/${card.backImgPath}`;
      if (card.backImgUrl) return card.backImgUrl;
    }
    return getCardImgUrl(card, 'normal');
  }

  function scryfallToCard(sc) {
    const hasTwoFaces = Array.isArray(sc.card_faces) && sc.card_faces.length >= 2;
    const face = hasTwoFaces ? sc.card_faces[0] : null;
    const backFace = hasTwoFaces ? sc.card_faces[1] : null;
    const uris = sc.image_uris || (face && face.image_uris);
    const normalUrl = uris && uris.normal ? uris.normal : '';
    const imgPath = normalUrl.startsWith('https://cards.scryfall.io/normal/')
      ? normalUrl.replace('https://cards.scryfall.io/normal/', '')
      : '';
    const backUris = backFace && backFace.image_uris ? backFace.image_uris : null;
    const backNormalUrl = backUris && backUris.normal ? backUris.normal : '';
    const backImgPath = backNormalUrl.startsWith('https://cards.scryfall.io/normal/')
      ? backNormalUrl.replace('https://cards.scryfall.io/normal/', '')
      : '';

    const typeLine = sc.type_line || (face && face.type_line) || 'Card';
    const type = inferCardType(typeLine);
    const cost = sc.mana_cost || (face && face.mana_cost) || '';
    const layout = sc.layout || '';

    let oracle = sc.oracle_text || '';
    let pt = '';
    if (hasTwoFaces) {
      const dividerLabel = layout === 'adventure'
        ? '// Adventure:'
        : (layout === 'split' || layout === 'aftermath')
          ? '// Split:'
          : layout === 'flip'
            ? '// Flip:'
            : '// Back:';
      oracle = `${face.name} (${face.type_line || ''}):\n${face.oracle_text || ''}\n\n${dividerLabel} ${backFace.name} (${backFace.type_line || ''}):\n${backFace.oracle_text || ''}`.trim();
      if (face.power !== undefined) pt = `${face.power}/${face.toughness}`;
      else if (face.loyalty) pt = `Loyalty ${face.loyalty}`;
    } else {
      if (sc.power !== undefined) pt = `${sc.power}/${sc.toughness}`;
      else if (sc.loyalty) pt = `Loyalty ${sc.loyalty}`;
    }

    const produces = Array.isArray(sc.produced_mana)
      ? sc.produced_mana.filter(c => ['W', 'U', 'B', 'R', 'G', 'C'].includes(c))
      : undefined;
    const name = hasTwoFaces && layout === 'modal_dfc' ? face.name : sc.name;

    return {
      id: canonicalCardId(name),
      scryfallId: sc.id || undefined,
      name,
      fullName: sc.name && sc.name !== name ? sc.name : undefined,
      layout: layout || undefined,
      cost,
      cmc: Number(sc.cmc || 0),
      type,
      typeLine,
      oracle,
      pt,
      usd: Math.round((parseFloat(sc.prices?.usd || sc.prices?.usd_foil || '0') || 0) * 100) / 100,
      colors: Array.isArray(sc.color_identity) ? sc.color_identity : [],
      qty: 1,
      isBasic: typeLine.toLowerCase().includes('basic land'),
      produces: produces && produces.length ? produces : (type === 'Land' ? ['C'] : undefined),
      imgPath: imgPath || undefined,
      imgUrl: !imgPath && normalUrl ? normalUrl : undefined,
      backImgPath: backImgPath || undefined,
      backImgUrl: !backImgPath && backNormalUrl ? backNormalUrl : undefined,
      tags: inferTagsFromOracle(type, oracle, Number(sc.cmc || 0))
    };
  }

  // ==================== INLINE SVG MANA PIPS (WUBRG + HYBRID) ====================
  const MANA = {
    W: { bg: '#f5e7c4', fg: '#2b2416', ring: '#d8c38e', label: 'White' },
    U: { bg: '#7ec4f8', fg: '#0c2740', ring: '#4e9bd6', label: 'Blue' },
    B: { bg: '#b8a0d1', fg: '#1d1229', ring: '#8e74ac', label: 'Black' },
    R: { bg: '#f19276', fg: '#36130b', ring: '#cc684b', label: 'Red' },
    G: { bg: '#80d19c', fg: '#0d2e18', ring: '#53a66f', label: 'Green' },
    C: { bg: '#cbd5e1', fg: '#1e293b', ring: '#94a3b8', label: 'Colorless' }
  };

  let hybridUid = 0;

  function renderManaPip(symbol) {
    const clean = symbol.replace(/[{}]/g, '').toUpperCase();
    if (clean === 'T') {
      return `<span class="mana-pip" title="Tap"><svg viewBox="0 0 20 20" width="100%" height="100%" aria-hidden="true"><circle cx="10" cy="10" r="9.2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/><path d="M6.4 13.4 A5 5 0 1 1 14.3 9.5" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/><polygon points="15.8,6.8 15.1,11.6 11.4,9.2" fill="#0f172a"/></svg></span>`;
    }
    if (clean === 'Q') {
      return `<span class="mana-pip" title="Untap"><svg viewBox="0 0 20 20" width="100%" height="100%" aria-hidden="true"><circle cx="10" cy="10" r="9.2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/><path d="M13.6 13.4 A5 5 0 1 0 5.7 9.5" fill="none" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/><polygon points="4.2,6.8 4.9,11.6 8.6,9.2" fill="#f8fafc"/></svg></span>`;
    }
    if (clean.includes('/')) {
      const [k1, k2] = clean.split('/');
      const c1 = MANA[k1] || MANA.C;
      const c2 = MANA[k2] || MANA.C;
      const cid = `hclip-${++hybridUid}`;
      return `<span class="mana-pip" title="{${clean}}"><svg viewBox="0 0 20 20" width="100%" height="100%" aria-hidden="true">
        <defs><clipPath id="${cid}"><polygon points="0,0 20,0 0,20"/></clipPath></defs>
        <circle cx="10" cy="10" r="9.2" fill="${c2.bg}" stroke="${c2.ring}" stroke-width="1.2"/>
        <circle cx="10" cy="10" r="9.2" fill="${c1.bg}" clip-path="url(#${cid})"/>
        <text x="6.6" y="9.3" text-anchor="middle" font-family="ui-monospace, monospace" font-size="6.8" font-weight="800" fill="${c1.fg}">${k1}</text>
        <text x="13.5" y="15.2" text-anchor="middle" font-family="ui-monospace, monospace" font-size="6.8" font-weight="800" fill="${c2.fg}">${k2}</text>
      </svg></span>`;
    }
    if (MANA[clean]) {
      const c = MANA[clean];
      let glyph = '';
      if (clean === 'W') {
        glyph = `<circle cx="10" cy="10" r="3.4" fill="${c.fg}"/><g stroke="${c.fg}" stroke-width="1.35" stroke-linecap="round"><line x1="10" y1="3" x2="10" y2="5"/><line x1="10" y1="15" x2="10" y2="17"/><line x1="3" y1="10" x2="5" y2="10"/><line x1="15" y1="10" x2="17" y2="10"/><line x1="5" y1="5" x2="6.4" y2="6.4"/><line x1="13.6" y1="13.6" x2="15" y2="15"/><line x1="15" y1="5" x2="13.6" y2="6.4"/><line x1="6.4" y1="13.6" x2="5" y2="15"/></g>`;
      } else if (clean === 'U') {
        glyph = `<path d="M10 3.4 C10 3.4 14.5 9.1 14.5 12.1 A4.5 4.5 0 1 1 5.5 12.1 C5.5 9.1 10 3.4 10 3.4 Z" fill="${c.fg}"/>`;
      } else if (clean === 'B') {
        glyph = `<circle cx="10" cy="9" r="4.3" fill="${c.fg}"/><rect x="7.5" y="12.2" width="5" height="3.2" rx="1" fill="${c.fg}"/><circle cx="8.3" cy="8.8" r="1.15" fill="${c.bg}"/><circle cx="11.7" cy="8.8" r="1.15" fill="${c.bg}"/>`;
      } else if (clean === 'R') {
        glyph = `<path d="M10.5 3.5 C12.8 6.4 14.3 8.5 14.3 11.4 A4.3 4.3 0 1 1 5.7 11.4 C5.7 9.5 6.8 7.8 8 6.6 C8 8.3 8.9 9 9.5 9 C9 7.2 9.4 5 10.5 3.5 Z" fill="${c.fg}"/>`;
      } else if (clean === 'G') {
        glyph = `<polygon points="10,3.6 14.8,11.6 12.4,11.6 13.8,14.4 6.2,14.4 7.6,11.6 5.2,11.6" fill="${c.fg}"/><rect x="9.1" y="14.2" width="1.8" height="2.4" fill="${c.fg}"/>`;
      } else {
        glyph = `<polygon points="10,4 15.2,10 10,16 4.8,10" fill="none" stroke="${c.fg}" stroke-width="1.8"/>`;
      }
      return `<span class="mana-pip" title="{${clean}}"><svg viewBox="0 0 20 20" width="100%" height="100%" aria-hidden="true"><circle cx="10" cy="10" r="9.2" fill="${c.bg}" stroke="${c.ring}" stroke-width="1.2"/>${glyph}</svg></span>`;
    }
    return `<span class="mana-pip" title="{${clean}}"><svg viewBox="0 0 20 20" width="100%" height="100%" aria-hidden="true"><circle cx="10" cy="10" r="9.2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/><text x="10" y="13.8" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="800" fill="#0f172a">${clean}</text></svg></span>`;
  }

  function renderManaCost(cost) {
    if (!cost) return '';
    if (cost.includes('//')) {
      return `<span class="mana-row">${cost.split('//').map(part => {
        const toks = part.match(/\{[^}]+\}/g) || [];
        return toks.map(renderManaPip).join('');
      }).join('<span style="color:var(--text-3);font-size:11px;margin:0 2px;">//</span>')}</span>`;
    }
    const tokens = cost.match(/\{[^}]+\}/g) || [];
    return `<span class="mana-row">${tokens.map(renderManaPip).join('')}</span>`;
  }

  function formatOracleHTML(oracleText) {
    if (!oracleText) return '<p style="color:var(--text-3);font-style:italic;">No rules text.</p>';
    const lines = String(oracleText).split(/\r?\n/).filter(l => l.trim().length > 0);
    return lines.map(line => {
      const trimmed = line.trim();
      if (/^\/\/\s*(Back|Split|Adventure|Flip):/i.test(trimmed)) {
        return `<div class="pop-face-head">${esc(trimmed.replace(/^\/\/\s*/, ''))}</div>`;
      }
      const rendered = esc(trimmed).replace(/\{[^}]+\}/g, tok => renderManaPip(tok));
      return `<p>${rendered}</p>`;
    }).join('');
  }

  function countPips(cost) {
    const out = { W: 0, U: 0, B: 0, R: 0, G: 0 };
    if (!cost) return out;
    const tokens = cost.match(/\{[^}]+\}/g) || [];
    tokens.forEach(tok => {
      const s = tok.replace(/[{}]/g, '').toUpperCase();
      if (s.includes('/')) {
        const parts = s.split('/');
        parts.forEach(p => { if (out[p] !== undefined) out[p] += 1 / parts.length; });
      } else if (out[s] !== undefined) {
        out[s] += 1;
      }
    });
    return out;
  }

  // ==================== EXACT HYPERGEOMETRIC MATH (ZERO-SAFE) ====================
  function logChoose(n, k) {
    if (k < 0 || k > n) return -Infinity;
    if (k === 0 || k === n) return 0;
    k = Math.min(k, n - k);
    let r = 0;
    for (let i = 1; i <= k; i++) r += Math.log(n - k + i) - Math.log(i);
    return r;
  }

  function hypergeomPMF(N, K, n, k) {
    if (N <= 0 || n <= 0 || K < 0 || n > N) return 0;
    if (k < Math.max(0, n - (N - K)) || k > Math.min(n, K)) return 0;
    return Math.exp(logChoose(K, k) + logChoose(N - K, n - k) - logChoose(N, n));
  }

  function hypergeomAtLeast(N, K, n, minK) {
    if (N <= 0 || K <= 0 || n <= 0) return 0;
    const effN = Math.min(N, n);
    if (minK <= 0) return 1;
    if (minK > effN || minK > K) return 0;
    let s = 0;
    for (let k = minK; k <= Math.min(effN, K); k++) s += hypergeomPMF(N, K, effN, k);
    return Math.min(1, Math.max(0, s));
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function canPayColored(drawnLands, needed) {
    const used = new Array(drawnLands.length).fill(false);
    function dfs(idx) {
      if (idx === needed.length) return true;
      const req = needed[idx];
      for (let i = 0; i < drawnLands.length; i++) {
        if (!used[i]) {
          const ok = Array.isArray(req) ? req.some(c => drawnLands[i].includes(c)) : drawnLands[i].includes(req);
          if (ok) {
            used[i] = true;
            if (dfs(idx + 1)) return true;
            used[i] = false;
          }
        }
      }
      return false;
    }
    return dfs(0);
  }

  function simulateCommanderCast(deck, cmdr) {
    if (!cmdr) return 0;
    const pool = [];
    for (const c of deck.mainboard) {
      if (c.isCommander) continue;
      for (let i = 0; i < (c.qty || 1); i++) {
        pool.push(c.type === 'Land' ? (c.produces || ['C']) : null);
      }
    }
    const N = pool.length;
    const neededLands = Math.max(1, cmdr.cmc || 3);
    if (N < neededLands) return 0;
    const neededPips = [];
    const tokens = (cmdr.cost || '').match(/\{[^}]+\}/g) || [];
    tokens.forEach(tok => {
      const s = tok.replace(/[{}]/g, '').toUpperCase();
      if (s.includes('/')) {
        const opts = s.split('/').filter(p => WUBRG_ORDER.includes(p));
        if (opts.length) neededPips.push(opts);
      } else if (WUBRG_ORDER.includes(s)) {
        neededPips.push(s);
      }
    });

    const nSeen = Math.min(N, 7 + neededLands); // Commander multiplayer Turn-1 draw
    const trials = 1400;
    const rng = mulberry32(101 + N * 37 + neededLands * 13 + pool.filter(Boolean).length * 17);
    const idxs = Array.from({ length: N }, (_, i) => i);
    let hits = 0;
    for (let t = 0; t < trials; t++) {
      const lands = [];
      for (let i = 0; i < nSeen; i++) {
        const j = i + Math.floor(rng() * (N - i));
        const tmp = idxs[i]; idxs[i] = idxs[j]; idxs[j] = tmp;
        if (pool[idxs[i]]) lands.push(pool[idxs[i]]);
      }
      if (lands.length >= neededLands && canPayColored(lands, neededPips)) hits++;
    }
    return hits / trials;
  }

  function computeStats(deck) {
    let total = 0;
    let lands = 0;
    let nonlands = 0;
    let sumMV = 0;
    const pips = { W: 0, U: 0, B: 0, R: 0, G: 0 };
    const landSrc = { W: 0, U: 0, B: 0, R: 0, G: 0 };
    const curve = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
    const roleCounts = { Ramp: 0, Removal: 0, Draw: 0, Core: 0, Spells: 0 };

    const cmdr = deck.mainboard.find(c => c.isCommander) || null;
    const cmdrColors = deck.format === 'commander' && deck.colors && deck.colors.length
      ? deck.colors
      : [];

    for (const c of deck.mainboard) {
      const q = c.qty || 1;
      total += q;
      if (c.type === 'Land') {
        lands += q;
        const prods = c.name === 'Command Tower' && cmdrColors.length ? cmdrColors : (c.produces || []);
        prods.forEach(col => { if (landSrc[col] !== undefined) landSrc[col] += q; });
      } else {
        nonlands += q;
        sumMV += (c.cmc || 0) * q;
        const p = countPips(c.cost);
        WUBRG_ORDER.forEach(col => { pips[col] += p[col] * q; });
        const mvKey = c.cmc <= 1 ? 1 : c.cmc >= 6 ? 6 : c.cmc;
        curve[mvKey].push(c);

        if (!c.isCommander) {
          const tags = c.tags || [];
          if (tags.includes('Ramp')) roleCounts.Ramp += q;
          if (tags.includes('Removal')) roleCounts.Removal += q;
          if (tags.includes('Draw')) roleCounts.Draw += q;
          if (c.type === 'Creature') roleCounts.Core += q;
          if (c.type === 'Instant' || c.type === 'Sorcery') roleCounts.Spells += q;
        }
      }
    }

    const lib = deck.format === 'commander' ? Math.max(0, total - (cmdr ? 1 : 0)) : total;
    const avgMV = nonlands > 0 ? sumMV / nonlands : 0;
    const open24 = lib >= 7
      ? hypergeomPMF(lib, lands, 7, 2) + hypergeomPMF(lib, lands, 7, 3) + hypergeomPMF(lib, lands, 7, 4)
      : 0;
    const t3Seen = deck.format === 'commander' ? 10 : 9;
    const t3Lands = lib >= 3 ? hypergeomAtLeast(lib, lands, t3Seen, 3) : 0;
    const t2Lands = lib >= 2 ? hypergeomAtLeast(lib, lands, 8, 2) : 0;
    const cmdrOdds = cmdr ? simulateCommanderCast(deck, cmdr) : 0;

    // Active colors to show in Color Balance
    const activeColors = cmdrColors.length
      ? WUBRG_ORDER.filter(c => cmdrColors.includes(c))
      : WUBRG_ORDER.filter(c => pips[c] > 0 || landSrc[c] > 0);

    return { total, lib, lands, nonlands, avgMV, pips, landSrc, curve, roleCounts, open24, t3Lands, t2Lands, cmdrOdds, cmdr, activeColors };
  }

  // ==================== START FROM SCRATCH FLOW ====================
  function openStartScreen() {
    state.activeDeckId = null;
    state.activeView = 'start';
    state.cutMode = false;
    persistState();
    renderAll();
    if (!state.startCmdrLiveLoaded && !state.startCmdrLoading) {
      fetchCommandersLive();
    }
  }

  function selectDeck(deckId) {
    if (deckId === '__new__') {
      openStartScreen();
      return;
    }
    const found = state.decks.find(d => d.id === deckId);
    if (!found) return;
    state.activeDeckId = found.id;
    state.activeView = 'deck';
    state.filter = 'all';
    state.search = '';
    state.cutMode = false;
    state.undoStack = [];
    state.selectedCardId = found.mainboard[0]?.id || null;
    document.getElementById('deck-search').value = '';
    document.querySelectorAll('#filter-pills .pill').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
    persistState();
    renderAll();
    dealHand(0);
  }

  function renderStartScreen() {
    const isCmdr = state.startFormat === 'commander';
    document.getElementById('start-commander-section').hidden = !isCmdr;
    document.getElementById('start-60-section').hidden = isCmdr;
    document.getElementById('start-selected-preview').hidden = !isCmdr;

    document.querySelectorAll('#start-format-switch .fmt-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.fmt === state.startFormat);
    });

    document.querySelectorAll('#start-cmdr-colors .color-pip-btn').forEach(btn => {
      btn.classList.toggle('active', state.startCmdrColors.has(btn.dataset.cmdrColor));
    });
    document.querySelectorAll('#start-playstyle-chips .playstyle-chip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.playstyle === state.startCmdrPlaystyle);
    });
    const psMeta = PLAYSTYLE_PRESETS[state.startCmdrPlaystyle] || PLAYSTYLE_PRESETS.popular;
    const tipEl = document.getElementById('start-playstyle-tip');
    if (tipEl) tipEl.textContent = psMeta.tip;
    document.getElementById('start-cmdr-sort').value = state.startCmdrSort;

    // Sync mobile collapsible Filters drawer & active count badge
    const activeFilterCount = state.startCmdrColors.size + (state.startCmdrSort !== 'edhrec' ? 1 : 0);
    const filterDrawer = document.getElementById('start-filters-drawer');
    const filterBtn = document.getElementById('btn-start-filters');
    const filterBadge = document.getElementById('start-filters-badge');
    const filterClear = document.getElementById('btn-start-filters-clear');
    if (filterDrawer) filterDrawer.classList.toggle('open', state.startFiltersOpen);
    if (filterBtn) {
      filterBtn.setAttribute('aria-expanded', String(state.startFiltersOpen));
      filterBtn.classList.toggle('has-active', activeFilterCount > 0);
    }
    if (filterBadge) {
      filterBadge.hidden = activeFilterCount === 0;
      if (activeFilterCount > 0) filterBadge.textContent = String(activeFilterCount);
    }
    if (filterClear) filterClear.hidden = activeFilterCount === 0;

    if (isCmdr && state.startCmdr) {
      document.getElementById('start-selected-cmdr').textContent = `Selected: ${state.startCmdr.name}`;
      document.getElementById('start-selected-name-cta').textContent = state.startCmdr.name;
      const thumb = document.getElementById('start-selected-thumb');
      thumb.src = getCardImgUrl(state.startCmdr, 'art');
      thumb.alt = state.startCmdr.name;
    }

    // Sync mobile sticky bottom CTA bar (#start-sticky-bar)
    const stickyPreview = document.getElementById('start-sticky-preview');
    const stickyThumb = document.getElementById('start-sticky-thumb');
    const stickyLabel = document.getElementById('start-sticky-label');
    const stickyName = document.getElementById('start-sticky-name');
    const stickyBtn = document.getElementById('btn-start-building-sticky');
    if (stickyThumb && stickyLabel && stickyName && stickyBtn) {
      if (isCmdr && state.startCmdr) {
        if (stickyPreview) stickyPreview.disabled = false;
        stickyThumb.hidden = false;
        stickyThumb.src = getCardImgUrl(state.startCmdr, 'art');
        stickyThumb.alt = state.startCmdr.name;
        stickyLabel.textContent = 'Commander';
        stickyName.textContent = state.startCmdr.name;
        stickyBtn.textContent = 'Start Building →';
      } else {
        // Rule 6: Disable preview button when no card is previewable (60-Card mode)
        if (stickyPreview) stickyPreview.disabled = true;
        stickyThumb.hidden = true;
        stickyLabel.textContent = '60-Card Format';
        stickyName.textContent = (document.getElementById('start-deck-name')?.value || '').trim() || 'New 60-Card Deck';
        stickyBtn.textContent = 'Start 60-Card Deck →';
      }
    }

    const grid = document.getElementById('start-cmdr-grid');
    const startIdx = state.startCmdrPage * CMDR_PAGE_SIZE;
    const endIdx = startIdx + CMDR_PAGE_SIZE;
    const list = state.startCmdrResults.slice(startIdx, endIdx);
    const total = Math.max(state.startCmdrTotal, state.startCmdrResults.length);

    const canPrev = state.startCmdrPage > 0 && !state.startCmdrLoadingPage;
    const canNext = !state.startCmdrLoadingPage && (endIdx < state.startCmdrResults.length || Boolean(state.startCmdrNextPage));

    document.getElementById('btn-cmdr-prev').disabled = !canPrev;
    document.getElementById('btn-cmdr-prev-text').disabled = !canPrev;
    document.getElementById('btn-cmdr-next').disabled = !canNext;
    document.getElementById('btn-cmdr-next-text').disabled = !canNext;

    const pageInfo = document.getElementById('start-cmdr-page-info');
    if (state.startCmdrLoadingPage) {
      pageInfo.textContent = `Loading Page ${state.startCmdrPage + 2} from Scryfall...`;
    } else if (state.startCmdrLoading && !state.startCmdrLiveLoaded) {
      pageInfo.textContent = 'Showing Starter Commanders · Loading all legal Commanders from Scryfall...';
    } else if (!list.length) {
      pageInfo.textContent = '0 matching Commanders';
    } else {
      const fromNum = startIdx + 1;
      const toNum = startIdx + list.length;
      const suffix = state.startCmdrLiveLoaded ? 'legal Commanders' : 'starter Commanders (offline)';
      pageInfo.textContent = `Page ${state.startCmdrPage + 1} · Showing ${fromNum.toLocaleString()}–${toNum.toLocaleString()} of ${total.toLocaleString()} ${suffix}`;
    }

    if (!list.length) {
      grid.innerHTML = '<div class="empty-msg" style="grid-column:1/-1;">No matching Commanders found. Try clearing a color filter or broadening your search.</div>';
      return;
    }

    grid.innerHTML = list.map(c => {
      const sel = state.startCmdr && state.startCmdr.name === c.name;
      return `
        <button type="button" class="start-cmdr-card ${sel ? 'selected' : ''}" data-pick-cmdr="${esc(c.name)}" title="${esc(c.name)}">
          ${cardImageHTML(c, 'card-img', true)}
          <span class="cmdr-info-btn" role="button" tabindex="0" data-cmdr-info="${esc(c.name)}" title="See what ${esc(c.name)} does" aria-label="Inspect ${esc(c.name)}">i</span>
          ${sel ? '<span class="start-cmdr-check" aria-label="Selected">✓</span>' : ''}
        </button>
      `;
    }).join('');
    attachImageFallbacks(grid);
    renderDecksShelf();
  }

  function deckTileHTML(d, isStarter) {
    const count = d.mainboard.reduce((s, c) => s + (c.qty || 1), 0);
    const lead = d.mainboard.find(c => c.isCommander) || d.mainboard[0];
    const artUrl = lead ? getCardImgUrl(lead, 'art') : '';
    const fmtLabel = isStarter
      ? (d.isPrecon ? '100-Card Precon' : (d.setLabel || (d.format === 'commander' ? 'Quick Starter' : '60-Card')))
      : (d.format === 'commander' ? 'Commander' : '60-Card');
    const pillCls = isStarter && d.isPrecon ? 'deck-tile-pill precon' : 'deck-tile-pill';
    const pips = (d.colors || []).map(c => renderManaPip(c)).join('');
    const subLeft = isStarter ? (d.archetype || fmtLabel) : formatRelativeTime(d.updatedAt);

    return `
      <div class="deck-tile">
        <div class="deck-tile-art">
          ${artUrl ? `<img src="${artUrl}" alt="${esc(d.name)}" loading="lazy" />` : ''}
          <div class="deck-tile-badges">
            <span class="${pillCls}">${esc(fmtLabel)}</span>
            <span class="deck-tile-pill">${count} / ${d.targetSize}</span>
          </div>
        </div>
        <div class="deck-tile-body">
          <h3 class="deck-tile-title" title="${esc(d.name)}">${esc(d.name)}</h3>
          <div class="deck-tile-sub">
            <span>${esc(subLeft)}</span>
            <span class="mana-row">${pips}</span>
          </div>
          <div class="deck-tile-actions">
            <button type="button" class="btn btn-primary" data-open-deck="${esc(d.id)}">Open</button>
            <button type="button" class="btn btn-ghost" data-dup-deck="${esc(d.id)}">${isStarter ? 'Save Copy' : 'Duplicate'}</button>
            ${!isStarter ? `<button type="button" class="btn btn-ghost btn-icon-del" data-del-deck="${esc(d.id)}" title="Delete deck" aria-label="Delete ${esc(d.name)}">✕</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderDecksShelf() {
    const savedDecks = state.decks.filter(d => !d.isSample);
    const allStarters = state.decks.filter(d => d.isSample);
    const filteredStarters = allStarters.filter(d => {
      if (state.starterFilter === 'precons') return Boolean(d.isPrecon);
      if (state.starterFilter === 'starters') return !d.isPrecon;
      return true;
    });

    document.getElementById('my-decks-count').textContent = String(savedDecks.length);
    const stCountEl = document.getElementById('starter-decks-count');
    if (stCountEl) stCountEl.textContent = String(filteredStarters.length);
    document.querySelectorAll('#starter-filter-pills [data-starter-filter]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.starterFilter === state.starterFilter);
    });

    const myGrid = document.getElementById('my-decks-grid');
    if (!savedDecks.length) {
      myGrid.innerHTML = '<div class="surface empty-msg" style="grid-column:1/-1;padding:18px;">No saved decks yet — pick a Commander above and click <strong>Start Building →</strong>, or click <strong>Save Copy</strong> on any Precon or Starter Deck below.</div>';
    } else {
      myGrid.innerHTML = savedDecks.map(d => deckTileHTML(d, false)).join('');
    }

    document.getElementById('starter-decks-grid').innerHTML = filteredStarters.map(d => deckTileHTML(d, true)).join('');
  }

  function buildCommanderScryfallQuery() {
    const parts = ['is:commander', 'f:commander'];
    const ps = PLAYSTYLE_PRESETS[state.startCmdrPlaystyle];
    if (ps && ps.query) parts.push(ps.query);
    if (state.startCmdrColors.has('C')) {
      parts.push('id=c');
    } else if (state.startCmdrColors.size > 0) {
      const cols = WUBRG_ORDER.filter(c => state.startCmdrColors.has(c)).join('').toLowerCase();
      if (cols) parts.push(`id>=${cols}`);
    }
    const q = (document.getElementById('start-cmdr-search')?.value || '').trim();
    if (q) parts.push(q);
    return parts.join(' ');
  }

  function getCommanderSortParams() {
    if (state.startCmdrSort === 'name') return 'order=name&dir=asc';
    if (state.startCmdrSort === 'cmc') return 'order=cmc&dir=asc';
    return 'order=edhrec';
  }

  async function fetchCommandersLive() {
    const statusEl = document.getElementById('start-cmdr-status');
    const reqId = ++state.startCmdrReqId;
    state.startCmdrLoading = true;
    state.startCmdrPage = 0;
    state.startCmdrNextPage = null;
    if (statusEl) statusEl.textContent = 'Loading...';
    renderStartScreen();

    const scryQ = buildCommanderScryfallQuery();
    const sortParams = getCommanderSortParams();

    try {
      const url = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(scryQ)}&${sortParams}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (reqId !== state.startCmdrReqId) return;
      if (res.status === 404) {
        state.startCmdrResults = [];
        state.startCmdrTotal = 0;
        state.startCmdrNextPage = null;
        state.startCmdrLiveLoaded = true;
        state.startCmdrLoading = false;
        if (statusEl) statusEl.textContent = '0 found';
        renderStartScreen();
        return;
      }
      if (!res.ok) throw new Error('Scryfall error');
      const json = await res.json();
      if (reqId !== state.startCmdrReqId) return;
      state.startCmdrResults = (json.data || []).map(sc => ({ ...scryfallToCard(sc), isCommander: true }));
      state.startCmdrTotal = Number(json.total_cards || state.startCmdrResults.length);
      state.startCmdrNextPage = json.has_more ? json.next_page : null;
      state.startCmdrLiveLoaded = true;
      state.startCmdrLoading = false;
      // UX #2: Sync default selected Commander to #1 visible Commander unless user already picked one
      if (!state.startCmdrUserPicked && state.startCmdrResults.length > 0) {
        state.startCmdr = clone(state.startCmdrResults[0]);
        if (!state.startNameTouched && state.startFormat === 'commander') {
          const nameInput = document.getElementById('start-deck-name');
          if (nameInput) nameInput.value = state.startCmdr.name;
        }
      }
      if (statusEl) statusEl.textContent = `${state.startCmdrTotal.toLocaleString()}`;
      renderStartScreen();
    } catch (_) {
      if (reqId !== state.startCmdrReqId) return;
      const q = (document.getElementById('start-cmdr-search')?.value || '').trim().toLowerCase();
      state.startCmdrResults = STARTER_COMMANDERS.filter(c => {
        if (q && !c.name.toLowerCase().includes(q)) return false;
        if (state.startCmdrColors.has('C')) return (c.colors || []).length === 0;
        if (state.startCmdrColors.size > 0) {
          for (const col of state.startCmdrColors) {
            if (!(c.colors || []).includes(col)) return false;
          }
        }
        return true;
      });
      state.startCmdrTotal = state.startCmdrResults.length;
      state.startCmdrNextPage = null;
      state.startCmdrLiveLoaded = false;
      state.startCmdrLoading = false;
      if (statusEl) statusEl.textContent = 'Offline';
      renderStartScreen();
    }
  }

  async function pageCommanders(delta) {
    if (state.startCmdrLoadingPage) return;
    const nextPage = state.startCmdrPage + delta;
    if (nextPage < 0) return;

    const neededEnd = (nextPage + 1) * CMDR_PAGE_SIZE;
    if (neededEnd <= state.startCmdrResults.length || !state.startCmdrNextPage) {
      if (nextPage * CMDR_PAGE_SIZE < state.startCmdrResults.length) {
        hideHoverPopover();
        state.startCmdrPage = nextPage;
        renderStartScreen();
      }
      return;
    }

    // Seamlessly fetch next 175-card Scryfall page when stepping past buffered slice
    const reqId = state.startCmdrReqId;
    state.startCmdrLoadingPage = true;
    hideHoverPopover();
    renderStartScreen();

    try {
      const res = await fetch(state.startCmdrNextPage, { headers: { Accept: 'application/json' } });
      if (reqId !== state.startCmdrReqId) return;
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (reqId !== state.startCmdrReqId) return;
      const more = (json.data || []).map(sc => ({ ...scryfallToCard(sc), isCommander: true }));
      state.startCmdrResults.push(...more);
      state.startCmdrNextPage = json.has_more ? json.next_page : null;
      state.startCmdrPage = nextPage;
    } catch (_) {
      showToast('Could not load next page of Commanders.');
    } finally {
      state.startCmdrLoadingPage = false;
      renderStartScreen();
    }
  }

  async function parseAndImportPaste(rawText, deck) {
    const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (!lines.length) return;
    const parsed = [];
    for (const line of lines) {
      const m = line.match(/^(\d+)x?\s+(.+)$/i);
      const qty = m ? Math.max(1, parseInt(m[1], 10)) : 1;
      const name = (m ? m[2] : line).replace(/\s*\([^)]*\)\s*\d*$/, '').trim();
      if (name) parsed.push({ qty, name });
    }
    if (!parsed.length) return;

    // Resolve via local catalog first, then Scryfall /cards/collection for the rest
    const unresolved = [];
    const qtyByLower = new Map();
    for (const item of parsed) {
      const key = item.name.toLowerCase();
      qtyByLower.set(key, (qtyByLower.get(key) || 0) + item.qty);
      const local = LOCAL_CATALOG.find(c => c.name.toLowerCase() === key);
      if (local) {
        addCardToDeck(deck, clone(local), item.qty, true);
      } else {
        unresolved.push(item.name);
      }
    }

    if (unresolved.length) {
      try {
        const res = await fetch('https://api.scryfall.com/cards/collection', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ identifiers: unresolved.slice(0, 75).map(name => ({ name })) })
        });
        if (res.ok) {
          const json = await res.json();
          for (const sc of (json.data || [])) {
            const card = scryfallToCard(sc);
            const q = qtyByLower.get(card.name.toLowerCase()) || 1;
            addCardToDeck(deck, card, q, true);
          }
        }
      } catch (_) {}
    }
  }

  async function createNewDeckFromStart() {
    const isCmdr = state.startFormat === 'commander';
    const rawName = document.getElementById('start-deck-name').value.trim();
    const cmdr = isCmdr ? clone(state.startCmdr || STARTER_COMMANDERS[0]) : null;
    const deckName = rawName || (cmdr ? cmdr.name : 'New 60-Card Deck');
    const id = makeUuid();
    const now = toIsoTime();

    const newDeck = normalizeDeckCards({
      id,
      name: deckName,
      format: isCmdr ? 'commander' : 'standard60',
      targetSize: isCmdr ? 100 : 60,
      colors: cmdr ? (cmdr.colors || []) : [],
      isSample: false,
      schemaVersion: DECK_SCHEMA_VERSION,
      ownerId: null,
      syncState: 'local',
      ownedNames: [],
      createdAt: now,
      updatedAt: now,
      mainboard: cmdr ? [{ ...cmdr, isCommander: true, qty: 1 }] : [],
      considering: []
    });

    const pasteText = document.getElementById('start-paste-text').value.trim();
    if (pasteText) {
      showToast('Importing pasted cards...');
      await parseAndImportPaste(pasteText, newDeck);
    }

    ensureDeckSchemaV2(newDeck, pasteText ? 'Imported pasted decklist' : 'Initial decklist');

    state.decks.unshift(newDeck);
    state.activeDeckId = newDeck.id;
    state.activeView = 'deck';
    state.filter = 'all';
    state.search = '';
    state.cutMode = false;
    state.undoStack = [];
    state.selectedCardId = newDeck.mainboard[0]?.id || null;
    document.getElementById('start-paste-text').value = '';
    document.getElementById('start-paste-box').hidden = true;

    persistState();
    renderAll();
    dealHand(0);
    showToast(`Created "${deckName}" — click any checklist chip or + Add Card to build!`);
  }

  function deleteCurrentDeck() {
    const deck = getActiveDeck();
    if (!deck || deck.isSample) return;
    state.decks = state.decks.filter(d => d.id !== deck.id);
    state.activeDeckId = null;
    state.activeView = 'start';
    persistState({ reason: 'delete', deletedDeckId: deck.id });
    renderAll();
    showToast(`Deleted "${deck.name}".`);
  }

  // ==================== DECK MUTATIONS (SINGLETON / 4-COPY / STARTER LANDS) ====================
  function pushUndo() {
    const deck = getActiveDeck();
    if (!deck) return;
    state.undoStack.push({
      mainboard: clone(deck.mainboard),
      considering: clone(deck.considering)
    });
    if (state.undoStack.length > 25) state.undoStack.shift();
  }

  function undo() {
    const deck = getActiveDeck();
    if (!deck || !state.undoStack.length) return;
    const prev = state.undoStack.pop();
    deck.mainboard = prev.mainboard;
    deck.considering = prev.considering;
    persistState();
    renderAll();
    showToast('Undid last change.');
  }

  function addCardToDeck(deck, card, qtyToAdd = 1, silent = false, options = {}) {
    if (!deck || !card || !card.name) return false;
    const norm = normalizeCard(card, deck.format || 'commander', true);
    const key = normCardName(norm.name);
    const existing = deck.mainboard.find(c => normCardName(c.name) === key);
    const maxCopies = norm.isBasic ? 99 : (deck.format === 'commander' ? 1 : 4);
    const requested = Math.max(1, Math.floor(Number(qtyToAdd) || 1));

    const decrementConsideringIfRequested = (addedQty) => {
      if (options.removeFromConsidering === false) return;
      const cIdx = deck.considering.findIndex(c => normCardName(c.name) === key);
      if (cIdx !== -1) {
        const rem = (deck.considering[cIdx].qty || 1) - addedQty;
        if (rem > 0) deck.considering[cIdx].qty = rem;
        else deck.considering.splice(cIdx, 1);
      }
    };

    if (existing) {
      existing.id = canonicalCardId(existing.name);
      existing.isBasic = isBasicCard(existing);
      if (existing.isCommander) {
        if (!silent) showToast(`${norm.name} is already your Commander.`);
        return false;
      }
      const curQty = existing.qty || 1;
      if (curQty >= maxCopies) {
        if (!silent) showToast(deck.format === 'commander' ? `${norm.name} is already in your singleton deck.` : `Already at 4× ${norm.name}.`);
        return false;
      }
      const nextQty = Math.min(maxCopies, curQty + requested);
      const addedQty = nextQty - curQty;
      existing.qty = nextQty;
      decrementConsideringIfRequested(addedQty);
      state.selectedCardId = existing.id;
      return true;
    }

    const addedQty = Math.min(maxCopies, requested);
    const added = { ...norm, qty: addedQty };
    delete added.wasCut;
    delete added.isCommander;
    deck.mainboard.push(added);
    decrementConsideringIfRequested(addedQty);
    state.selectedCardId = added.id;
    return true;
  }

  function addStarterLands() {
    let deck = getActiveDeck();
    if (!deck) return;
    if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
    pushUndo();

    const stats = computeStats(deck);
    const targetLands = deck.format === 'commander' ? 36 : 24;
    const needed = Math.max(0, targetLands - stats.lands);
    if (needed === 0) {
      showToast(`Already at ${stats.lands} lands!`);
      return;
    }

    let colors = deck.format === 'commander' && deck.colors && deck.colors.length
      ? [...deck.colors]
      : stats.activeColors.length ? [...stats.activeColors] : ['U', 'R'];

    let remaining = needed;
    if (deck.format === 'commander' && colors.length >= 2 && !deck.mainboard.some(c => c.name === 'Command Tower')) {
      addCardToDeck(deck, COMMAND_TOWER_CARD, 1, true);
      remaining -= 1;
    }

    const perColor = Math.floor(remaining / colors.length);
    let extra = remaining % colors.length;
    colors.forEach(col => {
      const basic = BASIC_LANDS[col];
      const count = perColor + (extra > 0 ? 1 : 0);
      if (extra > 0) extra -= 1;
      if (basic && count > 0) addCardToDeck(deck, basic, count, true);
    });

    persistState();
    renderAll();
    showToast(`Added ${needed} starter lands (${colors.join('/')})`);
  }

  function addStarterRamp() {
    let deck = getActiveDeck();
    if (!deck || deck.format !== 'commander') return;
    if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
    pushUndo();
    let count = 0;
    if (addCardToDeck(deck, SOL_RING_CARD, 1, true)) count++;
    if (addCardToDeck(deck, ARCANE_SIGNET_CARD, 1, true)) count++;
    persistState();
    renderAll();
    showToast(count ? 'Added Sol Ring & Arcane Signet!' : 'Sol Ring & Arcane Signet are already in your deck.');
  }

  const WASTES_BASIC_CARD = {
    id: 'wastes',
    name: 'Wastes',
    cost: '',
    cmc: 0,
    type: 'Land',
    typeLine: 'Basic Land',
    oracle: '{T}: Add {C}.',
    pt: '',
    usd: 0,
    colors: [],
    isBasic: true,
    produces: ['C'],
    imgPath: 'front/6/0/60682c00-c661-4a9d-8326-f3f014a04e3e.jpg?1791578440',
    tags: []
  };

  async function quickFillStarterCore() {
    if (state.quickFilling) return;
    let deck = getActiveDeck();
    if (!deck) return;
    if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();

    const targetDeckId = deck.id;
    const beforeStats = computeStats(deck);
    if (beforeStats.total >= 15) {
      showToast('Deck already has 15+ cards — use + Add Card to customize further.');
      return;
    }

    const addAndMeasure = (targetDeck, card, qtyReq) => {
      const key = normCardName(card.name);
      const prevEntry = targetDeck.mainboard.find(c => normCardName(c.name) === key);
      const prevQty = prevEntry ? (prevEntry.qty || 1) : 0;
      const ok = addCardToDeck(targetDeck, card, qtyReq, true);
      if (!ok) return 0;
      const nextEntry = targetDeck.mainboard.find(c => normCardName(c.name) === key);
      const nextQty = nextEntry ? (nextEntry.qty || 1) : 0;
      return Math.max(0, nextQty - prevQty);
    };

    state.quickFilling = true;
    const setFillBusy = busy => {
      const btn = document.getElementById('btn-quick-fill-core');
      if (btn) {
        btn.disabled = busy;
        btn.textContent = busy ? 'Filling Starter Core…' : '✨ Quick-Fill Starter Core';
      }
      document.querySelectorAll('[data-action="quick-fill-core"]').forEach(b => {
        b.disabled = busy;
        b.textContent = busy ? 'Filling Starter Core…' : '✨ Quick-Fill Starter Core';
      });
    };
    setFillBusy(true);

    try {
      // Guarantee v1 baseline exists and save a safety snapshot if user made manual edits since v1
      ensureDeckSchemaV2(deck, 'Initial decklist');
      if (countDiffChanges(getUncommittedDiff(deck)) > 0) {
        appendDeckSnapshot(deck, { note: 'Before Quick-Fill Starter Core', auto: true });
      }
      pushUndo();

      let addedLands = 0;
      let addedRamp = 0;
      let addedTheme = 0;
      let scryfallOnline = true;
      const deckFormat = deck.format;

      if (deckFormat === 'commander') {
        const cmdr = deck.mainboard.find(c => c.isCommander);
        const colors = (deck.colors && deck.colors.length)
          ? [...deck.colors]
          : (cmdr && cmdr.colors && cmdr.colors.length)
            ? [...cmdr.colors]
            : [];
        const colorSet = new Set(colors);

        // 1. Balanced Starter Lands (up to 36)
        const targetLands = 36;
        let remaining = Math.max(0, targetLands - beforeStats.lands);
        if (remaining > 0) {
          if (colors.length >= 2 && !deck.mainboard.some(c => normCardName(c.name) === 'command tower')) {
            const d = addAndMeasure(deck, COMMAND_TOWER_CARD, 1);
            addedLands += d;
            remaining -= d;
          }
          if (remaining > 0) {
            if (colors.length === 0) {
              addedLands += addAndMeasure(deck, WASTES_BASIC_CARD, remaining);
            } else {
              const perColor = Math.floor(remaining / colors.length);
              let extra = remaining % colors.length;
              colors.forEach(col => {
                const basic = BASIC_LANDS[col];
                const cnt = perColor + (extra > 0 ? 1 : 0);
                if (extra > 0) extra -= 1;
                if (basic && cnt > 0) addedLands += addAndMeasure(deck, basic, cnt);
              });
            }
          }
        }

        // 2. Starter Ramp (Sol Ring + Arcane Signet — colorless, always color-identity legal)
        addedRamp += addAndMeasure(deck, SOL_RING_CARD, 1);
        addedRamp += addAndMeasure(deck, ARCANE_SIGNET_CARD, 1);

        // 3. ~10 Live Scryfall Theme Staples — Rule 5: Bracket-safe (-is:gamechanger), Rule 4: color_identity validated
        const targetTheme = 10;
        const themeInfo = detectCommanderThemes(cmdr);
        const idClause = colors.length ? `id<=${colors.join('').toLowerCase()}` : 'id=c';
        const queries = [
          `f:commander ${idClause} (${themeInfo.query}) -t:land -is:gamechanger -is:digital game:paper`,
          `f:commander ${idClause} -t:land -is:gamechanger -is:digital game:paper`
        ];
        const gcSet = getBracketSets().gameChangers;

        for (const q of queries) {
          if (addedTheme >= targetTheme) break;
          try {
            const url = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(q)}&order=edhrec&dir=asc&unique=cards`;
            const res = await fetch(url, { headers: { Accept: 'application/json' } });
            // Rule 4: Re-lookup targetDeck after await and abort if deleted
            const liveTarget = state.decks.find(d => d.id === targetDeckId);
            if (!liveTarget) return;
            deck = liveTarget;
            if (res.status === 404) continue;
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json = await res.json();
            const postTarget = state.decks.find(d => d.id === targetDeckId);
            if (!postTarget) return;
            deck = postTarget;
            for (const sc of (json.data || [])) {
              if (addedTheme >= targetTheme) break;
              const card = scryfallToCard(sc);
              if (!card || !card.name || card.type === 'Land') continue;
              if (gcSet.has(normCardName(card.name))) continue;
              if (deck.mainboard.some(c => normCardName(c.name) === normCardName(card.name))) continue;
              // Rule 4: Validate strictly against Scryfall's color_identity
              const cardIdentity = Array.isArray(sc.color_identity) ? sc.color_identity : (card.colors || []);
              if (!cardIdentity.every(col => colorSet.has(col))) continue;
              const delta = addAndMeasure(deck, card, 1);
              if (delta > 0) {
                cacheCardMetadata(card);
                addedTheme += delta;
              }
            }
          } catch (_) {
            scryfallOnline = false;
            break;
          }
        }
      } else {
        // 60-Card Format: 24 balanced starter lands + up to 12 iconic staples
        const colors = beforeStats.activeColors.length ? [...beforeStats.activeColors] : ['U', 'R'];
        const colorSet = new Set(colors);
        const neededLands = Math.max(0, 24 - beforeStats.lands);
        if (neededLands > 0) {
          const perColor = Math.floor(neededLands / colors.length);
          let extra = neededLands % colors.length;
          colors.forEach(col => {
            const basic = BASIC_LANDS[col];
            const cnt = perColor + (extra > 0 ? 1 : 0);
            if (extra > 0) extra -= 1;
            if (basic && cnt > 0) addedLands += addAndMeasure(deck, basic, cnt);
          });
        }

        const targetStaples = 12;
        try {
          const q = `(f:standard or f:pioneer) id<=${colors.join('').toLowerCase()} -t:land -is:digital game:paper`;
          const url = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(q)}&order=edhrec&dir=asc&unique=cards`;
          const res = await fetch(url, { headers: { Accept: 'application/json' } });
          const liveTarget = state.decks.find(d => d.id === targetDeckId);
          if (!liveTarget) return;
          deck = liveTarget;
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const json = await res.json();
          const postTarget = state.decks.find(d => d.id === targetDeckId);
          if (!postTarget) return;
          deck = postTarget;
          for (const sc of (json.data || [])) {
            if (addedTheme >= targetStaples) break;
            const card = scryfallToCard(sc);
            if (!card || !card.name || card.type === 'Land') continue;
            const cardIdentity = Array.isArray(sc.color_identity) ? sc.color_identity : (card.colors || []);
            if (!cardIdentity.every(col => colorSet.has(col))) continue;
            const qtyReq = Math.min(2, targetStaples - addedTheme);
            const delta = addAndMeasure(deck, card, qtyReq);
            if (delta > 0) {
              cacheCardMetadata(card);
              addedTheme += delta;
            }
          }
        } catch (_) {
          scryfallOnline = false;
          // Rule 5: 5-color + colorless complete offline 60-Card fallback pool
          const offlinePool = [
            ...STARTER_IZZET_MAINBOARD,
            ...STARTER_KRENKO_MAINBOARD,
            ...STARTER_LATHRIL_MAINBOARD,
            ...SAMPLE_RAFFINE_MAINBOARD,
            ...Object.values((typeof window !== 'undefined' && window.TOPDECK_STARTER_DB) || {})
          ];
          const seenOffline = new Set();
          for (const c of offlinePool) {
            if (addedTheme >= targetStaples) break;
            if (!c || !c.name || c.type === 'Land' || c.isCommander) continue;
            const k = normCardName(c.name);
            if (seenOffline.has(k)) continue;
            seenOffline.add(k);
            const cardColors = Array.isArray(c.colors) && c.colors.length
              ? c.colors
              : Object.entries(countPips(c.cost)).filter(([, v]) => v > 0).map(([col]) => col);
            if (!cardColors.every(col => colorSet.has(col))) continue;
            const qtyReq = Math.min(2, targetStaples - addedTheme);
            const delta = addAndMeasure(deck, c, qtyReq);
            if (delta > 0) addedTheme += delta;
          }
        }
      }

      const finalTarget = state.decks.find(d => d.id === targetDeckId);
      if (!finalTarget) return;
      normalizeDeckCards(finalTarget);
      // Rule 4: Only touch active-deck UI/hand/toast if user is still viewing targetDeckId
      const stillActive = state.activeDeckId === targetDeckId;
      persistState({ targetDeckId });
      renderAll();
      if (stillActive) {
        dealHand(0);
        const totalAdded = addedLands + addedRamp + addedTheme;
        if (!scryfallOnline && addedTheme === 0) {
          showToast(`Added ${addedLands} lands & ${addedRamp} ramp (offline — search online for theme staples).`);
        } else {
          const parts = [];
          if (addedLands) parts.push(`${addedLands} lands`);
          if (addedRamp) parts.push('ramp');
          if (addedTheme) parts.push(`${addedTheme} ${finalTarget.format === 'commander' ? 'theme staples' : 'staples'}`);
          showToast(`Added ${totalAdded} starter cards (${parts.join(', ')}) — revert anytime in History.`);
        }
      }
    } finally {
      state.quickFilling = false;
      setFillBusy(false);
    }
  }

  function adjustCardQty(cardId, delta) {
    let deck = getActiveDeck();
    if (!deck) return;
    if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
    const idx = deck.mainboard.findIndex(c => c.id === cardId || canonicalCardId(c.name) === cardId);
    if (idx === -1) return;
    const card = deck.mainboard[idx];
    if (card.isCommander) return;

    const maxCopies = isBasicCard(card) ? 99 : (deck.format === 'commander' ? 1 : 4);
    const nextQty = (card.qty || 1) + delta;
    if (nextQty > maxCopies) return;
    pushUndo();
    if (nextQty <= 0) {
      deck.mainboard.splice(idx, 1);
      state.selectedCardId = deck.mainboard[0]?.id || null;
    } else {
      card.qty = nextQty;
    }
    persistState();
    renderAll();
  }

  function cutCard(cardId) {
    let deck = getActiveDeck();
    if (!deck) return;
    if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
    const idx = deck.mainboard.findIndex(c => c.id === cardId || canonicalCardId(c.name) === cardId);
    if (idx === -1) return;
    const card = deck.mainboard[idx];
    if (card.isCommander) {
      showToast('Your Commander stays in the Command Zone.');
      return;
    }

    pushUndo();
    addCardToConsidering(deck, card, 1, true);

    if ((card.qty || 1) > 1) card.qty -= 1;
    else deck.mainboard.splice(idx, 1);

    if (state.selectedCardId === cardId && !deck.mainboard.some(c => c.id === cardId)) {
      state.selectedCardId = deck.mainboard[0]?.id || null;
    }

    persistState();
    renderAll();
    const s = computeStats(deck);
    showToast(s.total === deck.targetSize ? `Cut ${card.name} — ${s.total} / ${deck.targetSize} Legal!` : `Cut ${card.name} (${s.total} / ${deck.targetSize})`);
  }

  function restoreCard(cardId) {
    let deck = getActiveDeck();
    if (!deck) return;
    if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
    const idx = deck.considering.findIndex(c => c.id === cardId || canonicalCardId(c.name) === cardId);
    if (idx === -1) return;
    const card = deck.considering[idx];
    const targetKey = normCardName(card.name);

    pushUndo();
    const ok = addCardToDeck(deck, card, 1, false, { removeFromConsidering: false });
    if (!ok) {
      state.undoStack.pop();
      return;
    }
    // Re-find by normalized card name so restoring 1 card NEVER removes a neighbor in Considering
    const curIdx = deck.considering.findIndex(c => normCardName(c.name) === targetKey);
    if (curIdx !== -1) {
      if ((deck.considering[curIdx].qty || 1) > 1) deck.considering[curIdx].qty -= 1;
      else deck.considering.splice(curIdx, 1);
    }

    persistState();
    renderAll();
    showToast(`Added ${card.name} to deck.`);
  }

  function removeFromConsidering(cardId) {
    let deck = getActiveDeck();
    if (!deck) return;
    if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
    const idx = deck.considering.findIndex(c => c.id === cardId || canonicalCardId(c.name) === cardId);
    if (idx === -1) return;
    const card = deck.considering[idx];
    pushUndo();
    deck.considering.splice(idx, 1);
    persistState();
    renderAll();
    showToast(`Removed ${card.name} from Considering.`);
  }

  function toggleRoleTag(cardId, role) {
    let deck = getActiveDeck();
    if (!deck) return;
    if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
    const card = deck.mainboard.find(c => c.id === cardId || canonicalCardId(c.name) === cardId)
      || deck.considering.find(c => c.id === cardId || canonicalCardId(c.name) === cardId);
    if (!card) return;
    if (!card.tags) card.tags = [];
    const i = card.tags.indexOf(role);
    if (i === -1) card.tags.push(role);
    else card.tags.splice(i, 1);
    persistState();
    renderAll();
  }

  function resetSampleDraft() {
    const deck = getActiveDeck();
    if (!deck || !deck.isSample) return;
    const fresh = makeStarterDecks().find(s => s.id === deck.id);
    deck.mainboard = fresh ? fresh.mainboard : clone(SAMPLE_RAFFINE_MAINBOARD);
    deck.considering = fresh ? fresh.considering : clone(SAMPLE_RAFFINE_CONSIDERING);
    normalizeDeckCards(deck);
    state.undoStack = [];
    state.selectedCardId = deck.mainboard[0]?.id || null;
    persistState();
    renderAll();
    showToast(deck.id === 'sample-raffine' ? 'Restored 104-card Raffine draft.' : `Restored ${deck.name}.`);
  }

  // ==================== OFFICIAL COMMANDER BRACKETS (1–5) ====================
  const OFFICIAL_BRACKETS_DATA = {"brackets":[{"level":1,"code":"B1","name":"Exhibition","tagline":"Ultra-casual theme, flavor, and showcase decks","typicalWinTurn":"Turn 9+","gamePace":"Slow, expressive games prioritizing creative themes and stories over winning fast.","intentNote":"Shares the zero-Game-Changer card pool with Bracket 2; chosen intentionally when a deck is built around flavor, art, or quirky restrictions rather than precon-level synergy.","rules":{"maxGameChangers":0,"massLandDenialAllowed":false,"extraTurnsAllowed":"none","twoCardCombosAllowed":"none","nonlandTutors":"few"}},{"level":2,"code":"B2","name":"Core","tagline":"Modern Commander precon baseline & incremental gameplay","typicalWinTurn":"Turn 8–10+","gamePace":"Unoptimized, cohesive decks where games build steadily and wins are telegraphed.","intentNote":"Default home for modern Wizards Commander preconstructed decks (e.g., Limit Break, Veloci-Ramp-Tor, Explorers of the Deep, Blood Rites).","rules":{"maxGameChangers":0,"massLandDenialAllowed":false,"extraTurnsAllowed":"low_no_chaining","twoCardCombosAllowed":"none","nonlandTutors":"few"}},{"level":3,"code":"B3","name":"Upgraded","tagline":"Tuned casual decks powered up beyond precon level","typicalWinTurn":"Turn 6–8","gamePace":"Thoughtfully upgraded decks with strong synergy, tighter curves, and selective high-impact staples.","intentNote":"Allows 1–3 Game Changers and late-game 2-card combos (not reliably ending games before Turn 7), with no Mass Land Denial and no chaining extra turns.","rules":{"maxGameChangers":3,"massLandDenialAllowed":false,"extraTurnsAllowed":"low_no_chaining","twoCardCombosAllowed":"late_only","nonlandTutors":"unrestricted_transparent"}},{"level":4,"code":"B4","name":"Optimized","tagline":"High-power, no-holds-barred Commander","typicalWinTurn":"Turn 4–6","gamePace":"Lethal, highly efficient decks running fast mana, free interaction, early combos, and unrestricted Game Changers.","intentNote":"Triggered automatically by 4+ Game Changers, any Mass Land Denial, chaining/3+ Extra Turns, or early-game 2-card infinite combos.","rules":{"maxGameChangers":null,"massLandDenialAllowed":true,"extraTurnsAllowed":"unrestricted","twoCardCombosAllowed":"all","nonlandTutors":"unrestricted"}},{"level":5,"code":"B5","name":"cEDH","tagline":"Competitive Commander built for the tournament metagame","typicalWinTurn":"Turn 1–4","gamePace":"Maximum efficiency with zero compromises—every card choice is tuned around the competitive cEDH metagame.","intentNote":"Uses the same unrestricted card pool as Bracket 4, distinguished by explicit cEDH metagame intent (plus strong automated signals like 4+ Game Changers alongside cEDH fast mana and early 2-card wincon combos).","rules":{"maxGameChangers":null,"massLandDenialAllowed":true,"extraTurnsAllowed":"unrestricted","twoCardCombosAllowed":"all","nonlandTutors":"unrestricted"}}],"gameChangers":["Ad Nauseam","Ancient Tomb","Aura Shards","Bolas's Citadel","Braids, Cabal Minion","Chrome Mox","Crop Rotation","Cyclonic Rift","Demonic Consultation","Demonic Tutor","Displacer Kitten","Drannith Magistrate","Enlightened Tutor","Entomb","Farewell","Field of the Dead","Fierce Guardianship","Force of Will","Gaea's Cradle","Gamble","Gemstone Caverns","Gifts Ungiven","Glacial Chasm","Grand Arbiter Augustin IV","Grim Monolith","Griselbrand","Humility","Imperial Seal","Intuition","Jeska's Will","Lion's Eye Diamond","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Opal","Mystical Tutor","Narset, Parter of Veils","Natural Order","Necropotence","Notion Thief","Opposition Agent","Orcish Bowmasters","Rhystic Study","Seedborn Muse","Serra's Sanctum","Smothering Tithe","Survival of the Fittest","Sylvan Primordial","Tainted Pact","Teferi's Protection","Tergrid, God of Fright // Tergrid's Lantern","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Underworld Breach","Vampiric Tutor","Worldly Tutor"],"massLandDenial":["Acid Rain","Apocalypse","Armageddon","Back to Basics","Blood Moon","Boil","Boiling Seas","Boom // Bust","Burning of Xinye","Cataclysm","Catastrophe","Choke","Cleansing","Contamination","Death Cloud","Decree of Annihilation","Destructive Force","Devastation","Dimensional Breach","Epicenter","Fall of the Thran","Flashfires","Global Ruin","Hall of Gemstone","Harbinger of the Seas","Hokori, Dust Drinker","Impending Disaster","Jokulhaups","Keldon Firebombers","Magus of the Moon","Natural Balance","Nether Void","Obliterate","Omen of Fire","Pox","Price of Glory","Ravages of War","Razia's Purification","Rising Waters","Ruination","Soulscour","Stasis","Static Orb","Sunder","Tectonic Break","Thoughts of Ruin","Tsunami","Vorinclex, Voice of Hunger","Wake of Destruction","Wildfire","Winter Moon","Winter Orb","Worldfire","Worldslayer"],"extraTurns":["Alchemist's Gambit","Alrund's Epiphany","Capture of Jingzhou","Chance for Glory","Expropriate","Final Fortune","Gonti's Aether Heart","H.M.S. Bounty, Unlikely Timeship","Ichormoon Gauntlet","Kang the Conqueror","Last Chance","Lighthouse Chronologist","Lost Isle Calling","Magistrate's Scepter","Magosi, the Waterveil","Medomai the Ageless","Mu Yanling","Nexus of Fate","Notorious Throng","Part the Waterveil","Plea for Power","Ral Zarek","Regenerations Restored","Rise of the Eldrazi","Sage of Hours","Savor the Moment","Search the City","Second Chance","Seedtime","Stitch in Time","Teferi, Master of Time","Teferi, Timebender","Temporal Extortion","Temporal Manipulation","Temporal Mastery","Temporal Trespass","The Legend of Kuruk // Avatar Kuruk","Time Sieve","Timestream Navigator","Twice Upon a Time // Unlikely Meeting","Ugin's Nexus","Ultimecia, Time Sorceress // Ultimecia, Omnipotent","Wanderwine Prophets","Warrior's Oath","Wormfang Manta"],"repeatableExtraTurns":["Beacon of Tomorrows","Expropriate","Gonti's Aether Heart","Lighthouse Chronologist","Magosi, the Waterveil","Medomai the Ageless","Nexus of Fate","Sage of Hours","Time Sieve","Time Stretch","Walk the Aeons"],"nonlandTutors":["Academy Rector","Arena Rector","Beseech the Mirror","Beseech the Queen","Birthing Pod","Bring to Light","Buried Alive","Burning-Rune Demon","Chord of Calling","Congregation at Dawn","Cruel Tutor","Dark Petition","Defense of the Heart","Demonic Consultation","Demonic Tutor","Diabolic Intent","Diabolic Tutor","Dimir House Guard","Dizzy Spell","Drift of Phantasms","Eladamri's Call","Eldritch Evolution","Enlightened Tutor","Entomb","Fabricate","Fauna Shaman","Fierce Empath","Fighter Class","Final Parting","Finale of Devastation","Gamble","Gifts Ungiven","Green Sun's Zenith","Grim Tutor","Hoarding Broodlord","Idyllic Tutor","Imperial Recruiter","Imperial Seal","Intuition","Invasion of Ikoria // Zilortha, Apex of Ikoria","Lim-Dûl's Vault","Long-Term Plans","Magda, Brazen Outlaw","Merchant Scroll","Moon-Blessed Cleric","Muddle the Mixture","Mystical Teachings","Mystical Tutor","Natural Order","Neoform","Open the Armory","Oswald Fiddlebender","Personal Tutor","Plea for Guidance","Profane Tutor","Pyre of Heroes","Ranger of Eos","Ranger-Captain of Eos","Razaketh, the Foulblooded","Recruiter of the Guard","Reshape","Rocco, Cabaretti Caterer","Rune-Scarred Demon","Scheming Symmetry","Shared Summons","Shred Memory","Sidisi, Undead Vizier","Solve the Equation","Spellseeker","Steelshaper's Gift","Sterling Grove","Stoneforge Mystic","Summoner's Pact","Survival of the Fittest","Sylvan Tutor","Tainted Pact","Tezzeret the Seeker","Tooth and Nail","Transmute Artifact","Treasure Mage","Tribute Mage","Trinket Mage","Trophy Mage","Unmarked Grave","Vampiric Tutor","Wargate","Waterlogged Teachings","Whir of Invention","Wishclaw Talisman","Worldly Tutor"],"cedhFastMana":["Ancient Tomb","Cabal Ritual","Chrome Mox","Dark Ritual","Elvish Spirit Guide","Gaea's Cradle","Gemstone Caverns","Grim Monolith","Jeska's Will","Lion's Eye Diamond","Lotus Petal","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Opal","Rite of Flame","Serra's Sanctum","Simian Spirit Guide"],"twoCardCombos":[{"cards":["Thassa's Oracle","Demonic Consultation"],"tier":"early","note":"Exile library and win on Thassa's Oracle ETB (3 mana)"},{"cards":["Thassa's Oracle","Tainted Pact"],"tier":"early","note":"Exile library and win on Thassa's Oracle ETB (4 mana)"},{"cards":["Underworld Breach","Lion's Eye Diamond"],"tier":"early","note":"Infinite storm/mana/escape engine (3 mana)"},{"cards":["Isochron Scepter","Dramatic Reversal"],"tier":"early","note":"Infinite untaps & mana with nonland mana rocks"},{"cards":["Heliod, Sun-Crowned","Walking Ballista"],"tier":"early","note":"Infinite lifelink damage loop"},{"cards":["Witherbloom Apprentice","Chain of Smog"],"tier":"early","note":"Infinite Magecraft life drain (4 mana)"},{"cards":["Dualcaster Mage","Twinflame"],"tier":"early","note":"Infinite hasty 2/2 tokens (5 mana)"},{"cards":["Dualcaster Mage","Heat Shimmer"],"tier":"early","note":"Infinite hasty 2/2 tokens (6 mana)"},{"cards":["Worldgorger Dragon","Animate Dead"],"tier":"early","note":"Infinite mana & ETB loop from graveyard"},{"cards":["Splinter Twin","Deceiver Exarch"],"tier":"early","note":"Infinite hasty 1/4 tokens as early as Turn 4"},{"cards":["Splinter Twin","Pestermite"],"tier":"early","note":"Infinite hasty 2/1 flying tokens as early as Turn 4"},{"cards":["Basalt Monolith","Kinnan, Bonder Prodigy"],"tier":"early","note":"Infinite colorless mana on Turn 2–3"},{"cards":["Devoted Druid","Swift Reconfiguration"],"tier":"early","note":"Infinite green mana (3 mana)"},{"cards":["Devoted Druid","Vizier of Remedies"],"tier":"early","note":"Infinite green mana (4 mana)"},{"cards":["Food Chain","Squee, the Immortal"],"tier":"early","note":"Infinite creature mana"},{"cards":["Food Chain","Eternal Scourge"],"tier":"early","note":"Infinite creature mana"},{"cards":["Food Chain","Misthollow Griffin"],"tier":"early","note":"Infinite creature mana"},{"cards":["Malcolm, Keen-Eyed Navigator","Glint-Horn Buccaneer"],"tier":"early","note":"Infinite combat damage & Treasure loop"},{"cards":["Najeela, the Blade-Blossom","Derevi, Empyrial Tactician"],"tier":"early","note":"Infinite combat steps"},{"cards":["Najeela, the Blade-Blossom","Druids' Repository"],"tier":"early","note":"Infinite combat steps"},{"cards":["Auriok Salvagers","Lion's Eye Diamond"],"tier":"early","note":"Bomberman — infinite colored mana"},{"cards":["Painter's Servant","Grindstone"],"tier":"early","note":"Mill an opponent's entire library"},{"cards":["Chatterfang, Squirrel General","Pitiless Plunderer"],"tier":"early","note":"Infinite Treasure/Squirrel death triggers & creature wipe"},{"cards":["Scurry Oak","Rosie Cotton of South Lane"],"tier":"early","note":"Infinite 1/1 Squirrels & +1/+1 counters"},{"cards":["Basking Broodscale","Rosie Cotton of South Lane"],"tier":"early","note":"Infinite colorless mana & +1/+1 counters"},{"cards":["Basking Broodscale","Sadistic Glee"],"tier":"early","note":"Infinite colorless mana & infinitely large creature"},{"cards":["Mindcrank","Duskmantle Guildmage"],"tier":"early","note":"Infinite mill & life loss loop"},{"cards":["Mindcrank","Bloodchief Ascension"],"tier":"early","note":"Infinite mill & life loss loop"},{"cards":["Siona, Captain of the Pyleas","Shielded by Faith"],"tier":"early","note":"Infinite 1/1 Human Soldier tokens"},{"cards":["Abdel Adrian, Gorion's Ward","Animate Dead"],"tier":"late","note":"Infinite 1/1 Soldier tokens & ETB blinks from graveyard"},{"cards":["Abdel Adrian, Gorion's Ward","Necromancy"],"tier":"late","note":"Infinite 1/1 Soldier tokens & ETB blinks from graveyard"},{"cards":["Abdel Adrian, Gorion's Ward","Dance of the Dead"],"tier":"late","note":"Infinite 1/1 Soldier tokens & ETB blinks from graveyard"},{"cards":["Sanguine Bond","Exquisite Blood"],"tier":"late","note":"Infinite life drain loop (10 total mana)"},{"cards":["Vito, Thorn of the Dusk Rose","Exquisite Blood"],"tier":"late","note":"Infinite life drain loop (8 total mana)"},{"cards":["Dina, Soul Steeper","Exquisite Blood"],"tier":"late","note":"Infinite life drain loop"},{"cards":["Marauding Blight-Priest","Exquisite Blood"],"tier":"late","note":"Infinite life drain loop"},{"cards":["Bloodthirsty Conqueror","Vito, Thorn of the Dusk Rose"],"tier":"late","note":"Infinite life drain loop"},{"cards":["Bloodthirsty Conqueror","Sanguine Bond"],"tier":"late","note":"Infinite life drain loop"},{"cards":["Kiki-Jiki, Mirror Breaker","Zealous Conscripts"],"tier":"late","note":"Infinite hasty 3/3 tokens (10 total mana)"},{"cards":["Kiki-Jiki, Mirror Breaker","Felidar Guardian"],"tier":"late","note":"Infinite hasty 1/4 tokens"},{"cards":["Kiki-Jiki, Mirror Breaker","Restoration Angel"],"tier":"late","note":"Infinite hasty 3/4 flying tokens"},{"cards":["Kiki-Jiki, Mirror Breaker","Combat Celebrant"],"tier":"late","note":"Infinite combat steps"},{"cards":["Niv-Mizzet, Parun","Curiosity"],"tier":"late","note":"Draw library & deal damage equal to cards drawn"},{"cards":["Niv-Mizzet, Parun","Ophidian Eye"],"tier":"late","note":"Draw library & deal damage equal to cards drawn"},{"cards":["Niv-Mizzet, the Firemind","Curiosity"],"tier":"late","note":"Draw library & deal damage equal to cards drawn"},{"cards":["Godo, Bandit Warlord","Helm of the Host"],"tier":"late","note":"Infinite combat steps (auto-tutored by Godo)"},{"cards":["Aurelia, the Warleader","Helm of the Host"],"tier":"late","note":"Infinite combat steps"},{"cards":["Tivit, Seller of Secrets","Time Sieve"],"tier":"late","note":"Infinite extra turns from 5 artifact tokens per combat"},{"cards":["Deadeye Navigator","Peregrine Drake"],"tier":"late","note":"Infinite mana & blinks"},{"cards":["Basalt Monolith","Rings of Brighthearth"],"tier":"late","note":"Infinite colorless mana"},{"cards":["Basalt Monolith","Forsaken Monument"],"tier":"late","note":"Infinite colorless mana"},{"cards":["Mikaeus, the Unhallowed","Triskelion"],"tier":"late","note":"Infinite undying damage loop"},{"cards":["Professor Onyx","Chain of Smog"],"tier":"late","note":"Infinite Magecraft life drain (8 total mana)"},{"cards":["Herd Baloth","Ivy Lane Denizen"],"tier":"late","note":"Infinite 4/4 Beast tokens"}]};

  function buildBracketSets() {
    const toSet = arr => {
      const s = new Set();
      (arr || []).forEach(name => {
        const full = normCardName(name);
        if (!full) return;
        s.add(full);
        if (full.includes('//')) s.add(full.split('//')[0].trim());
      });
      return s;
    };
    return {
      gameChangers: toSet(OFFICIAL_BRACKETS_DATA.gameChangers),
      massLandDenial: toSet(OFFICIAL_BRACKETS_DATA.massLandDenial),
      extraTurns: toSet(OFFICIAL_BRACKETS_DATA.extraTurns),
      repeatableExtraTurns: toSet(OFFICIAL_BRACKETS_DATA.repeatableExtraTurns),
      nonlandTutors: toSet(OFFICIAL_BRACKETS_DATA.nonlandTutors),
      cedhFastMana: toSet(OFFICIAL_BRACKETS_DATA.cedhFastMana)
    };
  }

  let _bracketSetsCache = null;
  function getBracketSets() {
    if (!_bracketSetsCache) _bracketSetsCache = buildBracketSets();
    return _bracketSetsCache;
  }

  function evaluateCommanderBracket(deck) {
    const sets = getBracketSets();
    const main = (deck && Array.isArray(deck.mainboard)) ? deck.mainboard : [];
    const nameSet = new Set();
    const gameChangers = [];
    const mld = [];
    const extraTurns = [];
    const repeatableExtraTurns = [];
    const tutors = [];
    const cedhFastMana = [];

    const candidateNames = c => {
      const out = [];
      const add = raw => {
        const n = normCardName(raw);
        if (!n) return;
        out.push(n);
        if (n.includes('//')) out.push(n.split('//')[0].trim());
      };
      add(c.name);
      if (c.fullName) add(c.fullName);
      return out;
    };

    const matchName = (c, set) => candidateNames(c).some(n => set.has(n));

    main.forEach(c => {
      if (!c || !c.name) return;
      candidateNames(c).forEach(n => nameSet.add(n));
      if (matchName(c, sets.gameChangers)) gameChangers.push(c);
      if (matchName(c, sets.massLandDenial)) mld.push(c);
      if (matchName(c, sets.extraTurns)) extraTurns.push(c);
      if (matchName(c, sets.repeatableExtraTurns)) repeatableExtraTurns.push(c);
      if (matchName(c, sets.nonlandTutors)) tutors.push(c);
      if (matchName(c, sets.cedhFastMana)) cedhFastMana.push(c);
    });

    const sortByName = arr => arr.sort((a, b) => a.name.localeCompare(b.name));
    sortByName(gameChangers);
    sortByName(mld);
    sortByName(extraTurns);
    sortByName(repeatableExtraTurns);
    sortByName(tutors);
    sortByName(cedhFastMana);

    const combos = [];
    (OFFICIAL_BRACKETS_DATA.twoCardCombos || []).forEach(combo => {
      if (Array.isArray(combo.cards) && combo.cards.length >= 2 && combo.cards.every(cn => nameSet.has(normCardName(cn)))) {
        combos.push(combo);
      }
    });
    const earlyCombos = combos.filter(c => c.tier === 'early');
    const lateCombos = combos.filter(c => c.tier === 'late');

    // Official Wizards auto-calculation (B2 -> B3 -> B4)
    let autoLevel = 2;
    if (gameChangers.length >= 1 || lateCombos.length >= 1) {
      autoLevel = Math.max(autoLevel, 3);
    }
    if (
      gameChangers.length >= 4 ||
      mld.length >= 1 ||
      extraTurns.length >= 3 ||
      repeatableExtraTurns.length >= 1 ||
      earlyCombos.length >= 1
    ) {
      autoLevel = 4;
    }

    const cedhSignal = autoLevel >= 4 && gameChangers.length >= 4 && cedhFastMana.length >= 2 && (earlyCombos.length >= 1 || tutors.length >= 3);
    const b1Eligible = gameChangers.length === 0 && mld.length === 0 && extraTurns.length === 0 && repeatableExtraTurns.length === 0 && combos.length === 0;
    const intent = (deck && deck.bracketIntent) || 'auto';

    let level = autoLevel;
    let b1Warning = false;
    if (intent === 'b5') {
      level = 5;
    } else if (intent === 'b1') {
      if (b1Eligible) level = 1;
      else {
        level = autoLevel;
        b1Warning = true;
      }
    }

    const metaList = OFFICIAL_BRACKETS_DATA.brackets || [];
    const meta = metaList.find(b => b.level === level) || {
      level,
      code: `B${level}`,
      name: ['', 'Exhibition', 'Core', 'Upgraded', 'Optimized', 'cEDH'][level] || 'Core',
      tagline: '',
      typicalWinTurn: '',
      intentNote: ''
    };

    const previewNames = (arr, limit = 4) => {
      const names = arr.slice(0, limit).map(c => c.name);
      return arr.length > limit ? `${names.join(', ')} +${arr.length - limit} more` : names.join(', ');
    };

    const reasons = [];
    if (gameChangers.length >= 4) reasons.push(`${gameChangers.length} official Game Changers (${previewNames(gameChangers)})`);
    else if (gameChangers.length >= 1) reasons.push(`${gameChangers.length} official Game Changer${gameChangers.length === 1 ? '' : 's'} (${previewNames(gameChangers)})`);
    if (mld.length >= 1) reasons.push(`${mld.length} Mass Land Denial card${mld.length === 1 ? '' : 's'} (${previewNames(mld)})`);
    if (repeatableExtraTurns.length >= 1) reasons.push(`repeatable/chaining Extra Turns (${previewNames(repeatableExtraTurns)})`);
    else if (extraTurns.length >= 3) reasons.push(`${extraTurns.length} Extra Turn spells (${previewNames(extraTurns)})`);
    if (earlyCombos.length >= 1) reasons.push(`${earlyCombos.length} early-game 2-card combo${earlyCombos.length === 1 ? '' : 's'} (${earlyCombos[0].cards.join(' + ')})`);
    else if (lateCombos.length >= 1) reasons.push(`${lateCombos.length} late-game 2-card combo${lateCombos.length === 1 ? '' : 's'} (${lateCombos[0].cards.join(' + ')})`);

    let whyText = '';
    if (level === 5) {
      whyText = `Bracket 5 (cEDH) — explicit cEDH metagame intent selected${reasons.length ? ` with ${reasons.join('; ')}` : ''}.`;
    } else if (level === 1) {
      whyText = 'Bracket 1 (Exhibition) — ultra-casual theme intent selected with 0 Game Changers, 0 Mass Land Denial, 0 Extra Turns, and 0 2-Card Combos.';
    } else if (level === 2) {
      const etNote = extraTurns.length > 0 ? `${extraTurns.length} non-chaining Extra Turn${extraTurns.length === 1 ? '' : 's'}` : '0 Extra Turns';
      whyText = `Bracket 2 (Core) — matches modern Commander precon power: 0 Game Changers, 0 Mass Land Denial, ${etNote}, 0 2-Card Combos.`;
    } else {
      whyText = `Bracket ${level} (${meta.name}) — ${reasons.join('; ')}.`;
    }

    return {
      level,
      autoLevel,
      intent,
      meta,
      cedhSignal,
      b1Eligible,
      b1Warning,
      whyText,
      gameChangers,
      mld,
      extraTurns,
      repeatableExtraTurns,
      tutors,
      cedhFastMana,
      combos,
      earlyCombos,
      lateCombos
    };
  }

  function formatRule0BracketSummary(deck, info) {
    const cmdr = (deck.mainboard || []).find(c => c.isCommander);
    const total = (deck.mainboard || []).reduce((s, c) => s + (c.qty || 1), 0);
    const lines = [
      `Topdeck Rule 0 Summary — ${deck.name} (${total} cards)`,
      cmdr ? `Commander: ${cmdr.name}` : null,
      `Official Bracket: Bracket ${info.level} — ${info.meta.name} (${info.meta.typicalWinTurn || 'Commander'})`,
      `Game Changers (${info.gameChangers.length}): ${info.gameChangers.length ? info.gameChangers.map(c => c.name).join(', ') : 'None'}`,
      `Mass Land Denial (${info.mld.length}): ${info.mld.length ? info.mld.map(c => c.name).join(', ') : 'None'}`,
      `Extra Turns (${info.extraTurns.length}): ${info.extraTurns.length ? info.extraTurns.map(c => c.name).join(', ') : 'None'}${info.repeatableExtraTurns.length ? ` (Repeatable: ${info.repeatableExtraTurns.map(c => c.name).join(', ')})` : ''}`,
      `2-Card Infinite Combos (${info.combos.length}): ${info.combos.length ? info.combos.map(c => `${c.cards.join(' + ')} [${c.tier}]`).join('; ') : 'None'}`,
      `Nonland Tutors (${info.tutors.length}): ${info.tutors.length ? info.tutors.map(c => c.name).join(', ') : 'None'}`
    ].filter(Boolean);
    return lines.join('\n');
  }

  async function copyRule0BracketSummary(deck) {
    if (!deck || deck.format !== 'commander') return;
    const info = evaluateCommanderBracket(deck);
    const text = formatRule0BracketSummary(deck, info);
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (__) {}
      ta.remove();
    }
    showToast(`Copied Bracket ${info.level} (${info.meta.name}) Rule 0 summary!`);
  }

  function renderBracketPanel(deck) {
    const panel = document.getElementById('bracket-panel');
    if (!panel) return;
    if (!deck || deck.format !== 'commander') {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }

    const info = evaluateCommanderBracket(deck);
    const brackets = OFFICIAL_BRACKETS_DATA.brackets || [];
    const chipHtml = (cards, cls = '') => {
      if (!cards.length) return '<span class="bracket-none-label">None in mainboard</span>';
      return cards.map(c => `<button type="button" class="bracket-card-chip ${cls}" data-bracket-card-name="${esc(c.name)}">${esc(c.name)}</button>`).join('');
    };

    const gcCls = info.gameChangers.length === 0 ? 'ok' : info.gameChangers.length <= 3 ? 'b3' : 'b4';
    const mldCls = info.mld.length === 0 ? 'ok' : 'b4';
    const etCls = (info.extraTurns.length === 0 && info.repeatableExtraTurns.length === 0) ? 'ok'
      : (info.extraTurns.length >= 3 || info.repeatableExtraTurns.length >= 1) ? 'b4' : 'b3';
    const comboCls = info.combos.length === 0 ? 'ok' : info.earlyCombos.length >= 1 ? 'b4' : 'b3';

    const combosHtml = !info.combos.length
      ? '<span class="bracket-none-label">None detected in mainboard</span>'
      : info.combos.map(cb => `
          <div class="bracket-combo-pill" title="${esc(cb.note || '')}">
            <span class="bracket-combo-tier ${cb.tier === 'late' ? 'late' : ''}">${cb.tier === 'early' ? 'Early B4+' : 'Late B3+'}</span>
            ${cb.cards.map(cn => `<button type="button" class="bracket-card-chip" data-bracket-card-name="${esc(cn)}">${esc(cn)}</button>`).join('<span style="color:var(--text-3);font-weight:700;">+</span>')}
          </div>
        `).join('');

    const etAll = [...info.extraTurns];
    info.repeatableExtraTurns.forEach(c => {
      if (!etAll.some(x => normCardName(x.name) === normCardName(c.name))) etAll.push(c);
    });

    panel.hidden = false;
    panel.innerHTML = `
      <div class="bracket-head">
        <div class="bracket-head-left">
          <div class="bracket-title-row">
            <h2 class="surface-title">Official Commander Bracket</h2>
            <span class="bracket-pill b${info.level}" style="cursor:default;">B${info.level} · ${esc(info.meta.name)}</span>
            ${info.meta.typicalWinTurn ? `<span class="bracket-pace-pill">Typical pace: ${esc(info.meta.typicalWinTurn)}</span>` : ''}
          </div>
          <p class="surface-sub">${esc(info.meta.tagline || 'Official Wizards of the Coast Commander Brackets (1–5) & live Scryfall Game Changers')}</p>
        </div>

        <div class="bracket-head-right">
          <div class="bracket-intent-switch" role="group" aria-label="Deck intent override">
            <button type="button" class="bracket-intent-btn ${info.intent === 'b1' ? 'active' : ''}" data-bracket-intent="b1">B1 Exhibition</button>
            <button type="button" class="bracket-intent-btn ${info.intent === 'auto' ? 'active' : ''}" data-bracket-intent="auto">Auto (B2–B4)</button>
            <button type="button" class="bracket-intent-btn ${info.intent === 'b5' ? 'active' : ''}" data-bracket-intent="b5">B5 cEDH</button>
          </div>
          <button type="button" class="btn btn-sm btn-ghost" id="btn-copy-bracket">Copy Rule 0 / Bracket</button>
        </div>
      </div>

      <div class="bracket-meter" role="list" aria-label="Commander Brackets 1 to 5">
        ${brackets.map(b => `
          <div class="bracket-step b${b.level} ${b.level === info.level ? 'active' : ''}" role="listitem" aria-current="${b.level === info.level ? 'step' : 'false'}">
            <div class="bracket-step-top">
              <span class="bracket-step-num">B${b.level}</span>
              <span style="font-size:10.5px;color:var(--text-3);">${esc(b.typicalWinTurn || '')}</span>
            </div>
            <div class="bracket-step-name">${esc(b.name)}</div>
            <div class="bracket-step-sub">${esc(b.level === 1 ? 'Ultra-casual theme' : b.level === 2 ? 'Precon baseline' : b.level === 3 ? '1–3 Game Changers' : b.level === 4 ? '4+ GC / MLD / Combos' : 'Competitive metagame')}</div>
          </div>
        `).join('')}
      </div>

      <div class="bracket-why-box">
        <div class="bracket-why-main"><strong>Why Bracket ${info.level}?</strong> ${esc(info.whyText)}</div>
        ${info.b1Warning ? `
          <div class="bracket-advisory warn">
            <strong>Bracket 1 limit exceeded:</strong> This list includes cards above Bracket 1's strict 0 Game Changer / 0 Extra Turn / 0 Combo limit — showing <strong>Bracket ${info.level} (${esc(info.meta.name)})</strong> until trimmed.
          </div>
        ` : ''}
        ${info.cedhSignal && info.level < 5 ? `
          <div class="bracket-advisory cedh">
            <strong>cEDH Signal Detected:</strong> ${info.gameChangers.length} Game Changers + ${info.cedhFastMana.length} cEDH fast-mana staples${info.earlyCombos.length ? ' + early 2-card wincon' : ` + ${info.tutors.length} nonland tutors`}. Switch intent to <strong>B5 cEDH</strong> above if tuned for the competitive metagame.
          </div>
        ` : ''}
        <div class="bracket-intent-foot">Per official Wizards rules, Bracket 1 (Exhibition) and Bracket 5 (cEDH) share card pools with Brackets 2 and 4 and reflect deck-building intent.</div>
      </div>

      ${(() => {
        const metrics = [
          {
            key: 'gc',
            label: 'Game Changers',
            shortZero: '0 Game Changers',
            count: info.gameChangers.length,
            cls: gcCls,
            rule: '0 = B1/B2 · 1–3 = B3 · 4+ = B4+ (59 official cards)',
            body: chipHtml(info.gameChangers, 'gc')
          },
          {
            key: 'mld',
            label: 'Mass Land Denial',
            shortZero: '0 MLD',
            count: info.mld.length,
            cls: mldCls,
            rule: '0 = B1–B3 · 1+ = B4+',
            body: chipHtml(info.mld, 'mld')
          },
          {
            key: 'et',
            label: 'Extra Turns',
            shortZero: '0 Extra Turns',
            count: etAll.length,
            cls: etCls,
            rule: '0 = B1 · 1–2 no chaining = B2/B3 · 3+ or repeatable = B4+',
            body: chipHtml(etAll, info.repeatableExtraTurns.length ? 'gc' : '')
          },
          {
            key: 'combo',
            label: '2-Card Infinite Combos',
            shortZero: '0 Combos',
            count: info.combos.length,
            cls: comboCls,
            rule: '0 = B1/B2 · Late-game = B3 · Early-game = B4+',
            body: combosHtml
          },
          {
            key: 'tutors',
            label: 'Nonland Tutors',
            shortZero: '0 Tutors',
            count: info.tutors.length,
            cls: '',
            rule: 'Tracked transparently for Rule 0 (land ramp excluded)',
            body: chipHtml(info.tutors)
          }
        ];

        const renderRow = m => `
          <div class="bracket-metric-row">
            <div class="bracket-metric-left">
              <div class="bracket-metric-title">${esc(m.label)} <span class="bracket-metric-count ${m.cls}">${m.count}</span></div>
              <div class="bracket-metric-rule">${esc(m.rule)}</div>
            </div>
            <div class="bracket-chips-wrap">${m.body}</div>
          </div>
        `;

        const nonZero = metrics.filter(m => m.count > 0);
        const zeroList = metrics.filter(m => m.count === 0);

        if (state.bracketShowAll || zeroList.length === 0) {
          return `
            <div class="bracket-metrics">
              ${metrics.map(renderRow).join('')}
              ${zeroList.length > 0 ? `
                <div style="display:flex;justify-content:flex-end;">
                  <button type="button" class="bracket-zero-toggle" data-bracket-toggle-zeros="1">Hide empty criteria ▴</button>
                </div>
              ` : ''}
            </div>
          `;
        }

        return `
          <div class="bracket-metrics">
            ${nonZero.map(renderRow).join('')}
            <div class="bracket-zero-summary">
              <div class="bracket-zero-items">
                <span>✓ ${zeroList.map(m => m.shortZero).join(' · ')}</span>
              </div>
              <button type="button" class="bracket-zero-toggle" data-bracket-toggle-zeros="1">Show all 5 ▾</button>
            </div>
          </div>
        `;
      })()}
    `;
  }

  // ==================== HEADER RENDER ====================
  function renderHeader(deck, stats) {
    const isStart = state.activeView === 'start' || !deck;
    document.body.classList.toggle('mode-start', isStart);

    // Populate Deck Switcher
    const sel = document.getElementById('deck-switcher');
    const savedList = state.decks.filter(d => !d.isSample);
    const starterList = state.decks.filter(d => d.isSample);
    const optHtml = d => {
      const cnt = d.mainboard.reduce((s, c) => s + (c.qty || 1), 0);
      const tag = d.format === 'commander' ? 'EDH' : '60';
      return `<option value="${esc(d.id)}"${!isStart && d.id === deck.id ? ' selected' : ''}>${esc(d.name)} (${cnt}/${d.targetSize} · ${tag})</option>`;
    };
    const parts = [`<option value="__new__"${isStart ? ' selected' : ''}>✦ Start a New Deck</option>`];
    if (savedList.length) parts.push(`<optgroup label="My Saved Decks">${savedList.map(optHtml).join('')}</optgroup>`);
    if (starterList.length) parts.push(`<optgroup label="Starter Decks">${starterList.map(optHtml).join('')}</optgroup>`);
    sel.innerHTML = parts.join('');

    const thumb = document.getElementById('header-cmdr-thumb');
    const fmtLabel = document.getElementById('header-format-label');
    const pipsDot = document.getElementById('header-pips-dot');
    const pipsEl = document.getElementById('header-pips');
    const tabsEl = document.getElementById('workspace-tabs');
    const countPill = document.getElementById('deck-count-pill');
    const bracketPill = document.getElementById('deck-bracket-pill');
    const cutBtn = document.getElementById('toggle-cut-mode');
    const mobileNav = document.getElementById('mobile-bottom-nav');
    const mobileCutBtn = document.getElementById('btn-mobile-cut-mode');

    if (isStart) {
      thumb.hidden = true;
      fmtLabel.textContent = 'Choose format & commander';
      pipsDot.hidden = true;
      pipsEl.innerHTML = '';
      tabsEl.hidden = true;
      countPill.hidden = true;
      if (bracketPill) bracketPill.hidden = true;
      cutBtn.hidden = true;
      if (mobileNav) mobileNav.hidden = true;
      return;
    }

    tabsEl.hidden = false;
    countPill.hidden = false;
    cutBtn.hidden = false;
    if (mobileNav) mobileNav.hidden = false;

    if (bracketPill) {
      if (deck.format === 'commander') {
        const bInfo = evaluateCommanderBracket(deck);
        bracketPill.hidden = false;
        bracketPill.className = `bracket-pill b${bInfo.level}`;
        bracketPill.innerHTML = `<span class="bp-code">B${bInfo.level}</span><span class="bp-sep"> · </span><span class="bp-name">${esc(bInfo.meta.name)}</span>`;
        bracketPill.title = `${bInfo.whyText} Click to inspect Official Commander Bracket breakdown.`;
      } else {
        bracketPill.hidden = true;
      }
    }

    const leadCard = stats.cmdr || deck.mainboard[0];
    if (leadCard) {
      thumb.hidden = false;
      thumb.src = getCardImgUrl(leadCard, 'art');
    } else {
      thumb.hidden = true;
    }

    fmtLabel.textContent = deck.format === 'commander' ? 'Commander' : '60-Card';
    if (stats.activeColors.length) {
      pipsDot.hidden = false;
      pipsEl.innerHTML = stats.activeColors.map(c => renderManaPip(c)).join('');
    } else {
      pipsDot.hidden = true;
      pipsEl.innerHTML = '';
    }

    countPill.textContent = `${stats.total} / ${deck.targetSize}`;
    countPill.classList.toggle('legal', stats.total === deck.targetSize);
    countPill.classList.toggle('short', stats.total < deck.targetSize);

    document.body.classList.toggle('cut-mode', state.cutMode);
    cutBtn.setAttribute('aria-pressed', String(state.cutMode));
    if (mobileCutBtn) mobileCutBtn.setAttribute('aria-pressed', String(state.cutMode));
  }

  // ==================== VIEW 1: DECK + GUIDED BUILD CHECKLIST ====================
  function renderDeck(deck, stats) {
    const savePill = document.getElementById('save-status-pill');
    if (savePill) {
      savePill.textContent = deck.isSample
        ? 'Starter'
        : (deck.syncState === 'synced' ? 'Synced ✓' : 'Saved ✓');
    }
    const histBtn = document.getElementById('btn-open-history');
    const histBadge = document.getElementById('history-badge');
    if (histBtn && histBadge) {
      const uncommittedCount = countDiffChanges(getUncommittedDiff(deck));
      histBtn.classList.toggle('has-changes', uncommittedCount > 0);
      histBadge.hidden = uncommittedCount === 0;
      if (uncommittedCount > 0) histBadge.textContent = String(uncommittedCount);
    }

    // UX #1: Live deck USD cost in Buy / Local button + Considering (N) filter pill
    const buyBtn = document.getElementById('btn-open-buy');
    if (buyBtn) {
      const totalUsd = (deck.mainboard || []).reduce((s, c) => s + getCardPrice(c) * (c.qty || 1), 0);
      buyBtn.textContent = totalUsd >= 1 ? `Buy · $${Math.round(totalUsd).toLocaleString()}` : 'Buy / Local';
    }
    const consCount = (deck.considering || []).reduce((s, c) => s + (c.qty || 1), 0);
    const consPill = document.getElementById('filter-considering-pill');
    if (consPill) {
      consPill.hidden = consCount === 0;
      consPill.textContent = `Considering (${consCount})`;
    }
    if (state.filter === 'considering' && consCount === 0) {
      state.filter = 'all';
    }
    document.querySelectorAll('#filter-pills .pill').forEach(p => {
      p.classList.toggle('active', p.dataset.filter === state.filter);
    });
    const over = stats.total - deck.targetSize;
    const cutBar = document.getElementById('cut-bar');
    const buildBar = document.getElementById('build-bar');

    if (over < 0) {
      // Under target -> Show Guided Build Checklist bar!
      cutBar.hidden = true;
      buildBar.hidden = false;
      const left = Math.abs(over);
      document.getElementById('build-bar-title').textContent = `Build Checklist · ${left} card${left === 1 ? '' : 's'} to reach ${deck.targetSize}`;
      document.getElementById('build-bar-sub').textContent = stats.total < 15
        ? 'Adds balanced starter lands, ramp & ~10 theme staples with Quick-Fill (undoable via History), or click any role pill below.'
        : 'Click any role pill to search Scryfall cards for your deck.';

      const quickFillBtn = document.getElementById('btn-quick-fill-core');
      if (quickFillBtn) {
        quickFillBtn.hidden = stats.total >= 15;
        quickFillBtn.disabled = state.quickFilling;
        quickFillBtn.textContent = state.quickFilling ? 'Filling Starter Core…' : '✨ Quick-Fill Starter Core';
      }

      const targetLands = deck.format === 'commander' ? 36 : 24;
      document.getElementById('btn-starter-lands').hidden = stats.lands >= targetLands;
      document.getElementById('btn-starter-ramp').hidden = !(deck.format === 'commander' && (!deck.mainboard.some(c => c.name === 'Sol Ring') || !deck.mainboard.some(c => c.name === 'Arcane Signet')));
      document.getElementById('btn-delete-deck').hidden = Boolean(deck.isSample);

      const targets = deck.format === 'commander'
        ? [
            { role: 'Lands', cur: stats.lands, target: 36 },
            { role: 'Ramp', cur: stats.roleCounts.Ramp, target: 10 },
            { role: 'Draw', cur: stats.roleCounts.Draw, target: 10 },
            { role: 'Removal', cur: stats.roleCounts.Removal, target: 10 },
            { role: 'Core', cur: stats.roleCounts.Core, target: 33 }
          ]
        : [
            { role: 'Lands', cur: stats.lands, target: 24 },
            { role: 'Core', cur: stats.roleCounts.Core, target: 24 },
            { role: 'Spells', cur: stats.roleCounts.Spells, target: 12 }
          ];

      document.getElementById('checklist-chips').innerHTML = targets.map(t => {
        const done = t.cur >= t.target;
        return `
          <button type="button" class="check-chip ${done ? 'done' : ''}" data-checklist-role="${t.role}">
            <span>${done ? '✓ ' : '+ '}${t.role}</span>
            <span class="check-chip-count">${t.cur}/${t.target}</span>
          </button>
        `;
      }).join('');
    } else {
      // At or over target -> Show Cut Bar (if over, Cut Mode ON, or Undo available)
      buildBar.hidden = true;
      const showCut = over > 0 || state.cutMode || state.undoStack.length > 0;
      cutBar.hidden = !showCut;
      cutBar.classList.toggle('legal', over === 0);
      document.getElementById('undo-btn').hidden = state.undoStack.length === 0;
      document.getElementById('reset-btn').hidden = !deck.isSample;

      if (over > 0) {
        document.getElementById('cut-bar-title').textContent = `${over} ${over === 1 ? 'card' : 'cards'} over limit (${stats.total} / ${deck.targetSize})`;
        document.getElementById('cut-bar-sub').textContent = 'Click × on any card to move it to Considering — live mana stats update automatically.';
      } else {
        document.getElementById('cut-bar-title').textContent = `${deck.targetSize} / ${deck.targetSize} Legal Deck!`;
        document.getElementById('cut-bar-sub').textContent = `Avg MV ${stats.avgMV.toFixed(2)} · ${stats.lands} Lands · ${(stats.open24 * 100).toFixed(0)}% ideal openers.`;
      }
    }

    // Filter cards (including UX #1 first-class Considering view)
    const q = state.search.trim().toLowerCase();
    const canvas = document.getElementById('deck-canvas');
    let html = '';

    if (state.filter === 'considering') {
      const filteredCons = (deck.considering || []).filter(c =>
        !q || `${c.name} ${c.typeLine} ${(c.tags || []).join(' ')} mv:${c.cmc}`.toLowerCase().includes(q)
      );
      if (!filteredCons.length) {
        html = '<div class="surface empty-msg">No Considering cards match this search.</div>';
      } else if (state.layout === 'grid') {
        html = `
          <div class="card-group">
            <h2 class="group-heading">Considering &amp; Cuts <span class="group-count">${filteredCons.reduce((s, c) => s + (c.qty || 1), 0)}</span></h2>
            <div class="cards-grid">
              ${filteredCons.map((c, idx) => `
                <div class="card-tile ${c.id === state.selectedCardId ? 'selected' : ''}" data-card-id="${esc(c.id)}" title="${esc(c.name)}">
                  ${cardImageHTML(c, 'card-img', idx < 12)}
                  ${c.qty > 1 ? `<span class="tile-badge-left">×${c.qty}</span>` : ''}
                  <div class="considering-tile-actions">
                    <button type="button" class="btn btn-primary" data-restore-id="${esc(c.id)}">+ Add Back</button>
                    <button type="button" class="btn btn-ghost" data-remove-considering-id="${esc(c.id)}" title="Remove ${esc(c.name)} from Considering" aria-label="Remove ${esc(c.name)}">×</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        html = `
          <div class="list-columns">
            <div class="list-group">
              <h2 class="group-heading">Considering &amp; Cuts <span class="group-count">${filteredCons.reduce((s, c) => s + (c.qty || 1), 0)}</span></h2>
              <div class="list-rows">
                ${filteredCons.map(c => `
                  <div class="list-row ${c.id === state.selectedCardId ? 'selected' : ''}" data-card-id="${esc(c.id)}">
                    <div class="list-row-left">
                      <img class="list-mini-art" src="${getCardImgUrl(c, 'art')}" alt="" loading="lazy" />
                      <span class="list-qty">${c.qty || 1}×</span>
                      <span class="list-name">${esc(c.name)}</span>
                    </div>
                    <div class="list-row-right">
                      ${renderManaCost(c.cost)}
                      <span class="considering-list-actions">
                        <button type="button" class="tray-add-btn" data-restore-id="${esc(c.id)}">+ Add Back</button>
                        <button type="button" class="row-cut-btn" data-remove-considering-id="${esc(c.id)}" title="Remove from Considering">×</button>
                      </span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }
      canvas.innerHTML = html;
      attachImageFallbacks(canvas);
      renderCardPreview(deck);
      renderConsideringTray(deck);
      return;
    }

    const filtered = deck.mainboard.filter(c => {
      if (state.filter === 'creatures' && c.type !== 'Creature') return false;
      if (state.filter === 'lands' && c.type !== 'Land') return false;
      if (state.filter === 'spells' && (c.type === 'Creature' || c.type === 'Land')) return false;
      if (ROLE_TAGS.includes(state.filter) && !(c.tags || []).includes(state.filter)) return false;
      if (q && !`${c.name} ${c.typeLine} ${(c.tags || []).join(' ')} mv:${c.cmc}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const groups = groupCards(filtered);

    if (groups.length) {
      if (state.layout === 'grid') {
        let idx = 0;
        html = groups.map(g => `
          <div class="card-group">
            <h2 class="group-heading">${esc(g.label)} <span class="group-count">${g.count}</span></h2>
            <div class="cards-grid">
              ${g.list.map(c => {
                const eager = idx++ < 12;
                const isSel = c.id === state.selectedCardId;
                const trim = state.cutMode && c.cutCandidate;
                return `
                  <div class="card-tile ${isSel ? 'selected' : ''} ${trim ? 'trim-suggest' : ''}" data-card-id="${esc(c.id)}" title="${esc(c.name)}">
                    ${cardImageHTML(c, 'card-img', eager)}
                    ${c.isCommander ? '<span class="tile-badge-left">★ Commander</span>' : c.qty > 1 ? `<span class="tile-badge-left">×${c.qty}</span>` : ''}
                    ${trim ? '<span class="tile-trim-pill">Trim?</span>' : ''}
                    ${!c.isCommander ? `<button type="button" class="tile-cut-btn" data-cut-id="${esc(c.id)}" title="Cut ${esc(c.name)}" aria-label="Cut ${esc(c.name)}">×</button>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('');
      } else {
        html = `
          <div class="list-columns">
            ${groups.map(g => `
              <div class="list-group">
                <h2 class="group-heading">${esc(g.label)} <span class="group-count">${g.count}</span></h2>
                <div class="list-rows">
                  ${g.list.map(c => `
                    <div class="list-row ${c.id === state.selectedCardId ? 'selected' : ''}" data-card-id="${esc(c.id)}">
                      <div class="list-row-left">
                        <img class="list-mini-art" src="${getCardImgUrl(c, 'art')}" alt="" loading="lazy" />
                        <span class="list-qty">${c.isCommander ? '★' : `${c.qty}×`}</span>
                        <span class="list-name">${esc(c.name)}</span>
                      </div>
                      <div class="list-row-right">
                        ${renderManaCost(c.cost)}
                        ${!c.isCommander ? `<button type="button" class="row-cut-btn" data-cut-id="${esc(c.id)}" title="Cut">×</button>` : ''}
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }
    }

    // Friendly onboarding card when starting a brand-new deck (<= 2 cards)
    if (stats.total <= 2 && state.filter === 'all' && !state.search) {
      html += `
        <div class="empty-builder-card">
          <h3>${stats.total === 0 ? 'Your 60-Card Canvas is Ready' : `Ready to build around ${esc(stats.cmdr?.name || deck.name)}`}</h3>
          <p>Jump-start your deck in one click with balanced starter lands, ramp &amp; ~10 theme staples (undoable anytime via History), or search Scryfall card by card.</p>
          <div class="empty-builder-actions">
            <button type="button" class="btn btn-quick-fill" data-action="quick-fill-core" ${state.quickFilling ? 'disabled' : ''}>${state.quickFilling ? 'Filling Starter Core…' : '✨ Quick-Fill Starter Core'}</button>
            <button type="button" class="btn btn-primary" data-action="open-add">+ Search &amp; Add Cards (/)</button>
            <button type="button" class="btn" data-action="starter-lands">+ Add Starter Lands</button>
            ${deck.format === 'commander' ? '<button type="button" class="btn btn-ghost" data-action="starter-ramp">+ Sol Ring &amp; Signet</button>' : ''}
          </div>
        </div>
      `;
    } else if (!groups.length) {
      html = '<div class="surface empty-msg">No cards match this filter.</div>';
    }

    canvas.innerHTML = html;
    attachImageFallbacks(canvas);
    renderCardPreview(deck);
    renderConsideringTray(deck);
  }

  function groupCards(cards) {
    const order = ['Commander', 'Creatures', 'Instants & Sorceries', 'Artifacts & Enchantments', 'Planeswalkers', 'Lands'];
    const map = new Map(order.map(k => [k, []]));
    for (const c of cards) {
      let k = 'Artifacts & Enchantments';
      if (c.isCommander) k = 'Commander';
      else if (c.type === 'Creature') k = 'Creatures';
      else if (c.type === 'Instant' || c.type === 'Sorcery') k = 'Instants & Sorceries';
      else if (c.type === 'Planeswalker') k = 'Planeswalkers';
      else if (c.type === 'Land') k = 'Lands';
      map.get(k).push(c);
    }
    const out = [];
    map.forEach((list, label) => {
      if (!list.length) return;
      list.sort((a, b) => a.cmc - b.cmc || a.name.localeCompare(b.name));
      out.push({ label, list, count: list.reduce((s, c) => s + (c.qty || 1), 0) });
    });
    return out;
  }

  function renderCardPreview(deck) {
    const box = document.getElementById('card-preview');
    const rawCard = deck.mainboard.find(c => c.id === state.selectedCardId)
      || deck.considering.find(c => c.id === state.selectedCardId)
      || deck.mainboard[0];
    const card = rawCard ? hydrateOracle(rawCard) : null;

    if (!card) {
      box.innerHTML = `
        <div class="empty-msg" style="padding:28px 12px;">
          <strong>Card Preview</strong>
          <p style="margin:6px 0 14px;color:var(--text-3);">Add your first card to inspect artwork and role tags here.</p>
          <button type="button" class="btn btn-primary btn-sm" data-action="open-add">+ Add Card</button>
        </div>
      `;
      return;
    }

    const inMain = deck.mainboard.some(c => c.id === card.id);
    const allowMulti = inMain && !card.isCommander && (card.isBasic || deck.format === 'standard60');
    const maxCopies = card.isBasic ? 99 : 4;
    const hasBackArt = Boolean(card.backImgPath || card.backImgUrl);
    const isFlipped = hasBackArt && state.previewFlippedCardId === card.id;
    const previewImgSrc = getCardFaceImgUrl(card, isFlipped);

    box.innerHTML = `
      <div class="preview-card-wrap">
        <img class="preview-card-img" src="${previewImgSrc}" alt="${esc(card.name)}" loading="eager" decoding="async" data-fallback-name="${esc(card.name)}" data-fallback-cost="${esc(card.cost || '')}" data-fallback-type="${esc(card.typeLine || card.type || '')}" />
        ${hasBackArt ? `<button type="button" class="btn btn-sm btn-flip-face" data-flip-preview="${esc(card.id)}" title="Flip card face">↻ ${isFlipped ? 'Front Face' : 'Flip Face'}</button>` : ''}
      </div>
      <div class="preview-header">
        <h3 class="preview-name">${esc(card.name)}</h3>
        ${renderManaCost(card.cost)}
      </div>
      <div class="preview-type">${esc(card.typeLine)} · MV ${card.cmc}</div>
      ${allowMulti ? `
        <div class="qty-row">
          <span>Copies in Deck</span>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-id="${esc(card.id)}" data-qty-delta="-1">−</button>
            <strong style="font-family:var(--font-mono);min-width:18px;text-align:center;">${card.qty || 1}</strong>
            <button type="button" class="qty-btn" data-qty-id="${esc(card.id)}" data-qty-delta="1" ${(card.qty || 1) >= maxCopies ? 'disabled' : ''}>+</button>
          </div>
        </div>
      ` : ''}
      ${card.type !== 'Land' ? `
        <div class="preview-tags-label">Role Tags</div>
        <div class="preview-tags">
          ${ROLE_TAGS.map(r => `
            <button type="button" class="role-chip ${(card.tags || []).includes(r) ? 'active' : ''}" data-role-card="${esc(card.id)}" data-role-name="${r}">${r}</button>
          `).join('')}
        </div>
      ` : ''}
      ${card.isCommander
        ? '<button type="button" class="btn btn-ghost" style="width:100%;" disabled>Commander</button>'
        : inMain
          ? `<button type="button" class="btn" style="width:100%;" data-cut-id="${esc(card.id)}">Move to Considering</button>`
          : `<button type="button" class="btn btn-primary" style="width:100%;" data-restore-id="${esc(card.id)}">Add to Deck</button>`}
      <button type="button" class="btn btn-sm btn-buy preview-buy-btn" style="width:100%;" data-buy-card-id="${esc(card.id)}">Find Locally / Buy ($${getCardPrice(card).toFixed(2)})</button>
    `;
    attachImageFallbacks(box);
  }

  function renderConsideringTray(deck) {
    const count = deck.considering.reduce((s, c) => s + (c.qty || 1), 0);
    document.getElementById('tray-count').textContent = String(count);
    const list = document.getElementById('tray-list');
    if (!deck.considering.length) {
      list.innerHTML = '<div class="empty-msg" style="padding:14px;">Considering tray is empty.</div>';
      return;
    }
    list.innerHTML = deck.considering.map(c => `
      <div class="tray-item ${c.wasCut ? 'was-cut' : ''}" data-card-id="${esc(c.id)}">
        <div class="tray-item-left">
          <img class="tray-thumb" src="${getCardImgUrl(c, 'art')}" alt="" loading="lazy" />
          <span class="tray-name">${c.qty > 1 ? `${c.qty}× ` : ''}${esc(c.name)}</span>
        </div>
        <button type="button" class="tray-add-btn" data-restore-id="${esc(c.id)}">+ Add</button>
      </div>
    `).join('');
  }

  // ==================== VIEW 2: STATS & MANA (0-CARD SAFE, FULL WUBRG) ====================
  function renderStats(deck, stats) {
    const hasLib = stats.lib >= 7;
    const thirdCard = deck.format === 'commander' && stats.cmdr
      ? {
          label: `Cast ${stats.cmdr.name.split(',')[0]} on Turn ${Math.max(1, stats.cmdr.cmc)}`,
          val: `${(stats.cmdrOdds * 100).toFixed(1)}%`,
          desc: hasLib
            ? `Chance to have ${stats.cmdr.cost || 'mana'} ready from your lands by Turn ${Math.max(1, stats.cmdr.cmc)}.`
            : 'Add lands and spells to calculate live Commander castability.'
        }
      : {
          label: 'Hit 2+ Lands by Turn 2',
          val: `${(stats.t2Lands * 100).toFixed(1)}%`,
          desc: hasLib
            ? 'Chance to draw at least 2 lands in your first 8 cards.'
            : 'Add cards and lands to calculate live opening consistency.'
        };

    document.getElementById('stat-cards-grid').innerHTML = `
      <div class="stat-card">
        <div class="stat-card-label">Opening Hand Sweet Spot (2–4 Lands)</div>
        <div class="stat-card-value ok">${(stats.open24 * 100).toFixed(1)}%</div>
        <p class="stat-card-desc">${hasLib ? 'Chance to draw 2 to 4 lands in your opening 7-card hand.' : 'Add at least 7 cards to calculate opening-hand land odds.'}</p>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">Hit 3+ Lands by Turn 3</div>
        <div class="stat-card-value aether">${(stats.t3Lands * 100).toFixed(1)}%</div>
        <p class="stat-card-desc">${hasLib ? `Chance to see at least 3 lands by Turn 3 across your ${stats.lib}-card library.` : 'Add starter lands to watch your Turn 3 odds climb in real time.'}</p>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">${esc(thirdCard.label)}</div>
        <div class="stat-card-value">${thirdCard.val}</div>
        <p class="stat-card-desc">${esc(thirdCard.desc)}</p>
      </div>
    `;

    document.getElementById('avg-mv-pill').textContent = `Avg MV ${stats.avgMV.toFixed(2)}`;
    document.getElementById('land-count-pill').textContent = `${stats.lands} Lands`;
    renderBracketPanel(deck);

    // Mana Curve
    const keys = [1, 2, 3, 4, 5, 6];
    const counts = keys.map(k => stats.curve[k].reduce((s, c) => s + (c.qty || 1), 0));
    const maxCnt = Math.max(1, ...counts);

    document.getElementById('curve-chart').innerHTML = keys.map((k, i) => {
      const pct = counts[i] ? Math.round((counts[i] / maxCnt) * 100) : 0;
      const act = state.selectedCurveMV === k ? 'active' : '';
      return `
        <div class="curve-bar-col ${act}" data-mv="${k}">
          <span class="curve-num">${counts[i]}</span>
          <div class="curve-track"><div class="curve-fill" style="height:${pct}%"></div></div>
          <span class="curve-lbl">${k === 6 ? '6+' : `MV ${k}`}</span>
        </div>
      `;
    }).join('');

    const bucket = stats.curve[state.selectedCurveMV] || [];
    document.getElementById('curve-preview').innerHTML = bucket.length
      ? bucket.slice(0, 10).map(c => `<img class="curve-thumb" data-curve-id="${esc(c.id)}" src="${getCardImgUrl(c, 'normal')}" alt="${esc(c.name)}" loading="lazy" />`).join('')
      : '<span style="font-size:12.5px;color:var(--text-3);">No spells at this mana value yet.</span>';

    // Color Balance (dynamic across all active WUBRG colors)
    const colorEl = document.getElementById('color-bars');
    if (!stats.activeColors.length) {
      colorEl.innerHTML = '<div class="empty-msg">Add colored spells or lands to see your WUBRG color balance.</div>';
      return;
    }

    const totalPips = Math.max(1, stats.activeColors.reduce((s, k) => s + stats.pips[k], 0));
    const totalSrc = Math.max(1, stats.activeColors.reduce((s, k) => s + stats.landSrc[k], 0));
    const minTarget = deck.format === 'commander' ? Math.max(10, Math.round(30 / stats.activeColors.length)) : 12;

    colorEl.innerHTML = stats.activeColors.map(k => {
      const meta = MANA[k];
      const pPct = stats.nonlands ? (stats.pips[k] / totalPips) * 100 : 0;
      const sPct = stats.lands ? (stats.landSrc[k] / totalSrc) * 100 : 0;
      const ok = stats.landSrc[k] >= minTarget;
      return `
        <div class="color-row">
          <div class="color-row-head">
            <span class="color-row-title">${renderManaPip(k)} ${meta.label}</span>
            <span class="balance-tag ${ok ? '' : 'warn'}">${stats.landSrc[k]} lands · ${ok ? 'Balanced' : 'Needs lands'}</span>
          </div>
          <div class="bar-pair">
            <span>Spell Pips</span>
            <div class="bar-track"><div class="bar-fill" style="width:${pPct.toFixed(1)}%;background:${meta.bg}"></div></div>
            <span style="font-family:var(--font-mono);text-align:right;">${pPct.toFixed(0)}%</span>
          </div>
          <div class="bar-pair">
            <span>Mana Sources</span>
            <div class="bar-track"><div class="bar-fill" style="width:${sPct.toFixed(1)}%;background:${meta.bg};opacity:0.7"></div></div>
            <span style="font-family:var(--font-mono);text-align:right;">${sPct.toFixed(0)}%</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== VIEW 3: SAMPLE HAND (<7 CARDS SAFE) ====================
  function buildDeckPool(deck) {
    const arr = [];
    let uid = 0;
    for (const c of deck.mainboard) {
      if (c.isCommander) continue;
      for (let i = 0; i < (c.qty || 1); i++) {
        arr.push({ ...clone(c), uid: `${c.id}-${uid++}` });
      }
    }
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function dealHand(mullCount = 0) {
    const deck = getActiveDeck();
    const h = state.hand;
    if (!deck) return;
    const switchedDeck = h.deckId !== deck.id;
    const lib = buildDeckPool(deck);
    h.deckId = deck.id;
    h.cards = lib.length >= 7 ? lib.splice(0, 7) : [];
    h.library = lib;
    h.played = [];
    h.turn = 1;
    h.landsPlayed = 0;
    h.landPlayedThisTurn = false;
    h.manaTotal = 0;
    h.manaAvailable = 0;
    h.mulligans = mullCount;
    h.pendingBottom = deck.format === 'commander' ? Math.max(0, mullCount - 1) : mullCount;
    h.selectedBottom = new Set();
    if (switchedDeck) h.simResult = null;
    renderHand(deck);
  }

  function mulliganHand() {
    dealHand(Math.min(5, state.hand.mulligans + 1));
  }

  function drawCard() {
    const deck = getActiveDeck();
    const h = state.hand;
    if (!deck) return;
    if (h.pendingBottom > 0) {
      showToast(`Select ${h.pendingBottom} card(s) to put on the bottom first.`);
      return;
    }
    if (!h.library.length) {
      showToast('No cards left to draw.');
      return;
    }
    const next = h.library.shift();
    next.drawnTurn = h.turn || 1;
    h.cards.push(next);
    renderHand(deck);
  }

  function nextTurnGoldfish() {
    const deck = getActiveDeck();
    const h = state.hand;
    if (!deck) return;
    if (h.pendingBottom > 0) {
      showToast(`Select ${h.pendingBottom} card(s) to put on the bottom first.`);
      return;
    }
    h.turn = (h.turn || 1) + 1;
    h.landPlayedThisTurn = false;
    h.manaAvailable = h.manaTotal;
    if (h.library.length) {
      const next = h.library.shift();
      next.drawnTurn = h.turn;
      h.cards.push(next);
    }
    renderHand(deck);
  }

  function getDeckSimFingerprint(deck, stats) {
    if (!deck) return '';
    const s = stats || computeStats(deck);
    return `${deck.id}:${deck.updatedAt || ''}:${s.total}:${s.lands}:${s.avgMV.toFixed(2)}`;
  }

  function runSim1000Hands() {
    const deck = getActiveDeck();
    if (!deck) return;
    const stats = computeStats(deck);
    const pool = [];
    for (const c of deck.mainboard) {
      if (c.isCommander) continue;
      const isLand = c.type === 'Land';
      const cmc = Number(c.cmc || 0);
      for (let i = 0; i < (c.qty || 1); i++) {
        pool.push({ isLand, cmc });
      }
    }
    if (pool.length < 7) {
      showToast('Add at least 7 library cards to run a 1,000-hand simulation.');
      return;
    }
    const TRIALS = 1000;
    const n = pool.length;
    const drawN = Math.min(8, n);
    let keepable = 0;
    let turn2Play = 0;
    let totalLands = 0;
    const arr = pool.slice();

    for (let t = 0; t < TRIALS; t++) {
      // Partial Fisher-Yates for top 8 cards (< 10ms for 1,000 trials!)
      for (let i = 0; i < drawN; i++) {
        const j = i + Math.floor(Math.random() * (n - i));
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
      }
      let lands7 = 0;
      let lands8 = 0;
      let hasCmc0 = false;
      let hasCmc1 = false;
      let hasCmc2 = false;
      for (let i = 0; i < drawN; i++) {
        const card = arr[i];
        if (card.isLand) {
          if (i < 7) lands7 += 1;
          lands8 += 1;
        } else if (card.cmc <= 0) {
          hasCmc0 = true;
        } else if (card.cmc === 1) {
          hasCmc1 = true;
        } else if (card.cmc === 2) {
          hasCmc2 = true;
        }
      }
      totalLands += lands7;
      if (lands7 >= 2 && lands7 <= 4) keepable += 1;
      if (hasCmc0 || (lands8 >= 1 && hasCmc1) || (lands8 >= 2 && hasCmc2)) turn2Play += 1;
    }

    state.hand.simResult = {
      deckId: deck.id,
      fingerprint: getDeckSimFingerprint(deck, stats),
      trials: TRIALS,
      keepPct: (keepable / TRIALS) * 100,
      t2Pct: (turn2Play / TRIALS) * 100,
      avgLands: totalLands / TRIALS
    };
    renderHand(deck);
  }

  function clickHandCard(uid) {
    const deck = getActiveDeck();
    const h = state.hand;
    if (!deck) return;
    if (h.pendingBottom > 0) {
      if (h.selectedBottom.has(uid)) h.selectedBottom.delete(uid);
      else if (h.selectedBottom.size < h.pendingBottom) h.selectedBottom.add(uid);
      renderHand(deck);
      return;
    }
    const idx = h.cards.findIndex(c => c.uid === uid);
    if (idx === -1) return;
    const card = h.cards[idx];
    if (h.turn === 0) h.turn = 1;

    if (card.type === 'Land') {
      if (h.landPlayedThisTurn) {
        showToast(`Already played a land on Turn ${h.turn} — click Next Turn (+Draw & Untap).`);
        return;
      }
      h.cards.splice(idx, 1);
      h.landsPlayed += 1;
      h.manaTotal += 1;
      h.manaAvailable += 1;
      h.landPlayedThisTurn = true;
      h.played.push(card);
      renderHand(deck);
      return;
    }

    const cost = Math.max(0, Number(card.cmc || 0));
    if (cost > h.manaAvailable) {
      showToast(`Needs ${cost} mana (have ${h.manaAvailable}) — play a land or click Next Turn.`);
      return;
    }
    h.cards.splice(idx, 1);
    h.manaAvailable = Math.max(0, h.manaAvailable - cost);
    // True mana rocks only (oracle explicitly produces mana via "Add {...")
    const oracleText = String(card.oracle || '');
    if (card.type === 'Artifact' && /\badd\s+\{/i.test(oracleText)) {
      const rockMana = (/\badd\s+\{c\}\{c\}\{c\}/i.test(oracleText))
        ? 3
        : (/\badd\s+\{c\}\{c\}/i.test(oracleText) || normCardName(card.name) === 'sol ring' || normCardName(card.name) === 'mana vault')
          ? 2
          : 1;
      h.manaTotal += rockMana;
      h.manaAvailable += rockMana;
    }
    h.played.push(card);
    renderHand(deck);
  }

  function confirmBottom() {
    const deck = getActiveDeck();
    const h = state.hand;
    if (!deck || h.selectedBottom.size !== h.pendingBottom) return;
    const bottomed = [];
    h.cards = h.cards.filter(c => {
      if (h.selectedBottom.has(c.uid)) { bottomed.push(c); return false; }
      return true;
    });
    h.library.push(...bottomed);
    h.pendingBottom = 0;
    h.selectedBottom = new Set();
    renderHand(deck);
  }

  function evaluateHand(cards) {
    const lands = cards.filter(c => c.type === 'Land');
    const colors = new Set();
    lands.forEach(l => (l.produces || []).forEach(col => { if (col !== 'C') colors.add(col); }));
    const early = cards.filter(c => c.type !== 'Land' && c.cmc <= 2);

    if (lands.length <= 1) return { cls: 'mull', label: 'Mulligan', note: `Only ${lands.length} land — likely to miss early drops.` };
    if (lands.length >= 6) return { cls: 'mull', label: 'Mulligan', note: `${lands.length} lands — too little early action.` };
    if (lands.length >= 2 && lands.length <= 4 && early.length >= 1) {
      const snap = colors.size >= 2 && early.length >= 2;
      return {
        cls: 'keep',
        label: snap ? 'Snap Keep' : 'Keepable Hand',
        note: `${lands.length} lands (${Array.from(colors).join('/') || 'Mana'}) with ${early.length} early play${early.length === 1 ? '' : 's'} ready.`
      };
    }
    return { cls: 'risky', label: 'Risky', note: `${lands.length} lands, ${early.length} early play${early.length === 1 ? '' : 's'}.` };
  }

  function renderHand(deck) {
    const stats = computeStats(deck);
    const spread = document.getElementById('hand-spread');
    const mullBar = document.getElementById('mull-bar');
    const verdictEl = document.getElementById('hand-verdict');
    const playedStrip = document.getElementById('played-strip');

    document.getElementById('btn-new-hand').disabled = stats.lib < 7;
    document.getElementById('btn-mulligan').disabled = stats.lib < 7;
    document.getElementById('btn-draw').disabled = stats.lib < 7;
    const nextTurnBtn = document.getElementById('btn-next-turn');
    const simBtn = document.getElementById('btn-sim-1000');
    const goldfishBar = document.getElementById('goldfish-bar');
    if (nextTurnBtn) nextTurnBtn.disabled = stats.lib < 7;
    if (simBtn) simBtn.disabled = stats.lib < 7;
    if (goldfishBar) goldfishBar.hidden = stats.lib < 7;

    if (stats.lib < 7) {
      mullBar.hidden = true;
      playedStrip.hidden = true;
      verdictEl.innerHTML = `<span class="verdict-pill risky">Needs 7+ Cards</span><span class="verdict-note">Your library currently has ${stats.lib} card${stats.lib === 1 ? '' : 's'}.</span>`;
      spread.innerHTML = `
        <div class="hand-empty-card">
          <h3>Add at least 7 cards to draw a sample hand</h3>
          <p>Your deck currently has ${stats.lib} card${stats.lib === 1 ? '' : 's'} in the library. Add starter lands or search Scryfall to test opening hands.</p>
          <div class="empty-builder-actions">
            <button type="button" class="btn btn-primary" data-action="starter-lands">+ Add Starter Lands</button>
            <button type="button" class="btn" data-action="open-add">+ Search &amp; Add Cards</button>
          </div>
        </div>
      `;
      return;
    }

    playedStrip.hidden = false;
    const h = state.hand;
    if (h.deckId !== deck.id || (!h.cards.length && !h.played.length)) {
      dealHand(0);
      return;
    }

    const v = evaluateHand(h.cards.concat(h.played));
    verdictEl.innerHTML = `<span class="verdict-pill ${v.cls}">${v.label}</span><span class="verdict-note">${esc(v.note)}</span>`;

    if (h.pendingBottom > 0) {
      mullBar.hidden = false;
      const rem = h.pendingBottom - h.selectedBottom.size;
      document.getElementById('mull-bar-text').textContent = rem > 0
        ? `London Mulligan: Click ${rem} card${rem === 1 ? '' : 's'} to put on the bottom of your library.`
        : `Ready to bottom ${h.pendingBottom} card${h.pendingBottom === 1 ? '' : 's'} and keep.`;
      document.getElementById('btn-confirm-mull').disabled = rem !== 0;
    } else {
      mullBar.hidden = true;
    }

    spread.innerHTML = h.cards.map(c => {
      const bot = h.selectedBottom.has(c.uid);
      return `
        <div class="hand-card-tile ${bot ? 'bottom-selected' : ''}" data-hand-uid="${esc(c.uid)}" title="${esc(c.name)}">
          ${cardImageHTML(c, 'card-img', true)}
          ${c.drawnTurn ? `<span class="tile-badge-left">Turn ${c.drawnTurn}</span>` : ''}
          ${bot ? '<span class="hand-bottom-tag">Bottom</span>' : ''}
        </div>
      `;
    }).join('');
    attachImageFallbacks(spread);

    document.getElementById('hand-meta').textContent =
      `Turn ${h.turn || 1} · Mulligans: ${h.mulligans}${deck.format === 'commander' && h.mulligans === 1 ? ' (Free)' : ''} · Library: ${h.library.length}`;

    const turnPill = document.getElementById('goldfish-turn-pill');
    const landsPill = document.getElementById('goldfish-lands-pill');
    const manaPill = document.getElementById('goldfish-mana-pill');
    if (turnPill) turnPill.textContent = `Turn ${h.turn || 1}`;
    if (landsPill) landsPill.textContent = `Lands: ${h.landsPlayed || 0}`;
    if (manaPill) manaPill.textContent = `Mana: ${h.manaAvailable || 0} / ${h.manaTotal || 0}`;

    const simReadout = document.getElementById('sim-1000-readout');
    if (simReadout) {
      const curFp = getDeckSimFingerprint(deck, stats);
      if (h.simResult && h.simResult.fingerprint === curFp) {
        simReadout.hidden = false;
        simReadout.innerHTML = `
          <span class="sim-stat">Keepable (2–4 Lands): ${h.simResult.keepPct.toFixed(1)}%</span>
          <span class="sim-stat aether">Turn-2 Play: ${h.simResult.t2Pct.toFixed(1)}%</span>
          <span class="sim-stat muted">Avg Lands: ${h.simResult.avgLands.toFixed(2)}</span>
        `;
      } else {
        simReadout.hidden = true;
        simReadout.innerHTML = '';
      }
    }

    const playedEl = document.getElementById('played-chips');
    playedEl.innerHTML = h.played.length
      ? h.played.map((c, idx) => `<span class="played-chip" data-played-idx="${idx}"><img src="${getCardImgUrl(c, 'art')}" alt="" />${esc(c.name)}</span>`).join('')
      : '<span style="font-size:12.5px;color:var(--text-3);">Click any card in your hand above to play it onto the table.</span>';
  }

  // ==================== SMART COMMANDER SYNERGY & DECK-NEEDS ENGINE ====================
  const TRIBAL_TYPES = [
    'Dinosaur', 'Merfolk', 'Vampire', 'Goblin', 'Elf', 'Dragon', 'Zombie',
    'Angel', 'Ninja', 'Wizard', 'Sliver', 'Cat', 'Soldier', 'Knight', 'Pirate', 'Spirit'
  ];

  function detectCommanderThemes(rawCmdr) {
    const cmdr = hydrateOracle(rawCmdr);
    if (!cmdr) {
      return {
        labels: ['Format Staples'],
        query: 'cmc<=4',
        summary: 'Top format staples for your deck'
      };
    }

    const oracle = (cmdr.oracle || '').toLowerCase();
    const typeLine = (cmdr.typeLine || '').toLowerCase();
    const labels = [];
    const clauses = [];

    // 1. Equipment / Voltron (e.g. Cloud, Ex-SOLDIER!)
    if (oracle.includes('equipment') || oracle.includes('equipped') || oracle.includes('attach')) {
      labels.push('Equipment');
      clauses.push('t:equipment', 'o:equipment', 'o:equipped');
    }

    // 2. +1/+1 Counters / Proliferate (e.g. Tidus, Atraxa!)
    if (oracle.includes('+1/+1 counter') || oracle.includes('proliferate') || oracle.includes('move a counter')) {
      labels.push('+1/+1 Counters');
      clauses.push('o:"+1/+1 counter"', 'o:proliferate');
    }

    // 3. Tribal / Kindred (e.g. Pantlaza, Hakbal, Clavileño, Krenko, Lathril, Yuriko!)
    for (const tribe of TRIBAL_TYPES) {
      const tLow = tribe.toLowerCase();
      if (oracle.includes(tLow) || (typeLine.includes(tLow) && (oracle.includes('another') || oracle.includes('each') || oracle.includes('discover') || oracle.includes('explore')))) {
        if (!labels.includes(tribe + 's')) {
          labels.push(tribe + 's');
          clauses.push(`t:${tLow}`, `o:${tLow}`);
          break;
        }
      }
    }

    // 4. Explore / Landfall / Ramp (e.g. Hakbal, Aesi!)
    if (oracle.includes('explore')) {
      labels.push('Explore');
      clauses.push('o:explore');
    }
    if (oracle.includes('landfall') || oracle.includes('additional land')) {
      labels.push('Landfall');
      clauses.push('o:landfall', 'o:"additional land"');
    }

    // 5. Sacrifice / Aristocrats / Treasures (e.g. Korvold!)
    if (oracle.includes('sacrifice')) {
      labels.push('Sacrifice');
      clauses.push('o:"whenever a creature dies"', 'o:"sacrifice a"', 'o:"treasure token"');
    }

    // 6. Discard / Connive / Graveyard / Reanimator (e.g. Raffine!)
    if (oracle.includes('connive') || oracle.includes('discard') || oracle.includes('graveyard') || oracle.includes('mill')) {
      labels.push('Graveyard & Discard');
      clauses.push('o:"whenever you discard"', 'o:connive', 'o:"from your graveyard"');
    }

    // 7. Attack Triggers / Combat (e.g. Isshin, Cloud, Raffine!)
    if (oracle.includes('whenever you attack') || oracle.includes('whenever a creature') && oracle.includes('attack')) {
      labels.push('Attack Triggers');
      clauses.push('o:"whenever" o:"attacks"');
    }

    // 8. Tokens / Go-Wide
    if (oracle.includes('creature token') && !labels.includes('Equipment')) {
      labels.push('Tokens');
      clauses.push('o:"creature token"');
    }

    // 9. Spellslinger
    if (oracle.includes('instant or sorcery') || oracle.includes('noncreature spell') || oracle.includes('prowess')) {
      labels.push('Spellslinger');
      clauses.push('o:"instant or sorcery"', 'o:"noncreature spell"');
    }

    // 10. Artifacts / Enchantments / Auras / Lifegain
    if (oracle.includes('artifact') && !labels.includes('Equipment')) {
      labels.push('Artifacts');
      clauses.push('o:"artifact you control"', 't:artifact cmc<=4');
    }
    if (oracle.includes('enchantment') || oracle.includes('aura')) {
      labels.push('Enchantments');
      clauses.push('t:enchantment cmc<=4', 't:aura');
    }
    if (oracle.includes('gain life') || oracle.includes('lifelink')) {
      labels.push('Lifegain');
      clauses.push('o:"whenever you gain life"');
    }

    if (!clauses.length) {
      return {
        labels: ['Commander Staples'],
        query: 'cmc<=4',
        summary: `Popular synergy staples for ${cmdr.name}`
      };
    }

    const dedupClauses = Array.from(new Set(clauses)).slice(0, 4);
    const dedupLabels = labels.slice(0, 3);
    return {
      labels: dedupLabels,
      query: `(${dedupClauses.join(' or ')})`,
      summary: `Synergy picks for ${cmdr.name}`
    };
  }

  function renderQuickAddSuggestBanner(deck) {
    const banner = document.getElementById('qa-suggest-banner');
    if (!banner || !deck) return;
    const stats = computeStats(deck);
    const cmdr = stats.cmdr;
    const themes = detectCommanderThemes(cmdr);

    // Compute live deck checklist gaps
    const landTarget = deck.format === 'commander' ? 36 : 24;
    const needs = [];
    if (stats.lands < landTarget) needs.push({ role: 'Lands', cur: stats.lands, target: landTarget });
    if (deck.format === 'commander') {
      if (stats.roleCounts.Ramp < 10) needs.push({ role: 'Ramp', cur: stats.roleCounts.Ramp, target: 10 });
      if (stats.roleCounts.Draw < 10) needs.push({ role: 'Draw', cur: stats.roleCounts.Draw, target: 10 });
      if (stats.roleCounts.Removal < 10) needs.push({ role: 'Removal', cur: stats.roleCounts.Removal, target: 10 });
    } else {
      if (stats.roleCounts.Core < 24) needs.push({ role: 'Creatures', cur: stats.roleCounts.Core, target: 24 });
      if (stats.roleCounts.Spells < 12) needs.push({ role: 'Instants', cur: stats.roleCounts.Spells, target: 12 });
    }

    const showBanner = Boolean(cmdr || needs.length);
    banner.hidden = !showBanner;
    if (!showBanner) return;

    const titleText = cmdr ? `✨ Suggested for ${cmdr.name.split(',')[0]}` : '✨ Deck Suggestions';
    const themeText = themes.labels.join(' · ');

    banner.innerHTML = `
      <div class="qa-suggest-top">
        <span class="qa-suggest-title">${esc(titleText)}</span>
        <span class="qa-suggest-themes">Themes: ${esc(themeText)}</span>
      </div>
      ${needs.length ? `
        <div class="qa-needs-row">
          <span class="qa-needs-label">Deck Needs:</span>
          ${needs.map(n => `<button type="button" class="qa-need-pill" data-need-role="${n.role}">+ Needs ${n.role} (${n.cur}/${n.target})</button>`).join('')}
        </div>
      ` : ''}
    `;
  }

  // ==================== MODAL A11Y (LIFO STACK, FOCUS TRAP & RESTORE) ====================
  const MODAL_PRIORITY_IDS = ['mobile-card-sheet', 'auth-modal', 'history-modal', 'buy-modal', 'quick-add-modal'];
  const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const modalStack = [];

  function isElementVisible(el) {
    if (!el || !el.isConnected || el.hidden) return false;
    return el.offsetParent !== null || el.getClientRects().length > 0;
  }

  function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(el => isElementVisible(el));
  }

  function getTopOpenModal() {
    for (let i = modalStack.length - 1; i >= 0; i--) {
      const el = modalStack[i].el;
      if (el && !el.hidden) return el;
    }
    for (const id of MODAL_PRIORITY_IDS) {
      const el = document.getElementById(id);
      if (el && !el.hidden) return el;
    }
    return null;
  }

  function hasOpenModal() {
    return Boolean(getTopOpenModal());
  }

  function onModalOpen(modalEl, preferredFocusEl = null) {
    if (!modalEl) return;
    const active = document.activeElement;
    const existingIdx = modalStack.findIndex(entry => entry.el === modalEl);
    let opener = existingIdx !== -1 ? modalStack[existingIdx].opener : null;
    if (existingIdx !== -1) modalStack.splice(existingIdx, 1);
    if (!opener && active && active !== document.body && !modalEl.contains(active)) {
      opener = active;
    }
    modalStack.push({ el: modalEl, opener });

    const focusTarget = () => {
      if (modalEl.hidden) return;
      if (preferredFocusEl && modalEl.contains(preferredFocusEl) && isElementVisible(preferredFocusEl)) {
        preferredFocusEl.focus();
        return;
      }
      if (modalEl.contains(document.activeElement)) return;
      const focusables = getFocusableElements(modalEl);
      if (focusables.length) focusables[0].focus();
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(focusTarget);
    else setTimeout(focusTarget, 0);
  }

  function onModalClose(modalEl) {
    if (!modalEl) return;
    let opener = null;
    const idx = modalStack.findIndex(entry => entry.el === modalEl);
    if (idx !== -1) {
      opener = modalStack[idx].opener;
      modalStack.splice(idx, 1);
    }
    const remainingTop = getTopOpenModal();
    if (remainingTop) {
      if (opener && remainingTop.contains(opener) && isElementVisible(opener)) {
        opener.focus();
      } else if (!remainingTop.contains(document.activeElement)) {
        const focusables = getFocusableElements(remainingTop);
        if (focusables.length) focusables[0].focus();
      }
      return;
    }
    if (opener && isElementVisible(opener) && !opener.disabled) {
      opener.focus();
    }
  }

  const modalA11y = {
    getTopOpenModal,
    hasOpenModal,
    onOpen: onModalOpen,
    onClose: onModalClose
  };

  if (typeof window !== 'undefined') {
    window.TopdeckModalA11y = modalA11y;
  }

  // ==================== FULL SCRYFALL + ADD CARD MODAL (/) ====================
  function openQuickAdd(prefillQuery = '', activeChipName = 'All') {
    const deck = getActiveDeck();
    if (!deck) return;
    const modal = document.getElementById('quick-add-modal');
    modal.hidden = false;

    const scopeWrap = document.getElementById('qa-scope-wrap');
    const scopeCheck = document.getElementById('qa-scope-colors');
    if (deck.format === 'commander') {
      scopeWrap.hidden = false;
      scopeCheck.checked = state.qaScopeColors;
      const colorText = deck.colors && deck.colors.length ? deck.colors.join('') : 'Colorless';
      document.getElementById('qa-scope-label').textContent = `Match ${colorText}`;
    } else {
      scopeWrap.hidden = true;
    }

    document.getElementById('qa-sort').value = state.qaSort;
    state.qaActiveChip = activeChipName;
    updateQuickAddChipsUI();
    renderQuickAddSuggestBanner(deck);

    const input = document.getElementById('qa-input');
    input.value = prefillQuery;
    state.qaIdx = 0;

    // Always query full Scryfall immediately on modal open (even when search input is empty!)
    runCardSearch(prefillQuery);
    modalA11y.onOpen(modal, input);
  }

  function updateQuickAddChipsUI() {
    document.querySelectorAll('#qa-quick-chips .mini-chip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.roleQ === state.qaActiveChip);
    });
  }

  function closeQuickAdd() {
    hideHoverPopover();
    const modal = document.getElementById('quick-add-modal');
    modal.hidden = true;
    modalA11y.onClose(modal);
  }

  function filterLocalCatalog(q, deck) {
    const norm = q.trim().toLowerCase();
    const scopeColors = deck.format === 'commander' && state.qaScopeColors && deck.colors && deck.colors.length
      ? new Set(deck.colors)
      : null;

    const seen = new Set();
    return LOCAL_CATALOG.filter(c => {
      if (seen.has(c.name)) return false;
      seen.add(c.name);
      if (scopeColors) {
        const cardCols = c.colors || Object.entries(countPips(c.cost)).filter(([, v]) => v > 0).map(([k]) => k);
        if (cardCols.some(col => !scopeColors.has(col))) return false;
      }
      if (!norm) return true;
      const hay = `${c.name} ${c.typeLine} ${(c.tags || []).join(' ')} ${c.oracle || ''}`.toLowerCase();
      return norm.split(/\s+/).every(tok => {
        if (tok.startsWith('t:')) return c.typeLine.toLowerCase().includes(tok.slice(2));
        return hay.includes(tok.replace(/[()"]/g, ''));
      });
    });
  }

  function buildScryfallDeckQuery(rawQuery, deck) {
    const parts = [];
    if (deck.format === 'commander') {
      parts.push('f:commander');
      if (state.qaScopeColors) {
        if (deck.colors && deck.colors.length) {
          parts.push(`id<=${deck.colors.join('').toLowerCase()}`);
        } else {
          parts.push('id=c');
        }
      }
    } else {
      parts.push('f:modern');
    }
    const q = rawQuery.trim();
    if (q) parts.push(q);
    return parts.join(' ');
  }

  function getSortParams() {
    if (state.qaSort === 'cmc') return 'order=cmc&dir=asc';
    if (state.qaSort === 'name') return 'order=name&dir=asc';
    if (state.qaSort === 'usd') return 'order=usd&dir=asc';
    return 'order=edhrec';
  }

  async function runCardSearch(rawQuery) {
    const deck = getActiveDeck();
    if (!deck) return;
    const reqId = ++state.qaReqId;

    state.qaLoading = true;
    state.qaLoadingMore = false;
    state.qaError = null;
    state.qaNextPage = null;
    state.qaIdx = 0;
    renderQuickAdd();

    const fullQuery = buildScryfallDeckQuery(rawQuery, deck);
    const sortParams = getSortParams();

    try {
      const res = await fetch(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(fullQuery)}&${sortParams}`, {
        headers: { Accept: 'application/json' }
      });
      if (reqId !== state.qaReqId) return;
      if (res.status === 404) {
        state.qaResults = [];
        state.qaDisplayCount = 0;
        state.qaTotalCards = 0;
        state.qaNextPage = null;
        state.qaLoading = false;
        state.qaSource = 'scryfall';
        renderQuickAdd();
        return;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (reqId !== state.qaReqId) return;

      const mapped = (json.data || []).map(scryfallToCard);
      state.qaResults = mapped;
      state.qaDisplayCount = Math.min(QA_PAGE_CHUNK, mapped.length);
      state.qaTotalCards = Number(json.total_cards || mapped.length);
      state.qaNextPage = json.has_more ? json.next_page : null;
      state.qaLoading = false;
      state.qaSource = 'scryfall';
      state.qaIdx = 0;
      const box = document.getElementById('qa-results');
      if (box) box.scrollTop = 0;
      renderQuickAdd();
    } catch (_) {
      if (reqId !== state.qaReqId) return;
      const local = filterLocalCatalog(rawQuery, deck);
      state.qaResults = local;
      state.qaDisplayCount = local.length;
      state.qaTotalCards = local.length;
      state.qaNextPage = null;
      state.qaLoading = false;
      state.qaSource = 'local';
      state.qaError = 'Offline fallback';
      renderQuickAdd();
    }
  }

  async function loadMoreQuickAdd() {
    if (state.qaLoadingMore) return;
    const nextDisplay = state.qaDisplayCount + QA_PAGE_CHUNK;

    // First reveal remaining cards already buffered in the current 175-card Scryfall page
    if (nextDisplay <= state.qaResults.length || !state.qaNextPage) {
      state.qaDisplayCount = Math.min(nextDisplay, state.qaResults.length);
      renderQuickAdd();
      return;
    }

    const reqId = state.qaReqId;
    state.qaLoadingMore = true;
    renderQuickAdd();

    try {
      const res = await fetch(state.qaNextPage, { headers: { Accept: 'application/json' } });
      if (reqId !== state.qaReqId) return;
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (reqId !== state.qaReqId) return;
      const more = (json.data || []).map(scryfallToCard);
      state.qaResults.push(...more);
      state.qaNextPage = json.has_more ? json.next_page : null;
      state.qaDisplayCount = Math.min(nextDisplay, state.qaResults.length);
    } catch (_) {
      showToast('Could not load next Scryfall page.');
    } finally {
      state.qaLoadingMore = false;
      renderQuickAdd();
    }
  }

  function renderQuickAdd() {
    const deck = getActiveDeck();
    const box = document.getElementById('qa-results');
    const totalEl = document.getElementById('qa-total-label');
    if (!deck || !box) return;

    const fmtWord = deck.format === 'commander' ? 'Commander' : '60-Card';
    if (state.qaLoading) {
      totalEl.textContent = `Loading legal ${fmtWord} options from Scryfall...`;
      box.innerHTML = '<div class="empty-msg">Searching all legal cards on Scryfall...</div>';
      return;
    }

    if (state.qaSource === 'local') {
      totalEl.textContent = `Offline fallback — ${state.qaResults.length} local cards`;
    } else {
      totalEl.textContent = `${state.qaTotalCards.toLocaleString()} legal ${fmtWord} option${state.qaTotalCards === 1 ? '' : 's'}`;
    }

    if (!state.qaResults.length) {
      box.innerHTML = '<div class="empty-msg">No matching cards found. Try a broader query or uncheck "Match colors".</div>';
      return;
    }

    const visible = state.qaResults.slice(0, state.qaDisplayCount);
    const rowsHtml = visible.map((c, i) => {
      const existing = deck.mainboard.find(x => x.name.toLowerCase() === c.name.toLowerCase());
      const curQty = existing ? (existing.qty || 1) : 0;
      const maxCopies = c.isBasic ? 99 : (deck.format === 'commander' ? 1 : 4);
      const atMax = curQty >= maxCopies;
      return `
        <div class="qa-row ${i === state.qaIdx ? 'active' : ''}" data-qa-idx="${i}">
          <div class="qa-left">
            <img class="qa-thumb" src="${getCardImgUrl(c, 'normal')}" alt="" loading="lazy" />
            <div>
              <div class="qa-name">${esc(c.name)} ${renderManaCost(c.cost)} ${curQty ? `<span class="subtle-pill" style="font-size:10.5px;padding:1px 6px;">${curQty} in deck</span>` : ''}</div>
              <div class="qa-sub">${esc(c.typeLine)} · ${(c.tags || []).join(', ') || 'Land'}</div>
            </div>
          </div>
          <div class="qa-actions">
            <button type="button" class="btn btn-sm btn-primary" data-qa-main="${i}" ${atMax ? 'disabled' : ''}>${atMax ? 'In Deck' : '+ Add'}</button>
            <button type="button" class="btn btn-sm btn-ghost" data-qa-tray="${i}">+ Tray</button>
          </div>
        </div>
      `;
    }).join('');

    const hasMore = state.qaDisplayCount < state.qaResults.length || Boolean(state.qaNextPage);
    const loadMoreHtml = hasMore ? `
      <div class="qa-load-more-wrap">
        <button type="button" class="qa-load-more" id="btn-qa-load-more" ${state.qaLoadingMore ? 'disabled' : ''}>
          ${state.qaLoadingMore
            ? 'Loading more cards from Scryfall...'
            : `Load More Cards (Showing ${visible.length.toLocaleString()} of ${state.qaTotalCards.toLocaleString()})`}
        </button>
      </div>
    ` : '';

    box.innerHTML = rowsHtml + loadMoreHtml;
  }

  // ==================== NAVIGATION & UTILITIES ====================
  function switchView(view) {
    hideHoverPopover();
    state.activeView = view;
    document.querySelectorAll('.tab-btn').forEach(b => {
      const act = b.dataset.view === view;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    document.querySelectorAll('#mobile-bottom-nav [data-mobile-view]').forEach(b => {
      b.classList.toggle('active', b.dataset.mobileView === view);
    });
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.dataset.view === view));
    const deck = getActiveDeck();
    if (view === 'hand' && deck) renderHand(deck);
  }

  function showToast(msg) {
    const region = document.getElementById('toast-region');
    while (region.children.length >= 2) region.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2100);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slug(str) {
    return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  // ==================== FLOATING CARD HOVER POPOVER (WHAT IT DOES) ====================
  const hoverState = {
    timer: null,
    activeEl: null,
    visible: false
  };

  function resolveHoverCard(el) {
    if (!el) return null;
    const deck = getActiveDeck();

    if (el.dataset.qaIdx !== undefined) {
      return hydrateOracle(state.qaResults[Number(el.dataset.qaIdx)] || null);
    }
    if (el.dataset.pickCmdr !== undefined) {
      const c = state.startCmdrResults.find(x => x.name === el.dataset.pickCmdr)
        || STARTER_COMMANDERS.find(x => x.name === el.dataset.pickCmdr);
      return hydrateOracle(c || null);
    }
    if (el.dataset.handUid !== undefined) {
      const c = state.hand.cards.find(x => x.uid === el.dataset.handUid);
      return hydrateOracle(c || null);
    }
    if (el.dataset.playedIdx !== undefined) {
      return hydrateOracle(state.hand.played[Number(el.dataset.playedIdx)] || null);
    }
    if (el.dataset.curveId !== undefined && deck) {
      return hydrateOracle(deck.mainboard.find(x => x.id === el.dataset.curveId) || null);
    }
    if (el.dataset.historyCardName !== undefined) {
      return hydrateOracle(resolveCardForSnapshot({ name: el.dataset.historyCardName }, deck));
    }
    if (el.dataset.bracketCardName !== undefined) {
      return hydrateOracle(resolveCardForSnapshot({ name: el.dataset.bracketCardName }, deck));
    }
    if (el.dataset.cardId !== undefined && deck) {
      const c = deck.mainboard.find(x => x.id === el.dataset.cardId)
        || deck.considering.find(x => x.id === el.dataset.cardId);
      return hydrateOracle(c || null);
    }
    return null;
  }

  function positionHoverPopover(pop, targetEl) {
    const rect = targetEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;
    const popRect = pop.getBoundingClientRect();
    const popW = popRect.width || 392;
    const popH = popRect.height || 280;

    let left;
    let top;

    const modalEl = targetEl.closest('.modal');
    if (modalEl) {
      const mRect = modalEl.getBoundingClientRect();
      // Place completely outside the + Add Card modal so + Add / + Tray buttons stay 100% uncovered!
      if (mRect.right + 12 + popW <= vw - margin) {
        left = mRect.right + 12;
      } else if (mRect.left - popW - 12 >= margin) {
        left = mRect.left - popW - 12;
      } else {
        left = Math.max(margin, Math.min(vw - popW - margin, mRect.left));
      }
      top = rect.top - 48;
    } else {
      if (rect.right + 14 + popW <= vw - margin) {
        left = rect.right + 14;
      } else if (rect.left - popW - 14 >= margin) {
        left = rect.left - popW - 14;
      } else {
        left = Math.max(margin, Math.min(vw - popW - margin, rect.left + (rect.width - popW) / 2));
      }
      top = rect.top + (rect.height - popH) / 2;
    }

    top = Math.max(margin, Math.min(vh - popH - margin, top));
    left = Math.max(margin, Math.min(vw - popW - margin, left));

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function showHoverPopover(targetEl) {
    const card = resolveHoverCard(targetEl);
    if (!card) return;
    const pop = document.getElementById('card-hover-popover');
    const roleTags = (card.tags || []).filter(t => ROLE_TAGS.includes(t));

    pop.innerHTML = `
      <div class="pop-img-wrap">
        ${cardImageHTML(card, 'pop-img', true)}
      </div>
      <div class="pop-body">
        <div class="pop-head">
          <span class="pop-name">${esc(card.name)}</span>
          ${renderManaCost(card.cost)}
        </div>
        <div class="pop-type-row">
          <span>${esc(card.typeLine || card.type || '')}</span>
          ${card.pt ? `<span class="pop-pt">${esc(card.pt)}</span>` : ''}
        </div>
        <div class="pop-oracle">${formatOracleHTML(card.oracle)}</div>
        ${roleTags.length ? `<div class="pop-tags">${roleTags.map(t => `<span class="pop-tag">${esc(t)}</span>`).join('')}</div>` : ''}
      </div>
    `;
    attachImageFallbacks(pop);
    pop.hidden = false;
    pop.setAttribute('aria-hidden', 'false');
    hoverState.visible = true;
    positionHoverPopover(pop, targetEl);
  }

  function hideHoverPopover() {
    clearTimeout(hoverState.timer);
    hoverState.timer = null;
    hoverState.activeEl = null;
    hoverState.visible = false;
    const pop = document.getElementById('card-hover-popover');
    if (pop) {
      pop.hidden = true;
      pop.setAttribute('aria-hidden', 'true');
    }
  }

  function bindHoverPopover() {
    const SELECTOR = '.start-cmdr-card[data-pick-cmdr], .card-tile[data-card-id], .list-row[data-card-id], .tray-item[data-card-id], .qa-row[data-qa-idx], .curve-thumb[data-curve-id], .hand-card-tile[data-hand-uid], .played-chip[data-played-idx], .shop-row[data-card-id], .history-diff-card[data-history-card-name], .bracket-card-chip[data-bracket-card-name]';

    document.addEventListener('pointerover', e => {
      if (e.pointerType === 'touch') return;
      const target = e.target.closest(SELECTOR);
      if (!target) return;
      if (hoverState.activeEl === target && hoverState.visible) return;

      clearTimeout(hoverState.timer);
      hoverState.activeEl = target;
      const delay = hoverState.visible ? 30 : 120;
      hoverState.timer = setTimeout(() => {
        if (hoverState.activeEl === target && document.contains(target)) {
          showHoverPopover(target);
        }
      }, delay);
    });

    document.addEventListener('pointerout', e => {
      if (!hoverState.activeEl) return;
      const fromEl = e.target.closest(SELECTOR);
      if (fromEl !== hoverState.activeEl) return;
      const toEl = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(SELECTOR) : null;
      if (toEl === hoverState.activeEl) return;
      if (!toEl) hideHoverPopover();
    });

    // Hide cleanly on any scroll (including scrolling inside + Add Card modal results), resize, or Escape
    window.addEventListener('scroll', hideHoverPopover, true);
    window.addEventListener('resize', hideHoverPopover);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') hideHoverPopover();
    });
  }

  // ==================== BUY & LOCAL GAME STORES MODAL (ZIP + SHOPPING LIST) ====================
  function haversineMiles(lat1, lon1, lat2, lon2) {
    const toRad = d => (d * Math.PI) / 180;
    const R = 3958.8;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function openBuyModal(focusCardId = null) {
    const deck = getActiveDeck();
    if (!deck) return;
    hideHoverPopover();
    state.buy.focusCardId = focusCardId;
    const modal = document.getElementById('buy-modal');
    modal.hidden = false;
    const zipInput = document.getElementById('buy-zip-input');
    zipInput.value = state.buy.zip || '';
    renderBuyModal();
    modalA11y.onOpen(modal, zipInput);
    if (state.buy.zip && /^\d{5}$/.test(state.buy.zip) && !state.buy.location) {
      lookupZipStores(state.buy.zip);
    }
  }

  function closeBuyModal() {
    hideHoverPopover();
    const modal = document.getElementById('buy-modal');
    modal.hidden = true;
    modalA11y.onClose(modal);
  }

  async function fetchOverpassWithTimeout(query, timeoutMs = 5500) {
    const endpoints = [
      'https://overpass-api.de/api/interpreter',
      'https://overpass.kumi.systems/api/interpreter'
    ];
    for (const url of endpoints) {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'data=' + encodeURIComponent(query),
          signal: ctrl.signal
        });
        clearTimeout(t);
        if (res.ok) return await res.json();
      } catch (_) {
        clearTimeout(t);
      }
    }
    return null;
  }

  async function lookupZipStores(rawZip) {
    const zip = String(rawZip || '').replace(/\D/g, '').slice(0, 5);
    if (zip.length !== 5) {
      showToast('Please enter a valid 5-digit US ZIP code.');
      return;
    }

    const reqId = ++state.buy.reqId;
    document.getElementById('buy-zip-input').value = zip;
    state.buy.storesStatus = 'loading';
    state.buy.stores = [];
    state.buy.storesNote = 'Looking up ZIP code...';
    renderBuyStores();

    try {
      const zRes = await fetch(`https://api.zippopotam.us/us/${zip}`);
      if (reqId !== state.buy.reqId) return;
      if (!zRes.ok) {
        state.buy.location = null;
        state.buy.storesStatus = 'error';
        state.buy.storesNote = `ZIP code ${zip} was not found. Check the 5 digits and try again.`;
        renderBuyStores();
        return;
      }
      const zJson = await zRes.json();
      if (reqId !== state.buy.reqId) return;
      const place = zJson.places && zJson.places[0];
      if (!place) {
        state.buy.location = null;
        state.buy.storesStatus = 'error';
        state.buy.storesNote = `ZIP code ${zip} was not found. Check the 5 digits and try again.`;
        renderBuyStores();
        return;
      }
      state.buy.zip = zip;
      try { localStorage.setItem(ZIP_STORAGE_KEY, zip); } catch (_) {}
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('topdeck:state-changed', { detail: { reason: 'zip' } }));
      }
      const lat = Number(place.latitude);
      const lon = Number(place.longitude);
      state.buy.location = {
        zip,
        city: place['place name'],
        state: place['state abbreviation'],
        lat,
        lon
      };
      state.buy.storesNote = `Searching OpenStreetMap game & hobby shops near ${state.buy.location.city}, ${state.buy.location.state}...`;
      renderBuyStores();

      // Query OpenStreetMap Overpass for nearby game/hobby/comic stores
      const ovQuery = `[out:json][timeout:6];(node["shop"~"^(games|comics|hobby)$"](around:16000,${lat},${lon});way["shop"~"^(games|comics|hobby)$"](around:16000,${lat},${lon}););out center 18;`;
      const ovJson = await fetchOverpassWithTimeout(ovQuery, 5500);
      if (reqId !== state.buy.reqId) return;

      if (!ovJson) {
        state.buy.storesStatus = 'fallback';
        state.buy.storesNote = `OpenStreetMap directory is busy right now — use the official Wizards WPN Locator or Google Maps buttons above for ${state.buy.location.city}, ${state.buy.location.state} ${zip}.`;
        renderBuyStores();
        return;
      }

      const seenNames = new Set();
      const stores = [];
      for (const el of (ovJson.elements || [])) {
        const tags = el.tags || {};
        const name = tags.name;
        if (!name || seenNames.has(name.toLowerCase())) continue;
        seenNames.add(name.toLowerCase());
        const sLat = el.lat ?? el.center?.lat;
        const sLon = el.lon ?? el.center?.lon;
        const dist = (sLat !== undefined && sLon !== undefined) ? haversineMiles(lat, lon, sLat, sLon) : null;
        const addrParts = [
          [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' '),
          tags['addr:city'] || state.buy.location.city
        ].filter(Boolean);
        stores.push({
          name,
          shopType: tags.shop || 'games',
          address: addrParts.join(', '),
          distance: dist,
          website: tags.website || tags['contact:website'] || '',
          mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${addrParts.join(' ')} ${zip}`)}`
        });
      }
      stores.sort((a, b) => (a.distance ?? 999) - (b.distance ?? 999));
      state.buy.stores = stores.slice(0, 10);
      state.buy.storesStatus = 'done';
      state.buy.storesNote = stores.length
        ? `Found ${stores.length} game/hobby shop${stores.length === 1 ? '' : 's'} within 10 mi via OpenStreetMap.`
        : `No tagged OSM game shops within 10 mi — try the official Wizards WPN Store Locator or Google Maps links above.`;
      renderBuyStores();
    } catch (_) {
      if (reqId !== state.buy.reqId) return;
      state.buy.storesStatus = 'fallback';
      state.buy.storesNote = `Could not reach live store lookup — use the Wizards WPN Locator or Google Maps links for ZIP ${zip}.`;
      if (!state.buy.location) {
        state.buy.location = { zip, city: `ZIP ${zip}`, state: 'US', lat: 0, lon: 0 };
      }
      renderBuyStores();
    }
  }

  function renderBuyStores() {
    const locBar = document.getElementById('buy-zip-location');
    const linksBar = document.getElementById('buy-official-links');
    const listEl = document.getElementById('buy-stores-list');
    const b = state.buy;

    if (b.location) {
      locBar.hidden = false;
      locBar.innerHTML = `<span><strong>${esc(b.location.city)}, ${esc(b.location.state)} ${esc(b.location.zip)}</strong></span><span style="font-size:11.5px;color:var(--text-2);">WPN &amp; Local Shops</span>`;
      linksBar.hidden = false;
      const wpnUrl = `https://locator.wizards.com/search?searchType=stores&query=${encodeURIComponent(b.location.zip)}`;
      const mapsUrl = `https://www.google.com/maps/search/Magic+the+Gathering+card+shop+near+${encodeURIComponent(b.location.zip)}`;
      linksBar.innerHTML = `
        <a class="official-store-link" href="${wpnUrl}" target="_blank" rel="noopener noreferrer">Wizards WPN Locator ↗</a>
        <a class="official-store-link maps" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Google Maps MTG Shops ↗</a>
      `;
    } else {
      locBar.hidden = true;
      linksBar.hidden = true;
    }

    if (b.storesStatus === 'idle') {
      listEl.innerHTML = '<div class="empty-msg" style="padding:18px 12px;">Enter a 5-digit US ZIP code above to locate nearby game &amp; hobby shops.</div>';
    } else if (b.storesStatus === 'loading') {
      listEl.innerHTML = `<div class="empty-msg" style="padding:18px 12px;">${esc(b.storesNote)}</div>`;
    } else if (!b.stores.length) {
      listEl.innerHTML = `<div class="empty-msg" style="padding:16px 12px;">${esc(b.storesNote)}</div>`;
    } else {
      listEl.innerHTML = b.stores.map(s => `
        <div class="store-card">
          <div>
            <div class="store-name">${esc(s.name)}</div>
            <div class="store-addr">${esc(s.address || 'Nearby local shop')} · ${esc(s.shopType)}</div>
          </div>
          <div class="store-right">
            ${s.distance !== null ? `<span class="store-dist">${s.distance.toFixed(1)} mi</span>` : ''}
            <div class="store-links">
              ${s.website ? `<a class="store-link-sm" href="${esc(s.website.startsWith('http') ? s.website : 'https://' + s.website)}" target="_blank" rel="noopener noreferrer">Site ↗</a>` : ''}
              <a class="store-link-sm" href="${esc(s.mapsUrl)}" target="_blank" rel="noopener noreferrer">Directions ↗</a>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  function getShoppingCards(deck) {
    if (state.buy.focusCardId) {
      const single = deck.mainboard.find(c => c.id === state.buy.focusCardId)
        || deck.considering.find(c => c.id === state.buy.focusCardId);
      if (single) return [single];
    }
    return [...deck.mainboard].sort((a, b) => getCardPrice(b) * (b.qty || 1) - getCardPrice(a) * (a.qty || 1));
  }

  function renderBuyModal() {
    const deck = getActiveDeck();
    if (!deck) return;
    renderBuyStores();

    const ownedSet = new Set(deck.ownedNames || []);
    const cards = getShoppingCards(deck);
    const isSingle = Boolean(state.buy.focusCardId && cards.length === 1);

    document.getElementById('buy-list-title').textContent = isSingle
      ? `Single Card Lookup: ${cards[0].name}`
      : `${deck.name} — Shopping List`;
    document.getElementById('buy-show-all-btn').hidden = !isSingle;

    let deckTotal = 0;
    let missingTotal = 0;
    let missingCount = 0;
    for (const c of cards) {
      const q = c.qty || 1;
      const lineCost = getCardPrice(c) * q;
      deckTotal += lineCost;
      if (!ownedSet.has(c.name)) {
        missingTotal += lineCost;
        missingCount += q;
      }
    }

    document.getElementById('buy-totals-row').innerHTML = `
      <div class="buy-total-tile">
        <div class="buy-total-label">${isSingle ? 'Est. Market Price' : 'Est. Deck Total (Scryfall USD)'}</div>
        <div class="buy-total-val">$${deckTotal.toFixed(2)}</div>
      </div>
      <div class="buy-total-tile">
        <div class="buy-total-label">Cards I Need (${missingCount} card${missingCount === 1 ? '' : 's'})</div>
        <div class="buy-total-val missing">$${missingTotal.toFixed(2)}</div>
      </div>
    `;

    const listEl = document.getElementById('buy-shopping-list');
    if (!cards.length) {
      listEl.innerHTML = '<div class="empty-msg">Add cards to your deck to calculate prices and build a shopping list.</div>';
      return;
    }

    listEl.innerHTML = cards.map(c => {
      const q = c.qty || 1;
      const need = !ownedSet.has(c.name);
      const unit = getCardPrice(c);
      const lineTotal = unit * q;
      const tcgUrl = `https://www.tcgplayer.com/search/magic/product?productLineName=magic&q=${encodeURIComponent(c.name)}`;
      const scryUrl = `https://scryfall.com/search?q=!${encodeURIComponent(`"${c.name}"`)}`;
      return `
        <div class="shop-row ${need ? '' : 'owned'}" data-card-id="${esc(c.id)}">
          <label class="shop-left">
            <input type="checkbox" data-need-name="${esc(c.name)}" ${need ? 'checked' : ''} />
            <img class="tray-thumb" src="${getCardImgUrl(c, 'art')}" alt="" loading="lazy" />
            <span class="shop-card-name">${q}× ${esc(c.name)}</span>
          </label>
          <div class="shop-right">
            <span class="shop-price">$${lineTotal.toFixed(2)}</span>
            <a class="store-link-sm" href="${tcgUrl}" target="_blank" rel="noopener noreferrer">TCG ↗</a>
            <a class="store-link-sm" href="${scryUrl}" target="_blank" rel="noopener noreferrer">Scry ↗</a>
          </div>
        </div>
      `;
    }).join('');
  }

  function copyShoppingList(format) {
    const deck = getActiveDeck();
    if (!deck) return;
    const ownedSet = new Set(deck.ownedNames || []);
    const needed = getShoppingCards(deck).filter(c => !ownedSet.has(c.name));
    if (!needed.length) {
      showToast('All cards are marked as owned — check cards you need first.');
      return;
    }
    let text = '';
    if (format === 'tcg') {
      text = needed.map(c => `${c.qty || 1} ${c.name}`).join('\n');
    } else {
      const total = needed.reduce((s, c) => s + getCardPrice(c) * (c.qty || 1), 0);
      const loc = state.buy.location ? ` (ZIP ${state.buy.location.zip})` : '';
      text = `Topdeck Shopping List — ${deck.name}${loc} (Est. $${total.toFixed(2)})\n`
        + needed.map(c => `${c.qty || 1} ${c.name} — $${(getCardPrice(c) * (c.qty || 1)).toFixed(2)}`).join('\n');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(format === 'tcg'
      ? `Copied ${needed.length} cards for TCGplayer Mass Entry!`
      : `Copied LGS shopping list (${needed.length} entries) to clipboard!`);
  }

  // ==================== UNIVERSAL MTG .TXT DECKLIST SAVE & LOAD ====================
  function buildLocalCardIndex() {
    const map = new Map();
    const sources = [
      ...Object.values((typeof window !== 'undefined' && window.TOPDECK_STARTER_DB) || {}),
      ...SAMPLE_RAFFINE_MAINBOARD,
      ...SAMPLE_RAFFINE_CONSIDERING,
      ...EXTRA_CATALOG,
      ...STARTER_COMMANDERS,
      ...STARTER_KRENKO_MAINBOARD,
      ...STARTER_LATHRIL_MAINBOARD,
      ...STARTER_IZZET_MAINBOARD,
      ...LOCAL_CATALOG
    ];
    for (const c of sources) {
      if (c && c.name && !map.has(c.name.toLowerCase())) {
        map.set(c.name.toLowerCase(), hydrateOracle(clone(c)));
      }
    }
    return map;
  }

  function formatDeckAsTxt(deck) {
    const fmtLabel = deck.format === 'commander' ? 'Commander' : '60-Card';
    const lines = [`// Topdeck Decklist — ${deck.name} (${fmtLabel})`];

    const cmdr = deck.format === 'commander' ? deck.mainboard.find(c => c.isCommander) : null;
    if (cmdr) {
      lines.push('// Commander');
      lines.push(`1 ${cmdr.name}`);
      lines.push('');
    }

    const mainCards = deck.mainboard
      .filter(c => !c.isCommander)
      .sort((a, b) => a.type.localeCompare(b.type) || a.cmc - b.cmc || a.name.localeCompare(b.name));

    lines.push('// Deck');
    mainCards.forEach(c => {
      lines.push(`${c.qty || 1} ${c.name}`);
    });

    if (deck.considering && deck.considering.length) {
      lines.push('');
      lines.push('// Considering');
      deck.considering.forEach(c => {
        lines.push(`${c.qty || 1} ${c.name}`);
      });
    }

    return lines.join('\n') + '\n';
  }

  function exportDeckToTxt(deck) {
    if (!deck) return;
    const content = formatDeckAsTxt(deck);
    const filename = `${slug(deck.name) || 'topdeck-deck'}.txt`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Saved ${filename} (Moxfield / Archidekt / MTGO / Arena compatible)`);
  }

  function cleanImportedCardName(raw) {
    let s = raw.trim();
    // Strip trailing tags like #Commander, *F*, *E*, <foil>, and Moxfield/Arena set+collector suffixes "(CMM) 410" or "[M10]"
    s = s.replace(/\s+#.*$/, '');
    s = s.replace(/\s+\*[A-Z]+\*\s*$/gi, '');
    s = s.replace(/\s+<[^>]+>\s*$/g, '');
    s = s.replace(/\s+\([A-Za-z0-9]{2,6}\)\s*[A-Za-z0-9★\-]*\s*$/, '');
    s = s.replace(/\s+\[[A-Za-z0-9]{2,6}\]\s*[A-Za-z0-9★\-]*\s*$/, '');
    s = s.replace(/\s+\*[A-Z]+\*\s*$/gi, '');
    return s.trim();
  }

  function parseUniversalMtgTxt(rawText, filename = '') {
    let deckName = '';
    let formatHint = null;
    let section = 'deck'; // 'commander' | 'deck' | 'considering'
    const commanderItems = [];
    const mainItems = [];
    const consideringItems = [];

    const lines = String(rawText || '').split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;

      // Topdeck export header: // Topdeck Decklist — Name (Commander)
      const topdeckMeta = line.match(/^\/\/\s*Topdeck\s+Decklist\s*[—–-]\s*(.+?)(?:\s*\((Commander|60-Card)\))?\s*$/i);
      if (topdeckMeta) {
        deckName = topdeckMeta[1].trim();
        if (topdeckMeta[2]) formatHint = topdeckMeta[2].toLowerCase() === 'commander' ? 'commander' : 'standard60';
        continue;
      }

      // Section headers (with or without // or :)
      const cleanSec = line.replace(/^\/\/\s*/, '').replace(/:$/, '').trim().toLowerCase();
      if (cleanSec === 'commander' || cleanSec === 'commanders') { section = 'commander'; continue; }
      if (cleanSec === 'deck' || cleanSec === 'mainboard' || cleanSec === 'main' || cleanSec === 'maindeck') { section = 'deck'; continue; }
      if (cleanSec === 'considering' || cleanSec === 'sideboard' || cleanSec === 'maybeboard' || cleanSec === 'acquireboard') { section = 'considering'; continue; }
      if (cleanSec === 'about') { continue; }
      if (line.startsWith('//') || line.startsWith('#')) continue;

      // MTGO Sideboard prefix: SB: 2 Negate
      let targetSec = section;
      let body = line;
      if (/^SB:\s*/i.test(body)) {
        targetSec = 'considering';
        body = body.replace(/^SB:\s*/i, '').trim();
      }

      const m = body.match(/^(\d+)x?\s+(.+)$/i);
      const qty = m ? Math.max(1, parseInt(m[1], 10)) : 1;
      const name = cleanImportedCardName(m ? m[2] : body);
      if (!name) continue;

      const entry = { qty, name };
      if (targetSec === 'commander') commanderItems.push(entry);
      else if (targetSec === 'considering') consideringItems.push(entry);
      else mainItems.push(entry);
    }

    if (!deckName && filename) {
      deckName = filename
        .replace(/\.[^.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .trim()
        .replace(/\b\w/g, ch => ch.toUpperCase());
    }
    if (!deckName) deckName = 'Imported Deck';

    const mainTotal = mainItems.reduce((s, x) => s + x.qty, 0) + commanderItems.reduce((s, x) => s + x.qty, 0);
    const format = formatHint || (commanderItems.length > 0 || mainTotal > 75 ? 'commander' : 'standard60');

    return { deckName, format, commanderItems, mainItems, consideringItems };
  }

  async function resolveCardNamesBatch(uniqueNames) {
    const localIdx = buildLocalCardIndex();
    const resolved = new Map();
    const toFetch = [];

    for (const name of uniqueNames) {
      const key = name.toLowerCase();
      if (localIdx.has(key)) {
        resolved.set(key, localIdx.get(key));
      } else {
        toFetch.push(name);
      }
    }

    // Fetch missing cards from Scryfall /cards/collection in polite batches of <= 75
    for (let i = 0; i < toFetch.length; i += 75) {
      const batch = toFetch.slice(i, i + 75);
      try {
        const res = await fetch('https://api.scryfall.com/cards/collection', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ identifiers: batch.map(name => ({ name })) })
        });
        if (res.ok) {
          const json = await res.json();
          for (const sc of (json.data || [])) {
            const card = scryfallToCard(sc);
            resolved.set(card.name.toLowerCase(), card);
            if (sc.name) resolved.set(sc.name.toLowerCase(), card);
            if (sc.card_faces && sc.card_faces[0]) resolved.set(sc.card_faces[0].name.toLowerCase(), card);
          }
        }
      } catch (_) {}
      if (i + 75 < toFetch.length) await new Promise(r => setTimeout(r, 120));
    }

    return resolved;
  }

  async function loadDeckFromTxt(rawText, filename = '') {
    const parsed = parseUniversalMtgTxt(rawText, filename);
    const allItems = [...parsed.commanderItems, ...parsed.mainItems, ...parsed.consideringItems];
    if (!allItems.length) {
      showToast('No card lines found in that .txt file.');
      return;
    }

    showToast(`Loading "${parsed.deckName}" (${allItems.length} entries)...`);
    const uniqueNames = [...new Set(allItems.map(i => i.name))];
    const resolvedMap = await resolveCardNamesBatch(uniqueNames);

    const makeCard = (item, isCmdr = false) => {
      const found = resolvedMap.get(item.name.toLowerCase());
      const base = found ? clone(found) : {
        id: slug(item.name),
        name: item.name,
        cost: '',
        cmc: 0,
        type: 'Spell',
        typeLine: 'Card',
        oracle: '',
        pt: '',
        usd: 0,
        colors: [],
        tags: ['Synergy']
      };
      base.qty = isCmdr ? 1 : item.qty;
      if (isCmdr) base.isCommander = true;
      else delete base.isCommander;
      return base;
    };

    const now = toIsoTime();
    const newDeck = {
      id: makeUuid(),
      name: parsed.deckName,
      format: parsed.format,
      targetSize: parsed.format === 'commander' ? 100 : 60,
      colors: [],
      isSample: false,
      schemaVersion: DECK_SCHEMA_VERSION,
      ownerId: null,
      syncState: 'local',
      ownedNames: [],
      createdAt: now,
      updatedAt: now,
      mainboard: [],
      considering: []
    };

    // Add Commander first if present
    if (parsed.commanderItems.length) {
      const cmdrCard = makeCard(parsed.commanderItems[0], true);
      newDeck.mainboard.push(cmdrCard);
      newDeck.colors = WUBRG_ORDER.filter(c => (cmdrCard.colors || []).includes(c));
    }

    // Merge mainboard entries cleanly
    for (const item of parsed.mainItems) {
      const card = makeCard(item, false);
      const existing = newDeck.mainboard.find(c => c.name.toLowerCase() === card.name.toLowerCase());
      if (existing) {
        if (!existing.isCommander) existing.qty = (existing.qty || 1) + item.qty;
      } else {
        newDeck.mainboard.push(card);
      }
    }

    // Merge considering / sideboard entries cleanly
    for (const item of parsed.consideringItems) {
      const card = makeCard(item, false);
      const existing = newDeck.considering.find(c => c.name.toLowerCase() === card.name.toLowerCase());
      if (existing) existing.qty = (existing.qty || 1) + item.qty;
      else newDeck.considering.push(card);
    }

    // Infer deck colors if not set by Commander
    ensureDeckSchemaV2(newDeck, filename ? `Imported from ${filename}` : 'Imported from .txt');
    if (!newDeck.colors.length) {
      const colSet = new Set();
      newDeck.mainboard.forEach(c => {
        (c.colors || []).forEach(col => colSet.add(col));
        Object.entries(countPips(c.cost)).forEach(([k, v]) => { if (v > 0) colSet.add(k); });
      });
      newDeck.colors = WUBRG_ORDER.filter(c => colSet.has(c));
    }

    state.decks.unshift(newDeck);
    state.activeDeckId = newDeck.id;
    state.activeView = 'deck';
    state.filter = 'all';
    state.search = '';
    state.cutMode = false;
    state.undoStack = [];
    state.selectedCardId = newDeck.mainboard[0]?.id || null;
    document.getElementById('deck-search').value = '';
    document.querySelectorAll('#filter-pills .pill').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));

    persistState();
    renderAll();
    dealHand(0);

    const totalMain = newDeck.mainboard.reduce((s, c) => s + (c.qty || 1), 0);
    const fmtText = newDeck.format === 'commander' ? 'Commander' : '60-Card';
    showToast(`Loaded "${newDeck.name}" — ${totalMain} cards (${fmtText}) saved to My Saved Decks!`);
  }

  // ==================== ACCOUNT-READY DECK HISTORY & SNAPSHOTS MODAL ====================
  function formatExactTimestamp(iso) {
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      return d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  function openHistoryModal() {
    const deck = getActiveDeck();
    if (!deck) return;
    ensureDeckSchemaV2(deck);
    hideHoverPopover();
    const uncommitted = countDiffChanges(getUncommittedDiff(deck));
    const latest = getLatestSnapshot(deck);
    state.history.selectedId = uncommitted > 0 ? '__live__' : (latest ? latest.id : null);
    const modal = document.getElementById('history-modal');
    modal.hidden = false;
    const noteEl = document.getElementById('history-note-input');
    if (noteEl) noteEl.value = '';
    renderHistoryModal();
    modalA11y.onOpen(modal, noteEl || document.getElementById('history-close'));
  }

  function closeHistoryModal() {
    const modal = document.getElementById('history-modal');
    modal.hidden = true;
    hideHoverPopover();
    modalA11y.onClose(modal);
  }

  function saveManualSnapshot() {
    let deck = getActiveDeck();
    if (!deck) return;
    if (deck.isSample && deck.id !== 'sample-raffine') {
      deck = ensureEditableDeckCopy();
    }
    ensureDeckSchemaV2(deck);
    const noteEl = document.getElementById('history-note-input');
    const rawNote = noteEl ? noteEl.value.trim() : '';
    const entry = appendDeckSnapshot(deck, { note: rawNote, auto: false });
    if (noteEl) noteEl.value = '';
    state.history.selectedId = entry.id;
    persistState();
    renderAll();
    renderHistoryModal();
    showToast(`Saved snapshot v${entry.version}${rawNote ? ` — "${rawNote}"` : ''}.`);
  }

  function renderHistoryDiffCardRow(item, kind, deck) {
    const resolved = resolveCardForSnapshot(item, deck) || { id: canonicalCardId(item.name), name: item.name };
    const sign = kind === 'add' ? `+${item.delta || 1}` : `−${item.delta || 1}`;
    return `
      <div class="history-diff-card ${kind}" data-history-card-name="${esc(item.name)}" title="${esc(item.name)}">
        <div class="history-diff-card-left">
          <img class="history-diff-thumb" src="${getCardImgUrl(resolved, 'art')}" alt="" loading="lazy" />
          <span class="history-diff-sign">${sign}</span>
          <span class="history-diff-name">${esc(item.name)}</span>
        </div>
        ${renderManaCost(resolved.cost || '')}
      </div>
    `;
  }

  function renderHistoryModal() {
    const modal = document.getElementById('history-modal');
    if (!modal || modal.hidden) return;
    const deck = getActiveDeck();
    if (!deck) return;
    ensureDeckSchemaV2(deck);

    const history = deck.history || [];
    const latest = getLatestSnapshot(deck);
    const liveDiff = getUncommittedDiff(deck);
    const liveMainAdd = liveDiff.added.reduce((s, x) => s + (x.delta || 1), 0);
    const liveMainRem = liveDiff.removed.reduce((s, x) => s + (x.delta || 1), 0);
    const liveConsAdd = liveDiff.consideringAdded.reduce((s, x) => s + (x.delta || 1), 0);
    const liveConsRem = liveDiff.consideringRemoved.reduce((s, x) => s + (x.delta || 1), 0);
    const liveTotalChanges = countDiffChanges(liveDiff);
    const curTotal = (deck.mainboard || []).reduce((s, c) => s + (c.qty || 1), 0);

    document.getElementById('history-modal-sub').textContent =
      `${deck.name} · v${latest ? latest.version : 1} · ${curTotal} / ${deck.targetSize} cards`;
    document.getElementById('history-count-meta').textContent =
      `${history.length} / ${MAX_HISTORY_SNAPSHOTS} saved`;

    // Uncommitted status row
    const statusEl = document.getElementById('history-uncommitted-status');
    if (liveTotalChanges === 0) {
      statusEl.innerHTML = `
        <div class="history-status-pills">
          <span class="history-pill uptodate">Up to date with v${latest ? latest.version : 1} ✓</span>
        </div>
        <span style="font-size:11.5px;color:var(--text-3);">Save a named milestone anytime</span>
      `;
    } else {
      const pills = [];
      if (liveMainAdd > 0) pills.push(`<span class="history-pill add">+${liveMainAdd} Added</span>`);
      if (liveMainRem > 0) pills.push(`<span class="history-pill rem">−${liveMainRem} Removed</span>`);
      if (liveConsAdd > 0 || liveConsRem > 0) {
        pills.push(`<span class="history-pill muted">Considering +${liveConsAdd} / −${liveConsRem}</span>`);
      }
      statusEl.innerHTML = `
        <div class="history-status-pills">
          <strong style="color:var(--gold);font-size:12px;">Unsaved changes:</strong>
          ${pills.join('')}
        </div>
        <span style="font-size:11.5px;color:var(--text-3);">Since v${latest ? latest.version : 1}</span>
      `;
    }

    // Ensure selectedId is valid
    if (state.history.selectedId === '__live__' && liveTotalChanges === 0) {
      state.history.selectedId = latest ? latest.id : null;
    } else if (state.history.selectedId !== '__live__' && !history.some(h => h.id === state.history.selectedId)) {
      state.history.selectedId = liveTotalChanges > 0 ? '__live__' : (latest ? latest.id : null);
    }

    // Timeline list (newest first, with optional live uncommitted item at top)
    const timelineEl = document.getElementById('history-timeline');
    let timelineHtml = '';
    if (liveTotalChanges > 0) {
      const active = state.history.selectedId === '__live__';
      timelineHtml += `
        <button type="button" class="history-entry is-live ${active ? 'active' : ''}" data-history-select="__live__">
          <div class="history-entry-top">
            <div class="history-ver-wrap">
              <span class="history-ver-badge">Unsaved</span>
            </div>
            <span class="history-time">Live edits</span>
          </div>
          <div class="history-entry-note">Current working decklist</div>
          <div class="history-entry-meta">
            <span>${curTotal} cards</span>
            <span class="history-delta-inline">
              ${liveMainAdd > 0 ? `<span class="d-add">+${liveMainAdd}</span>` : ''}
              ${liveMainRem > 0 ? `<span class="d-rem">−${liveMainRem}</span>` : ''}
              ${(liveMainAdd === 0 && liveMainRem === 0) ? `<span>Considering ±${liveConsAdd + liveConsRem}</span>` : ''}
            </span>
          </div>
        </button>
      `;
    }

    const newestFirst = [...history].reverse();
    timelineHtml += newestFirst.map(h => {
      const active = state.history.selectedId === h.id;
      const addN = (h.diff?.added || []).reduce((s, x) => s + (x.delta || 1), 0);
      const remN = (h.diff?.removed || []).reduce((s, x) => s + (x.delta || 1), 0);
      const consN = (h.diff?.consideringAdded || []).reduce((s, x) => s + (x.delta || 1), 0)
        + (h.diff?.consideringRemoved || []).reduce((s, x) => s + (x.delta || 1), 0);
      return `
        <button type="button" class="history-entry ${active ? 'active' : ''}" data-history-select="${esc(h.id)}">
          <div class="history-entry-top">
            <div class="history-ver-wrap">
              <span class="history-ver-badge">v${h.version}</span>
              ${h.auto ? '<span class="history-auto-tag">Auto</span>' : ''}
            </div>
            <span class="history-time" title="${esc(formatExactTimestamp(h.createdAt))}">${esc(formatRelativeTime(h.createdAt, ''))}</span>
          </div>
          <div class="history-entry-note" title="${esc(h.note)}">${esc(h.note)}</div>
          <div class="history-entry-meta">
            <span>${h.cardCount || 0} cards</span>
            <span class="history-delta-inline">
              ${h.version === 1
                ? '<span>Baseline</span>'
                : (addN > 0 || remN > 0)
                  ? `${addN > 0 ? `<span class="d-add">+${addN}</span>` : ''}${remN > 0 ? `<span class="d-rem">−${remN}</span>` : ''}`
                  : consN > 0
                    ? `<span>Tray ±${consN}</span>`
                    : '<span>No diff</span>'}
            </span>
          </div>
        </button>
      `;
    }).join('');
    timelineEl.innerHTML = timelineHtml;

    // Diff Inspector pane
    const diffPanel = document.getElementById('history-diff-panel');
    const isLiveSel = state.history.selectedId === '__live__';
    const selectedEntry = isLiveSel ? null : history.find(h => h.id === state.history.selectedId) || latest;

    if (isLiveSel) {
      diffPanel.innerHTML = `
        <div class="history-diff-head">
          <div>
            <h3 class="history-diff-title">Unsaved Edits (vs v${latest ? latest.version : 1})</h3>
            <p class="history-diff-sub">${curTotal} cards in mainboard · Enter a note above to save as v${(latest ? latest.version : 0) + 1}</p>
          </div>
        </div>
        ${renderHistoryDiffBody(liveDiff, deck, false, null)}
      `;
    } else if (selectedEntry) {
      const snapDiffFromCurrent = computeSnapshotDiff(selectedEntry.snapshot, buildCompactSnapshot(deck));
      const matchesCurrent = countDiffChanges(snapDiffFromCurrent) === 0;
      diffPanel.innerHTML = `
        <div class="history-diff-head">
          <div>
            <h3 class="history-diff-title">v${selectedEntry.version} — ${esc(selectedEntry.note)}</h3>
            <p class="history-diff-sub">${esc(formatExactTimestamp(selectedEntry.createdAt))} · ${selectedEntry.cardCount || 0} cards${selectedEntry.snapshot?.commanderName ? ` · Commander: ${esc(selectedEntry.snapshot.commanderName)}` : ''}</p>
          </div>
          ${matchesCurrent
            ? '<button type="button" class="btn btn-sm btn-ghost" disabled>Current Version ✓</button>'
            : `<button type="button" class="btn btn-sm btn-primary" data-history-restore="${esc(selectedEntry.id)}">Restore This Version</button>`}
        </div>
        ${renderHistoryDiffBody(selectedEntry.diff, deck, selectedEntry.version === 1, selectedEntry)}
      `;
    }
  }

  function renderHistoryDiffBody(diff, deck, isBaseline, entry) {
    const added = diff?.added || [];
    const removed = diff?.removed || [];
    const consAdd = diff?.consideringAdded || [];
    const consRem = diff?.consideringRemoved || [];
    const hasChanges = added.length || removed.length || consAdd.length || consRem.length;

    if (isBaseline && !hasChanges && entry) {
      const cards = entry.snapshot?.cards || [];
      const sampleCards = cards.slice(0, 8);
      return `
        <div class="history-baseline-box">
          <strong>v1 Baseline Snapshot</strong>
          <span>Captured ${entry.cardCount || 0} mainboard cards${(entry.snapshot?.considering || []).length ? ` and ${entry.snapshot.considering.length} Considering cards` : ''}. Every future edit is tracked relative to this baseline so you can safely roll back anytime.</span>
        </div>
        ${sampleCards.length ? `
          <div class="history-diff-section">
            <div class="history-diff-sec-head muted">Snapshot Highlights (${cards.length} unique entries)</div>
            <div class="history-diff-list">
              ${sampleCards.map(c => renderHistoryDiffCardRow({ id: c.id, name: c.name, delta: c.qty || 1 }, 'add', deck)).join('')}
            </div>
          </div>
        ` : ''}
      `;
    }

    if (!hasChanges) {
      return '<div class="empty-msg" style="padding:18px 12px;">No card changes recorded in this snapshot (milestone save).</div>';
    }

    let html = '';
    if (added.length) {
      const addSum = added.reduce((s, x) => s + (x.delta || 1), 0);
      html += `
        <div class="history-diff-section">
          <div class="history-diff-sec-head add">+ Added to Deck (${addSum})</div>
          <div class="history-diff-list">
            ${added.map(item => renderHistoryDiffCardRow(item, 'add', deck)).join('')}
          </div>
        </div>
      `;
    }
    if (removed.length) {
      const remSum = removed.reduce((s, x) => s + (x.delta || 1), 0);
      html += `
        <div class="history-diff-section">
          <div class="history-diff-sec-head rem">− Removed from Deck (${remSum})</div>
          <div class="history-diff-list">
            ${removed.map(item => renderHistoryDiffCardRow(item, 'rem', deck)).join('')}
          </div>
        </div>
      `;
    }
    if (consAdd.length || consRem.length) {
      html += `
        <div class="history-diff-section">
          <div class="history-diff-sec-head muted">Considering Tray Changes</div>
          <div class="history-diff-list">
            ${consAdd.map(item => renderHistoryDiffCardRow(item, 'add', deck)).join('')}
            ${consRem.map(item => renderHistoryDiffCardRow(item, 'rem', deck)).join('')}
          </div>
        </div>
      `;
    }
    return html;
  }

  // ==================== ACCOUNT-READY EXPORT / IMPORT HELPER ====================
  function buildAccountTransferPayload(options = {}) {
    const includeSamples = Boolean(options.includeSamples);
    let targetDecks = state.decks.filter(d => includeSamples || !d.isSample);
    if (!targetDecks.length && options.fallbackToActive) {
      const active = getActiveDeck();
      if (active) targetDecks = [active];
    }
    const decksOut = targetDecks.map(d => {
      const copy = ensureDeckSchemaV2(clone(d));
      if (!copy.isSample && !isUuid(copy.id)) copy.id = makeUuid();
      return {
        id: copy.id,
        schemaVersion: DECK_SCHEMA_VERSION,
        ownerId: copy.ownerId ?? null,
        syncState: copy.syncState || 'local',
        name: copy.name,
        format: copy.format || 'commander',
        targetSize: copy.targetSize || (copy.format === 'standard60' ? 60 : 100),
        colors: Array.isArray(copy.colors) ? [...copy.colors] : [],
        sourcePreconId: copy.sourcePreconId || undefined,
        bracketIntent: copy.bracketIntent || 'auto',
        createdAt: toIsoTime(copy.createdAt),
        updatedAt: toIsoTime(copy.updatedAt),
        ownedNames: Array.isArray(copy.ownedNames) ? [...copy.ownedNames] : [],
        mainboard: copy.mainboard,
        considering: copy.considering,
        history: copy.history
      };
    });
    return {
      schemaVersion: DECK_SCHEMA_VERSION,
      exportedAt: toIsoTime(),
      ownerId: decksOut[0]?.ownerId ?? null,
      syncState: decksOut.some(d => d.syncState === 'synced') ? 'synced' : 'local',
      source: 'topdeck-web',
      decks: decksOut,
      preferences: {
        zip: state.buy.zip || '',
        owned: getOwnedMap()
      },
      cardCache: clone(cardMetaCache)
    };
  }

  function importAccountTransferPayload(rawPayload, options = {}) {
    const payload = typeof rawPayload === 'string' ? JSON.parse(rawPayload) : rawPayload;
    if (!payload || !Array.isArray(payload.decks)) {
      throw new Error('Invalid Topdeck JSON backup: missing decks array.');
    }

    const validRawDecks = payload.decks.filter(rawDeck =>
      rawDeck && typeof rawDeck === 'object'
      && typeof rawDeck.name === 'string' && rawDeck.name.trim().length > 0
      && Array.isArray(rawDeck.mainboard)
    );
    if (!validRawDecks.length) {
      throw new Error('Invalid Topdeck JSON backup: no valid decks found.');
    }

    if (payload.cardCache && typeof payload.cardCache === 'object') {
      Object.entries(payload.cardCache).forEach(([k, v]) => {
        if (v && v.name) cardMetaCache[normCardName(k)] = clone(v);
      });
      saveCardMetaCache();
    }

    let imported = 0;
    let updated = 0;
    let lastImportedId = null;

    validRawDecks.forEach(rawDeck => {
      const incoming = clone(rawDeck);
      incoming.name = incoming.name.trim();
      incoming.isSample = false;
      incoming.isPrecon = false;
      if (!isUuid(incoming.id)) incoming.id = makeUuid();
      ensureDeckSchemaV2(incoming, 'Imported from JSON backup');

      const existingIdx = state.decks.findIndex(d => !d.isSample && d.id === incoming.id);
      if (existingIdx !== -1) {
        state.decks[existingIdx] = incoming;
        updated += 1;
      } else {
        state.decks.unshift(incoming);
        imported += 1;
      }
      lastImportedId = incoming.id;
    });

    if (payload.preferences && typeof payload.preferences === 'object') {
      applyAccountPreferences(payload.preferences, { silentSync: true });
    }

    if (!options.preserveActiveView && lastImportedId && (!state.activeDeckId || state.activeView === 'start')) {
      state.activeDeckId = lastImportedId;
    }
    persistState({ silentSync: Boolean(options.silentSync), preserveTimestamp: Boolean(options.silentSync) });
    renderAll();
    renderHistoryModal();
    return { imported, updated, totalDecks: state.decks.filter(d => !d.isSample).length };
  }

  function stampAccountOwnership(ownerId, syncState = 'synced', options = {}) {
    const userDecks = state.decks.filter(d => !d.isSample);
    let stampedCount = 0;
    userDecks.forEach(d => {
      if (options.onlyUnownedOrSelf && d.ownerId !== null && d.ownerId !== undefined && d.ownerId !== ownerId) {
        return;
      }
      d.ownerId = ownerId || null;
      d.syncState = syncState || (ownerId ? 'synced' : 'local');
      stampedCount += 1;
    });
    persistState({ silentSync: true, preserveTimestamp: true });
    renderAll();
    renderHistoryModal();
    return stampedCount;
  }

  function isolateAccountOnSignOut(signedOutUserId) {
    if (!signedOutUserId) return 0;
    const before = state.decks.length;
    const removedIds = new Set();
    state.decks = state.decks.filter(d => {
      if (!d.isSample && d.ownerId === signedOutUserId) {
        removedIds.add(d.id);
        return false;
      }
      return true;
    });
    if (state.activeDeckId && removedIds.has(state.activeDeckId)) {
      state.activeDeckId = null;
      state.activeView = 'start';
      state.selectedCardId = null;
    }
    persistState({ silentSync: true, preserveTimestamp: true });
    renderAll();
    renderHistoryModal();
    return before - state.decks.length;
  }

  function getAccountPreferences() {
    return {
      zip: state.buy.zip || '',
      owned: getOwnedMap()
    };
  }

  function applyAccountPreferences(prefs, options = {}) {
    if (!prefs || typeof prefs !== 'object') return;
    if (typeof prefs.zip === 'string' && prefs.zip.trim()) {
      const cleanZip = prefs.zip.replace(/\D/g, '').slice(0, 5);
      if (cleanZip.length === 5) {
        state.buy.zip = cleanZip;
        try { localStorage.setItem(ZIP_STORAGE_KEY, cleanZip); } catch (_) {}
      }
    }
    if (prefs.owned && typeof prefs.owned === 'object') {
      state.decks.forEach(d => {
        if (Array.isArray(prefs.owned[d.id])) {
          d.ownedNames = Array.from(new Set([...(d.ownedNames || []), ...prefs.owned[d.id]]));
        }
      });
    }
    if (!options.silentSync) {
      persistState({ silentSync: true, preserveTimestamp: true });
    }
  }

  function downloadBackupJson() {
    const payload = buildAccountTransferPayload({ fallbackToActive: true });
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `topdeck-backup-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Exported ${payload.decks.length} deck${payload.decks.length === 1 ? '' : 's'} + full history as JSON.`);
  }

  if (typeof window !== 'undefined') {
    window.TopdeckAccountTransfer = {
      schemaVersion: DECK_SCHEMA_VERSION,
      exportPayload: buildAccountTransferPayload,
      importPayload: importAccountTransferPayload,
      stampOwnership: stampAccountOwnership,
      isolateAccountOnSignOut,
      getPreferences: getAccountPreferences,
      applyPreferences: applyAccountPreferences,
      getUserDeckCount: () => state.decks.filter(d => !d.isSample).length,
      showToast
    };
    window.TopdeckBrackets = {
      evaluate: evaluateCommanderBracket,
      data: OFFICIAL_BRACKETS_DATA
    };
  }

  // ==================== MOBILE CARD DETAIL BOTTOM SHEET (TAP-TO-INSPECT) ====================
  const sheetState = {
    card: null,
    context: null, // 'deck' | 'add' | 'commander'
    qaIdx: null,
    cmdrIdx: null,
    flipped: false
  };

  function isMobileViewport() {
    return window.matchMedia && window.matchMedia('(max-width: 640px), (pointer: coarse)').matches;
  }

  function openMobileCardSheet(rawCard, context = 'deck', listIdx = null) {
    const card = hydrateOracle(rawCard);
    if (!card) return;
    hideHoverPopover();
    sheetState.card = card;
    sheetState.context = context;
    sheetState.qaIdx = context === 'add' ? listIdx : null;
    sheetState.cmdrIdx = context === 'commander' ? listIdx : null;
    sheetState.flipped = false;

    const backdrop = document.getElementById('mobile-card-sheet');
    backdrop.hidden = false;
    renderMobileCardSheet();
    modalA11y.onOpen(backdrop, document.getElementById('mobile-sheet-close'));
  }

  function closeMobileCardSheet() {
    sheetState.card = null;
    sheetState.context = null;
    sheetState.qaIdx = null;
    sheetState.cmdrIdx = null;
    sheetState.flipped = false;
    const backdrop = document.getElementById('mobile-card-sheet');
    if (backdrop) {
      backdrop.hidden = true;
      modalA11y.onClose(backdrop);
    }
  }

  function stepMobileSheet(delta) {
    if (sheetState.context === 'commander') {
      const list = state.startCmdrResults.length ? state.startCmdrResults : STARTER_COMMANDERS;
      if (!list.length) return;
      let idx = sheetState.cmdrIdx;
      if (idx === null || idx < 0) {
        idx = list.findIndex(c => c.name === sheetState.card?.name);
        if (idx === -1) idx = 0;
      }
      const next = idx + delta;
      if (next < 0 || next >= list.length) return;
      sheetState.cmdrIdx = next;
      sheetState.card = hydrateOracle(list[next]);
      sheetState.flipped = false;
      const targetPage = Math.floor(next / CMDR_PAGE_SIZE);
      if (targetPage !== state.startCmdrPage) {
        state.startCmdrPage = targetPage;
        renderStartScreen();
      }
      renderMobileCardSheet();
    } else if (sheetState.context === 'add') {
      const maxVis = Math.min(state.qaDisplayCount, state.qaResults.length);
      if (!maxVis || sheetState.qaIdx === null) return;
      const next = sheetState.qaIdx + delta;
      if (next < 0 || next >= maxVis) return;
      sheetState.qaIdx = next;
      sheetState.card = hydrateOracle(state.qaResults[next]);
      sheetState.flipped = false;
      renderMobileCardSheet();
    }
  }

  function getCardIdentityColors(card) {
    if (Array.isArray(card.colors)) return WUBRG_ORDER.filter(c => card.colors.includes(c));
    const p = countPips(card.cost);
    return WUBRG_ORDER.filter(c => p[c] > 0);
  }

  function renderMobileCardSheet() {
    const body = document.getElementById('mobile-card-sheet-body');
    const card = sheetState.card;
    if (!body || !card) return;
    const deck = getActiveDeck();
    const ctx = sheetState.context;
    const price = getCardPrice(card);
    const idCols = getCardIdentityColors(card);
    const identityHtml = idCols.length
      ? `<span class="sheet-id-pill">ID ${idCols.map(c => renderManaPip(c)).join('')}</span>`
      : '<span class="sheet-id-pill">Colorless</span>';

    let pagerHtml = '';
    if (ctx === 'commander') {
      const list = state.startCmdrResults.length ? state.startCmdrResults : STARTER_COMMANDERS;
      let idx = sheetState.cmdrIdx;
      if (idx === null || idx < 0) idx = list.findIndex(c => c.name === card.name);
      if (idx >= 0 && list.length > 1) {
        sheetState.cmdrIdx = idx;
        const pageStart = state.startCmdrPage * CMDR_PAGE_SIZE;
        const pageLen = Math.min(CMDR_PAGE_SIZE, list.length - pageStart);
        const posInPage = idx >= pageStart && idx < pageStart + pageLen ? (idx - pageStart + 1) : (idx + 1);
        const posTotal = idx >= pageStart && idx < pageStart + pageLen ? pageLen : list.length;
        pagerHtml = `
          <div class="sheet-pager">
            <button type="button" class="btn btn-sm btn-ghost" data-sheet-nav="-1" ${idx <= 0 ? 'disabled' : ''}>← Prev</button>
            <span class="sheet-pager-pos">${posInPage} / ${posTotal}</span>
            <button type="button" class="btn btn-sm btn-ghost" data-sheet-nav="1" ${idx >= list.length - 1 ? 'disabled' : ''}>Next →</button>
          </div>
        `;
      }
    } else if (ctx === 'add') {
      const maxVis = Math.min(state.qaDisplayCount, state.qaResults.length);
      if (sheetState.qaIdx !== null && maxVis > 1) {
        pagerHtml = `
          <div class="sheet-pager">
            <button type="button" class="btn btn-sm btn-ghost" data-sheet-nav="-1" ${sheetState.qaIdx <= 0 ? 'disabled' : ''}>← Prev</button>
            <span class="sheet-pager-pos">${sheetState.qaIdx + 1} / ${maxVis}</span>
            <button type="button" class="btn btn-sm btn-ghost" data-sheet-nav="1" ${sheetState.qaIdx >= maxVis - 1 ? 'disabled' : ''}>Next →</button>
          </div>
        `;
      }
    }

    let actionsHtml = '';
    if (ctx === 'commander') {
      actionsHtml = `
        <div class="sheet-actions">
          <div class="sheet-actions-row">
            <button type="button" class="btn btn-primary" data-sheet-use-cmdr="${esc(card.name)}">Choose as Commander</button>
            <button type="button" class="btn btn-cta" data-sheet-start-cmdr="${esc(card.name)}">Start Building →</button>
          </div>
        </div>
      `;
    } else if (ctx === 'add' && deck) {
      const existing = deck.mainboard.find(x => x.name.toLowerCase() === card.name.toLowerCase());
      const curQty = existing ? (existing.qty || 1) : 0;
      const maxCopies = card.isBasic ? 99 : (deck.format === 'commander' ? 1 : 4);
      const atMax = curQty >= maxCopies;
      const addLabel = atMax
        ? (curQty > 1 ? `In Deck (${curQty}×) ✓` : 'In Deck ✓')
        : (curQty > 0 ? `+ Add (${curQty}× in deck)` : '+ Add to Deck');
      actionsHtml = `
        <div class="sheet-actions">
          <div class="sheet-actions-row">
            <button type="button" class="btn btn-primary" data-sheet-add-main="${sheetState.qaIdx}" ${atMax ? 'disabled' : ''}>${addLabel}</button>
            <button type="button" class="btn btn-ghost" data-sheet-add-tray="${sheetState.qaIdx}">+ Considering</button>
          </div>
        </div>
      `;
    } else if (ctx === 'preview') {
      actionsHtml = '';
    } else if (deck) {
      const liveCard = deck.mainboard.find(c => c.id === card.id)
        || deck.considering.find(c => c.id === card.id)
        || card;
      const inMain = deck.mainboard.some(c => c.id === liveCard.id);
      const allowMulti = inMain && !liveCard.isCommander && (liveCard.isBasic || deck.format === 'standard60');
      const maxCopies = liveCard.isBasic ? 99 : 4;

      actionsHtml = `
        ${allowMulti ? `
          <div class="qty-row">
            <span>Copies in Deck</span>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-sheet-qty="${esc(liveCard.id)}" data-delta="-1">−</button>
              <strong style="font-family:var(--font-mono);min-width:22px;text-align:center;">${liveCard.qty || 1}</strong>
              <button type="button" class="qty-btn" data-sheet-qty="${esc(liveCard.id)}" data-delta="1" ${(liveCard.qty || 1) >= maxCopies ? 'disabled' : ''}>+</button>
            </div>
          </div>
        ` : ''}
        ${liveCard.type !== 'Land' ? `
          <div>
            <div class="preview-tags-label">Role Tags</div>
            <div class="preview-tags" style="margin-bottom:0;">
              ${ROLE_TAGS.map(r => `
                <button type="button" class="role-chip ${(liveCard.tags || []).includes(r) ? 'active' : ''}" data-sheet-role-card="${esc(liveCard.id)}" data-sheet-role="${r}">${r}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}
        <div class="sheet-actions">
          ${liveCard.isCommander
            ? '<button type="button" class="btn btn-ghost" disabled>Commander in Command Zone</button>'
            : inMain
              ? `<button type="button" class="btn" data-sheet-cut="${esc(liveCard.id)}">Move to Considering</button>`
              : `<button type="button" class="btn btn-primary" data-sheet-restore="${esc(liveCard.id)}">+ Add to Deck</button>`}
          <button type="button" class="btn btn-buy" data-sheet-buy="${esc(liveCard.id)}">Find Locally / Buy ($${price.toFixed(2)})</button>
        </div>
      `;
    }

    const hasBackArt = Boolean(card.backImgPath || card.backImgUrl);
    const isFlipped = hasBackArt && sheetState.flipped;
    const sheetImgSrc = getCardFaceImgUrl(card, isFlipped);

    body.innerHTML = `
      <div class="sheet-grabber-row">
        <span class="sheet-grabber" aria-hidden="true"></span>
        <button type="button" class="sheet-close-btn" id="mobile-sheet-close" aria-label="Close">✕</button>
      </div>
      <div class="sheet-scroll">
        ${pagerHtml}
        <div class="sheet-top">
          <div class="sheet-img-col">
            <div class="sheet-img-wrap">
              <img class="card-img" src="${sheetImgSrc}" alt="${esc(card.name)}" loading="eager" decoding="async" data-fallback-name="${esc(card.name)}" data-fallback-cost="${esc(card.cost || '')}" data-fallback-type="${esc(card.typeLine || card.type || '')}" />
            </div>
            ${hasBackArt ? `<button type="button" class="btn btn-sm btn-flip-face sheet-flip-btn" data-sheet-flip="1" title="Flip card face">↻ ${isFlipped ? 'Front Face' : 'Flip Face'}</button>` : ''}
          </div>
          <div class="sheet-meta">
            <h3 class="sheet-title">${esc(card.name)}</h3>
            <div>${renderManaCost(card.cost)}</div>
            <div class="sheet-type">${esc(card.typeLine || card.type || '')} · MV ${card.cmc}</div>
            <div class="sheet-badges">
              ${card.pt ? `<span class="pop-pt">${esc(card.pt)}</span>` : ''}
              ${identityHtml}
              <span class="subtle-pill">$${price.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <div class="sheet-oracle">${formatOracleHTML(card.oracle)}</div>
        ${actionsHtml}
      </div>
    `;
    attachImageFallbacks(body);
  }

  function renderAll() {
    const deck = getActiveDeck();
    if (!deck || state.activeView === 'start') {
      renderHeader(null, null);
      document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.dataset.view === 'start'));
      renderStartScreen();
      return;
    }

    const stats = computeStats(deck);
    renderHeader(deck, stats);
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.dataset.view === state.activeView));
    document.querySelectorAll('.tab-btn').forEach(b => {
      const act = b.dataset.view === state.activeView;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    document.querySelectorAll('#mobile-bottom-nav [data-mobile-view]').forEach(b => {
      b.classList.toggle('active', b.dataset.mobileView === state.activeView);
    });

    renderDeck(deck, stats);
    renderStats(deck, stats);
    if (state.activeView === 'hand') renderHand(deck);
    if (!document.getElementById('quick-add-modal').hidden) {
      renderQuickAddSuggestBanner(deck);
      renderQuickAdd();
    }
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    // Header & Deck Switcher
    document.getElementById('brand-home').addEventListener('click', openStartScreen);
    document.getElementById('open-new-deck').addEventListener('click', openStartScreen);
    document.getElementById('deck-switcher').addEventListener('change', e => selectDeck(e.target.value));
    const bracketPillBtn = document.getElementById('deck-bracket-pill');
    if (bracketPillBtn) {
      bracketPillBtn.addEventListener('click', () => {
        switchView('stats');
        const panel = document.getElementById('bracket-panel');
        if (panel && !panel.hidden) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('toggle-cut-mode').addEventListener('click', () => {
      state.cutMode = !state.cutMode;
      if (state.cutMode && state.activeView !== 'deck') switchView('deck');
      renderAll();
    });
    document.getElementById('btn-mobile-cut-mode').addEventListener('click', () => {
      state.cutMode = !state.cutMode;
      renderAll();
    });

    // Mobile Bottom Tab Bar
    document.getElementById('mobile-bottom-nav').addEventListener('click', e => {
      const vBtn = e.target.closest('[data-mobile-view]');
      if (vBtn) { switchView(vBtn.dataset.mobileView); return; }
      if (e.target.closest('#mobile-nav-add')) { openQuickAdd(); }
    });

    // Mobile Card Detail Bottom Sheet events
    document.getElementById('mobile-card-sheet').addEventListener('click', e => {
      if (e.target.id === 'mobile-card-sheet' || e.target.closest('#mobile-sheet-close')) {
        closeMobileCardSheet();
        return;
      }
      if (e.target.closest('[data-sheet-flip]')) {
        sheetState.flipped = !sheetState.flipped;
        renderMobileCardSheet();
        return;
      }
      const navBtn = e.target.closest('[data-sheet-nav]');
      if (navBtn) {
        stepMobileSheet(Number(navBtn.dataset.sheetNav));
        return;
      }
      const useCmdr = e.target.closest('[data-sheet-use-cmdr]');
      if (useCmdr) {
        const name = useCmdr.dataset.sheetUseCmdr;
        const found = state.startCmdrResults.find(c => c.name === name) || STARTER_COMMANDERS.find(c => c.name === name);
        if (found) {
          state.startCmdr = clone(found);
          state.startCmdrUserPicked = true;
          if (!state.startNameTouched) document.getElementById('start-deck-name').value = found.name;
          renderStartScreen();
          showToast(`Selected ${found.name} as Commander.`);
        }
        closeMobileCardSheet();
        return;
      }
      const startCmdr = e.target.closest('[data-sheet-start-cmdr]');
      if (startCmdr) {
        const name = startCmdr.dataset.sheetStartCmdr;
        const found = state.startCmdrResults.find(c => c.name === name) || STARTER_COMMANDERS.find(c => c.name === name);
        if (found) {
          state.startCmdr = clone(found);
          if (!state.startNameTouched) document.getElementById('start-deck-name').value = found.name;
        }
        closeMobileCardSheet();
        createNewDeckFromStart();
        return;
      }
      const addMain = e.target.closest('[data-sheet-add-main]');
      if (addMain) {
        let deck = getActiveDeck();
        const card = state.qaResults[Number(addMain.dataset.sheetAddMain)];
        if (deck && card) {
          if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
          pushUndo();
          if (addCardToDeck(deck, card, 1, false)) {
            persistState(); renderAll(); showToast(`Added ${card.name} to deck.`);
          }
          renderMobileCardSheet();
        }
        return;
      }
      const addTray = e.target.closest('[data-sheet-add-tray]');
      if (addTray) {
        let deck = getActiveDeck();
        const card = state.qaResults[Number(addTray.dataset.sheetAddTray)];
        if (deck && card && !deck.considering.some(x => normCardName(x.name) === normCardName(card.name))) {
          if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
          pushUndo();
          addCardToConsidering(deck, card, 1, false);
          persistState(); renderAll(); showToast(`Added ${card.name} to Considering.`);
        }
        closeMobileCardSheet();
        return;
      }
      const qtyBtn = e.target.closest('[data-sheet-qty]');
      if (qtyBtn) {
        adjustCardQty(qtyBtn.dataset.sheetQty, Number(qtyBtn.dataset.delta));
        const d = getActiveDeck();
        if (d && !d.mainboard.some(c => c.id === qtyBtn.dataset.sheetQty)) closeMobileCardSheet();
        else renderMobileCardSheet();
        return;
      }
      const roleBtn = e.target.closest('[data-sheet-role]');
      if (roleBtn) {
        toggleRoleTag(roleBtn.dataset.sheetRoleCard, roleBtn.dataset.sheetRole);
        renderMobileCardSheet();
        return;
      }
      const cutBtn = e.target.closest('[data-sheet-cut]');
      if (cutBtn) { cutCard(cutBtn.dataset.sheetCut); closeMobileCardSheet(); return; }
      const resBtn = e.target.closest('[data-sheet-restore]');
      if (resBtn) { restoreCard(resBtn.dataset.sheetRestore); closeMobileCardSheet(); return; }
      const buyBtn = e.target.closest('[data-sheet-buy]');
      if (buyBtn) {
        const cid = buyBtn.dataset.sheetBuy;
        closeMobileCardSheet();
        openBuyModal(cid);
      }
    });

    document.getElementById('toggle-notes').addEventListener('change', e => {
      state.notesOn = e.target.checked;
      document.body.classList.toggle('notes-on', state.notesOn);
    });

    // Start Your Deck Screen
    document.getElementById('start-format-switch').addEventListener('click', e => {
      const btn = e.target.closest('[data-fmt]');
      if (!btn) return;
      state.startFormat = btn.dataset.fmt;
      const nameInput = document.getElementById('start-deck-name');
      if (!state.startNameTouched) {
        nameInput.value = state.startFormat === 'commander'
          ? (state.startCmdr ? state.startCmdr.name : 'New Commander Deck')
          : 'New 60-Card Deck';
      }
      renderStartScreen();
    });

    document.getElementById('start-deck-name').addEventListener('input', () => {
      state.startNameTouched = true;
      if (state.startFormat !== 'commander') {
        const stickyName = document.getElementById('start-sticky-name');
        if (stickyName) stickyName.textContent = document.getElementById('start-deck-name').value.trim() || 'New 60-Card Deck';
      }
    });

    document.getElementById('btn-start-filters').addEventListener('click', () => {
      state.startFiltersOpen = !state.startFiltersOpen;
      renderStartScreen();
    });
    document.getElementById('btn-start-filters-clear').addEventListener('click', () => {
      state.startCmdrColors.clear();
      state.startCmdrSort = 'edhrec';
      document.getElementById('start-cmdr-sort').value = 'edhrec';
      fetchCommandersLive();
    });
    document.getElementById('start-sticky-preview').addEventListener('click', () => {
      if (state.startFormat !== 'commander' || !state.startCmdr) return;
      const list = state.startCmdrResults.length ? state.startCmdrResults : STARTER_COMMANDERS;
      const idx = list.findIndex(c => c.name === state.startCmdr.name);
      openMobileCardSheet(state.startCmdr, 'commander', idx >= 0 ? idx : null);
    });
    document.getElementById('btn-start-building-sticky').addEventListener('click', createNewDeckFromStart);

    document.getElementById('start-cmdr-search').addEventListener('input', () => {
      clearTimeout(state.startCmdrTimer);
      state.startCmdrTimer = setTimeout(() => fetchCommandersLive(), 250);
    });
    document.getElementById('start-cmdr-colors').addEventListener('click', e => {
      const btn = e.target.closest('[data-cmdr-color]');
      if (!btn) return;
      const col = btn.dataset.cmdrColor;
      if (col === 'C') {
        if (state.startCmdrColors.has('C')) state.startCmdrColors.clear();
        else { state.startCmdrColors.clear(); state.startCmdrColors.add('C'); }
      } else {
        state.startCmdrColors.delete('C');
        if (state.startCmdrColors.has(col)) state.startCmdrColors.delete(col);
        else state.startCmdrColors.add(col);
      }
      fetchCommandersLive();
    });
    document.getElementById('start-playstyle-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-playstyle]');
      if (!btn) return;
      state.startCmdrPlaystyle = btn.dataset.playstyle;
      fetchCommandersLive();
    });
    document.getElementById('starter-filter-pills').addEventListener('click', e => {
      const btn = e.target.closest('[data-starter-filter]');
      if (!btn) return;
      state.starterFilter = btn.dataset.starterFilter;
      renderDecksShelf();
    });
    document.getElementById('start-cmdr-sort').addEventListener('change', e => {
      state.startCmdrSort = e.target.value;
      fetchCommandersLive();
    });
    document.getElementById('btn-cmdr-prev').addEventListener('click', () => pageCommanders(-1));
    document.getElementById('btn-cmdr-next').addEventListener('click', () => pageCommanders(1));
    document.getElementById('btn-cmdr-prev-text').addEventListener('click', () => pageCommanders(-1));
    document.getElementById('btn-cmdr-next-text').addEventListener('click', () => pageCommanders(1));

    document.getElementById('start-cmdr-grid').addEventListener('click', e => {
      const infoBtn = e.target.closest('[data-cmdr-info]');
      if (infoBtn) {
        e.stopPropagation();
        const list = state.startCmdrResults.length ? state.startCmdrResults : STARTER_COMMANDERS;
        const idx = list.findIndex(c => c.name === infoBtn.dataset.cmdrInfo);
        const found = idx !== -1 ? list[idx] : STARTER_COMMANDERS.find(c => c.name === infoBtn.dataset.cmdrInfo);
        if (found) openMobileCardSheet(found, 'commander', idx >= 0 ? idx : null);
        return;
      }
      const btn = e.target.closest('[data-pick-cmdr]');
      if (!btn) return;
      const list = state.startCmdrResults.length ? state.startCmdrResults : STARTER_COMMANDERS;
      const idx = list.findIndex(c => c.name === btn.dataset.pickCmdr);
      const found = idx !== -1 ? list[idx] : STARTER_COMMANDERS.find(c => c.name === btn.dataset.pickCmdr);
      if (!found) return;
      // Mobile / touch: Tap-to-Preview-Before-Picking!
      if (isMobileViewport()) {
        openMobileCardSheet(found, 'commander', idx >= 0 ? idx : null);
        return;
      }
      // Desktop: Direct click-to-select (hover popover already previews on desktop)
      state.startCmdr = clone(found);
      state.startCmdrUserPicked = true;
      if (!state.startNameTouched) {
        document.getElementById('start-deck-name').value = found.name;
      }
      renderStartScreen();
    });

    document.getElementById('start-selected-preview').addEventListener('click', () => {
      if (state.startFormat !== 'commander' || !state.startCmdr) return;
      const list = state.startCmdrResults.length ? state.startCmdrResults : STARTER_COMMANDERS;
      const idx = list.findIndex(c => c.name === state.startCmdr.name);
      openMobileCardSheet(state.startCmdr, 'commander', idx >= 0 ? idx : null);
    });

    document.getElementById('btn-start-building').addEventListener('click', createNewDeckFromStart);
    document.getElementById('toggle-paste-box').addEventListener('click', () => {
      const box = document.getElementById('start-paste-box');
      box.hidden = !box.hidden;
      if (!box.hidden) document.getElementById('start-paste-text').focus();
    });
    document.getElementById('btn-open-sample').addEventListener('click', () => selectDeck('sample-raffine'));

    // My Saved Decks & Starter Decks Shelf
    document.getElementById('view-start').addEventListener('click', e => {
      const openBtn = e.target.closest('[data-open-deck]');
      if (openBtn) { selectDeck(openBtn.dataset.openDeck); return; }
      const dupBtn = e.target.closest('[data-dup-deck]');
      if (dupBtn) { duplicateDeck(dupBtn.dataset.dupDeck, false); return; }
      const delBtn = e.target.closest('[data-del-deck]');
      if (delBtn) { deleteDeckById(delBtn.dataset.delDeck); return; }
    });

    // Universal MTG .txt Save & Load + Drag-and-Drop
    const fileInput = document.getElementById('txt-file-input');
    const triggerTxtImport = () => { if (fileInput) fileInput.click(); };
    document.getElementById('btn-export-txt').addEventListener('click', () => exportDeckToTxt(getActiveDeck()));
    document.getElementById('btn-import-txt').addEventListener('click', triggerTxtImport);
    document.getElementById('btn-hero-upload-txt').addEventListener('click', triggerTxtImport);
    document.getElementById('btn-shelf-load-txt').addEventListener('click', triggerTxtImport);

    fileInput.addEventListener('change', async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        await loadDeckFromTxt(text, file.name);
      } catch (_) {
        showToast('Could not read that file.');
      } finally {
        fileInput.value = '';
      }
    });

    // Drag-and-drop .txt / .dec onto Start Screen
    const dropOverlay = document.getElementById('drop-overlay');
    let dragDepth = 0;
    window.addEventListener('dragenter', e => {
      if (state.activeView !== 'start') return;
      if (!e.dataTransfer || !Array.from(e.dataTransfer.types || []).includes('Files')) return;
      e.preventDefault();
      dragDepth += 1;
      dropOverlay.hidden = false;
    });
    window.addEventListener('dragover', e => {
      if (state.activeView !== 'start') return;
      if (!e.dataTransfer || !Array.from(e.dataTransfer.types || []).includes('Files')) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    });
    window.addEventListener('dragleave', () => {
      if (dragDepth > 0) dragDepth -= 1;
      if (dragDepth === 0) dropOverlay.hidden = true;
    });
    window.addEventListener('drop', async e => {
      if (state.activeView !== 'start') return;
      e.preventDefault();
      dragDepth = 0;
      dropOverlay.hidden = true;
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        await loadDeckFromTxt(text, file.name);
      } catch (_) {
        showToast('Could not read dropped decklist file.');
      }
    });

    // Deck Toolbar: History, Save Copy & Buy / Local
    document.getElementById('btn-open-history').addEventListener('click', openHistoryModal);
    document.getElementById('history-close').addEventListener('click', closeHistoryModal);
    document.getElementById('history-modal').addEventListener('click', e => {
      if (e.target.id === 'history-modal') closeHistoryModal();
    });
    document.getElementById('history-save-form').addEventListener('submit', e => {
      e.preventDefault();
      saveManualSnapshot();
    });
    document.getElementById('history-timeline').addEventListener('click', e => {
      const btn = e.target.closest('[data-history-select]');
      if (!btn) return;
      state.history.selectedId = btn.dataset.historySelect;
      renderHistoryModal();
    });
    document.getElementById('history-diff-panel').addEventListener('click', e => {
      const restoreBtn = e.target.closest('[data-history-restore]');
      if (restoreBtn) {
        const d = getActiveDeck();
        if (d) restoreDeckVersion(d, restoreBtn.dataset.historyRestore);
        return;
      }
      const cardRow = e.target.closest('[data-history-card-name]');
      if (cardRow && isMobileViewport()) {
        const d = getActiveDeck();
        const card = resolveCardForSnapshot({ name: cardRow.dataset.historyCardName }, d);
        if (card) openMobileCardSheet(card, 'preview');
      }
    });
    document.getElementById('btn-backup-json').addEventListener('click', downloadBackupJson);
    const jsonFileInput = document.getElementById('json-file-input');
    document.getElementById('btn-import-json').addEventListener('click', () => {
      if (jsonFileInput) jsonFileInput.click();
    });
    if (jsonFileInput) {
      jsonFileInput.addEventListener('change', async e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const text = await file.text();
          const res = importAccountTransferPayload(text);
          showToast(`Imported ${res.imported} new & updated ${res.updated} deck(s) with history!`);
        } catch (err) {
          showToast(err && err.message ? err.message : 'Could not import that JSON backup file.');
        } finally {
          jsonFileInput.value = '';
        }
      });
    }

    document.getElementById('btn-save-copy').addEventListener('click', () => {
      const d = getActiveDeck();
      if (d) duplicateDeck(d.id, true);
    });
    document.getElementById('btn-open-buy').addEventListener('click', () => openBuyModal(null));

    // Buy & Local Stores Modal
    document.getElementById('buy-close').addEventListener('click', closeBuyModal);
    document.getElementById('buy-modal').addEventListener('click', e => {
      if (e.target.id === 'buy-modal') closeBuyModal();
    });
    document.getElementById('buy-zip-form').addEventListener('submit', e => {
      e.preventDefault();
      lookupZipStores(document.getElementById('buy-zip-input').value);
    });
    document.querySelectorAll('[data-zip-preset]').forEach(btn => {
      btn.addEventListener('click', () => lookupZipStores(btn.dataset.zipPreset));
    });
    document.getElementById('buy-show-all-btn').addEventListener('click', () => {
      state.buy.focusCardId = null;
      renderBuyModal();
    });
    document.getElementById('btn-copy-lgs').addEventListener('click', () => copyShoppingList('lgs'));
    document.getElementById('btn-copy-tcg').addEventListener('click', () => copyShoppingList('tcg'));
    document.getElementById('btn-need-all').addEventListener('click', () => {
      const d = getActiveDeck();
      if (!d) return;
      d.ownedNames = [];
      persistState();
      renderBuyModal();
    });
    document.getElementById('btn-have-all').addEventListener('click', () => {
      const d = getActiveDeck();
      if (!d) return;
      d.ownedNames = getShoppingCards(d).map(c => c.name);
      persistState();
      renderBuyModal();
    });
    document.getElementById('buy-shopping-list').addEventListener('change', e => {
      const cb = e.target.closest('[data-need-name]');
      if (!cb) return;
      const d = getActiveDeck();
      if (!d) return;
      const set = new Set(d.ownedNames || []);
      if (cb.checked) set.delete(cb.dataset.needName);
      else set.add(cb.dataset.needName);
      d.ownedNames = Array.from(set);
      persistState();
      renderBuyModal();
    });

    // Deck View Controls
    document.getElementById('undo-btn').addEventListener('click', undo);
    document.getElementById('reset-btn').addEventListener('click', resetSampleDraft);
    document.getElementById('btn-quick-fill-core').addEventListener('click', quickFillStarterCore);
    document.getElementById('btn-starter-lands').addEventListener('click', addStarterLands);
    document.getElementById('btn-starter-ramp').addEventListener('click', addStarterRamp);
    document.getElementById('btn-delete-deck').addEventListener('click', deleteCurrentDeck);

    document.getElementById('checklist-chips').addEventListener('click', e => {
      const chip = e.target.closest('[data-checklist-role]');
      if (!chip) return;
      const role = chip.dataset.checklistRole;
      const mappedChip = role === 'Core' ? 'Creatures' : role === 'Spells' ? 'Instants' : role;
      openQuickAdd(ROLE_SCRYFALL_QUERIES[role] || role, mappedChip);
    });

    document.getElementById('deck-search').addEventListener('input', e => {
      state.search = e.target.value;
      const d = getActiveDeck();
      if (d) renderDeck(d, computeStats(d));
    });

    document.getElementById('filter-pills').addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      state.filter = btn.dataset.filter;
      document.querySelectorAll('#filter-pills .pill').forEach(p => p.classList.toggle('active', p === btn));
      const d = getActiveDeck();
      if (d) renderDeck(d, computeStats(d));
    });

    document.querySelectorAll('.vs-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.layout = btn.dataset.layout;
        document.querySelectorAll('.vs-btn').forEach(b => b.classList.toggle('active', b === btn));
        const d = getActiveDeck();
        if (d) renderDeck(d, computeStats(d));
      });
    });

    document.getElementById('view-deck').addEventListener('click', e => {
      const act = e.target.closest('[data-action]');
      if (act) {
        if (act.dataset.action === 'quick-fill-core') quickFillStarterCore();
        else if (act.dataset.action === 'open-add') openQuickAdd();
        else if (act.dataset.action === 'starter-lands') addStarterLands();
        else if (act.dataset.action === 'starter-ramp') addStarterRamp();
        return;
      }
      const flipPrev = e.target.closest('[data-flip-preview]');
      if (flipPrev) {
        e.stopPropagation();
        const cid = flipPrev.dataset.flipPreview;
        state.previewFlippedCardId = state.previewFlippedCardId === cid ? null : cid;
        const d = getActiveDeck();
        if (d) renderCardPreview(d);
        return;
      }
      const buyCard = e.target.closest('[data-buy-card-id]');
      if (buyCard) { e.stopPropagation(); openBuyModal(buyCard.dataset.buyCardId); return; }
      const cut = e.target.closest('[data-cut-id]');
      if (cut) { e.stopPropagation(); cutCard(cut.dataset.cutId); return; }
      const restore = e.target.closest('[data-restore-id]');
      if (restore) { e.stopPropagation(); restoreCard(restore.dataset.restoreId); return; }
      const remCons = e.target.closest('[data-remove-considering-id]');
      if (remCons) { e.stopPropagation(); removeFromConsidering(remCons.dataset.removeConsideringId); return; }
      const qtyBtn = e.target.closest('[data-qty-id]');
      if (qtyBtn) { e.stopPropagation(); adjustCardQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta)); return; }
      const roleBtn = e.target.closest('[data-role-name]');
      if (roleBtn) { toggleRoleTag(roleBtn.dataset.roleCard, roleBtn.dataset.roleName); return; }
      const tile = e.target.closest('[data-card-id]');
      if (tile) {
        if (state.selectedCardId !== tile.dataset.cardId) {
          state.previewFlippedCardId = null;
        }
        state.selectedCardId = tile.dataset.cardId;
        const d = getActiveDeck();
        if (d) {
          renderDeck(d, computeStats(d));
          if (isMobileViewport()) {
            const c = d.mainboard.find(x => x.id === tile.dataset.cardId)
              || d.considering.find(x => x.id === tile.dataset.cardId);
            if (c) openMobileCardSheet(c, 'deck');
          }
        }
      }
    });

    // Stats View + Official Commander Bracket Panel
    document.getElementById('bracket-panel').addEventListener('click', e => {
      const d = getActiveDeck();
      if (!d) return;
      const intentBtn = e.target.closest('[data-bracket-intent]');
      if (intentBtn) {
        d.bracketIntent = intentBtn.dataset.bracketIntent;
        persistState();
        renderAll();
        return;
      }
      if (e.target.closest('[data-bracket-toggle-zeros]')) {
        state.bracketShowAll = !state.bracketShowAll;
        renderBracketPanel(d);
        return;
      }
      if (e.target.closest('#btn-copy-bracket')) {
        copyRule0BracketSummary(d);
        return;
      }
      const chip = e.target.closest('[data-bracket-card-name]');
      if (chip && isMobileViewport()) {
        const card = resolveCardForSnapshot({ name: chip.dataset.bracketCardName }, d);
        if (card) openMobileCardSheet(card, 'preview');
      }
    });
    document.getElementById('curve-chart').addEventListener('click', e => {
      const col = e.target.closest('[data-mv]');
      if (!col) return;
      state.selectedCurveMV = Number(col.dataset.mv);
      const d = getActiveDeck();
      if (d) renderStats(d, computeStats(d));
    });
    document.getElementById('curve-preview').addEventListener('click', e => {
      const thumb = e.target.closest('[data-curve-id]');
      if (!thumb || !isMobileViewport()) return;
      const d = getActiveDeck();
      const c = d && d.mainboard.find(x => x.id === thumb.dataset.curveId);
      if (c) openMobileCardSheet(c, 'deck');
    });

    // Sample Hand & Goldfish View
    document.getElementById('btn-new-hand').addEventListener('click', () => dealHand(0));
    document.getElementById('btn-mulligan').addEventListener('click', mulliganHand);
    document.getElementById('btn-draw').addEventListener('click', drawCard);
    document.getElementById('btn-next-turn').addEventListener('click', nextTurnGoldfish);
    document.getElementById('btn-sim-1000').addEventListener('click', runSim1000Hands);
    document.getElementById('btn-confirm-mull').addEventListener('click', confirmBottom);
    document.getElementById('hand-spread').addEventListener('click', e => {
      const act = e.target.closest('[data-action]');
      if (act) {
        if (act.dataset.action === 'starter-lands') { addStarterLands(); const d = getActiveDeck(); if (d) dealHand(0); }
        else if (act.dataset.action === 'open-add') openQuickAdd();
        return;
      }
      const tile = e.target.closest('[data-hand-uid]');
      if (tile) clickHandCard(tile.dataset.handUid);
    });

    // Quick-Add Modal (Live Scryfall)
    document.getElementById('open-quick-add').addEventListener('click', () => openQuickAdd());
    document.getElementById('qa-close').addEventListener('click', closeQuickAdd);
    document.getElementById('quick-add-modal').addEventListener('click', e => {
      if (e.target.id === 'quick-add-modal') closeQuickAdd();
    });
    document.getElementById('qa-input').addEventListener('input', e => {
      clearTimeout(state.qaTimer);
      const val = e.target.value;
      state.qaActiveChip = val.trim() ? '' : 'All';
      updateQuickAddChipsUI();
      state.qaTimer = setTimeout(() => runCardSearch(val), 250);
    });
    document.getElementById('qa-sort').addEventListener('change', e => {
      state.qaSort = e.target.value;
      runCardSearch(document.getElementById('qa-input').value);
    });
    document.getElementById('qa-scope-colors').addEventListener('change', e => {
      state.qaScopeColors = e.target.checked;
      runCardSearch(document.getElementById('qa-input').value);
    });
    document.getElementById('qa-quick-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-role-q]');
      if (!btn) return;
      const chipName = btn.dataset.roleQ;
      state.qaActiveChip = chipName;
      updateQuickAddChipsUI();
      const deck = getActiveDeck();
      let q = ROLE_SCRYFALL_QUERIES[chipName] ?? '';
      if (chipName === 'Suggested' && deck) {
        const cmdr = deck.mainboard.find(c => c.isCommander);
        q = detectCommanderThemes(cmdr).query;
      }
      document.getElementById('qa-input').value = q;
      runCardSearch(q);
    });
    document.getElementById('qa-suggest-banner').addEventListener('click', e => {
      const needBtn = e.target.closest('[data-need-role]');
      if (!needBtn) return;
      const role = needBtn.dataset.needRole;
      state.qaActiveChip = role;
      updateQuickAddChipsUI();
      const q = ROLE_SCRYFALL_QUERIES[role] || role;
      document.getElementById('qa-input').value = q;
      runCardSearch(q);
    });
    document.getElementById('qa-results').addEventListener('click', e => {
      if (e.target.closest('#btn-qa-load-more')) {
        loadMoreQuickAdd();
        return;
      }
      let deck = getActiveDeck();
      if (!deck) return;
      const mBtn = e.target.closest('[data-qa-main]');
      if (mBtn) {
        const card = state.qaResults[Number(mBtn.dataset.qaMain)];
        if (card) {
          if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
          pushUndo();
          if (addCardToDeck(deck, card, 1, false)) {
            persistState();
            renderAll();
            showToast(`Added ${card.name} to deck.`);
          }
        }
        return;
      }
      const tBtn = e.target.closest('[data-qa-tray]');
      if (tBtn) {
        const card = state.qaResults[Number(tBtn.dataset.qaTray)];
        if (card && !deck.considering.some(x => normCardName(x.name) === normCardName(card.name))) {
          if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
          pushUndo();
          addCardToConsidering(deck, card, 1, false);
          persistState();
          renderAll();
          showToast(`Added ${card.name} to Considering.`);
        }
        return;
      }
      const qaRow = e.target.closest('.qa-row[data-qa-idx]');
      if (qaRow && isMobileViewport()) {
        const idx = Number(qaRow.dataset.qaIdx);
        const card = state.qaResults[idx];
        if (card) openMobileCardSheet(card, 'add', idx);
      }
    });

    // Keyboard Shortcuts + Global Modal Focus Trap (Rule 8)
    document.addEventListener('keydown', e => {
      if (e.key === 'Tab') {
        const topModal = modalA11y.getTopOpenModal();
        if (topModal) {
          const focusables = getFocusableElements(topModal);
          if (!focusables.length) {
            e.preventDefault();
            return;
          }
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (!topModal.contains(document.activeElement)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
            return;
          }
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
            return;
          }
          if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
            return;
          }
        }
        return;
      }

      const mobileSheet = document.getElementById('mobile-card-sheet');
      if (mobileSheet && !mobileSheet.hidden) {
        if (e.key === 'Escape') { e.preventDefault(); closeMobileCardSheet(); }
        return;
      }
      const authModal = document.getElementById('auth-modal');
      if (authModal && !authModal.hidden) {
        return;
      }
      const historyModal = document.getElementById('history-modal');
      if (historyModal && !historyModal.hidden) {
        if (e.key === 'Escape') { e.preventDefault(); closeHistoryModal(); }
        return;
      }
      const buyModal = document.getElementById('buy-modal');
      if (buyModal && !buyModal.hidden) {
        if (e.key === 'Escape') { e.preventDefault(); closeBuyModal(); }
        return;
      }
      const modal = document.getElementById('quick-add-modal');
      const activeEl = document.activeElement;
      const typing = Boolean(activeEl && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName));

      if (modal && !modal.hidden) {
        const qaInput = document.getElementById('qa-input');
        const inSelect = activeEl && activeEl.tagName === 'SELECT';
        if (e.key === 'Escape') { e.preventDefault(); closeQuickAdd(); }
        else if (e.key === 'ArrowDown' && !inSelect) { e.preventDefault(); const maxVis = Math.min(state.qaDisplayCount, state.qaResults.length); state.qaIdx = Math.min(Math.max(0, maxVis - 1), state.qaIdx + 1); renderQuickAdd(); }
        else if (e.key === 'ArrowUp' && !inSelect) { e.preventDefault(); state.qaIdx = Math.max(0, state.qaIdx - 1); renderQuickAdd(); }
        else if (e.key === 'Enter' && activeEl === qaInput && state.qaResults[state.qaIdx]) {
          e.preventDefault();
          let deck = getActiveDeck();
          const card = state.qaResults[state.qaIdx];
          if (deck && card) {
            if (deck.isSample && deck.id !== 'sample-raffine') deck = ensureEditableDeckCopy();
            pushUndo();
            if (e.shiftKey) {
              if (!deck.considering.some(x => normCardName(x.name) === normCardName(card.name))) {
                addCardToConsidering(deck, card, 1, false);
                persistState(); renderAll(); showToast(`Added ${card.name} to Considering.`);
              } else {
                state.undoStack.pop();
              }
            } else if (addCardToDeck(deck, card, 1, false)) {
              persistState(); renderAll(); showToast(`Added ${card.name} to deck.`);
            } else {
              state.undoStack.pop();
            }
          }
        }
        return;
      }

      if (modalA11y.hasOpenModal()) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && getActiveDeck()) {
        e.preventDefault(); openQuickAdd(); return;
      }
      if (typing) {
        if (e.key === 'Escape') document.activeElement.blur();
        return;
      }

      if (e.key === 'A' && e.shiftKey) {
        state.notesOn = !state.notesOn;
        document.getElementById('toggle-notes').checked = state.notesOn;
        document.body.classList.toggle('notes-on', state.notesOn);
        return;
      }

      if (e.key.toLowerCase() === 'n' && !e.metaKey && !e.ctrlKey) { openStartScreen(); return; }
      if (!getActiveDeck()) {
        if (state.activeView === 'start' && state.startFormat === 'commander') {
          if (e.key === 'ArrowRight') { e.preventDefault(); pageCommanders(1); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); pageCommanders(-1); }
        }
        return;
      }

      if (e.key === '/') { e.preventDefault(); openQuickAdd(); }
      else if (e.key === '1') switchView('deck');
      else if (e.key === '2') switchView('stats');
      else if (e.key === '3') switchView('hand');
      else if (e.key.toLowerCase() === 'c' && !e.metaKey && !e.ctrlKey) document.getElementById('toggle-cut-mode').click();
      else if (e.key.toLowerCase() === 'v' && state.activeView === 'deck') {
        state.layout = state.layout === 'grid' ? 'list' : 'grid';
        document.querySelectorAll('.vs-btn').forEach(b => b.classList.toggle('active', b.dataset.layout === state.layout));
        const d = getActiveDeck();
        if (d) renderDeck(d, computeStats(d));
      } else if (e.key.toLowerCase() === 'x' && state.activeView === 'deck' && state.selectedCardId) {
        cutCard(state.selectedCardId);
      } else if (e.key.toLowerCase() === 'z' && state.undoStack.length) {
        e.preventDefault(); undo();
      } else if (state.activeView === 'hand') {
        if (e.key.toLowerCase() === 'r') dealHand(0);
        else if (e.key.toLowerCase() === 'm') mulliganHand();
        else if (e.key === ' ') { e.preventDefault(); drawCard(); }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    bindHoverPopover();
    renderAll();
    if (state.activeView === 'start') {
      fetchCommandersLive();
    }
  });
})();
