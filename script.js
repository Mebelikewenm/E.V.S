// =====================================
// TOWER (PLANT) CLASSES
// =====================================

// Main class for all plants.
// A plant can react to the game through these methods:
//   update()            runs once per second while the plant is on the board
//   onPlace()           runs once when placed (return true = do not keep it)
//   triggeredBy(zombie) a zombie walks into it (return true = it killed the zombie)
//   hitBy(zombie)       a zombie attacks it

class towers {
    constructor(name, emoji, hp, cost) {
        this.name = name;
        this.emoji = emoji;
        this.hp = hp;
        this.cost = cost;
        this.row = 0;
        this.col = 0;
        this.cooldown = 0;
    }

    update() {}

    onPlace() {
        return false;
    }

    triggeredBy(zombie) {
        return false;
    }

    hitBy(zombie) {
        this.hp -= zombie.plantDamage;
    }
}


// Verity (shoots every second)

class Verity extends towers {
    constructor() {
        super("Verity", "🙂", 1, 20);
        this.damage = 1;
    }

    update() {

        this.cooldown++;

        if (this.cooldown >= 1) {

            var target = findTarget(this);

            if (target) {
                target.hp -= this.damage;
            }

            this.cooldown = 0;
        }
    }
}


// CuteBomb (mine, arms after a while)

class CuteBomb extends towers {
    constructor() {
        super("Confused", "🫪", 1, 2);
        this.armed = false;
        this.timer = 10;
    }

    update() {

        if (!this.armed) {

            this.timer--;

            if (this.timer <= 0) {
                this.armed = true;
            }
        }
    }

    triggeredBy(zombie) {

        if (this.armed) {
            zombie.hp = 0;
            return true;
        }

        return false;
    }
}


// Shild (wall)

class Shild extends towers {
    constructor() {
        super("Shild", "🛡️", 300, 1);
    }
}


// Genorator (makes bitcoin)

class Genorator extends towers {
    constructor() {
        super("Genorator", "🏭", 10, 5);
        this.incomeTimer = 0;
        this.income = 5;
    }

    update() {

        this.incomeTimer++;

        if (this.incomeTimer >= 7) {
            bitcoin += this.income;
            this.incomeTimer = 0;
        }
    }
}


// THE Bomb (explodes when placed)
// It reaches 2 rows up and down and 1 column left and right.

class THEBomb extends towers {
    constructor() {
        super("THE Bomb", "💣", 1, 50);
        this.damage = 5;
    }

    onPlace() {

        for (var i = zombies.length - 1; i >= 0; i--) {

            var zombie = zombies[i];

            if (Math.abs(zombie.row - this.row) <= 2 &&
                Math.abs(zombie.col - this.col) <= 1) {

                zombie.hp -= this.damage;
            }
        }

        return true;
    }
}


// Big foot (eats a zombie, then needs to recharge)

class BigFoot extends towers {
    constructor() {
        super("Big foot", "🫈", 15, 7);
        this.recharge = 5;
    }

    update() {

        // Keep the counter from growing forever while it waits.

        if (this.cooldown < this.recharge) {
            this.cooldown++;
        }

        if (this.cooldown >= this.recharge) {

            var target = findTarget(this);

            if (target) {
                target.hp = 0;
                this.cooldown = 0;
            }
        }
    }
}


// Johney jostar (shoots every 2 seconds)

class Jostar extends towers {
    constructor() {
        super("Johney jostar", "🏇🏼", 12, 6);
        this.damage = 2;
    }

    update() {

        this.cooldown++;

        if (this.cooldown >= 2) {

            var target = findTarget(this);

            if (target) {
                target.hp -= this.damage;
            }

            this.cooldown = 0;
        }
    }
}


// Garlic (redirects zombies)

class Garlic extends towers {
    constructor() {
        super("Garlic", "🧄", 25, 4);
    }

    hitBy(zombie) {

        super.hitBy(zombie);

        var newCol = zombie.col === 0 ? 1 : zombie.col - 1;

        var occupied = zombies.some(function(z) {
            return z !== zombie &&
                   z.row === zombie.row &&
                   z.col === newCol;
        });

        if (!occupied) {
            zombie.col = newCol;
        }
    }
}


// Sans (spawns bones)

class Sans extends towers {
    constructor() {
        super("Sans", "💀", 15, 10);
        this.spawnTimer = 0;
        this.spawnEvery = 8;
    }

    update() {

        this.spawnTimer++;

        if (this.spawnTimer >= this.spawnEvery) {
            createFriendlyZombie(this);
            this.spawnTimer = 0;
        }
    }
}


// =====================================
// FUSION TOWERS
// =====================================

// Fusion towers cannot be picked before a match. You make them on the board
// with the Fuse tool by combining two plants (see fusionRecipes below).
// The "cost" of a fusion tower is the fee for making it.
// Each one builds on a normal plant and only changes its numbers.


// Johney jostar + Johney jostar: shoots every 2 seconds, hits hard.

class TuskAct3 extends Jostar {
    constructor() {
        super();
        this.name = "Tusk Act 3";
        this.emoji = "🌀";
        this.hp = 25;
        this.cost = 8;
        this.damage = 5;
    }
}


// Tusk Act 3 + Johney jostar: shoots every second, hits even harder.

class TuskAct4 extends Verity {
    constructor() {
        super();
        this.name = "Tusk Act 4";
        this.emoji = "♾️";
        this.hp = 40;
        this.cost = 15;
        this.damage = 6;
    }
}


// Smily + Smily: a stronger shooter.

class Grin extends Verity {
    constructor() {
        super();
        this.name = "lord verity";
        this.emoji = "😁";
        this.hp = 5;
        this.cost = 10;
        this.damage = 3;
    }
}


// Smily + Shild: a shooter that can take hits.

