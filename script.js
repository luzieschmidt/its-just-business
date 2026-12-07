
/* IT'S JUST BUSINESS — PALM CITY */

const STARTING_CASH = 5000;
const WIN_TARGET = 10;
const MAX_CRED = 13;
const MAX_HEAT = 5;
const SAVE_KEY = "ijb-v1";
const CARD_PATH = "assets/cards/";

/* DISTRICTS */

const districts = [
    {
        name: "Southside",
        description: "Every empire starts somewhere.",
        color: "#b98655",
        businesses: ["Liquor Store", "Tattoo Shop", "Drive-In"]
    },
    {
        name: "Harbor",
        description: "Not everything arriving at the docks is legal.",
        color: "#497e91",
        businesses: ["Fish Market", "Dockside Dive Bar", "Smuggling Pier"]
    },
    {
        name: "The Canals",
        description: "Underground opportunities. Underground rules.",
        color: "#708a66",
        businesses: ["Cannabis Warehouse", "Street Racing Garage", "Underground Fight Club"]
    },
    {
        name: "Neon Strip",
        description: "High stakes. Late nights. Easy money.",
        color: "#b36b9a",
        businesses: ["Casino", "Strip Club", "Nightclub"]
    },
    {
        name: "Downtown",
        description: "Money talks. Power listens.",
        color: "#627fa8",
        businesses: ["Stock Exchange", "Sushi Bar", "Luxury Hotel"]
    },
    {
        name: "Sunset Hills",
        description: "Welcome to the top.",
        color: "#d6a65d",
        businesses: ["Luxury Resort", "Plastic Surgery Clinic", "Yacht Club"]
    }
];

/* BUSINESSES */

const businessData = {
    "Liquor Store": { file: "liquor_store", price: 150, upgrade: 150 },
    "Tattoo Shop": { file: "tattoo_shop", price: 200, upgrade: 150 },
    "Drive-In": { file: "drive_in_movie_theater", price: 250, upgrade: 200 },
    "Fish Market": { file: "fish_market", price: 300, upgrade: 300 },
    "Dockside Dive Bar": { file: "dive_bar", price: 375, upgrade: 300 },
    "Smuggling Pier": { file: "smuggling_pier", price: 450, upgrade: 300 },
    "Cannabis Warehouse": { file: "cannabis_warehouse", price: 500, upgrade: 350 },
    "Underground Fight Club": { file: "underground_fight_club", price: 600, upgrade: 400 },
    "Street Racing Garage": { file: "street_racing_garage", price: 700, upgrade: 450 },
    "Strip Club": { file: "strip_club", price: 800, upgrade: 500 },
    "Nightclub": { file: "nightclub", price: 900, upgrade: 600 },
    "Casino": { file: "casino", price: 1000, upgrade: 700 },
    "Sushi Bar": { file: "sushi_bar", price: 1100, upgrade: 750 },
    "Luxury Hotel": { file: "luxury_hotel", price: 1200, upgrade: 800 },
    "Stock Exchange": { file: "stock_exchange", price: 1400, upgrade: 900 },
    "Plastic Surgery Clinic": { file: "plastic_surgery", price: 1500, upgrade: 1000 },
    "Yacht Club": { file: "yacht_club", price: 1750, upgrade: 1000 },
    "Luxury Resort": { file: "luxury_resort", price: 2000, upgrade: 1200 }
};

/* CHARACTERS */

const characters = [
    { name: "Gloria Gold", role: "The Godmother", image: "gloria-gold.png" },
    { name: "Blair Vanderbilt", role: "The Influencer", image: "blair-vanderbilt.png" },
    { name: "Josephine Dixon", role: "The Showgirl", image: "josephine-dixon.png" },
    { name: "Stephanie Shirley", role: "The Art Dealer", image: "stephanie-shirley.png" },
    { name: "Leah Gordon", role: "The Getaway Driver", image: "leah-gordon.png" },
    { name: "Jason Koon", role: "The Card Shark", image: "jason-koon.png" },
    { name: "Richard Wershe Jr.", role: "The Drug Dealer", image: "richard-wershe-jr.png" },
    { name: "Lil' Chuck", role: "The Producer", image: "lil-chuck.png" },
    { name: "David Solomon", role: "The Investment Banker", image: "david-solomon.png" },
    { name: "Yegor Khomyakov", role: "The Bodyguard", image: "yegor-khomyakov.png" }
];

/* PETS */

const pets = [
    {
        id: "bubbles",
        name: "Bubbles",
        type: "The Goldfish",
        image: "bubbles.png",
        price: 300,
        sell: 150,
        ability: "Whenever you roll for a Police Check, add +1 to your dice result."
    },
    {
        id: "el-chapo",
        name: "El Chapo",
        type: "The Chihuahua",
        image: "el-chapo.png",
        price: 400,
        sell: 200,
        ability: "Earn an extra $200 every Payday."
    },
    {
        id: "pablo",
        name: "Pablo",
        type: "The Parrot",
        image: "pablo.png",
        price: 400,
        sell: 200,
        ability: "Once per round, when another player receives money from a Life Event, collect $50 from the bank."
    },
    {
        id: "turbo",
        name: "Turbo",
        type: "The Hamster",
        image: "turbo.png",
        price: 250,
        sell: 75,
        ability: "Move 1 extra space once per week."
    },
    {
        id: "tyson",
        name: "Tyson",
        type: "The Pit Bull",
        image: "tyson.png",
        price: 500,
        sell: 250,
        ability: "Whenever another player tries to steal from you, roll a die. On a 4, 5, or 6, block the theft."
    },
    {
        id: "slim-shady",
        name: "Slim Shady",
        type: "The Snake",
        image: "slim-shady.png",
        price: 600,
        sell: 300,
        ability: "Once per round, add +1 or -1 to one of your dice rolls after rolling."
    },
    {
        id: "don-diablo",
        name: "Don Diablo",
        type: "The Black Cat",
        image: "don-diablo.png",
        price: 700,
        sell: 350,
        ability: "Reroll both dice once per week. You must accept the second result."
    },
    {
        id: "diesel",
        name: "Diesel",
        type: "The Doberman",
        image: "diesel.png",
        price: 800,
        sell: 400,
        ability: "Block one Dirty Move against you per week."
    },
    {
        id: "gatto",
        name: "Gatto",
        type: "The Crocodile",
        image: "gatto.png",
        price: 1200,
        sell: 600,
        ability: "Ignore all Police Raid penalties. At 5 Heat, reset to 2 without paying or losing Street Cred."
    },
    {
        id: "nacho-libre",
        name: "Nacho Libre",
        type: "The Orange Tabby",
        image: "nacho-libre.png",
        price: 400,
        sell: 200,
        ability: "Collect an extra $200 whenever you successfully complete a Heist."
    }
];

