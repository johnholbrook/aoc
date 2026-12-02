const utils = require("../utils.js");
let input = utils.read_file("day2.in").split("");

function program_length(program){
    const distances = {
        r: {r: 6, o: 1, y: 2, g: 3, b: 4, v: 5},
        o: {o: 6, y: 1, g: 2, b: 3, v: 4, r: 5},
        y: {y: 6, g: 1, b: 2, v: 3, r: 4, o: 5},
        g: {g: 6, b: 1, v: 2, r: 3, o: 4, y: 5},
        b: {b: 6, v: 1, r: 2, o: 3, y: 4, g: 5},
        v: {v: 6, r: 1, o: 2, y: 3, g: 4, b: 5}
    };

    let curr = "r";
    let result = 0;
    program.forEach(inst => {
        result += distances[curr][inst];
        curr = inst;
    });
    return result;
}

console.log(`Part 1: ${program_length(input)}`);

const order = ['r', 'v', 'b', 'g', 'y', 'o'];
let rearranged = input.sort((a,b) => order.indexOf(a) - order.indexOf(b));
console.log(`Part 2: ${program_length(rearranged)}`);