class Knight extends Verity {
    constructor() {
        super();
        this.name = "Knighty";
        this.emoji = "🤺";
        this.hp = 120;
        this.cost = 10;
        this.damage = 2;
    }
}


// Shild + Shild: a huge wall.

class Fortress extends Shild {
    constructor() {
        super();
        this.name = "Fortress";
        this.emoji = "🏰";
        this.hp = 800;
        this.cost = 2;
    }
}


// Genorator + Genorator: makes a lot more bitcoin.

class Bank extends Genorator {
    constructor() {
        super();
        this.name = "Bank";
        this.emoji = "🏦";
        this.hp = 30;
        this.cost = 5;
        this.income = 15;
    }
}


// Confused + THE Bomb: a bigger explosion (3 rows up and down, 2 columns).

class MegaBomb extends THEBomb {
    constructor() {
        super();
        this.name = "NUCELEAR BOMB";
        this.emoji = "☢️";
        this.cost = 10;
        this.damage = 12;
    }

    onPlace() {

        for (var i = zombies.length - 1; i >= 0; i--) {

            var zombie = zombies[i];

            if (Math.abs(zombie.row - this.row) <= 3 &&
                Math.abs(zombie.col - this.col) <= 2) {

                zombie.hp -= this.damage;
            }
        }

        return true;
    }
}


// Big foot + Big foot: recharges much faster.

class GiantFoot extends BigFoot {
    constructor() {
        super();
        this.name = "king kong";
        this.emoji = "🐒";
        this.hp = 40;
        this.cost = 8;
        this.recharge = 3;
    }
}


// Sans + Sans: sends a bone every 4 seconds.

class BoneLord extends Sans {
    constructor() {
        super();
        this.name = "Dust sans";
        this.emoji = "☠️";
        this.hp = 40;
        this.cost = 12;
        this.spawnEvery = 4;
    }
}


// Garlic + Garlic: a tougher garlic.

class Onion extends Garlic {
    constructor() {
        super();
        this.name = "Onion";
        this.emoji = "🧅";
        this.hp = 120;
        this.cost = 4;
    }
}


// =====================================
// ZOMBIE CLASSES (SYMBOLS)
// =====================================

// Main class for zombies.
// The "emoji" field holds the symbol that is drawn on the board.
// The row and column are set when the zombie is placed.

class Zombie {
    constructor(name, emoji, hp, speed, cost) {
        this.name = name;
        this.emoji = emoji;
        this.hp = hp;
        this.speed = speed;
        this.cost = cost || 0;
        this.moveTimer = 0;
        this.row = 0;
        this.col = 0;
        this.plantDamage = 1;
        this.canJump = false;
        this.jumped = false;
    }
}


// :)  Normal enemy zombie.

class BasicZombie extends Zombie {
    constructor() {
        super("Basic Zombie", ":)", 5, 2, 2);
    }
}


// :D  Fast but weak.

class FastZombie extends Zombie {
    constructor() {
        super("Fast Zombie", ":D", 3, 1, 4);
    }
}


// :3  Slow and tanky.

class TankZombie extends Zombie {
    constructor() {
        super("Tank Zombie", ":3", 12, 3, 6);
    }
}


// >:(  Angry, hits plants for double damage.

class AngryZombie extends Zombie {
    constructor() {
        super("Angry Zombie", ">:(", 8, 2, 7);
        this.plantDamage = 2;
    }
}


// :O  Jumper, skips over the first plant it meets.

class JumperZombie extends Zombie {
    constructor() {
        super("Jumper Zombie", ":O", 4, 2, 8);
        this.canJump = true;
    }
}


// This is a bone attack that will act like a reverse zombie but it is a bone

class Bone extends Zombie {
    constructor() {
        super("Bone", "🦴", 1, 2.3, 0);
    }
}


// =====================================
// PLANT REGISTRY
// =====================================

// Add new plant classes here.
// Name, emoji and cost are read from the classes above,
// so a new plant only needs to be added in one place.

var plantTypes = {
    Verity: Verity,
    CuteBomb: CuteBomb,
    Shild: Shild,
    Genorator: Genorator,
    THEBomb: THEBomb,
    BigFoot: BigFoot,
    Jostar: Jostar,
    Garlic: Garlic,
    Sans: Sans
};


// Plant selection information (built from the classes).

var plantInfo = Object.keys(plantTypes).map(function(id) {

    var example = new plantTypes[id]();

    return {
        id: id,
        name: example.name,
        emoji: example.emoji,
        cost: example.cost
    };
});


// =====================================
// FUSION REGISTRY
// =====================================

// Add new fusion towers here, then add a recipe for them below.

var fusionTypes = {
    TuskAct3: TuskAct3,
    TuskAct4: TuskAct4,
    Grin: Grin,
    Knight: Knight,
    Fortress: Fortress,
    Bank: Bank,
    MegaBomb: MegaBomb,
    GiantFoot: GiantFoot,
    BoneLord: BoneLord,
    Onion: Onion
};


// [first plant, second plant, result]. The order does not matter.
// The names are the class names.

var fusionRecipes = [
    ["Jostar", "Jostar", "TuskAct3"],
    ["TuskAct3", "Jostar", "TuskAct4"],
    ["Verity", "Verity", "Grin"],
    ["Verity", "Shild", "Knight"],
    ["Shild", "Shild", "Fortress"],
    ["Genorator", "Genorator", "Bank"],
    ["CuteBomb", "THEBomb", "MegaBomb"],
    ["BigFoot", "BigFoot", "GiantFoot"],
    ["Sans", "Sans", "BoneLord"],
    ["Garlic", "Garlic", "Onion"]
];


// Name and fusion fee of every tower, by class name (used for tooltips).

var towerNames = {};
var fusionFees = {};

Object.keys(plantTypes).forEach(function(id) {
    towerNames[id] = new plantTypes[id]().name;
});

Object.keys(fusionTypes).forEach(function(id) {

    var example = new fusionTypes[id]();

    towerNames[id] = example.name;
    fusionFees[id] = example.cost;
});