/* SECRET MISSIONS */

const missions = [
    { id: 1, name: "The Real Estate King", description: "Own 3 businesses in 3 different districts." },
    { id: 2, name: "Dirty Business", description: "Successfully use 3 Dirty Move Cards against other players." },
    { id: 3, name: "The Collector", description: "Own 4 businesses at the same time." },
    { id: 4, name: "Untouchable", description: "Successfully pass 2 Police Checks." },
    { id: 5, name: "Neighborhood Boss", description: "Own all 3 businesses in the same district." },
    { id: 6, name: "Money Talks", description: "Have at least $2,000 in cash at one time." },
    { id: 7, name: "Business Tycoon", description: "Upgrade 2 of your businesses." },
    { id: 8, name: "The Big Spender", description: "Spend a total of $2,000 purchasing businesses." },
    { id: 9, name: "Criminal Connections", description: "Purchase 2 items from the Black Market." },
    { id: 10, name: "Pet Parent", description: "Own a pet and at least 2 businesses at the same time." },
    { id: 11, name: "The Hustler", description: "Successfully complete 1 heist and use 1 Dirty Move Card against another player." },
    { id: 12, name: "Pet Parent", description: "Own a pet and at least 2 businesses at the same time." }
].map(mission => ({
    ...mission,
    image: "mission-" + String(mission.id).padStart(2, "0") + ".png",
    reward: 2
}));

/* CARD DECKS */

const decks = [
    { name: "Black Market", folder: "black-market", count: 11 },
    { name: "Chaos", folder: "chaos", count: 19 },
    { name: "Heists", folder: "heists", count: 16 },
    { name: "Life Events", folder: "life-events", count: 20 },
    { name: "Dirty Moves", folder: "dirty-moves", count: 18 }
];

const blackMarketPrices = [
    100, 350, 150, 250, 500, 200,
    250, 400, 300, 200, 800
];

const blackMarketCards = blackMarketPrices.map((price, index) => ({
    id: index + 1,
    price: price,
    image: CARD_PATH + "black-market/black-market-" +
        String(index + 1).padStart(2, "0") + ".png"
}));

/* HELPER FUNCTIONS */

const $ = id => document.getElementById(id);

const money = amount => "$" + amount.toLocaleString();

const slug = name => name.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function element(tag, text = "") {
    const item = document.createElement(tag);
    item.textContent = text;
    return item;
}

function button(text, action) {
    const item = element("button", text);
    item.type = "button";
    item.onclick = action;
    return item;
}

function randomMission() {
    return missions[
        Math.floor(Math.random() * missions.length)
    ].id;
}

function getCharacter() {
    return characters.find(
        character => character.name === state.name
    ) || characters[0];
}

function getPet() {
    return pets.find(pet => pet.id === state.pet);
}

function getMission() {
    return missions.find(
        mission => mission.id === state.missionId
    ) || missions[0];
}

/* SAVE PLAYER PROGRESS */

let state = null;

try {
    state = JSON.parse(localStorage.getItem(SAVE_KEY));
} catch (error) {
    state = null;
}

let selected = state ? state.district : 0;
let missionRevealed = false;
let characterIndex = 0;

const shuffledDecks = {};
const drawnCards = {};

if (state) {
    state.owned = state.owned || {};
    state.log = state.log || [];
    state.pet = state.pet || null;

    state.blackMarket = Array.isArray(state.blackMarket)
        ? state.blackMarket
        : [];

    state.missionCompleted = state.missionCompleted || false;

    if (!missions.some(mission => mission.id === state.missionId)) {
        state.missionId = randomMission();
    }

    if (!districts[state.district]) {
        state.district = 0;
        selected = 0;
    }

    save();
}

function save() {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (error) {
        console.warn("Progress could not be saved.");
    }
}

function log(text) {
    state.log.unshift(text);
    save();
    render();
}

/* NAVIGATION */

function showTab(tabName) {
    document.querySelectorAll(".tab").forEach(tab => {
        tab.hidden = tab.id !== tabName;
    });

    document.querySelectorAll("[data-tab]").forEach(tab => {
        tab.classList.toggle(
            "active",
            tab.dataset.tab === tabName
        );
    });

    missionRevealed = false;
    $("secret").hidden = true;

    if (state) render();
}

/* CHARACTER SELECTION */

characters.forEach((character, index) => {
    const option = element(
        "option",
        character.name + " — " + character.role
    );

    option.value = index;
    $("character").append(option);
});

function updateCharacterPreview() {
    const character = characters[characterIndex];

    $("character").value = characterIndex;
    $("characterImage").src = "assets/characters/" + character.image;
    $("characterImage").alt = character.name;

    $("characterName").textContent =
        character.name + " — " + character.role;

    $("characterCounter").textContent =
        (characterIndex + 1) + " / " + characters.length;
}

$("prevCharacter").onclick = () => {
    characterIndex =
        (characterIndex - 1 + characters.length) % characters.length;

    updateCharacterPreview();
};

$("nextCharacter").onclick = () => {
    characterIndex =
        (characterIndex + 1) % characters.length;

    updateCharacterPreview();
};

$("start").onclick = () => {
    const character = characters[Number($("character").value)];

    state = {
        name: character.name,
        character: character.name + " — " + character.role,
        cash: STARTING_CASH,
        cred: 0,
        heat: 0,
        district: 0,
        owned: {},
        pet: null,
        blackMarket: [],
        log: [],
        missionId: randomMission(),
        missionCompleted: false
    };

    selected = 0;
    missionRevealed = false;

    save();
    showTab("dashboard");
};

/* PLAYER STATISTICS */

