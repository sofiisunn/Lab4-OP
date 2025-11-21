function sum(...args) {
    let res = 0;
    let i = 0;
    while (i < args.length) {
        res += args[i];
        i++;
    };
    return res;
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