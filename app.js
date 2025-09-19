document.addEventListener('DOMContentLoaded', function() {
    const counter = document.querySelector('.counter');
    const makeDonutButton = document.querySelector('.make-donut');
    const autoClickerButton = document.querySelector('.auto-clicker');
    const autoClickerCounter = document.querySelector('.auto-counter');
    const resetButton = document.querySelector('.reset');

    counter.textContent = getDonuts();

    let autoClickerTime = setInterval(function() {
        const numAutoClickers = getNumAutoClickers();

        if (numAutoClickers > 0) {
            addDonuts(numAutoClickers);
            counter.textContent = getDonuts();
             autoClickerCounter.textContent = getNumAutoClickers();
        }
    }, 1000);


    resetButton.addEventListener('click', function() {
        reset();
        counter.textContent = getDonuts();
        autoClickerCounter.textContent = getNumAutoClickers();
    })

    makeDonutButton.addEventListener('click', function() {
        addDonuts(1);
        counter.textContent = getDonuts();



    });

    autoClickerButton.addEventListener('click', function() {
        result = buyAutoClicker();

        if (result == true) {
             counter.textContent = getDonuts();
             autoClickerCounter.textContent = getNumAutoClickers();
    
        } 
    });


});