function adjust(key, amount) {
    if (!state) return;

    let maximum = Infinity;

    if (key === "heat") maximum = MAX_HEAT;
    if (key === "cred") maximum = MAX_CRED;

    const previous = state[key];

    state[key] = Math.max(
        0,
        Math.min(maximum, state[key] + amount)
    );

    const difference = state[key] - previous;

    if (difference === 0) return;

    const labels = {
        cash: "Cash",
        cred: "Street Cred",
        heat: "Heat"
    };

    log(
        labels[key] + " " +
        (difference > 0 ? "+" : "") +
        difference
    );
}

$("credMinus").onclick = () => adjust("cred", -1);
$("credPlus").onclick = () => adjust("cred", 1);

/* DASHBOARD CARDS */

function renderDashboardCards() {
    const character = getCharacter();

    $("playerCharacterCard").src =
        "assets/characters/" + character.image;

    $("playerCharacterCard").alt = character.name;

    const pet = getPet();

    $("playerPetCard").hidden = !pet;
    $("emptyPet").hidden = Boolean(pet);

    if (pet) {
        $("playerPetCard").src = "assets/pets/" + pet.image;
        $("playerPetCard").alt = pet.name;
    } else {
        $("playerPetCard").removeAttribute("src");
    }

    const mission = getMission();

    $("playerMissionCard").src =
        "assets/missions/" +
        (missionRevealed ? mission.image : "mission-back.png");

    $("playerMissionCard").alt =
        missionRevealed
            ? mission.name
            : "Secret Mission — click to reveal";

    $("missionCardButton").setAttribute(
        "aria-pressed",
        String(missionRevealed)
    );
}

$("missionCardButton").onclick = () => {
    missionRevealed = !missionRevealed;
    renderDashboardCards();
};

/* STREET CRED */

function renderStreetCred() {
    $("streetTrack").replaceChildren();
    $("credValue").textContent = state.cred;

    for (let number = 1; number <= MAX_CRED; number++) {
        const item = button(number, () => {
            const newValue =
                state.cred === number ? number - 1 : number;

            adjust("cred", newValue - state.cred);
        });

        item.className = "street-number";

        if (number <= state.cred) {
            item.classList.add("filled");
        }

        if (number === state.cred) {
            item.classList.add("current");
        }

        item.setAttribute(
            "aria-label",
            "Set Street Cred to " + number
        );

        $("streetTrack").append(item);
    }

    $("winMessage").hidden = state.cred < WIN_TARGET;
}

/* HEAT LEVEL */

const heatColors = [
    "#dbe5d4",
    "#b8d0b1",
    "#e9d59a",
    "#e5ae7c",
    "#d78073",
    "#983348"
];

function renderHeat() {
    $("heatTrack").replaceChildren();

    for (let number = 0; number <= MAX_HEAT; number++) {
        const item = button(number, () => {
            adjust("heat", number - state.heat);
        });

        item.className = "heat-number";
        item.style.backgroundColor = heatColors[number];

        if (number === state.heat) {
            item.classList.add("current");
        }

        item.setAttribute(
            "aria-label",
            "Set Heat to " + number
        );

        $("heatTrack").append(item);
    }

    $("raidWarning").hidden = state.heat < MAX_HEAT;
}

/* MONEY */

const denominations = [50, 100, 200, 500, 1000, 5000];

function renderMoney() {
    $("cashTotal").textContent = money(state.cash);
    $("moneyStacks").replaceChildren();

    denominations.forEach(value => {
        const stack = element("div");
        stack.className = "money-stack";

        const image = element("img");

        image.src = "assets/money/money-" + value + ".png";
        image.alt = money(value);

        const controls = element("div");
        controls.className = "money-controls";

        const minus = button("−", () => adjust("cash", -value));
        const plus = button("+", () => adjust("cash", value));

        minus.disabled = state.cash < value;

        controls.append(minus, plus);
        stack.append(image, controls);

        $("moneyStacks").append(stack);
    });
}

/* BUSINESS CARD FLIPPING */

function createBusinessImage(name) {
    const business = businessData[name];

    let flipped = false;

    const cardButton = element("button");
    cardButton.type = "button";
    cardButton.className = "business-card-flip";

    const image = element("img");

    image.className = "business-card-image";
    image.src = "assets/businesses/" + business.file + "_front.png";
    image.alt = name + " — Front";
    image.loading = "lazy";

    cardButton.setAttribute("aria-label", "Flip " + name + " card");
    cardButton.setAttribute("aria-pressed", "false");

    cardButton.onclick = () => {
        flipped = !flipped;

        image.src =
            "assets/businesses/" +
            business.file +
            (flipped ? "_back.png" : "_front.png");

        image.alt = name + (flipped ? " — Back" : " — Front");

        cardButton.setAttribute(
            "aria-pressed",
            String(flipped)
        );
    };

    cardButton.append(image);

    return cardButton;
}

/* PURCHASE BUSINESS */

function purchaseBusiness(name) {
    if (!state) return;

    const business = businessData[name];

    if (!business) return;
    if (state.owned[name]) return;
    if (state.cash < business.price) return;

    if (!confirm(
        "Purchase " + name +
        " for " + money(business.price) +
        "?\n\nYou will receive +1 Street Cred."
    )) return;

    state.cash -= business.price;
    state.owned[name] = 1;

    const previousCred = state.cred;

    state.cred = Math.min(MAX_CRED, state.cred + 1);

    log(
        "Purchased " + name +
        " for " + money(business.price) +
        " | +" + (state.cred - previousCred) +
        " Street Cred"
    );
}

/* UPGRADE BUSINESS */

function upgradeBusiness(name) {
    if (!state) return;

    const business = businessData[name];

    if (!business) return;
    if (state.owned[name] !== 1) return;
    if (state.cash < business.upgrade) return;

    if (!confirm(
        "Upgrade " + name +
        " for " + money(business.upgrade) +
        "?\n\nCollect double rent based on the dice roll."
    )) return;

    state.cash -= business.upgrade;
    state.owned[name] = 2;

    log("Upgraded " + name + " for " + money(business.upgrade));
}

/* OWNED BUSINESSES */

