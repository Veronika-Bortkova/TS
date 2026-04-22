"use strict";
//абстрактные классы как и абстрактные методы - это классы которые НИКОГДА не испольщзуются самостоятельно - тайпскрипт не даст создать обьект такого класса. Но на их основе создаются (расширение класса) другие классы, которые уже напрямую используются и не являются абстрактными.
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    constructor(isAlive) {
        this.isAlive = isAlive;
    }
}
class Bird extends Animal {
    constructor(isAlive, wings) {
        super(isAlive);
        this.wings = wings;
    }
    bark() {
        console.log("chik-chirick");
    }
}
let oul = new Bird(true, true);
oul.bark();
class BirdClass {
    constructor(isAlive, id) {
        this.isAlive = isAlive;
        this.id = id;
    }
    sound() {
        console.log("chick-chirick");
    }
    ;
} // через implements реализуем в классе перечисленные интерфейсы
class HorseClass {
    constructor(isAlive) {
        this.isAlive = isAlive;
    }
    sound() {
        console.log("chick-chirick");
    }
}
//-------------------Джинерики--------------------------------
//Джинерик в <> вписівается тип которий будет у класса. Точнее - «В  указывается параметр типа, который будет использоваться в данном экземпляре класса». - Дженерик в <> не задаёт тип класса навсегда, а делает его гибким.
// - Один и тот же класс можно использовать с разными типами.
// - Это отличается от обычного поля класса, где ты жёстко пишешь string или number. Обічно джинерики пишут с большой буквы
class UserGen {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
let User778 = new UserGen(1, "kjkj"); //теперь при создании обьекта ми прописали конкретній тип для Т. Присваивать  можем любой тип
let User800 = new UserGen("fgf", "ffgfg");
let User807 = new UserGen({ age: 7 }, "ljj"); // в виде типа можем задавіать не только примитиви, но и обьекти
//к примеру можно визначати тип массив чисел с джинериком
let arrNumbers = [1, 2, 3]; //обычная форма записи
let arrNumbers2 = [2, 3, 4]; //форма записи с джинериком
let item = localStorage.getItem("user");
if (item) {
    let obj = JSON.parse(item); //Это type assertion (утверждение типа) в TypeScript.
    // Ты говоришь компилятору: «Считай, что этот объект соответствует интерфейсу ».
    // То есть у него есть поля  id:number и name:string. Теперь можно  обращаться к его свойствам: console.log(obj.id);   // number,  console.log(obj.name); // string  если в реальности таких свойств не будет, то получим андефайнд. as єто обещание, что обьект соответствует интерфейсу, в реальности если нужно проверить - то нужні доп проверки
    let a = obj.name; // можем обратиться к полям
}
let itemDog = localStorage.getItem("dog");
if (itemDog) {
    let objDog = JSON.parse(itemDog);
    let b = objDog.aka;
}
//тобто ми делаем одно и то же, но с разнім типом-интерфейсом обьектов. Поєтому можем прописать функцию включив в нее джинерик, которій будет брать тип в последующем
function foobar(key) {
    let objJson = localStorage.getItem(key);
    if (objJson) {
        let objKey = JSON.parse(objJson);
        return objKey;
    }
    return {};
}
let dog12 = foobar("dog");
let user887 = foobar("kjkj");
