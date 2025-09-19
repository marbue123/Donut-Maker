let donutCount = 0;
let numAutoClickers = 0;
let autoClickerCost = 100


function addDonuts(amount) {
    donutCount += amount;
}

function getDonuts() {
    return donutCount;
}

function getNumAutoClickers() {
    return numAutoClickers;
}


function addAutoClicker(amount) {
    numAutoClickers += 1;
} 

function buyAutoClicker() {
    if (donutCount >= autoClickerCost) {
        donutCount -= autoClickerCost;

        addAutoClicker(1);

        return true;
    } else {
        return false;
    }
}

function reset() {
    donutCount = 0;
    numAutoClickers = 0;
}


function affordAutoClicker() {
    if (donutCount >= autoClickerCost) {
        return true;
    } else {
        return false;
    }
}


function autoAddDonuts() {
    if (numAutoClickers > 0) {
        addDonuts(numAutoClickers);
    }
}






function gameData() {
    return {
        numAutoClickers: numAutoClickers,
        donutCount: donutCount,
        affordAutoClicker: affordAutoClicker()
        
    }
}


