function sum(...args) {
    const total = args.reduce(function(acc, val) {
    return acc + val;
  }, 
  0); 
    return total;
};

const a = sum(1, 2, 3);
console.log(a);
const b = sum(0);
console.log(b);
const c = sum();
console.log(c);
const d = sum(1, -1, 1);
console.log(d);
const e = sum(10, -1, -1, -1);
console.log(e);