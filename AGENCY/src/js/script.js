
const custoRateShow = document.querySelector('#custoRateShow');
const custoRate = document.querySelector('#custoRate')

let counter = 0

const uiCounterStop = () => {
    if (counter <= 100) {
        stop()
        console.log(counter);
    } else {
        clearInterval(stop)
    }
    console.log(counter);
}

let stop = setInterval(() => {

    
}, 20)
console.log(counter);