// Returns the class name of the fusion result, or null if the two cannot fuse.

function findFusion(a, b) {

    var x = a.constructor.name;
    var y = b.constructor.name;

    for (var i = 0; i < fusionRecipes.length; i++) {

        var r = fusionRecipes[i];

        if ((r[0] === x && r[1] === y) || (r[0] === y && r[1] === x)) {
            return r[2];
        }
    }

    return null;
}


function canFuseWithAnything(plant) {

    var name = plant.constructor.name;

    return fusionRecipes.some(function(r) {
        return r[0] === name || r[1] === name;
    });
}


// Tooltip text of a plant: name, HP and what it can be fused with.

function plantTip(plant) {

    var name = plant.constructor.name;

    var tip = plant.name + " (HP " + plant.hp + ")";

    fusionRecipes.forEach(function(r) {

        var partner = null;

        if (r[0] === name) {
            partner = r[1];
        } else if (r[1] === name) {
            partner = r[0];
        }

        if (partner) {
            tip += "\nFuse with " + towerNames[partner] +
                   " = " + towerNames[r[2]] +
                   " (₿" + fusionFees[r[2]] + ")";
        }
    });

    return tip;
}


// =====================================
// ZOMBIE REGISTRY
// =====================================

// Add new zombie symbols here. In vs Computer mode the order matters:
// stage 1 uses only the first one, stage 2 the first two, and so on.

var zombieTypes = {
    Basic: BasicZombie,
    Fast: FastZombie,
    Tank: TankZombie,
    Angry: AngryZombie,
    Jumper: JumperZombie
};


var zombieInfo = Object.keys(zombieTypes).map(function(id) {

    var example = new zombieTypes[id]();

    return {
        id: id,
        name: example.name,
        emoji: example.emoji,
        cost: example.cost
    };
});


// =====================================
// GAME VARIABLES
// =====================================

var plants = [];
var zombies = [];
var friendlyZombies = [];

var startingBitcoin = 20;

var bitcoin = startingBitcoin;
var zombieBitcoin = startingBitcoin;
var score = 0;

// "computer" = vs Computer, "pvp" = you control both sides.

var mode = null;

var selectedPlants = [];
var selectedPlant = null;

var selectedZombies = [];
var selectedZombie = null;

// Fuse tool: when it is on, click one plant and then another to fuse them.

var fuseMode = false;
var fuseButton = null;
var fuseFirst = null;

var currentStage = 1;
var unlockedStage = loadUnlockedStage();

var gameLength = 150;
var timeLeft = gameLength;

// PvP zombie income: every 2 seconds the zombie side gets Bitcoin.
// The amount starts at 1 and goes up by 1 every 30 seconds.

var zombieIncomeEvery = 2;
var zombieIncomeGrowth = 30;

var counter = 0;
var game = false;
var paused = false;
var gameInterval = null;

// The board is 10 rows high. Plants can be placed in the top 5 rows,
// zombies start on the bottom row.

var boardRows = 10;
var boardCols = 5;
var plantRows = 5;

var board = document.getElementById("board");

var plantTrayItems = [];
var zombieTrayItems = [];


// =====================================
// DIFFICULTY (vs Computer)
// =====================================

// The longer a stage lasts, the more zombies come:
//  - the time between spawns shrinks to 40% of its starting value
//  - two big waves arrive at these points of the stage
//  - during the final part of the stage a swarm keeps coming
//  - the harder symbols of the stage only show up later on

var waveAt = [0.4, 0.65];
var swarmStart = 0.7;

var zombieQueue = 0;
var spawnCharge = 0;


// =====================================
// SMALL HELPERS
// =====================================

function setMessage(text) {
    document.getElementById("message").innerHTML = text;
}


function defaultMessage() {

    if (mode === "pvp") {
        return "Pick a plant or a symbol, then click a tile.";
    }

    return "Drag a plant onto the board.";
}


function escapeHtml(text) {

    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}


function stopGameLoop() {

    if (gameInterval !== null) {
        clearInterval(gameInterval);
        gameInterval = null;
    }
}


var screenIds = [
    "modeScreen",
    "stageScreen",
    "plantScreen",
    "symbolScreen",
    "gameScreen"
];


// Shows one screen and hides all the others (and the popup).

function showOnly(id) {

    screenIds.forEach(function(screenId) {
        document.getElementById(screenId).hidden = (screenId !== id);
    });

    document.getElementById("popup").hidden = true;
}


function plantAt(row, col) {

    return plants.find(function(p) {
        return p.row === row && p.col === col;
    });
}


function zombieIncomeAmount() {

    return 1 + Math.floor(counter / zombieIncomeGrowth);
}


// =====================================
// SAVED PROGRESS
// =====================================

function loadUnlockedStage() {

    try {

        var saved = Number(localStorage.getItem("unlockedStage"));

        if (saved >= 1 && saved <= 5) {
            return saved;
        }

    } catch (error) {
        // Storage is not available, start from stage 1.
    }

    return 1;
}


function saveUnlockedStage() {

    try {
        localStorage.setItem("unlockedStage", unlockedStage);
    } catch (error) {
        // Storage is not available, progress is just not saved.
    }
}


// =====================================
// MODE SELECTION
// =====================================

function showModes() {

    showOnly("modeScreen");
}


document.getElementById("computerModeButton").onclick = function() {

    mode = "computer";

    showStages();
};


document.getElementById("pvpModeButton").onclick = function() {

    mode = "pvp";

    currentStage = 1;
    selectedPlants = [];
    selectedZombies = [];

    showOnly("plantScreen");

    showPlantChoices();
};


// =====================================
// STAGE SELECTION
// =====================================

