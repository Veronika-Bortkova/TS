

let elementsByClassNameTarget:HTMLCollectionOf<Element> = document.getElementsByClassName("target");
console.log(elementsByClassNameTarget);
let elementsByTagName:HTMLCollectionOf<HTMLDivElement> = document.getElementsByTagName('div');
let forms:HTMLCollectionOf<HTMLFormElement> = document.forms;
let f1:HTMLFormElement = forms[0]!;
console.log(f1.username);
let f1Element:HTMLInputElement = f1.username;

let p:HTMLParagraphElement = document.createElement("p");
p.id = "par";
p.innerText = "jkjgkg";
document.body.append(p);


type User = {
    id:number;
    name: string;
    age: number;
    status: boolean;
}
let users: User[] = [
    {
        id:1,
        name: "Nica",
        age: 18,
        status: true
    },

    {
        id:2,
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
]

for (const user of users) {
    let div:HTMLDivElement = document.createElement("div");
    div.innerText = user.name;
    document.body.append(div);
}


function appender (teg: keyof HTMLElementTagNameMap) {
    let newTeg: HTMLElement= document.createElement(teg);
    newTeg.style.width = "200px";
    newTeg.style.height = "200px";
    newTeg.style.background = "green";
    document.body.append(newTeg);
}

appender("p");
appender("div");
appender("h1");