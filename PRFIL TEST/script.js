// =====================================
// PLANT CLASSES
// =====================================

// Main class for all plants.

class Plant {
    constructor(name, emoji, hp, cost) {
        this.name = name;
        this.emoji = emoji;
        this.hp = hp;
        this.cost = cost;
        this.row = 0;
        this.col = 0;
        this.cooldown = 0;
    }
}


// Peashooter

class Peashooter extends Plant {
    constructor() {
        super("Peashooter", "🙂", 10, 5);
        this.damage = 1;
    }
}


// Potato Mine

class PotatoMine extends Plant {
    constructor() {
        super("Potato Mine", "🥔", 5, 4);
        this.armed = false;
        this.timer = 3;
    }
}


// Wall-nut

class WallNut extends Plant {
    constructor() {
        super("Wall-nut", "🥜", 30, 3);
    }
}


// Sunflower

class Sunflower extends Plant {
    constructor() {
        super("Sunflower", "🌻", 10, 5);
        this.incomeTimer = 0;
    }
}


// Cherry Bomb

class CherryBomb extends Plant {
    constructor() {
        super("Cherry Bomb", "🍒", 1, 8);
        this.damage = 5;
    }
}


// Chomper

class Chomper extends Plant {
    constructor() {
        super("Chomper", "🌷", 15, 7);
    }
}


// Cabbage Plant

class CabbagePlant extends Plant {
    constructor() {
        super("Cabbage Plant", "🥬", 12, 6);
        this.damage = 2;
    }
}


// Garlic

class Garlic extends Plant {
    constructor() {
        super("Garlic", "🧄", 25, 4);
    }
}


// Necromancer

class Necromancer extends Plant {
    constructor() {
        super("Necromancer", "🧙", 15, 10);
        this.spawnTimer = 0;
    }
}


// =====================================
// ZOMBIE CLASSES
// =====================================

// Main class for zombies.

class Zombie {
    constructor(name, emoji, hp, speed) {
        this.name = name;
        this.emoji = emoji;
        this.hp = hp;
        this.speed = speed;
        this.moveTimer = 0;
        this.row = 6;
        this.col = 0;
    }
}


// Normal enemy zombie.

class BasicZombie extends Zombie {
    constructor() {
        super("Basic Zombie", "☠️", 3, 2);
    }
}


// Friendly zombies created by Necromancers.

class FriendlyZombie extends Zombie {
    constructor() {
        super("Friendly Zombie", "💀", 2, 1);
    }
}


// =====================================
// PLANT REGISTRY
// =====================================

// Add new plant classes here.
// Name, emoji and cost are read from the classes above,
// so a new plant only needs to be added in one place.

