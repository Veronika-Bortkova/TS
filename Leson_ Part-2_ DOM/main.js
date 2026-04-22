"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let elementsByClassNameTarget = document.getElementsByClassName("target");
console.log(elementsByClassNameTarget);
let elementsByTagName = document.getElementsByTagName('div');
let forms = document.forms;
let f1 = forms[0];
console.log(f1.username);
let f1Element = f1.username;
let p = document.createElement("p");
p.id = "par";
p.innerText = "jkjgkg";
document.body.append(p);
let users = [
    {
        id: 1,
        name: "Nica",
        age: 18,
        status: true
    },
    {
        id: 2,
        name: "Lica",
        age: 27,
        status: false
    },
    {
        id: 3,
        name: "Ivan",
        age: 35,
        status: true
    },
    {
        id: 4,
        name: "Vika",
        age: 47,
        status: false
    },
    {
        id: 5,
        name: "Petya",
        age: 45,
        status: true
    },
];
for (const user of users) {
    let div = document.createElement("div");
    div.innerText = user.name;
    document.body.append(div);
}
function appender(teg) {
    let newTeg = document.createElement(teg);
    newTeg.style.width = "200px";
    newTeg.style.height = "200px";
    newTeg.style.background = "green";
    document.body.append(newTeg);
}
appender("p");
appender("div");
appender("h1");
