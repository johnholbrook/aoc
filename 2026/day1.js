const utils = require("../utils.js");
let input = utils.read_file("day1.in").split('\n');

// count how many times each number appears
let counts = new Map();
input.forEach(v => {
    if (counts.has(v)) counts.set(v, counts.get(v)+1);
    else counts.set(v, 1)
});

let part1 =  Array.from(counts)
            .sort((a,b) => b[1] - a[1]) // sort by frequency
            .slice(0,3) // get the top 3
            .reduce((t, v) => t * Number(v[0]), 1); // compute product
console.log(`Part 1: ${part1}`);

// same as part 1 but reverse the sort order
let part2 =  Array.from(counts)
            .sort((a,b) => a[1] - b[1])
            .slice(0,3)
            .reduce((t, v) => t * Number(v[0]), 1);
console.log(`Part 2: ${part2}`);