var plantTypes = {
    peashooter: Peashooter,
    potatoMine: PotatoMine,
    wallNut: WallNut,
    sunflower: Sunflower,
    cherryBomb: CherryBomb,
    chomper: Chomper,
    cabbagePlant: CabbagePlant,
    garlic: Garlic,
    necromancer: Necromancer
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
// GAME VARIABLES
// =====================================

var plants = [];
var zombies = [];
var friendlyZombies = [];

var bitcoin = 20;
var score = 0;

var selectedPlants = [];
var selectedPlant = null;

var currentStage = 1;
var unlockedStage = loadUnlockedStage();

var timeLeft = 150;

var counter = 0;
var game = false;
var gameInterval = null;

var boardRows = 7;
var boardCols = 5;

var board = document.getElementById("board");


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
// STAGE SELECTION
// =====================================

function showStages() {

    document.getElementById("stageScreen").hidden = false;
    document.getElementById("plantScreen").hidden = true;
    document.getElementById("gameScreen").hidden = true;
    document.getElementById("popup").hidden = true;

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

    document.getElementById("stageScreen").hidden = true;
    document.getElementById("plantScreen").hidden = false;

    showPlantChoices();
}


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


// =====================================
// START GAME
// =====================================

document.getElementById("startButton").onclick = startGame;


function startGame() {

    if (selectedPlants.length !== 4) {
        return;
    }

    plants = [];
    zombies = [];
    friendlyZombies = [];

    bitcoin = 20;
    score = 0;
    timeLeft = 150;
    counter = 0;

    selectedPlant = null;
    game = true;

    document.getElementById("stageScreen").hidden = true;
    document.getElementById("plantScreen").hidden = true;
    document.getElementById("gameScreen").hidden = false;

    document.getElementById("stageTitle").innerHTML =
        "Stage " + currentStage;

    document.getElementById("message").innerHTML =
        "Drag a plant onto the board.";

    updateStats();
    showPlantTray();
    showBoard();

    if (gameInterval !== null) {
        clearInterval(gameInterval);
    }

    gameInterval = setInterval(gameLoop, 1000);
}


// =====================================
// PLANT TRAY AND DRAGGING
// =====================================

function showPlantTray() {

    var tray = document.getElementById("plantTray");

    tray.innerHTML = "";

    for (var i = 0; i < selectedPlants.length; i++) {

        let id = selectedPlants[i];

        let plantData = plantInfo.find(function(p) {
            return p.id === id;
        });

        let button = document.createElement("button");

        button.type = "button";

        button.innerHTML =
            plantData.emoji + "<br>₿" + plantData.cost;

        button.title = plantData.name;

        // Drag support.

        button.draggable = true;

        button.ondragstart = function(event) {
            selectedPlant = id;
            event.dataTransfer.setData("plant", id);
        };

        // Click support for easier placement.

        button.onclick = function() {

            selectedPlant = id;

            document.getElementById("message").innerHTML =
                "Selected " + plantData.name +
                ". Click a tile to place it.";

            showPlantTray();
        };

        if (selectedPlant === id) {
            button.classList.add("selected");
        }

        tray.appendChild(button);
    }
}


// =====================================
// PLANT PLACEMENT
// =====================================

function placePlant(row, col, id) {

    if (!game) {
        return;
    }

    if (!id) {
        id = selectedPlant;
    }

    if (!id) {
        return;
    }

    // Only the top 3 rows are for plants.

    if (row > 2) {
        document.getElementById("message").innerHTML =
            "Plants can only be placed in the top 3 rows.";
        return;
    }

    // Check if tile is occupied.

    var exists = plants.some(function(plant) {
        return plant.row === row && plant.col === col;
    });

    if (exists) {
        document.getElementById("message").innerHTML =
            "That tile is already taken.";
        return;
    }

    var PlantClass = plantTypes[id];

    if (!PlantClass) {
        return;
    }

    var newPlant = new PlantClass();

    if (bitcoin < newPlant.cost) {

        document.getElementById("message").innerHTML =
            "Not enough Bitcoin!";

        return;
    }

    bitcoin -= newPlant.cost;

    newPlant.row = row;
    newPlant.col = col;

    // Cherry Bomb explodes immediately.
    // It reaches 2 rows up and down and 1 column left and right.

    if (newPlant instanceof CherryBomb) {

        for (var i = zombies.length - 1; i >= 0; i--) {

            var zombie = zombies[i];

            if (Math.abs(zombie.row - row) <= 2 &&
                Math.abs(zombie.col - col) <= 1) {

                zombie.hp -= newPlant.damage;
            }
        }

        removeDeadZombies();

        document.getElementById("message").innerHTML =
            "Cherry Bomb exploded!";

    } else {

        plants.push(newPlant);

        document.getElementById("message").innerHTML =
            newPlant.name + " placed!";

    }

    selectedPlant = null;

    updateStats();
    showPlantTray();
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

            // Dropping a plant.

            tile.ondrop = function(event) {

                event.preventDefault();

                var row = Number(this.dataset.row);
                var col = Number(this.dataset.col);

                var id = event.dataTransfer.getData("plant");

                placePlant(row, col, id);
            };

            // Clicking a tile.

            tile.onclick = function() {

                var row = Number(this.dataset.row);
                var col = Number(this.dataset.col);

                placePlant(row, col);
            };

            board.appendChild(tile);
        }
    }
}


function showBoard() {

    if (board.children.length !== boardRows * boardCols) {
        createBoardTiles();
    }

    for (var i = 0; i < boardRows; i++) {

        for (var j = 0; j < boardCols; j++) {

            var tile = board.children[i * boardCols + j];

            var plant = plants.find(function(p) {
                return p.row === i && p.col === j;
            });

            var zombie = zombies.find(function(z) {
                return z.row === i && z.col === j;
            });

            var friendly = friendlyZombies.find(function(z) {
                return z.row === i && z.col === j;
            });

            var content = "";

            if (plant) {
                content = plant.emoji;
            }

            if (zombie) {
                content = zombie.emoji;
            }

            if (friendly) {
                content = friendly.emoji;
            }

            if (tile.textContent !== content) {
                tile.textContent = content;
            }
        }
    }
}


// =====================================
// CREATE ENEMY ZOMBIES
// =====================================

function createZombie() {

    // Only use columns where the spawn tile is free.

    var freeCols = [];

    for (var c = 0; c < boardCols; c++) {

        var taken = zombies.some(function(z) {
            return z.row === 6 && z.col === c;
        });

        if (!taken) {
            freeCols.push(c);
        }
    }

    if (freeCols.length === 0) {
        return;
    }

    var col = freeCols[Math.floor(Math.random() * freeCols.length)];

    var newZombie = new BasicZombie();

    newZombie.row = 6;
    newZombie.col = col;

    zombies.push(newZombie);
}


