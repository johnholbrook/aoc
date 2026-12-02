const utils = require("../utils.js");
let input = utils.read_file("day1.in").split('\n')

let sum = 50;
let part1 = utils.sum_list(input.map(l => {
    let [dir, dist] = [l[0], Number(l.substring(1))];
    if (dir == "L") sum -= dist;
    else sum += dist;
    return ((sum%100) == 0);
}));
console.log("Part 1:", part1)

let sum2 = 50;
let part2 = utils.sum_list(input.map(l => {
    let [dir, dist] = [l[0], Number(l.substring(1))];
    let old = Math.floor(sum2/100)
    if (dir == "L") sum2 -= dist;
    else sum2 += dist;
    let change = Math.abs(old - Math.floor(sum2/100))
    if (sum2%100 == -0) change += 1;
    console.log(old, dir, dist, sum2, change);
    return change
}));
console.log("Part 2:", part2);