function renderOwnedBusinesses() {
    $("owned").replaceChildren();

    const entries = Object.entries(state.owned);

    if (!entries.length) {
        $("owned").textContent = "No businesses yet.";
        return;
    }

    entries.forEach(([name, level]) => {
        const business = businessData[name];

        if (!business) return;

        const card = element("article");
        card.className = "owned-business-card";

        card.append(createBusinessImage(name));

        if (level === 1) {
            const upgrade = button(
                "Upgrade " + money(business.upgrade),
                () => upgradeBusiness(name)
            );

            upgrade.disabled = state.cash < business.upgrade;

            card.append(upgrade);
        } else {
            card.append(
                element(
                    "p",
                    "LEVEL 2 — UPGRADED\nCollect 2× rent based on the dice roll."
                )
            );
        }

        $("owned").append(card);
    });
}

/* DISTRICT BUSINESSES */

function renderBusinesses() {

    const district = districts[state.district] || districts[0];

    const heading = $("districtBusinessTitle");

    if (heading) {
        heading.textContent =
            district.name.toUpperCase() + " — BUSINESSES";
    }

    if (!$("businesses")) return;
    $("businesses").replaceChildren();

    district.businesses.forEach(name => {
        const business = businessData[name];

        if (!business) return;

        const level = state.owned[name] || 0;

        const card = element("article");
        card.className = "tile business-item";

        card.append(createBusinessImage(name));

        if (level === 0) {
            const purchase = button(
                "Buy " + money(business.price),
                () => purchaseBusiness(name)
            );

            purchase.disabled = state.cash < business.price;

            card.append(purchase);

        } else if (level === 1) {
            const upgrade = button(
                "Upgrade " + money(business.upgrade),
                () => upgradeBusiness(name)
            );

            upgrade.disabled = state.cash < business.upgrade;

            card.append(upgrade);

        } else {
            const upgraded = button(
                "Upgraded — 2× Rent",
                () => {}
            );

            upgraded.disabled = true;

            card.append(upgraded);
        }

        $("businesses").append(card);
    });
}

/* PALM CITY DISTRICTS */

districts.forEach((district, index) => {
    const districtButton = button(district.name, () => {
        if (!state) return;

        selected = index;
        state.district = index;

        log("Entered " + district.name);

        $("districtTitle").textContent = district.name;
        $("districtText").textContent = district.description;

        $("cinematic").style.background =
            "linear-gradient(135deg, " +
            district.color +
            ", #fff3df)";

        const video = $("trailer");

        video.src =
            "assets/videos/" +
            slug(district.name) +
            ".mp4";

        video.hidden = true;

        video.onloadeddata = () => {
            video.hidden = false;
            video.play().catch(() => {});
        };

        video.onerror = () => {
            video.hidden = true;
        };

        if (!$("intro").open) {
            $("intro").showModal();
        }
    });

    $("districts").append(districtButton);
});

$("close").onclick = () => {
    $("trailer").pause();
    $("intro").close();
};

$("intro").addEventListener("close", () => {
    $("trailer").pause();
});

/* PET SHOP */

function renderPets() {
    $("pets").replaceChildren();
    $("currentPet").replaceChildren();

    const currentPet = getPet();

    if (currentPet) {
        const current = element("article");

        current.append(
            element("h3", "Your pet: " + currentPet.name),
            element("p", currentPet.ability),
            button("Sell for " + money(currentPet.sell), () => {
                if (!confirm(
                    "Sell " + currentPet.name +
                    " for " + money(currentPet.sell) + "?"
                )) return;

                state.cash += currentPet.sell;
                state.pet = null;

                log("Sold " + currentPet.name +
                    " for " + money(currentPet.sell));
            })
        );

        $("currentPet").append(current);
    }

    pets.forEach(pet => {
        const card = element("article");
        card.className = "pet-item";

        const image = element("img");

        image.src = "assets/pets/" + pet.image;
        image.alt = pet.name;
        image.loading = "lazy";

        const purchase = button(
            "Buy " + money(pet.price),
            () => {
                if (state.pet) return;
                if (state.cash < pet.price) return;

                if (!confirm(
                    "Purchase " + pet.name +
                    " for " + money(pet.price) + "?"
                )) return;

                state.cash -= pet.price;
                state.pet = pet.id;

                log("Purchased " + pet.name +
                    " for " + money(pet.price));

                showTab("dashboard");
            }
        );

        purchase.disabled =
            Boolean(state.pet) || state.cash < pet.price;

        if (state.pet === pet.id) {
            purchase.textContent = "Owned";
        } else if (state.pet) {
            purchase.textContent = "Sell current pet first";
        }

        card.append(
            image,
            element("h3", pet.name),
            element("p", pet.type),
            element("p", pet.ability),
            purchase
        );

        $("pets").append(card);
    });
}

/* SECRET MISSION CONTROLS */

$("mission").onclick = () => {
    $("secret").hidden = !$("secret").hidden;
};

$("completeMission").onclick = () => {
    if (!state) return;
    if (state.missionCompleted) return;

    if (!confirm(
        "Have you completed your Secret Mission?"
    )) return;

    state.missionCompleted = true;

    const previousCred = state.cred;

    state.cred = Math.min(MAX_CRED, state.cred + 2);

    log(
        "Completed Secret Mission | +" +
        (state.cred - previousCred) +
        " Street Cred"
    );
};

/* BLACK MARKET INVENTORY */

function getBlackMarketInventory() {
    if (!state) return [];

    if (!Array.isArray(state.blackMarket)) {
        state.blackMarket = [];
    }

    return state.blackMarket;
}

/* OPEN AND CLOSE BLACK MARKET */