// =====================================
// CREATE FRIENDLY ZOMBIES
// =====================================

function createFriendlyZombie(plant) {

    var newZombie = new FriendlyZombie();

    newZombie.row = plant.row;
    newZombie.col = plant.col;

    friendlyZombies.push(newZombie);
}


// =====================================
// MOVE ENEMY ZOMBIES UPWARDS
// =====================================

function moveZombies() {

    for (var i = zombies.length - 1; i >= 0; i--) {

        var zombie = zombies[i];

        zombie.moveTimer++;

        if (zombie.moveTimer < zombie.speed) {
            continue;
        }

        zombie.moveTimer = 0;

        var targetRow = zombie.row - 1;

        var plant = plants.find(function(p) {
            return p.row === targetRow &&
                   p.col === zombie.col;
        });

        if (plant) {

            // Potato Mine.

            if (plant instanceof PotatoMine && plant.armed) {

                zombie.hp = 0;

                plants = plants.filter(function(p) {
                    return p !== plant;
                });

                continue;
            }

            // Other plants take damage.

            plant.hp--;

            // Garlic redirects the zombie.

            if (plant instanceof Garlic) {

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

            if (plant.hp <= 0) {

                plants = plants.filter(function(p) {
                    return p !== plant;
                });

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
// MOVE FRIENDLY ZOMBIES DOWNWARDS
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

        if (friendly.row >= 7) {
            friendlyZombies.splice(i, 1);
        }

    }

    removeDeadZombies();
}


// =====================================
// PLANT ABILITIES
// =====================================

function usePlantAbilities() {

    for (var i = plants.length - 1; i >= 0; i--) {

        var plant = plants[i];

        // SUNFLOWER

        if (plant instanceof Sunflower) {

            plant.incomeTimer++;

            if (plant.incomeTimer >= 7) {

                bitcoin += 5;

                plant.incomeTimer = 0;

                updateStats();
            }
        }


        // POTATO MINE

        if (plant instanceof PotatoMine) {

            if (!plant.armed) {

                plant.timer--;

                if (plant.timer <= 0) {
                    plant.armed = true;
                }

            }
        }


        // PEASHOOTER

        if (plant instanceof Peashooter) {

            plant.cooldown++;

            if (plant.cooldown >= 1) {

                let target = findTarget(plant);

                if (target) {
                    target.hp -= plant.damage;
                }

                plant.cooldown = 0;
            }
        }


        // CABBAGE PLANT

        if (plant instanceof CabbagePlant) {

            plant.cooldown++;

            if (plant.cooldown >= 2) {

                let target = findTarget(plant);

                if (target) {
                    target.hp -= plant.damage;
                }

                plant.cooldown = 0;
            }
        }


        // CHOMPER

        if (plant instanceof Chomper) {

            plant.cooldown++;

            if (plant.cooldown >= 5) {

                let target = findTarget(plant);

                if (target) {

                    target.hp = 0;

                    plant.cooldown = 0;
                }
            }
        }


        // NECROMANCER

        if (plant instanceof Necromancer) {

            plant.spawnTimer++;

            if (plant.spawnTimer >= 8) {

                createFriendlyZombie(plant);

                plant.spawnTimer = 0;
            }
        }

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

    if (!game) {
        return;
    }

    counter++;

    timeLeft--;

    // Spawn enemy zombies.
    // Stage 1 spawns every 6 seconds, stage 5 every 2 seconds.

    var spawnInterval = Math.max(2, 6 - (currentStage - 1));

    if (counter % spawnInterval === 0) {
        createZombie();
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

    document.getElementById("timer").innerHTML = timeLeft;
}


// =====================================
// WIN / LOSE POPUP
// =====================================

function endGame(won) {

    if (!game) {
        return;
    }

    game = false;

    clearInterval(gameInterval);
    gameInterval = null;

    var popup = document.getElementById("popup");

    if (won) {

        document.getElementById("popupTitle").innerHTML =
            "You Won! 🎉";

        document.getElementById("popupMessage").innerHTML =
            "You survived the 150 seconds!<br>" +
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

document.getElementById("backButton").onclick = showStages;

document.getElementById("exitButton").onclick = function() {

    game = false;

    clearInterval(gameInterval);
    gameInterval = null;

    showStages();
};


document.getElementById("popupButton").onclick = function() {

    showStages();
};


// =====================================
// START
// =====================================

showStages();