function showStages() {

    showOnly("stageScreen");

    var stageList = document.getElementById("stageList");

    stageList.innerHTML = "";

    for (let i = 1; i <= 5; i++) {

        let button = document.createElement("button");

        button.type = "button";

        if (i <= unlockedStage) {

            button.innerHTML = "Stage " + i;

            button.onclick = function() {
                chooseStage(i);
            };

        } else {

            button.innerHTML = "Stage " + i + " 🔒";
            button.disabled = true;

        }

        stageList.appendChild(button);
    }
}


function chooseStage(stage) {

    currentStage = stage;
    selectedPlants = [];

    showOnly("plantScreen");

    showPlantChoices();
}


document.getElementById("stageBackButton").onclick = showModes;


// =====================================
// PLANT SELECTION
// =====================================

function showPlantChoices() {

    var choices = document.getElementById("plantChoices");

    choices.innerHTML = "";

    for (var i = 0; i < plantInfo.length; i++) {

        let plant = plantInfo[i];

        let button = document.createElement("button");

        button.type = "button";
        button.className = "plant-card";

        button.innerHTML =
            plant.emoji + "<br>" +
            plant.name + "<br>" +
            "Cost: ₿" + plant.cost;

        if (selectedPlants.includes(plant.id)) {
            button.classList.add("selected");
        }

        button.onclick = function() {
            selectPlant(plant.id);
        };

        choices.appendChild(button);
    }

    document.getElementById("selectedCount").innerHTML =
        selectedPlants.length;

    // In PvP the next step is choosing the zombie symbols.

    document.getElementById("startButton").innerHTML =
        mode === "pvp" ? "Next" : "Start Match";

    document.getElementById("startButton").disabled =
        selectedPlants.length !== 4;
}


function selectPlant(id) {

    if (selectedPlants.includes(id)) {

        selectedPlants = selectedPlants.filter(function(plant) {
            return plant !== id;
        });

    } else {

        if (selectedPlants.length < 4) {
            selectedPlants.push(id);
        }

    }

    showPlantChoices();
}


document.getElementById("startButton").onclick = function() {

    if (selectedPlants.length !== 4) {
        return;
    }

    if (mode === "pvp") {

        showOnly("symbolScreen");

        showSymbolChoices();

    } else {

        startGame();
    }
};


document.getElementById("backButton").onclick = function() {

    if (mode === "pvp") {
        showModes();
    } else {
        showStages();
    }
};


// =====================================
// SYMBOL (ZOMBIE) SELECTION - PvP
// =====================================

function showSymbolChoices() {

    var choices = document.getElementById("symbolChoices");

    choices.innerHTML = "";

    for (var i = 0; i < zombieInfo.length; i++) {

        let zombie = zombieInfo[i];

        let button = document.createElement("button");

        button.type = "button";
        button.className = "plant-card";

        button.innerHTML =
            escapeHtml(zombie.emoji) + "<br>" +
            zombie.name + "<br>" +
            "Cost: ₿" + zombie.cost;

        if (selectedZombies.includes(zombie.id)) {
            button.classList.add("selected");
        }

        button.onclick = function() {
            selectSymbol(zombie.id);
        };

        choices.appendChild(button);
    }

    document.getElementById("selectedSymbolCount").innerHTML =
        selectedZombies.length;

    document.getElementById("symbolStartButton").disabled =
        selectedZombies.length !== 4;
}


function selectSymbol(id) {

    if (selectedZombies.includes(id)) {

        selectedZombies = selectedZombies.filter(function(zombie) {
            return zombie !== id;
        });

    } else {

        if (selectedZombies.length < 4) {
            selectedZombies.push(id);
        }

    }

    showSymbolChoices();
}


document.getElementById("symbolStartButton").onclick = startGame;


document.getElementById("symbolBackButton").onclick = function() {

    showOnly("plantScreen");

    showPlantChoices();
};


// =====================================
// START GAME
// =====================================

function startGame() {

    if (selectedPlants.length !== 4) {
        return;
    }

    if (mode === "pvp" && selectedZombies.length !== 4) {
        return;
    }

    // Make sure an old loop can never keep running.

    stopGameLoop();

    plants = [];
    zombies = [];
    friendlyZombies = [];

    bitcoin = startingBitcoin;
    zombieBitcoin = startingBitcoin;
    score = 0;
    timeLeft = gameLength;
    counter = 0;

    zombieQueue = 0;
    spawnCharge = 0;

    selectedPlant = null;
    selectedZombie = null;
    fuseMode = false;
    fuseFirst = null;

    paused = false;
    game = true;

    showOnly("gameScreen");

    document.getElementById("stageTitle").innerHTML =
        mode === "pvp" ? "PvP Match" : "Stage " + currentStage;

    document.getElementById("zombieMoneyLine").hidden = (mode !== "pvp");
    document.getElementById("zombieTray").hidden = (mode !== "pvp");

    document.getElementById("exitButton").innerHTML =
        mode === "pvp" ? "Back to Modes" : "Back to Stages";

    document.getElementById("pauseButton").innerHTML = "Pause";

    setMessage(defaultMessage());

    // Start with a fresh board.

    createBoardTiles();

    showPlantTray();
    showZombieTray();

    updateStats();
    showBoard();

    gameInterval = setInterval(gameLoop, 1000);
}


// =====================================
// PLANT TRAY AND DRAGGING
// =====================================