function openBlackMarket() {
    if (!state) return;

    $("blackMarketShop").hidden = false;

    renderBlackMarket();

    $("blackMarketShop").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function closeBlackMarket() {

    finishLanding("Left the Black Market.");

}

$("closeMarket").onclick = closeBlackMarket;

/* DISPLAY BLACK MARKET SHOP */

function renderBlackMarket() {
    if (!state) return;

    const container = $("blackMarketItems");

    container.replaceChildren();

    $("marketCash").textContent = money(state.cash);

    blackMarketCards.forEach(item => {
        const card = element("div");
        card.className = "market-item";

        const image = element("img");

        image.src = item.image;
        image.alt = "Black Market Card " + item.id;
        image.loading = "lazy";

        const purchase = button(
            "Buy " + money(item.price),
            () => purchaseBlackMarketCard(item.id)
        );

        purchase.disabled = state.cash < item.price;

        if (purchase.disabled) {
            purchase.textContent =
                "Not enough cash — " + money(item.price);
        }

        card.append(image, purchase);
        container.append(card);
    });
}

/* PURCHASE BLACK MARKET CARD */

function purchaseBlackMarketCard(id) {
    if (!state) return;

    const item = blackMarketCards.find(card => card.id === id);

    if (!item) return;

    if (state.cash < item.price) {
        alert("You do not have enough cash.");
        return;
    }

    if (!confirm(
        "Purchase this Black Market card for " +
        money(item.price) + "?"
    )) return;

    state.cash -= item.price;

    getBlackMarketInventory().push(id);

    log(
        "Purchased Black Market Card " +
        String(id).padStart(2, "0") +
        " for " + money(item.price)
    );
}

/* DISPLAY OWNED BLACK MARKET CARDS */

function renderBlackMarketInventory() {
    if (!state) return;

    const container = $("blackMarketInventory");

    container.replaceChildren();

    const inventory = getBlackMarketInventory();

    if (!inventory.length) {
        container.textContent = "No Black Market items yet.";
        return;
    }

    inventory.forEach((id, index) => {
        const item = blackMarketCards.find(card => card.id === id);

        if (!item) return;

        const card = element("div");
        card.className = "inventory-card";

        const image = element("img");

        image.src = item.image;
        image.alt = "Owned Black Market Card " + id;

        const useButton = button(
            "Use Card",
            () => useBlackMarketCard(index)
        );

        card.append(image, useButton);
        container.append(card);
    });
}

/* USE BLACK MARKET CARD */

function useBlackMarketCard(index) {
    if (!state) return;

    const inventory = getBlackMarketInventory();

    const id = inventory[index];

    if (id === undefined) return;

    if (!confirm(
        "Use this Black Market card?\n\n" +
        "Apply its effect according to the card. " +
        "It will then be removed from your inventory."
    )) return;

    inventory.splice(index, 1);

    log(
        "Used Black Market Card " +
        String(id).padStart(2, "0")
    );
}

/* =========================================
   NEW INTERACTIVE CARD STACKS
========================================= */

/* SHUFFLE DECK */

function shuffleDeck(deck) {
    const cards = Array.from(
        { length: deck.count },
        (_, index) => index + 1
    );

    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    shuffledDecks[deck.folder] = cards;
}

/* CARD BACK IMAGE */

function getDeckBack(deck) {
    return CARD_PATH +
        deck.folder + "/" +
        deck.folder + "-back.png";
}


/* RENDER PLAYER DASHBOARD */

function render() {
    $("setup").hidden = Boolean(state);
    $("game").hidden = !state;

    if (!state) return;

    $("player").textContent = state.character;

 const currentSpace = boardPath[getBoardPosition()];

if (currentSpace.type === "start") {

    $("location").textContent = "You are on START";

} else if (currentSpace.district !== undefined) {

    $("location").textContent =
        "You are in " + districts[currentSpace.district].name;

} else {

    $("location").textContent =
        "You are on " + currentSpace.name;

}

    renderMoney();
    renderDashboardCards();
    renderStreetCred();
    renderHeat();
    renderOwnedBusinesses();
    renderBusinesses();
    renderPets();
    renderBlackMarketInventory();

    if (!$("blackMarketShop").hidden) {
        renderBlackMarket();
    }

    $("log").replaceChildren(
        ...state.log.slice(0, 10).map(
            text => element("p", text)
        )
    );

    const mission = getMission();

    $("secret").textContent =
        mission.name + " — " +
        mission.description +
        " Reward: +2 Street Cred.";

    $("completeMission").disabled =
        state.missionCompleted;

    $("completeMission").textContent =
        state.missionCompleted
            ? "Mission completed"
            : "Complete mission (+2 Street Cred)";
}

/* NAVIGATION BUTTONS */

document.querySelectorAll("[data-tab]").forEach(item => {
    item.onclick = () => {
        showTab(item.dataset.tab);
    };
});

/* RESET PLAYER */

$("reset").onclick = () => {
    if (!confirm(
        "Reset your player? All progress will be lost."
    )) return;

    localStorage.removeItem(SAVE_KEY);

    location.reload();
};

/* INITIALIZE WEBSITE */

function initializeWebsite() {

    updateCharacterPreview();

    if (state) {
        showTab("dashboard");
    } else {
        render();
    }

}

/* =========================================
   INTERACTIVE PALM CITY BOARD
========================================= */

const boardPath = [

    {
        name: "Start",
        x: 21.5, y: 39.5,
        type: "start"
    },

    {
        name: "Fish Market",
        x: 20.8, y: 45.9,
        type: "business",
        district: 1
    },

    {
        name: "Life Event",
        x: 20.9, y: 52.8,
        type: "life-events"
    },

    {
        name: "Dockside Dive Bar",
        x: 17.5, y: 57.4,
        type: "business",
        district: 1
    },

    {
        name: "Black Market",
        x: 16.6, y: 63.8,
        type: "black-market"
    },

    {
        name: "Smuggling Pier",
        x: 18.0, y: 70.2,
        type: "business",
        district: 1
    },

    {
        name: "Police",
        x: 22.1, y: 74.4,
        type: "police"
    },

    {
        name: "Cannabis Warehouse",
        x: 27.4, y: 74.5,
        type: "business",
        district: 2
    },

    {
        name: "Chaos",
        x: 31.5, y: 70.9,
        type: "chaos"
    },

    {
        name: "Stock Exchange",
        x: 35.9, y: 67.2,
        type: "business",
        district: 4
    },

    {
        name: "Life Event",
        x: 41.5, y: 67.8,
        type: "life-events"
    },

    {
        name: "Underground Fight Club",
        x: 45.0, y: 72.3,
        type: "business",
        district: 2
    },

    {
        name: "Street Racing Garage",
        x: 48.7, y: 76.2,
        type: "business",
        district: 2
    },

    {
        name: "Pet Shop",
        x: 54.1, y: 78.6,
        type: "petshop"
    },

    {
        name: "Tattoo Shop",
        x: 59.2, y: 79.8,
        type: "business",
        district: 0
    },

    {
        name: "Drive-In",
        x: 64.5, y: 78.6,
        type: "business",
        district: 0
    },

    {
        name: "Sushi Bar",
        x: 69.1, y: 75.0,
        type: "business",
        district: 4
    },

    {
        name: "Life Event",
        x: 72.4, y: 69.6,
        type: "life-events"
    },

    {
        name: "Liquor Store",
        x: 75.4, y: 64.9,
        type: "business",
        district: 0
    },

    {
        name: "Black Market",
        x: 78.5, y: 59.7,
        type: "black-market"
    },

    {
        name: "Heist",
        x: 81.1, y: 53.5,
        type: "heists"
    },

    {
        name: "Nightclub",
        x: 81.1, y: 47.0,
        type: "business",
        district: 3
    },

    {
        name: "Chaos",
        x: 80.4, y: 40.5,
        type: "chaos"
    },

    {
        name: "Casino",
        x: 77.9, y: 34.8,
        type: "business",
        district: 3
    },

    {
        name: "Chaos",
        x: 73.7, y: 31.0,
        type: "chaos"
    },

    {
        name: "Police",
        x: 68.8, y: 29.1,
        type: "police"
    },

    {
        name: "Strip Club",
        x: 63.4, y: 29.8,
        type: "business",
        district: 3
    },

    {
        name: "Life Event",
        x: 58.7, y: 33.1,
        type: "life-events"
    },

    {
        name: "Pet Shop",
        x: 55.4, y: 37.8,
        type: "petshop"
    },

    {
        name: "Luxury Hotel",
        x: 50.4, y: 39.3,
        type: "business",
        district: 4
    },

    {
        name: "Heist",
        x: 45.5, y: 37.9,
        type: "heists"
    },

    {
        name: "Plastic Surgery Clinic",
        x: 40.8, y: 32.9,
        type: "business",
        district: 5
    },

    {
        name: "Luxury Resort",
        x: 35.8, y: 31.8,
        type: "business",
        district: 5
    },

    {
        name: "Chaos",
        x: 30.4, y: 32.4,
        type: "chaos"
    },

    {
        name: "Yacht Club",
        x: 25.3, y: 34.3,
        type: "business",
        district: 5
    }

];


/* MOVEMENT STATE */

let isMoving = false;


/* BOARD POSITION */

function getBoardPosition() {

    if (!state) return 0;

    const position = Number(state.boardPosition);

    if (
        !Number.isInteger(position) ||
        position < 0 ||
        position >= boardPath.length
    ) {
        state.boardPosition = 0;
    }

    return state.boardPosition;
}


/* CREATE BOARD SPACES */

function renderBoardSpaces() {

    const container = $("boardSpaces");

    container.replaceChildren();

    boardPath.forEach((space, index) => {

        const marker = element("div");

        marker.className = "board-space";

        marker.style.left = space.x + "%";

        marker.style.top = space.y + "%";

        marker.dataset.position = index;

        marker.title = space.name;

        container.append(marker);

    });

}


/* DISPLAY CHARACTER ON BOARD */


function renderPlayerToken() {

    if (!state) return;

    const position = getBoardPosition();

    const space = boardPath[position];

    const character = getCharacter();

    const tokenFile = character.image.replace(
        ".png",
        "-token.png"
    );

    $("tokenImage").src =
        "assets/tokens/" + tokenFile;

    $("tokenImage").alt = character.name;

    $("playerToken").style.left =
        space.x + "%";

    $("playerToken").style.top =
        space.y + "%";

    $("boardLocation").textContent =
        space.name;

    document.querySelectorAll(".board-space")
        .forEach(marker => {

            marker.classList.toggle(
                "current-space",
                Number(marker.dataset.position)
                    === position
            );

        });

}



/* DELAY FOR MOVEMENT ANIMATION */

function movementDelay(milliseconds) {

    return new Promise(resolve => {

        setTimeout(resolve, milliseconds);

    });

}



/* MOVE PLAYER */

async function movePlayer() {

    if (!state || isMoving) return;

    if (state.pendingLanding) {

        showLandingSpace(
            boardPath[getBoardPosition()]
        );

        return;
    }

    const roll = Number($("diceRoll").value);

    if (!Number.isInteger(roll) || roll < 2 || roll > 12) {

        alert("Enter a valid dice roll between 2 and 12.");

        return;
    }

    isMoving = true;

    state.policeCheckCompleted = false;
    state.landingCompleted = false;
    state.pendingLanding = false;

    delete state.activeLandingCard;

    $("movePlayer").disabled = true;
    $("diceRoll").disabled = true;

    $("landingPanel").hidden = true;
    $("blackMarketShop").hidden = true;

    try {

        const startingPosition = getBoardPosition();
        const startingSpace = boardPath[startingPosition];

        let passedStart = false;

        $("movementStatus").textContent =
            "Moving " + roll + " spaces...";

        for (let step = 0; step < roll; step++) {

            state.boardPosition =
                (getBoardPosition() + 1) % boardPath.length;

            if (state.boardPosition === 0) {
                passedStart = true;
            }

            renderPlayerToken();

            save();

            await movementDelay(300);

        }

        const finalSpace = boardPath[getBoardPosition()];

        if (finalSpace.district !== undefined) {

            selected = finalSpace.district;
            state.district = finalSpace.district;

        }

        log(
            "Rolled " + roll +
            " | Moved from " + startingSpace.name +
            " to " + finalSpace.name
        );

        if (passedStart) {

            $("movementStatus").textContent =
                "Passed START — collect your Payday!";

            log("Passed START — Payday.");

        } else {

            $("movementStatus").textContent =
                "Rolled " + roll +
                " and landed on " + finalSpace.name + ".";

        }

        showLandingSpace(finalSpace);

        $("diceRoll").value = "";

    } catch (error) {

        console.error("Movement error:", error);

        state.pendingLanding = false;

        $("movementStatus").textContent =
            "Movement interrupted. Please try again.";

    } finally {

        isMoving = false;

        $("movePlayer").disabled =
            Boolean(state.pendingLanding);

        $("diceRoll").disabled =
            Boolean(state.pendingLanding);

        save();

    }

}


/* LANDING INFORMATION */

function showLandingSpace(space) {
if (state.landingCompleted) {

    $("landingPanel").hidden = true;

    return;

}

$("blackMarketShop").hidden = true;
    $("landingPanel").hidden = false;

    $("landingTitle").textContent =
        space.name;

    $("landingCard").replaceChildren();

    $("landingActions").replaceChildren();

    const actions = $("landingActions");


    /* BUSINESS SPACE */

    if (space.type === "business") {

        const business =
            businessData[space.name];

        const level =
            state.owned[space.name] || 0;

        $("landingCard").append(

            createBusinessImage(space.name)

        );


        if (level === 0) {

            $("landingDescription").textContent =

                "If this business is available, " +

                "you can purchase it for " +

                money(business.price) + ".";


            const purchase = button(

                "Buy " + money(business.price),

                () => {

                    purchaseBusiness(space.name);

                    showLandingSpace(space);

                }

            );

            purchase.disabled =
                state.cash < business.price;

            actions.append(purchase);


        } else if (level === 1) {

            $("landingDescription").textContent =

                "You already own this business. " +

                "You can upgrade it to collect double rent.";


            const upgrade = button(

                "Upgrade " + money(business.upgrade),

                () => {

                    upgradeBusiness(space.name);

                    showLandingSpace(space);

                }

            );

            upgrade.disabled =
                state.cash < business.upgrade;

            actions.append(upgrade);


        } else {

            $("landingDescription").textContent =

                "You own this upgraded business. " +

                "Collect double rent based on the dice roll.";

        }

        return;

    }

/* BLACK MARKET */

if (space.type === "black-market") {

    $("landingDescription").textContent =
        "Enter the Black Market and discover what is available.";

    state.pendingLanding = true;

    $("movePlayer").disabled = true;
    $("diceRoll").disabled = true;

    save();

    actions.append(

        button("Enter Black Market", () => {

            actions.replaceChildren();

            openBlackMarket();

        })

    );

    return;

}


    /* PET SHOP */

    if (space.type === "petshop") {

        $("landingDescription").textContent =

            "Visit the Pet Shop to purchase a companion.";

        actions.append(

            button("Enter Pet Shop", () => {

                showTab("petshop");

            })

        );

        return;

    }



/* POLICE CHECK */

if (space.type === "police") {

    const threshold = state.heat + 1;

    const caughtRange =
        threshold === 1
            ? "1"
            : "1–" + Math.min(threshold, 6);

    const safeRange =
        threshold >= 6
            ? "None"
            : threshold === 5
                ? "6"
                : (threshold + 1) + "–6";


    /* CHECK IF ALREADY COMPLETED */

    if (state.policeCheckCompleted) {

        $("landingDescription").textContent =
            "Police Check completed.";

        return;
    }


    /* DISPLAY INSTRUCTIONS */

    $("landingDescription").innerHTML = `

        <div class="police-current-heat">
            <span>YOUR CURRENT HEAT LEVEL</span>
            <strong>${state.heat} / 5</strong>
        </div>

        <p>
            Roll one die. If your result is equal
            to or lower than your Heat Level + 1,
            you are caught. Otherwise, you are safe.
        </p>

    `;


    /* RESULT BUTTONS */

    const results = element("div");

    results.className = "police-results";


    /* CAUGHT BUTTON */

    const caughtButton = button("", () => {

        results.remove();

        $("landingDescription").innerHTML = `
            <h3>YOU GOT CAUGHT</h3>
            <p>Choose your penalty. You also gain 1 Heat.</p>
        `;

        const payButton = button("Pay $200", () => {

            resolvePoliceCheck("cash");

        });

        payButton.disabled = state.cash < 200;


        const credButton = button(
            "Lose 1 Street Cred",
            () => {

                resolvePoliceCheck("cred");

            }
        );

        credButton.disabled = state.cred < 1;

        actions.append(payButton, credButton);

    });

    caughtButton.className = "police-caught";

    caughtButton.innerHTML = `
        <strong>CAUGHT: ${caughtRange}</strong>
        <span>Pay $200 OR lose 1 Street Cred.</span>
        <span>+1 Heat</span>
    `;


    /* SAFE BUTTON */

    const safeButton = button("", () => {

        resolvePoliceCheck("safe");

    });

    safeButton.className = "police-safe";

    safeButton.innerHTML = `
        <strong>SAFE: ${safeRange}</strong>
        <span>No penalty.</span>
        <span>No additional Heat</span>
    `;

    safeButton.disabled = threshold >= 6;

    results.append(caughtButton, safeButton);

    actions.append(results);

    return;

}




    /* START */

    if (space.type === "start") {

        $("landingDescription").textContent =

            "You are at START. Collect your Payday.";

        actions.append(

            button("Go to Dashboard", () => {

                showTab("dashboard");

            })

        );

        return;

    }


    
    /* RANDOM CARD DECKS */

    const deck = decks.find(
        item => item.folder === space.type
    );

    if (deck) {

        state.pendingLanding = true;

        $("movePlayer").disabled = true;
        $("diceRoll").disabled = true;

        $("landingDescription").textContent =
            "Draw a card and resolve its effect.";

        renderLandingDeck(deck);

        save();

    }

}


/* COMPLETE LANDING EVENT */

function finishLanding(message) {

    if (!state) return;

    state.pendingLanding = false;
    state.landingCompleted = true;

    delete state.activeLandingCard;

    $("blackMarketShop").hidden = true;
    $("landingPanel").hidden = true;

    $("landingCard").replaceChildren();
    $("landingActions").replaceChildren();

    $("movePlayer").disabled = false;
    $("diceRoll").disabled = false;

    $("movementStatus").textContent =
        message + " Enter your next dice roll.";

    log(message);

    save();

    $("diceRoll").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* DISPLAY LANDING CARD */

function renderLandingDeck(deck) {

    const container = $("landingCard");

    container.replaceChildren();

    const stack = element("div");

    stack.className = "interactive-deck";

    const cardNumber = state.activeLandingCard;

    const image = element("img");

    image.className = "deck-card-image";
    image.alt = deck.name;

    if (cardNumber) {

        image.src =
            CARD_PATH +
            deck.folder + "/" +
            deck.folder + "-" +
            String(cardNumber).padStart(2, "0") +
            ".png";

    } else {

        image.src = getDeckBack(deck);

    }


    const action = button(

        cardNumber ? "Complete" : "Draw a Card",

        () => {

            if (cardNumber) {

                finishLanding(
                    deck.name + " card completed."
                );

            } else {

                state.remainingCards =
                    state.remainingCards || {};

                if (
                    !state.remainingCards[deck.folder] ||
                    state.remainingCards[deck.folder].length === 0
                ) {

                    shuffleDeck(deck);

                    state.remainingCards[deck.folder] =
                        shuffledDecks[deck.folder];

                }

                state.activeLandingCard =
                    state.remainingCards[deck.folder].pop();

                save();

                renderLandingDeck(deck);

            }

        }

    );

    action.className = "deck-action";

    if (cardNumber) {

        action.classList.add("complete-action");

    }

    stack.append(image, action);

    container.append(stack);

}


/* MOVE BUTTON */

$("movePlayer").onclick = movePlayer;


/* ENTER KEY SUPPORT */

$("diceRoll").addEventListener(

    "keydown",

    event => {

        if (event.key === "Enter") {

            event.preventDefault();

            movePlayer();

        }

    }

);


/* UPDATE BOARD WHEN ENTERING PALM CITY */

document.querySelectorAll("[data-tab]")
    .forEach(tab => {

        if (tab.dataset.tab === "city") {

            tab.addEventListener("click", () => {

                if (!state) return;

                renderPlayerToken();

                if (!isMoving) {

                    const position =
                        getBoardPosition();

                    if (position !== 0 && !state.landingCompleted) {

                        showLandingSpace(
                            boardPath[position]
                        );

                    }

                }

            });

        }

    });


/* INITIALIZE INTERACTIVE BOARD */

renderBoardSpaces();

if (state) {

    renderPlayerToken();

    save();

}


/* RESOLVE POLICE CHECK */

function resolvePoliceCheck(result) {

    if (!state || state.policeCheckCompleted) return;

    if (boardPath[getBoardPosition()].type !== "police") return;

    let message = "";


    /* CAUGHT — PAY CASH */

    if (result === "cash") {

        if (state.cash < 200) return;

        state.cash -= 200;

        state.heat = Math.min(
            MAX_HEAT,
            state.heat + 1
        );

        message =
            "Police Check: Paid $200 | +1 Heat";

    }


    /* CAUGHT — LOSE STREET CRED */

    else if (result === "cred") {

        if (state.cred < 1) return;

        state.cred -= 1;

        state.heat = Math.min(
            MAX_HEAT,
            state.heat + 1
        );

        message =
            "Police Check: Lost 1 Street Cred | +1 Heat";

    }


    /* SAFE */

    else if (result === "safe") {

        if (state.heat >= MAX_HEAT) return;

        message =
            "Police Check: Safe — no penalty";

    }

    else {

        return;

    }


    /* MARK CHECK AS COMPLETED */

    state.policeCheckCompleted = true;

    log(message);


    /* DISPLAY RESULT */

    $("landingDescription").textContent = message;

    $("landingActions").replaceChildren();

    $("landingActions").append(

        button("Go to Dashboard", () => {

            showTab("dashboard");

        })

    );

    save();

}

/* COMPLETE POLICE RAID */

$("completeRaid").onclick = function () {

    if (!state || state.heat < 5) return;

    // Deduct $500
    state.cash = Math.max(0, state.cash - 500);

    // Remove 1 Street Cred
    state.cred = Math.max(0, state.cred - 1);

    // Reset Heat Level to 2
    state.heat = 2;

    // Record activity
    log("Police Raid: -$500 | -1 Street Cred | Heat reset to 2");

    // Save and update dashboard
    save();

    render();

};

/* RESTORE DICE CONTROLS */

function restoreDiceControls() {

    if (!state || isMoving) return;

    const space = boardPath[getBoardPosition()];

    const requiresCompletion =

        space.type === "black-market" ||

        decks.some(deck => deck.folder === space.type);

    if (!requiresCompletion || state.landingCompleted) {

        state.pendingLanding = false;

    }

    if (state.pendingLanding) {

        showLandingSpace(space);

    } else {

        $("movePlayer").disabled = false;
        $("diceRoll").disabled = false;

    }

    save();

}

document.querySelector('[data-tab="city"]')
    .addEventListener("click", restoreDiceControls);

restoreDiceControls();
initializeWebsite();

const arCategories = [
    {
        name: "Characters",
        icon: "♟",
        description: "Bring your character to life.",
        experiences: [
            {
                name: "Yegor Khomyakov",
                subtitle: "The Bodyguard",
                image: "",
                url: "https://player.artivive.com/artworks/6b16782dda91f80be6e5e6a3"
            }
        ]
    },
    {
        name: "Heists",
        icon: "＄",
        description: "Watch the action unfold.",
        experiences: []
    },
    {
        name: "Businesses",
        icon: "▥",
        description: "Explore your business empire.",
        experiences: []
    },
    {
        name: "Pets",
        icon: "♡",
        description: "Meet your companions.",
        experiences: []
    },
    {
        name: "Special Events",
        icon: "ϟ",
        description: "Discover unexpected moments.",
        experiences: [
            {
                name: "AR Experience 01",
                subtitle: "Scan your card",
                image: "",
                url: "https://player.artivive.com/artworks/6ac2bbeac7dc945314d8038c"
            }
        ]
    }
];

function renderARCategories() {

    const container = document.getElementById("ar-categories");

    if (!container) return;

    container.innerHTML = arCategories.map((category, index) => `
        <div class="ar-category ${index === 0 ? "open" : ""}">

            <button
                type="button"
                class="ar-category-header"
                aria-expanded="${index === 0}"
                onclick="toggleARCategory(this)">

                <span class="ar-category-icon">
    <i data-lucide="${category.icon}"></i>
</span>

                <div class="ar-category-title">
                    <h3>${category.name}</h3>
                    <p>${category.description}</p>
                </div>

                <span class="ar-chevron">⌄</span>

            </button>

            <div class="ar-category-content">

                ${category.experiences.length === 0
                    ? `<p class="ar-coming-soon">
                        Coming soon
                       </p>`
                    : category.experiences.map(experience => `
                        <div class="ar-experience">

                            ${experience.image
                                ? `<img
                                    src="${experience.image}"
                                    alt="${experience.name}"
                                    class="ar-experience-image">`
                                : ""}

                            <div class="ar-experience-info">
                                <h4>${experience.name}</h4>
                                <p>${experience.subtitle}</p>
                            </div>

                            <a
                                href="${experience.url}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="ar-scan-button">
                                Scan
                            </a>

                        </div>
                    `).join("")
                   
                }

            </div>
        </div>
    `).join("");
}

function toggleARCategory(button) {
    const isOpen = button.parentElement.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderARCategories);
} else {
    renderARCategories();
}

