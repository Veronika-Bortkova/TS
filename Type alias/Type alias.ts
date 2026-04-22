let a:number = 2;
type MyNumber = number; //просто присваеваем типу какой-то примитив
let c:MyNumber = 8;

type Primitives = string | number | boolean;// присваиваем типу разные виды примитивов
let g:Primitives = true;

type Toch = 1 | 5 | "gpg";// присвааиваем типу точные значенияж
let h:Toch = "gpg"
let р:Toch = 1;
let o:Toch = 5;
// let l:Toch = 8;// здесь уже будет ошибка


type UserName = {//задаем тип данных для обьекта
    name: string;
    age: number;
    status: boolean;
}

let users: UserName[] = [
    {name:"nics", age:18, status:true},
    {name:"nваs", age:28, status:true},
    {name:"nапs", age:138, status:true},

];

// чтобы доьавить (расширить тип - щопустим он нам не пренадлежит и непосредственно в нем мы не можем ничего изменить)

type UserNameId = UserName & {id: number};// добавлять через & можно сколько угодно раз что-то

let users1:UserNameId[] = [
    {name:"nics", age:18, status:true, id:7},
    {name:"nваs", age:28, status:true, id:8},
    {name:"nапs", age:138, status:true, id:3},

];

type MyFn = (a:number) => void;// тип может описывать функцию - злесь - аргумент число, функция ничего не возвращает

let My:MyFn = (a) => console.log(a);
My(5);

//--------------------------интерфейси-------------------------------------------

// при обьявлении не приравниваем ничему - просто обьвляем модель

interface IUser {// название интерфейса начинаем с большой I - без єтого не ошиька, но так принято для нагляднсти
    name:string;
    age: number;
    status: boolean;
};

let UsersIn:IUser[] =[
    {name:"nics", age:18, status:true},
    {name:"nваs", age:28, status:true},
    {name:"nапs", age:138, status:true},
    ]
// для того чтоби расширить интерфейс используется следующая форма записи

interface IUserID extends IUser {//дословно пишем - интерфейс Новое имя расширяет Имя того интерфе  са, который расширяем и указываем обьект - характеристикии которые добавляем
    id:number
};

let users3:IUserID[] = [
    {name:"nics", age:18, status:true, id:8, adress:"sfsdf"},
    {name:"nваs", age:28, status:true, id:7, adress:"sfsdf"},
    {name:"nапs", age:138, status:true, id:3, adress:"sfsdf"},
]

//также для расширения интерейса можно просто прописать то же имя - уже существующго интерфейса и добавить поля

interface IUserID{
    adress:string;
}
// добавли ниже - а в существующем выше массиве задекларированном с этим интерфейсом пришлос вносить коррективы - добавить адрес, иначе выдает ошибку

//--------------------------классы----------------------------------------------
class UserClass {
    name:string;
    age: number;
    status: boolean;

    constructor(name: string, age: number, status: boolean) {
        this.name = name;
        this.age = age;
        this.status = status;
    }
}
// так же можно сделать характеристики класса приватніми, то есть к ним нельзя будет доступиться снаружи

class UserClass2 {
    private name:string;
    private age: number;
    private status: boolean;

    constructor(name: string, age: number, status: boolean) {
        this.name = name;
        this.age = age;
        this.status = status;
    }
}

//тоесть теперь можно создать обьект по конструктору

let user7:UserClass2 = new UserClass2("Nica", 37, true);
// но обратиться к ним как обычно user7.name у примеру, не получится

// можно испольщовать укороченную конструкцию

class UserClass3 {
    // private name:string;
    // private age: number;
    // private status: boolean;

    constructor(private _name: string, private  _age: number, private _status:  boolean) {
        this._name = _name;
        this._age = _age;
        this._status = _status;
    }
    public greeting(){//публичная функция - будет доступна, в отличие от приватных характеристик и также будет доступна в классах нащадках
        console.log("Hello");
    }

    get name(): string {
        return this._name;
    }

    get age(): number {
        return this._age;
    }

    get status(): boolean {
        return this._status;
    }

    set name(value: string) {
        this._name = value;
    }

    set age(value: number) {
        this._age = value;
    }

    set status(value: boolean) {
        this._status = value;
    }
}

let user8 = new UserClass3("Mik", 28, true);
user8.greeting();

//для того чтобы получить приватные поля создаются геттеры и сеттеры

console.log(user8.status);

// расширяются классы так же через екстенд

class UserClassId extends UserClass2 {
    private _id: number;

    constructor(name: string, age: number, status: boolean, id: number) {
        super(name, age, status);
        this._id = id;
    }

    get id(): number {
        return this._id;
    }
}
 let user77 = new UserClassId("jkj", 47, true, 7);
console.log(user77.id);