function showPlantTray() {

    var tray = document.getElementById("plantTray");

    tray.innerHTML = "";

    plantTrayItems = [];

    for (var i = 0; i < selectedPlants.length; i++) {

        let id = selectedPlants[i];

        let plantData = plantInfo.find(function(p) {
            return p.id === id;
        });

        if (!plantData) {
            continue;
        }

        let button = document.createElement("button");

        button.type = "button";

        button.innerHTML =
            plantData.emoji + "<br>₿" + plantData.cost;

        button.title = plantData.name;

        // Drag support.

        button.draggable = true;

        button.ondragstart = function(event) {

            selectedPlant = id;
            selectedZombie = null;
            fuseMode = false;
            fuseFirst = null;

            event.dataTransfer.setData("plant", id);

            refreshTrays();
        };

        // Click support for easier placement.

        button.onclick = function() {

            // Clicking the selected plant again deselects it.

            if (selectedPlant === id) {

                selectedPlant = null;
                setMessage(defaultMessage());

            } else {

                selectedPlant = id;
                selectedZombie = null;
                fuseMode = false;
                fuseFirst = null;

                setMessage(
                    "Selected " + plantData.name +
                    ". Click a tile to place it."
                );
            }

            refreshTrays();
            showBoard();
        };

        tray.appendChild(button);

        plantTrayItems.push({
            id: id,
            cost: plantData.cost,
            button: button
        });
    }

    // The fuse tool: select it, then click two plants to fuse them.

    fuseButton = document.createElement("button");

    fuseButton.type = "button";

    fuseButton.innerHTML = "🔗<br><small>Fuse</small>";

    fuseButton.title = "Fuse two plants into a new one (costs Bitcoin)";

    fuseButton.onclick = function() {

        if (fuseMode) {

            fuseMode = false;
            fuseFirst = null;
            setMessage(defaultMessage());

        } else {

            fuseMode = true;
            fuseFirst = null;
            selectedPlant = null;
            selectedZombie = null;

            setMessage(
                "Fuse: click a plant, then another one. Hover over a plant to see what it can fuse with."
            );
        }

        refreshTrays();
        showBoard();
    };

    tray.appendChild(fuseButton);

    refreshTrays();
}


// =====================================
// ZOMBIE TRAY (PvP)
// =====================================

function showZombieTray() {

    var tray = document.getElementById("zombieTray");

    tray.innerHTML = "";

    zombieTrayItems = [];

    if (mode !== "pvp") {
        return;
    }

    for (var i = 0; i < selectedZombies.length; i++) {

        let id = selectedZombies[i];

        let zombieData = zombieInfo.find(function(z) {
            return z.id === id;
        });

        if (!zombieData) {
            continue;
        }

        let button = document.createElement("button");

        button.type = "button";

        button.innerHTML =
            escapeHtml(zombieData.emoji) + "<br>₿" + zombieData.cost;

        button.title = zombieData.name;

        // Drag support.

        button.draggable = true;

        button.ondragstart = function(event) {

            selectedZombie = id;
            selectedPlant = null;
            fuseMode = false;
            fuseFirst = null;

            event.dataTransfer.setData("zombie", id);

            refreshTrays();
        };

        // Click support.

        button.onclick = function() {

            if (selectedZombie === id) {

                selectedZombie = null;
                setMessage(defaultMessage());

            } else {

                selectedZombie = id;
                selectedPlant = null;
                fuseMode = false;
                fuseFirst = null;

                setMessage(
                    "Selected " + zombieData.name +
                    ". Click a tile on the bottom row."
                );
            }

            refreshTrays();
            showBoard();
        };

        tray.appendChild(button);

        zombieTrayItems.push({
            id: id,
            cost: zombieData.cost,
            button: button
        });
    }

    refreshTrays();
}


// Updates the "selected" and "unaffordable" look of the tray buttons
// without rebuilding them (rebuilding would cancel a drag in progress).

function refreshTrays() {

    plantTrayItems.forEach(function(item) {

        item.button.classList.toggle("selected", selectedPlant === item.id);
        item.button.classList.toggle("unaffordable", bitcoin < item.cost);
    });

    zombieTrayItems.forEach(function(item) {

        item.button.classList.toggle("selected", selectedZombie === item.id);
        item.button.classList.toggle("unaffordable", zombieBitcoin < item.cost);
    });

    if (fuseButton) {
        fuseButton.classList.toggle("selected", fuseMode);
    }
}


// Escape clears the selection, P pauses.

document.addEventListener("keydown", function(event) {

    if (!game) {
        return;
    }

    if (event.key === "Escape" &&
        (selectedPlant || selectedZombie || fuseMode)) {

        selectedPlant = null;
        selectedZombie = null;
        fuseMode = false;
        fuseFirst = null;

        setMessage(defaultMessage());

        refreshTrays();
        showBoard();
    }

    if (event.key === "p" || event.key === "P") {
        togglePause();
    }
});


// =====================================
// PAUSE
// =====================================

function togglePause() {

    if (!game) {
        return;
    }

    paused = !paused;

    document.getElementById("pauseButton").innerHTML =
        paused ? "Resume" : "Pause";

    setMessage(paused ? "Paused." : defaultMessage());
}


document.getElementById("pauseButton").onclick = togglePause;


// =====================================
// PLANT PLACEMENT
// =====================================

function placePlant(row, col, id) {

    if (!game) {
        return;
    }

    if (paused) {
        setMessage("The game is paused.");
        return;
    }

    if (!id) {
        id = selectedPlant;
    }

    if (!id) {
        return;
    }

    // Only the top rows are for plants.

    if (row >= plantRows) {
        setMessage("Plants can only be placed in the top " + plantRows + " rows.");
        return;
    }

    // Check if tile is occupied.

    if (plantAt(row, col)) {
        setMessage("That tile is already taken.");
        return;
    }

    if (!Object.prototype.hasOwnProperty.call(plantTypes, id)) {
        return;
    }

    // Only plants chosen for this match can be placed.

    if (!selectedPlants.includes(id)) {
        return;
    }

    var PlantClass = plantTypes[id];

    var newPlant = new PlantClass();

    if (bitcoin < newPlant.cost) {
        setMessage("Not enough Bitcoin!");
        return;
    }

    bitcoin -= newPlant.cost;

    newPlant.row = row;
    newPlant.col = col;

    // Some plants (like THE Bomb) act straight away and do not stay.

    if (newPlant.onPlace()) {

        removeDeadZombies();

        setMessage(newPlant.name + " exploded!");

    } else {

        plants.push(newPlant);

        setMessage(newPlant.name + " placed!");

    }

    selectedPlant = null;

    updateStats();
    showBoard();
}


