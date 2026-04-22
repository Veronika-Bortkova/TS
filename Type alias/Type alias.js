"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let a = 2;
let c = 8;
let g = true;
let h = "gpg";
let р = 1;
let o = 5;
let users = [
    { name: "nics", age: 18, status: true },
    { name: "nваs", age: 28, status: true },
    { name: "nапs", age: 138, status: true },
];
let users1 = [
    { name: "nics", age: 18, status: true, id: 7 },
    { name: "nваs", age: 28, status: true, id: 8 },
    { name: "nапs", age: 138, status: true, id: 3 },
];
let My = (a) => console.log(a);
My(5);
;
let UsersIn = [
    { name: "nics", age: 18, status: true },
    { name: "nваs", age: 28, status: true },
    { name: "nапs", age: 138, status: true },
];
;
let users3 = [
    { name: "nics", age: 18, status: true, id: 8, adress: "sfsdf" },
    { name: "nваs", age: 28, status: true, id: 7, adress: "sfsdf" },
    { name: "nапs", age: 138, status: true, id: 3, adress: "sfsdf" },
];
// добавли ниже - а в существующем выше массиве задекларированном с этим интерфейсом пришлос вносить коррективы - добавить адрес, иначе выдает ошибку
//--------------------------классы----------------------------------------------
class UserClass {
    constructor(name, age, status) {
        this.name = name;
        this.age = age;
        this.status = status;
    }
}
// так же можно сделать характеристики класса приватніми, то есть к ним нельзя будет доступиться снаружи
class UserClass2 {
    constructor(name, age, status) {
        this.name = name;
        this.age = age;
        this.status = status;
    }
}
//тоесть теперь можно создать обьект по конструктору
let user7 = new UserClass2("Nica", 37, true);
// но обратиться к ним как обычно user7.name у примеру, не получится
// можно испольщовать укороченную конструкцию
class UserClass3 {
    // private name:string;
    // private age: number;
    // private status: boolean;
    constructor(_name, _age, _status) {
        this._name = _name;
        this._age = _age;
        this._status = _status;
        this._name = _name;
        this._age = _age;
        this._status = _status;
    }
    greeting() {
        console.log("Hello");
    }
    get name() {
        return this._name;
    }
    get age() {
        return this._age;
    }
    get status() {
        return this._status;
    }
    set name(value) {
        this._name = value;
    }
    set age(value) {
        this._age = value;
    }
    set status(value) {
        this._status = value;
    }
}
let user8 = new UserClass3("Mik", 28, true);
user8.greeting();
//для того чтобы получить приватные поля создаются геттеры и сеттеры
console.log(user8.status);
// расширяются классы так же через екстенд
class UserClassId extends UserClass2 {
    constructor(name, age, status, id) {
        super(name, age, status);
        this._id = id;
    }
    get id() {
        return this._id;
    }
}
let user77 = new UserClassId("jkj", 47, true, 7);
console.log(user77.id);
