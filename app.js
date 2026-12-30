import {slots, abc, sum} from './slot.js'


console.log(abc)
console.log(slots)
console.log(sum(3,4))

const clinic = "dr ahmed";
const freeslot = 3;

// console.log(`
//     The dr name is 
//     ${clinic} 
//     slots are ${freeslot}
//     ` )


function printTime(x, y) {
    return x, y
}

const printMonth = function (x, y) {
    return x + y
}
// console.log(printMonth(1, 4))
const printDay = (x, y) => x + y


const car = {
    name: "BYD",
    color: "Black",
    model: 2011,
    printcardocument:"hello",
}
//normal object print
// car.name
// car.model
// car.color

//Destructure
const { name, color, model, printcardocument:document } = car
console.log(name, color, model,document)

const printcar = ({ name, color, model }) => `${name} , ${color}, ${model}`

console.log(printcar(car))


const slot = {
    mon: true,
    true: false,
}

const booked = {
    ...slot,
    booked: true,
}

booked.mon = false;

console.log(slot.mon);