// =====================================
// PLANT FUSION
// =====================================

// Click one plant, then another. If they have a recipe, both are used up
// and the new tower appears on the tile of the second plant.

function fusePlants(row, col) {

    if (!game) {
        return;
    }

    if (paused) {
        setMessage("The game is paused.");
        return;
    }

    var plant = plantAt(row, col);

    if (!plant) {
        setMessage("Click a plant to fuse it.");
        return;
    }

    // The first plant may have been destroyed since it was picked.

    if (!plants.includes(fuseFirst)) {
        fuseFirst = null;
    }

    // First pick.

    if (!fuseFirst) {

        if (!canFuseWithAnything(plant)) {
            setMessage(plant.name + " cannot be fused with anything.");
            return;
        }

        fuseFirst = plant;

        setMessage(
            "Picked " + plant.name + ". Now click a plant to fuse it with."
        );

        showBoard();
        return;
    }

    // Clicking the same plant again cancels.

    if (fuseFirst === plant) {

        fuseFirst = null;

        setMessage("Fuse cancelled. Click a plant.");

        showBoard();
        return;
    }

    var first = fuseFirst;
    var resultId = findFusion(first, plant);

    if (!resultId) {
        setMessage(first.name + " and " + plant.name + " cannot be fused.");
        return;
    }

    var ResultClass = fusionTypes[resultId];

    var fused = new ResultClass();

    if (bitcoin < fused.cost) {
        setMessage("Not enough Bitcoin! Making " + fused.name +
                   " costs ₿" + fused.cost + ".");
        return;
    }

    bitcoin -= fused.cost;

    // Both plants are used up.

    plants = plants.filter(function(p) {
        return p !== first && p !== plant;
    });

    fused.row = row;
    fused.col = col;

    // The fusion tower stays on the board (a bomb explodes straight away).

    if (fused.onPlace()) {

        removeDeadZombies();

        setMessage(fused.name + " exploded!");

    } else {

        plants.push(fused);

        setMessage(first.name + " + " + plant.name +
                   " = " + fused.name + "!");
    }

    // The Fuse tool stays on so several fusions can be made in a row.

    fuseFirst = null;

    updateStats();
    showBoard();
}


// =====================================
// ZOMBIE PLACEMENT (PvP)
// =====================================

function placeZombie(row, col, id) {

    if (!game || mode !== "pvp") {
        return;
    }

    if (paused) {
        setMessage("The game is paused.");
        return;
    }

    if (!id) {
        id = selectedZombie;
    }

    if (!id) {
        return;
    }

    // Zombies can only start on the bottom row.

    if (row !== boardRows - 1) {
        setMessage("Zombies can only be placed on the bottom row.");
        return;
    }

    if (!Object.prototype.hasOwnProperty.call(zombieTypes, id)) {
        return;
    }

    // Only symbols chosen for this match can be placed.

    if (!selectedZombies.includes(id)) {
        return;
    }

    var taken = zombies.some(function(z) {
        return z.row === row && z.col === col;
    });

    if (taken) {
        setMessage("That tile is already taken.");
        return;
    }

    var ZombieClass = zombieTypes[id];

    var newZombie = new ZombieClass();

    if (zombieBitcoin < newZombie.cost) {
        setMessage("Not enough zombie Bitcoin!");
        return;
    }

    zombieBitcoin -= newZombie.cost;

    newZombie.row = row;
    newZombie.col = col;

    zombies.push(newZombie);

    setMessage(newZombie.name + " sent!");

    // The symbol stays selected so several can be sent in a row.

    updateStats();
    showBoard();
}


// =====================================
// SHOW BOARD
// =====================================

// The tiles are created once. After that only their
// contents are updated, so clicks and dragging keep working.

function createBoardTiles() {

    board.innerHTML = "";

    for (let i = 0; i < boardRows; i++) {

        for (let j = 0; j < boardCols; j++) {

            let tile = document.createElement("div");

            tile.className = "tile";

            tile.dataset.row = i;
            tile.dataset.col = j;

            // Dragging over a tile.

            tile.ondragover = function(event) {
                event.preventDefault();
            };

            // Dropping a plant or a zombie.

            tile.ondrop = function(event) {

                event.preventDefault();

                var row = Number(this.dataset.row);
                var col = Number(this.dataset.col);

                var plantId = event.dataTransfer.getData("plant");
                var zombieId = event.dataTransfer.getData("zombie");

                if (zombieId) {
                    placeZombie(row, col, zombieId);
                } else {
                    placePlant(row, col, plantId);
                }
            };

            // Clicking a tile.

            tile.onclick = function() {

                var row = Number(this.dataset.row);
                var col = Number(this.dataset.col);

                if (fuseMode) {
                    fusePlants(row, col);
                } else if (selectedZombie) {
                    placeZombie(row, col);
                } else {
                    placePlant(row, col);
                }
            };

            board.appendChild(tile);
        }
    }
}


