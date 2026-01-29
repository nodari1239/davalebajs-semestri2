let arr = ["John", "Smith"]
let [firstName, surname] = arr;
console.log(firstName);
console.log(surname);
let [firstNamee, surnamee] = "John Smith".split(' ');
console.log(firstNamee);
console.log(surnamee);
let [firstNamea, , title] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log( title );
let [a, b, c] = "abc";
let [one, two, three] = new Set([1, 2, 3]);
let user = {};
[user.name, user.surname] = "John Smith".split(' ');
console.log(user.name);
console.log(user.surname);
let usera = {
    name: "John",
    age: 30
};
for (let [key, value] of Object.entries(usera)) {
    console.log(`${key}:${value}`);
}
let usere = new Map();
usere.set("name", "John");
usere.set("age", "30");
for (let [key, value] of usere) {
console.log(`${key}:${value}`);
}
let guest = "Jane";
let admin = "Pete";
[guest, admin] = [admin, guest];
console.log(`${guest} ${admin}`);
let [name1, name2] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log(name1);
console.log(name2);
let [name11, name21, ...titles] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
let [firstNameq, surnameq] = [];
console.log(firstNameq);
console.log(surnameq);
let options = {
    title: "Menu",
    width: 100,
    height: 200
};
let {titlea, width, height} = options;
console.log(titlea);
console.log(width);
console.log(height);
let optionsq = {
    title: "Menu",
    width: 100,
    height: 200
};
let {width: w, height: h, titleaw} = optionsq;
console.log(titleaw);
console.log(w);
console.log(h);
let optionsqq = {
    titleaa: "Menu"
};
let {widtha = 100, heighta = 200, titleaa} = optionsqq;
console.log(title);
console.log(width);
console.log(height);
let optionsaa = {
    size: {
        width: 100,
        height: 200
    },
    items: ["Cake", "Donut"],
    extra: true
};
let {
    size: {
        widthaa,
        heightaa
    },
    items: [item1, item2],
    titleawa = "Menu"
} = optionsaa;
console.log(titleawa);
console.log(widthaa);
console.log(heightaa);
console.log(item1);
console.log(item2);
function sum(a, b) {
    return a + b;
}
console.log( sum(1, 2, 3, 4, 5) );
function sumAll(...args) {
    let sum = 0;
    for (let arg of args) sum += arg;
    return sum;
}
console.log( sumAll(1) );
console.log( sumAll(1, 2) );
console.log( sumAll(1, 2, 3) );
function showName(firstName, lastName, ...titles) {
console.log( firstName + ' ' + lastName );
console.log( titles[0] );
console.log( titles[1] );
console.log( titles.length ); // 2
}
showName("Julius", "Caesar", "Consul", "Imperator");
let arra = [1, 2, 3];
let arrCopy = [...arra];
console.log(JSON.stringify(arra) === JSON.stringify(arrCopy));
console.log(arra === arrCopy);
arra.push(4);
console.log(arra);
console.log(arrCopy);
let obj = { a: 1, b: 2, c: 3 };
let objCopy = { ...obj };
console.log(JSON.stringify(obj) === JSON.stringify(objCopy));

console.log(obj === objCopy);
obj.d = 4;
console.log(JSON.stringify(obj));
console.log(JSON.stringify(objCopy));
var message = "Hi";
console.log(message);
if (true) {
    var test = true;
}
console.log(test);
if (true) {
    let test = true;
}
console.log(test);
for (var i = 0; i < 10; i++) {
    var onea = 1;
    // ...
}
console.log(i);
console.log(onea);
function sayHi() {
    if (true) {
        var phrase = "Hello";
    }
    console.log(phrase);
}
var useraaa = "Pete";
var useraaa = "John";
console.log(useraaa);
(function() {
    console.log("Parentheses around the function");
})();
(function() {
    console.log("Parentheses around the whole thing");
}());
!function() {
    console.log("Bitwise NOT operator starts the expression");
}();
+function() {
    console.log("Unary plus starts the expression");
}();
{
    let message = "Hello";
    console.log(message);
}
console.log(message);
function sum(x, y, z) {
    return x + y + z;
}
const numbers = [1, 2, 3];
console.log(sum(...numbers));
console.log(sum.apply(null, numbers));
const array = [1, 2, 3];
const objaaa = { ...array };
const objqwq = { ...true, ..."test", ...10 };
function myFunction(x, y, z) {}
const args = [0, 1, 2];
myFunction.apply(null, args);
const dateFields = [1970, 0, 1];
const d = new Date(...dateFields);
let arr1 = [0, 1, 2];
const arr2 = [3, 4, 5];
arr1 = [...arr1, ...arr2];
const arr1qw = [0, 1, 2];
const arr2qw = [3, 4, 5];
Array.prototype.unshift.apply(arr1qw, arr2qw);
console.log(arr1qw);
let arr1asd = [0, 1, 2];
const arr2asd = [3, 4, 5];
arr1 = [...arr2asd, ...arr1asd];
console.log(arr1asd)
const obj1 = { foo: "bar", x: 42 };
const obj2 = { bar: "baz", y: 13 };
const mergedObj = { ...obj1, ...obj2 };
const isSummer = false;
const fruits = {
    apple: 10,
    banana: 5,
    ...(isSummer ? { watermelon: 30 } : {}),
};
const fruitsaaa = {
    apple: 10,
    banana: 5,
    watermelon: isSummer ? 30 : undefined,
};
const objectAssign = Object.assign(
    {
        set foo(val) {
            console.log(val);
        },
    },
    { foo: 1 },
);
const spread = {
    set foo(val) {
        console.log(val);
    },
    ...{ foo: 1 },
};
function getFee(isMember) {
    return isMember ? "$2.00" : "$10.00";
}
console.log(getFee(true));
console.log(getFee(false));
console.log(getFee(null));
const age = 26;
const beverage = age >= 21 ? "Beer" : "Juice";
console.log(beverage);
const greeting = (person) => {
    const name = person ? person.name : "stranger";
    return `Howdy, ${name}`;
};
console.log(greeting({ name: "Alice" }));
console.log(greeting(null));
function example() {
    if (condition1) {
        return value1;
    } else if (condition2) {
        return value2;
    } else if (condition3) {
        return value3;
    } else {
        return value4;
    }
}

