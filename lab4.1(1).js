function sum(...args) {
    let res = 0;
    for (let i = 0; i < args.length; i++) {
        res += args[i];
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