function showBoard() {

    if (board.children.length !== boardRows * boardCols) {
        createBoardTiles();
    }

    // The plant picked first with the Fuse tool (if it is still alive).

    var first = plants.includes(fuseFirst) ? fuseFirst : null;

    for (var i = 0; i < boardRows; i++) {

        for (var j = 0; j < boardCols; j++) {

            var tile = board.children[i * boardCols + j];

            var plant = plantAt(i, j);

            var zombie = zombies.find(function(z) {
                return z.row === i && z.col === j;
            });

            var friendly = friendlyZombies.find(function(z) {
                return z.row === i && z.col === j;
            });

            var content = "";
            var tip = "";
            var hp = null;
            var side = "";
            var small = false;

            if (plant) {
                content = plant.emoji;
                tip = plantTip(plant);
                hp = plant.hp;
                side = "p";
            }

            if (zombie) {
                content = zombie.emoji;
                tip = zombie.name + " (HP " + zombie.hp + ")";
                hp = zombie.hp;
                side = "z";
                small = content.length >= 3;
            }

            if (friendly) {
                content = friendly.emoji;
                tip = friendly.name;
                hp = null;
                side = "";
                small = false;
            }

            if (tile.textContent !== content) {
                tile.textContent = content;
            }

            if (tile.title !== tip) {
                tile.title = tip;
            }

            // Three character symbols such as >:( need a smaller font.

            var fontSize = small ? "0.7em" : "";

            if (tile.style.fontSize !== fontSize) {
                tile.style.fontSize = fontSize;
            }

            // HP number in the corner.

            if (hp !== null) {
                tile.dataset.hp = Math.max(0, hp);
                tile.dataset.side = side;
            } else {
                delete tile.dataset.hp;
                delete tile.dataset.side;
            }

            // Highlight where the selected unit can go. With the Fuse tool
            // it shows the plants that can be fused.

            var canFuse = false;

            if (fuseMode && plant) {

                if (first) {
                    canFuse = plant !== first && findFusion(first, plant) !== null;
                } else {
                    canFuse = canFuseWithAnything(plant);
                }
            }

            var canPlace = game && (
                (selectedPlant && i < plantRows) ||
                (selectedZombie && i === boardRows - 1) ||
                canFuse
            );

            tile.classList.toggle("can-place", !!canPlace);

            // The plant picked first for a fusion.

            tile.classList.toggle("picked", !!(first && plant === first));
        }
    }
}


// =====================================
// CREATE ENEMY ZOMBIES (vs Computer)
// =====================================

// Picks which symbol comes next. Stage 1 only uses the first symbol,
// stage 2 the first two, and so on. Inside a stage the harder ones
// only show up as the stage goes on.

function pickZombieType() {

    var ids = Object.keys(zombieTypes);

    var allowed = ids.slice(0, Math.max(1, Math.min(currentStage, ids.length)));

    var progress = counter / gameLength;

    var unlocked = Math.min(
        allowed.length,
        1 + Math.floor(progress * allowed.length)
    );

    var pool = allowed.slice(0, unlocked);

    return pool[Math.floor(Math.random() * pool.length)];
}


// Returns true if a zombie was created.

function createZombie() {

    var spawnRow = boardRows - 1;

    // Only use columns where the spawn tile is free.

    var freeCols = [];

    for (var c = 0; c < boardCols; c++) {

        var taken = zombies.some(function(z) {
            return z.row === spawnRow && z.col === c;
        });

        if (!taken) {
            freeCols.push(c);
        }
    }

    if (freeCols.length === 0) {
        return false;
    }

    var col = freeCols[Math.floor(Math.random() * freeCols.length)];

    var newZombie = new zombieTypes[pickZombieType()]();

    newZombie.row = spawnRow;
    newZombie.col = col;

    zombies.push(newZombie);

    return true;
}


// How many zombies a big wave brings.

function waveSize() {

    return 2 + currentStage;
}


// Runs once per second in vs Computer mode (after the counter went up).

function updateZombieSpawning() {

    var progress = counter / gameLength;

    // Stage 1 starts at one zombie every 6 seconds, stage 5 every 2 seconds.
    // The gap shrinks to 40% of that by the end of the stage.

    var baseInterval = Math.max(2, 6 - (currentStage - 1));

    var interval = Math.max(1, baseInterval * (1 - 0.6 * progress));

    spawnCharge += 1 / interval;

    while (spawnCharge >= 1 - 1e-9) {
        spawnCharge -= 1;
        zombieQueue++;
    }

    // Big waves.

    waveAt.forEach(function(fraction) {

        if (counter === Math.round(fraction * gameLength)) {

            zombieQueue += waveSize();

            setMessage("A wave of zombies is coming!");
        }
    });

    // Final swarm: extra zombies every 2 seconds until the end.

    if (counter === Math.round(swarmStart * gameLength)) {
        setMessage("The final swarm is coming!");
    }

    if (progress >= swarmStart && counter % 2 === 0) {
        zombieQueue += 1 + Math.floor(currentStage / 2);
    }

    zombieQueue = Math.min(zombieQueue, 60);

    // Zombies enter as soon as there is room on the bottom row.

    while (zombieQueue > 0 && createZombie()) {
        zombieQueue--;
    }
}


// =====================================
// CREATE FRIENDLY ZOMBIES (BONES)
// =====================================

function createFriendlyZombie(plant) {

    var newZombie = new Bone();

    newZombie.row = plant.row;
    newZombie.col = plant.col;

    friendlyZombies.push(newZombie);
}


// =====================================
// MOVE ENEMY ZOMBIES UPWARDS
// =====================================

// A jumper skips over the first plant it meets (if the tile behind it is free).

function tryJump(zombie, targetRow) {

    var landingRow = targetRow - 1;

    if (landingRow < 0) {
        return false;
    }

    if (plantAt(landingRow, zombie.col)) {
        return false;
    }

    zombie.row = landingRow;
    zombie.jumped = true;

    return true;
}


function moveZombies() {

    for (var i = zombies.length - 1; i >= 0; i--) {

        var zombie = zombies[i];

        zombie.moveTimer++;

        if (zombie.moveTimer < zombie.speed) {
            continue;
        }

        zombie.moveTimer = 0;

        var targetRow = zombie.row - 1;

        var plant = plantAt(targetRow, zombie.col);

        if (plant) {

            if (zombie.canJump && !zombie.jumped && tryJump(zombie, targetRow)) {

                // The zombie jumped over the plant.

            } else if (plant.triggeredBy(zombie)) {

                // The plant used itself up (for example a mine).

                plants = plants.filter(function(p) {
                    return p !== plant;
                });

                continue;

            } else {

                // Other plants take damage.

                plant.hitBy(zombie);

                if (plant.hp <= 0) {

                    plants = plants.filter(function(p) {
                        return p !== plant;
                    });

                }
            }

        } else {

            zombie.row = targetRow;

        }

        // Reaching the top means game over.

        if (zombie.row <= 0) {
            endGame(false);
            return;
        }

    }

    removeDeadZombies();
}


