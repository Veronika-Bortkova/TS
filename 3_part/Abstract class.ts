

//абстрактные классы как и абстрактные методы - это классы которые НИКОГДА не испольщзуются самостоятельно - тайпскрипт не даст создать обьект такого класса. Но на их основе создаются (расширение класса) другие классы, которые уже напрямую используются и не являются абстрактными.

abstract class Animal {// абстрактный класс
    isAlive: boolean;

    constructor(isAlive: boolean) {
        this.isAlive = isAlive;
    }
    abstract bark():void;// абстрактный метод
}

class Bird extends Animal {
    wings: boolean;

    constructor(isAlive: boolean, wings: boolean) {
        super(isAlive);
        this.wings = wings;
    }
    bark():void {
        console.log("chik-chirick")
    }
}

let oul: Bird = new Bird(true, true);
oul.bark();


//-------------------интерфейсы в этом случае-------------


interface IAnimal {
    isAlive: boolean;
    sound:() => void;// в интерфейсе такая функция реализуется по другому
}

interface IX {
    id: number;
}

class BirdClass implements IAnimal, IX{

    isAlive: boolean;
    id: number;

    constructor(isAlive: boolean, id: number) {
        this.isAlive = isAlive;
        this.id = id;
    }
    sound():void  {
        console.log("chick-chirick")
    };
}// через implements реализуем в классе перечисленные интерфейсы


//интерфейсы между собою могут екстендиться с классами они имплеминтуются

//-------------------типы-------------------------

type AnimalType = {
    isAlive: boolean;
    sound:() => void; }
class HorseClass implements AnimalType{// имплементируем (реализуем) тип в классе
    isAlive: boolean;

    constructor(isAlive: boolean) {
        this.isAlive = isAlive;
    }

    sound(): void {
        console.log("chick-chirick")
    }

}

//-------------------Джинерики--------------------------------

//Джинерик в <> вписівается тип которий будет у класса. Точнее - «В  указывается параметр типа, который будет использоваться в данном экземпляре класса». - Дженерик в <> не задаёт тип класса навсегда, а делает его гибким.
// - Один и тот же класс можно использовать с разными типами.
// - Это отличается от обычного поля класса, где ты жёстко пишешь string или number. Обічно джинерики пишут с большой буквы

class UserGen<T1>{//указіваем что у класса будет тип Т1 - пока он не визначенний, ми будемо його задавати в момент создания обьекта с этим класом
    id: T1;
    name: string;

    constructor(id: T1, name: string) {
        this.id = id;
        this.name = name;
    }
}

let User778:UserGen<number> = new UserGen<number>(1, "kjkj");//теперь при создании обьекта ми прописали конкретній тип для Т. Присваивать  можем любой тип
let User800 = new UserGen<string>("fgf", "ffgfg");
let User807 = new UserGen<{age:number}>({age:7}, "ljj");// в виде типа можем задавіать не только примитиви, но и обьекти

//к примеру можно визначати тип массив чисел с джинериком

let arrNumbers:number[] = [1,2,3];//обычная форма записи
let arrNumbers2:Array<number> = [2,3,4];//форма записи с джинериком

// джинерики могут исользоваться не только классами с их полями, но так же могут ипольщзоваться с функциями и методами

//(функция єто отдельній обьект, метод єто функция визначеная в межах классу)
//допустим мі постоянно извлекаем из локалсторидж какой-то обьект, значение по ключу

interface IUserLS {
    id:number;
    name:string
}

let item = localStorage.getItem("user");
if (item) {
    let obj:IUserLS = JSON.parse(item) as IUserLS;//Это type assertion (утверждение типа) в TypeScript.
   // Ты говоришь компилятору: «Считай, что этот объект соответствует интерфейсу ».
   // То есть у него есть поля  id:number и name:string. Теперь можно  обращаться к его свойствам: console.log(obj.id);   // number,  console.log(obj.name); // string  если в реальности таких свойств не будет, то получим андефайнд. as єто обещание, что обьект соответствует интерфейсу, в реальности если нужно проверить - то нужні доп проверки
    let a:string = obj.name;// можем обратиться к полям
}


// теперь допустим ми хотим из локалсторидж достать другой обьект - другого типа

interface IDog {
    aka: string;
}

let itemDog = localStorage.getItem("dog");
if (itemDog){
    let objDog = JSON.parse(itemDog) as IDog;
    let b:string = objDog.aka;
}

//тобто ми делаем одно и то же, но с разнім типом-интерфейсом обьектов. Поєтому можем прописать функцию включив в нее джинерик, которій будет брать тип в последующем


function foobar<T>(key:string) {
    let objJson = localStorage.getItem(key);
    if (objJson){
        let objKey:T = JSON.parse(objJson) as T;
        return objKey;
    }
    return {} as T;
}

let dog12:IDog = foobar<IDog>("dog");
let user887:IUserLS = foobar<IUserLS>("kjkj");