// =====================================
// MOVE FRIENDLY ZOMBIES (BONES) DOWNWARDS
// =====================================

function moveFriendlyZombies() {

    for (var i = friendlyZombies.length - 1; i >= 0; i--) {

        var friendly = friendlyZombies[i];

        friendly.moveTimer++;

        if (friendly.moveTimer < friendly.speed) {
            continue;
        }

        friendly.moveTimer = 0;

        var targetRow = friendly.row + 1;

        // Look for the closest enemy in the same column.

        var enemy = null;

        for (var j = 0; j < zombies.length; j++) {

            var z = zombies[j];

            if (z.col === friendly.col &&
                z.row >= friendly.row &&
                (enemy === null || z.row < enemy.row)) {

                enemy = z;
            }
        }

        if (enemy) {

            enemy.hp -= 2;

            friendlyZombies.splice(i, 1);

            continue;
        }

        friendly.row = targetRow;

        // Remove friendly zombie at the bottom.

        if (friendly.row >= boardRows) {
            friendlyZombies.splice(i, 1);
        }

    }

    removeDeadZombies();
}


// =====================================
// PLANT ABILITIES
// =====================================

// Each plant knows what it does in its own update() method.

function usePlantAbilities() {

    for (var i = plants.length - 1; i >= 0; i--) {
        plants[i].update();
    }

    removeDeadZombies();
}


// =====================================
// FIND A ZOMBIE IN A PLANT'S COLUMN
// =====================================

function findTarget(plant) {

    var targets = zombies.filter(function(zombie) {

        return zombie.col === plant.col &&
               zombie.row > plant.row;

    });

    if (targets.length === 0) {
        return null;
    }

    targets.sort(function(a, b) {
        return a.row - b.row;
    });

    return targets[0];
}


// =====================================
// REMOVE DEAD ZOMBIES
// =====================================

function removeDeadZombies() {

    for (var i = zombies.length - 1; i >= 0; i--) {

        if (zombies[i].hp <= 0) {

            zombies.splice(i, 1);

            score++;
        }

    }

    updateStats();
}


// =====================================
// GAME LOOP
// =====================================

function gameLoop() {

    if (!game || paused) {
        return;
    }

    counter++;

    timeLeft--;

    if (mode === "computer") {

        // Spawn enemy zombies. The longer the stage, the more there are.

        updateZombieSpawning();
    }

    if (mode === "pvp" && counter % zombieIncomeEvery === 0) {

        // Passive income for the zombie side. It grows the longer the game goes.

        zombieBitcoin += zombieIncomeAmount();
    }

    // Plants use their abilities.

    usePlantAbilities();

    // Friendly zombies attack.

    moveFriendlyZombies();

    // Enemy zombies move upwards.

    if (counter % 2 === 0) {
        moveZombies();
    }

    showBoard();
    updateStats();

    // Time is over.

    if (timeLeft <= 0 && game) {
        endGame(true);
    }

}


// =====================================
// UPDATE STATS
// =====================================

function updateStats() {

    document.getElementById("bitcoin").innerHTML = bitcoin;

    document.getElementById("score").innerHTML = score;

    document.getElementById("timer").innerHTML = Math.max(0, timeLeft);

    if (mode === "pvp") {

        document.getElementById("zombieMoneyLine").innerHTML =
            "Zombie Bitcoin: ₿" + zombieBitcoin +
            " (+₿" + zombieIncomeAmount() +
            " every " + zombieIncomeEvery + "s)";
    }

    refreshTrays();
}


// =====================================
// WIN / LOSE POPUP
// =====================================

function endGame(won) {

    if (!game) {
        return;
    }

    game = false;
    paused = false;

    stopGameLoop();

    selectedPlant = null;
    selectedZombie = null;
    fuseMode = false;
    fuseFirst = null;

    var popup = document.getElementById("popup");

    if (mode === "pvp") {

        if (won) {

            document.getElementById("popupTitle").innerHTML =
                "Plants Win! 🎉";

            document.getElementById("popupMessage").innerHTML =
                "The plants survived " + gameLength + " seconds!<br>" +
                "Zombies defeated: " + score;

        } else {

            document.getElementById("popupTitle").innerHTML =
                "Zombies Win! ☠️";

            document.getElementById("popupMessage").innerHTML =
                "A zombie reached the plants!<br>" +
                "Zombies defeated: " + score;

        }

    } else if (won) {

        document.getElementById("popupTitle").innerHTML =
            "You Won! 🎉";

        document.getElementById("popupMessage").innerHTML =
            "You survived the " + gameLength + " seconds!<br>" +
            "Final score: " + score;

        // Unlock the next stage.

        if (currentStage === unlockedStage && unlockedStage < 5) {
            unlockedStage++;
            saveUnlockedStage();
        }

    } else {

        document.getElementById("popupTitle").innerHTML =
            "Game Over! ☠️";

        document.getElementById("popupMessage").innerHTML =
            "A zombie reached your plants!<br>" +
            "Final score: " + score;

    }

    popup.hidden = false;
}


// =====================================
// NAVIGATION
// =====================================

function leaveMatch() {

    game = false;
    paused = false;

    stopGameLoop();

    selectedPlant = null;
    selectedZombie = null;
    fuseMode = false;
    fuseFirst = null;

    if (mode === "pvp") {
        showModes();
    } else {
        showStages();
    }
}


document.getElementById("exitButton").onclick = leaveMatch;

document.getElementById("popupButton").onclick = leaveMatch;


// =====================================
// START
// =====================================

showModes();
