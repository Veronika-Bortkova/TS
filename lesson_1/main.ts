let a: string = "Hellow okten";
let b: number = 7;
let c: boolean = true;
let arr11: number[] = [1,2,3];
let obj:{id:  number, name:string} = {id: 1, name: "Nic"};
function asd (a:number,b:number): void{
    console.log(a+b);
}

function asd1 (a:number, b:number): number{
    return a + b
}

//описание своего типа
type UserType = {id:number; name: string; status: boolean; com?: string; greeting:()=>string};//вопросительный знак - оператор элвис - необязательное поле. Если в обьекте должна бить функция - описіваем ее как показано віше, если она должна что-то принимать то добавляем аргументі- тоже описівая их. (s:string)=> string

let h:UserType = {id:1, name: "olya", status: true, greeting:() => "Jj"};
//или массив например из обьектов с типом юзертайп

let arrUsers:UserType[] = [{id:2, name:"hjh", status:true, greeting: ()=>
"Yi"}, {id:3, name: "yuo", status:true, greeting: () =>
"Hi"}];


interface IUser  {id:number; name: string; status: boolean; com?: string; greeting:()=>string};//создаем интерфейс (по негласному правилу имена интерфейсов вначале имеют букву I - чтобы было сразу понятно, что это интерфейс)  Интерфейс это контракт. Описывается также как тип. Чем они отличаются будет позже.

//Класс. Строится тоже полобно, название клаассов идет без префиксов. Класс требует инициализацию характеристик, поэтому, чтобы не назначать их конкретными (потому что они потом подставятся везде, а это бред) испольщзуем конструктор

class User  {
    id:number;
    name: string;
    status: boolean;
    com?: string;

    constructor(id: number, name: string, status: boolean, com: string) {
        this.id = id;
        this.name = name;
        this.status = status;
        this.com = com;
    }

    greeting (){
        console.log("jjjjjjjj");
    }

};

let user1:User = new User(1, "Nic", true, "kjk");// функция описанная в классе есть у созданного по классу обьекта, но ми ее уже в обьекте не вписіваем - она описана в классе
user1.greeting();

let a1:string = "hello";
let b1:string = "owu";
let c1:string = "com";
let d1:string = "ua";
let e:number = 1;
let f:number = 10;
let g:number = -999;
let h1:number = 123;
const PI:number = 3.14;
let j:number = 2.7;
let k:number = 16;
let l:boolean = true;
let m:boolean = false;
console.log(a1);
console.log(b1);
console.log(c1);
console.log(d1);
console.log(e);
console.log(f);
console.log(g);
console.log(h1);
console.log(PI);
console.log(j);
console.log(k);
console.log(l);
console.log(m);


let firstName:string = "Veronika";
let middleName:string = "Olexandrivna";
let lastName:string = "Bortkova";
let person:string = (lastName +" "+firstName+" "+middleName);
console.log(person);

let a_1:number = 100;
let b_1:string = "100";
let c_1:boolean = true;
console.log("TASK-1-3");
console.log(typeof a_1);
console.log(typeof b_1);
console.log(typeof c_1);

let name2:string|null = prompt("Введить Ваше Ім'я", "Veronika");
let middle_Name2:string|null = prompt("Введить Ваше Ім'я по-батькові", "Olexandrivna");
let age2:string|null = prompt("Введить Ваш вік", "45");
// console.log(name + " " + middle_Name + " " + age);
// или
console.log(`${name2} ${middle_Name2} ${age2}`);

// Дано змінну time яка рівна числу від 0 до 59. Потрібно написати код, який перевірить, до якої четверті години попадає число

let time:string | null = prompt("Enter a number from 0 to 59");
if (time !== null){
    let timeNumber:number = +time;
    if (timeNumber >=0 && timeNumber<=14) {
        console.log("1 part");
    } else if (timeNumber >=15 && timeNumber<=29){
        console.log("2 part");
    } else if (timeNumber >=30 && timeNumber<=44) {
        console.log("3 part");
    } else if (timeNumber >=45 && timeNumber<=59) {
        console.log("4 part");
    } else {
        console.log("???");
    }


}

// – У змінній day дано якесь число від 1 до 31. Потрібно визначити, у яку половину (декаду) місяця потрапляє це число (у першу, другу чи третю).

let day:string | null = prompt("Enter a number from 1 to 31");
if (day !== null){
    let dayN:number = +day;
    if (dayN >=1 && dayN<=10) {
        console.log("1 part");
    } else if (dayN >=11 && dayN<=20){
        console.log("2 part");
    } else if (dayN >=21 && dayN<=31) {
        console.log("3 part");
    } else {
        console.log("???");
    }


    // / – Скласти розклад на тиждень за домопогою switch. Користувач вводить порядковий номер дня тижня і на екрані відображається інфа, що заплановано на цей день (можна замість плану на день, назву дня англійською).
//
let day_of_the_week:string | null = prompt("Enter the day of the week");
switch (day_of_the_week){
    case "Monday":
        console.log("Monday");
        break;
    case "Tuesday":
        console.log("Tuesday");
        break;
    case "Wednesday":
        console.log("Wednesday");
        break;
    case "Thursday":
        console.log("Thursday");
        break;
    case "Friday":
        console.log("Friday");
        break;
    case "Saturday":
        console.log("Saturday");
        break;
    case "Sunday":
        console.log("Sunday");
        break;
    default:
        console.log("????");
};



}

// – Користувач вводить або має два числа.
//
//     Потрібно знайти та вивести максимальне число з тих двох .
//
//     Також потрібно врахувати, коли введені рівні числа.

//
let SNumber_1: string | null = prompt("Enter number one");
let SNnumber_2: string | null = prompt("Enter number two");
if (SNnumber_2 !== null && SNumber_1!== null){
    let number_1:number = +SNumber_1;
    let number_2:number = +SNnumber_2;
    if (number_1 > number_2){
        console.log(number_1)
    } else if (number_1 === number_2){
        console.log("equal");
    } else {
        console.log(number_2)
    };
}

// – є змінна х, яка може прийняти будь-яке значення (стрінг, число, undefined, null  і тд включно). Напишіть код, який
//
// буде присвоювати змінній х значення “default”,  якщо ви намагаєтесь присвоїти в неї falsy-значення (хибноподібні, тобто ті, які приводиться до false, а це 0 null undefined і тд).

let x:any = null;
if (!!x === false){
    x = "deault";
}
console.log(x);


// з файлу arrays.js ( лежить у вкладеннях)  взяти масив coursesAndDurationArray. За допомогою іф перевірити кожен його елемент на тривалість навчання. У випадку, якщо тривалість довша за 5 місяців, вивести в консоль “Супер”.

type coursType = {title: string; monthDuration: number};

let coursesAndDurationArray:coursType[] = [
    {title: 'JavaScript Complex', monthDuration: 5},
    {title: 'Java Complex', monthDuration: 6},
    {title: 'Python Complex', monthDuration: 6},
    {title: 'QA Complex', monthDuration: 4},
    {title: 'FullStack', monthDuration: 7},
    {title: 'Frontend', monthDuration: 4}
];
if (coursesAndDurationArray[0]!.monthDuration > 5 ) {
    console.log("Супер");
}
if (coursesAndDurationArray[1]!.monthDuration > 5) {
    console.log("Супер");
}
if (coursesAndDurationArray[2]!.monthDuration > 5) {
    console.log("Супер");
}
if (coursesAndDurationArray[3]!.monthDuration > 5) {
    console.log("Супер");
}
if (coursesAndDurationArray[4]!.monthDuration > 5) {
    console.log("Супер");
}
if (coursesAndDurationArray[5]!.monthDuration > 5) {
    console.log("Супер");
}


for (let i:number = 0; i < 10; i++) {
    document.write(`<div>jkhkjhkjhkj</div>`);
    }

// – За допомогою циклу while вивести в документ 20 блоків h1 c довільним текстом всередині.
let i:number = 0;
while (i<20){
    document.write(`<h1>jghjgh</h1>`);
    i++;
}

// – За допомогою циклу while вивести в документ 20 блоків h1 c довільним текстом і індексом всередині.
let i1:number = 0;
while (i<20){
    document.write(`<h1>jghjgh ${i}</h1>`);
    i++;
}

// – Використовуючи данні з масиву, за допомоги document.write та циклу
//
// побудувати структуру за шаблоном
//
// Масив:
//
//     let listOfItems = [‘html’, ‘css’, ‘javascript’, ‘mysql’, ‘mongodb’, ‘react’, ‘angular’, ‘node.js’];
//
// ШАБЛОН:
//
//     <ul>
//
//         <li>ITEM OF ARRAY</li>
//
//         <!–
//
//         і тд інші об’єкти масиву
//
//         …
//
//         …
//
//         …
//
//         –>
//
//     </ul>
//
// замість ‘ITEM OF ARRAY’ підставити елемент з масиву, щоб вийшов цілий список з даними з масиву
//
let listOfItems:string[] = ["html", "css", "javascript", "mysql", "mongodb", "react", "angular", "node.js"];
document.write(`<ul>`);
for (let i = 0; i < listOfItems.length; i++) {
    const listOfItem:string | undefined  = listOfItems[i];
    document.write(`
            <li>${listOfItem}</li>
    `);
    }
document.write(`</ul>`);


type productType = {title: string; price: number; image: string};

 let products:productType[] = [

    {
        title: "milk",

        price: 22,

        image: "https://yagotynkids.com.ua/ru/content/images/products/category/moloko-tba-200-straw.png"
    },

{

    title: "juice",

    price: 27,

    image: "https://images-na.ssl-images-amazon.com/images/I/61jL2GCuKLL._SX679_PIbundle-24,TopRight,0,0_AA679SH20_.jpg"
},

{

    title: "tomato",

    price: 47,

    image: "https://dictionary.cambridge.org/ru/images/thumb/tomato_noun_001_17860.jpg?version=5.0.74"

},

{

    title: "tea",

    price: 15,

    image: "https://cdn.shopify.com/s/files/1/0022/1393/7252/articles/Benefits-of-Drinking-Black-Tea-thumbnail.jpg?v=1660832924"
}

];
for (let product of products) {
    document.write(`
        <div class=”product-card”>

            <h3 class=”product-title”>${product["title"]}. Price – ${product["price"]}</h3>

            <img src="${product["image"]}" alt="" class="product-image">

        </div>
    `);


}

// є масив
//
// let users = [
//
//     {name: ‘vasya’, age: 31, status: false},
//
// {name: ‘petya’, age: 30, status: true},
//
// {name: ‘kolya’, age: 29, status: true},
//
// {name: ‘olya’, age: 28, status: false},
//
// {name: ‘max’, age: 30, status: true},
//
// {name: ‘anya’, age: 31, status: false},
//
// {name: ‘oleg’, age: 28, status: false},
//
// {name: ‘andrey’, age: 29, status: true},
//
// {name: ‘masha’, age: 30, status: true},
//
// {name: ‘olya’, age: 31, status: false},
//
// {name: ‘max’, age: 31, status: true}
//
// ];
//
// за допомогою циклу вивести:
//
//     – користувачів зі статусом true
//
//  – користувачів зі статусом false
//
//  – користувачів, які старші за 30 років
type user1Type = {name: string; age: number; status: boolean}
let users7:user1Type[] = [

    {name: "vasya", age: 31, status: false},

    {name: "petya", age: 30, status: true},

    {name: "kolya", age: 29, status: true},

    {name: "olya", age: 28, status: false},

    {name: "max", age: 30, status: true},

    {name: "anya", age: 31, status: false},

    {name: "oleg", age: 28, status: false},

    {name: "andrey", age: 29, status: true},

    {name: "masha", age: 30, status: true},

    {name: "olya", age: 31, status: false},

    {name: "max", age: 31, status: true}

];

for (let user of users7) {
    if (user.status) {
        console.log(user);
    }
}
console.log("");
for (let user of users7) {
    if (!user.status) {
        console.log(user);
    }
}
console.log("");
for (let user of users7) {
    if (user.age > 30) {
        console.log(user);
    }
}

function writer (title:string, price:number, discr:string): void{

document.write(//*html*//
    `
    <div> ${title}  ${price} </div>
    <div>${discr}</div>

    `
)
};

writer("milk", 12, "fresh");


// – створити функцію, яка обчислює та повертає площу прямокутника зі сторонами  а і б

function S (a:number,b:number):number{
    let sPr = a*b;
    console.log (sPr);
    return sPr;
}

S(4,5);

// – створити функцію, яка обчислює та повертає площу кола з радіусом r

function sCircl (r:number): number {
 return r * r * Math.PI;

}
let d:number =  sCircl(2);
console.log(d);


// – створити функцію, яка обчислює та повертає площу циліндру висотою h, та радіусом r
// S_{\mathrm{полн}}=2\pi Rh+2\pi R^2-

function squareСylinder (r:number,h:number):number{
    return 2*Math.PI * r * h + 2* Math.PI * r * r;
}

let d7:number =  squareСylinder(2, 10);
console.log(d);

// – створити функцію, яка приймає масив та виводить кожен його елемент
//
function arrElement (array:any[]):void{
    for (const arrayElement of array) {
        console.log(arrayElement);
    }
}

arrElement([1,2,3]);

// – створити функцію, яка створює параграф з текстом та виводить його через document.write. Текст задати через аргумент

function writer2(text:string):void{
    document.write(`
    <p>${text}</p>
    `)
}

writer2("jhlkhhlhlh")

// – створити функцію, яка створює ul з трьома елементами li та виводить його через document.write. Текст li задати через аргумент всім однаковий

function list(li:string):void{
    document.write(`
    <ul>
    <li>${li}</li>
    <li>${li}</li>
    <li>${li}</li>
</ul>
    `)
}
list("Liiiiiiiiiiiiiii");

// – створити функцію, яка створює ul з  елементами li. Текст li задати через аргумент всім однаковий. Кількість li визначається другим аргументом, який є числовим (тут використовувати цикл) та виводить його через document.write
//
function list7 (text:string, numberLi:number):void{

        document.write(`<ul>`);
                            for (let i = 0; i<numberLi; i++){
                               document.write(`
                                        <li>${text}</li>
                                               `
                                              );
                               }
        document.write(`</ul>`);
}
list7("kjhkjkjh",4);

// – створити функцію, яка приймає масив примітивних елементів (числа,стрінги,булеві), та будує для них список (ul li) та виводить його через document.write
//
type PrimitivType = number | boolean | string
function list8 (arr:PrimitivType[]):void{
    document.write(`<ul>`);
    for (const arrElement of arr) {
        document.write(`
        <li>${arrElement}</li>
        `
        );
    }
}
list8([1,2,3,"jkj",true]);

// – створити функцію, яка приймає масив об’єктів з наступними полями id,name,age , та виводить їх в документ. Для кожного об’єкту окремий блок.

type Ures77Type = {id:number; name:string; age:number//; [key: string]: string | number;//

};

function list17 (arr:Ures77Type[]):void{
    for (const arrElement of arr) {
        document.write(`<div style="margin: 40px">`);
        for (const arrElementKey in arrElement) {
            const key = arrElementKey as keyof Ures77Type;
            document.write(`

                  <p>${key} ${arrElement[key]}</p>

            `);
        }
        document.write(`</div>`);
    }
}

list17([{id: 1, name:"nica", age:12}, {id: 2, name:"Lica", age:17},{id: 3, name:"Vica", age:27}])

// – створити функцію яка повертає найменьше число з масиву

function minNumber7 (array:number[]){
    let minNumber:number = array[0]!;
    for (const arrayElement of array) {
        if (minNumber>arrayElement){
            minNumber = arrayElement;
        }

    }
    return minNumber;
}

function minNumber8 (array:number[]):number{
    let min:number = array[0]!;
    for (let i = 1; i < array.length; i++) {
        const minNumberElement:number = array[i]!;
        if (minNumberElement<min){
            min = minNumberElement;
        }

    }
    return min;
}

// – створити функцію sum(arr), яка приймає масив чисел, сумує значення елементів масиву та повертає його. Приклад sum([1,2,10]) //->13

function sumErray (array:number[]):number{
    let sum:number = 0;
    for (const arrayElement of array) {
        sum = sum + arrayElement;
    }
    return sum;
}

// – створити функцію swap(arr,index1,index2). Функція міняє місцями значення у відповідних індексах
let arr_1:any[] = [0,1,2];
function swap(arr: any[],index1:number,index2:number):any[]|number{
    if (index2<arr.length && index1<arr.length){
        let ch:any = arr[index1];
        arr[index1] = arr[index2];
        arr[index2] = ch;
        return arr;
    }
  return -Infinity;
}


console.log(swap(arr_1, 0, 2));

// Написати функцію обміну валюти exchange(sumUAH,currencyValues,exchangeCurrency)
//
// Приклад exchange(10000,[{currency:’USD’,value:25},{currency:’EUR’,value:42}],’USD’) // => 400

type currencyTupe = {currency:string;value:number};
let arr77 :currencyTupe[] = [{currency:"USD",value:25},{currency:"EUR",value:42}];

function exchange (summaUAH:number, currencyValues:currencyTupe[], exchangeCurrency:string){
    let convertSum:number = 0;
    for (const currencyValueslement of currencyValues) {
        if (exchangeCurrency===currencyValueslement["currency"]){
            convertSum = summaUAH/currencyValueslement["value"];
        }
    }
    return convertSum;
}

console.log(exchange(10000, arr77,"EUR"));


let str:string = "Hello okten";
console.log(str[0])
for (const strElement of str) {
    console.log(strElement)
}

// – створити функцію, яка обчислює та повертає площу прямокутника зі сторонами а і б

let sum:(a:number, b:number)=>number = (a,b) => a+b;
console.log(sum(10, 20));

// – створити функцію, яка обчислює та повертає площу кола з радіусом r

let squareСircle8 = (r:number):number => Math.PI*r*r;
console.log(squareСircle8(10));

let squareСylinder7 = (r:number,h:number):number => 2*Math.PI*r*r + 2*Math.PI*r*h;
console.log(squareСylinder7(10, 20));

// – створити функцію, яка приймає масив та виводить кожен його елемент

let arrNumbers:any[] =  [1,2,3,4,5];
let number = (arr:any[]) => {
    for (let item of arr){
        console.log(item)
        }
    };
number(arrNumbers);

// – створити функцію, яка створює параграф з текстом. Текст задати через аргумент

let paragraf = (text:string) => document.write(`<p> ${text} </p>`);
paragraf("Hello");
paragraf("Good");

// – створити функцію, яка створює ul з трьома елементами li. Текст li задати через аргумент всім однаковий

let textList = (text:string):void=> document.write(`
                    <ul>
                        <li>${text}</li>
                        <li>${text}</li>
                        <li>${text}</li>
                    </ul>

`);
textList("Book");
textList("Green");

// – створити функцію, яка створює ul з трьома елементами li. Текст li задати через аргумент всім однаковий. Кількість li визначається другим аргументом, який є числовим (тут використовувати цикл)

let textListNumber = (numberLi:number,text:string):void => {
    document.write(`<ul>`);

    for (let number = 0; number < numberLi; number++) {
        document.write(`<li>${text}</li>`);
    }
    ;
    document.write(`</ul>`);
}
textListNumber(3,"cuff");


// – створити функцію, яка приймає масив примітивних елементів (числа,стрінги,булеві), та будує для них список


let arr78:(string|number|boolean)[] = [1,2,"Mars", true];
let listArr = (arr78List:(string|number|boolean)[]):void =>{
    document.write(`<ul>`);
    for (const listArrElement of arr78List) {
        document.write(`
        <li>${listArrElement}</li>

        `);
    }
    document.write(`</ul>`);
}

listArr(arr78);

type User7Type = {id:number; name:string; age:number; [key: string]: string | number
}
let arrUsers7:User7Type[] = [{id:1, name:"Nica", age:27},{id:2, name:"Vica", age:47}, {id:3, name:"Lica", age:35}];

let objectBlok = (arr:User7Type[]):void => {
    for (const arrElement of arr) {
        document.write(`<div>`);
        for (const arrElementKey in arrElement) {
            document.write(`${arrElementKey} - ${arrElement[arrElementKey]}, `);
        }
        document.write(`</div>`);
    }
}

objectBlok(arrUsers7);

// / – створити функцію, яка повертає найменше число з масиву

let arr1:number[] = [-100,5,7,20,-20];
let minNumber87 = (arr:number[]):number=>{
    if (arr.length === 0) {
        throw new Error("Массив пустой");
    }
    let min:number = arr[0]!;
    for (let i = 1; i<arr.length; i++) {

        if (min > arr[i]!) {
            min = arr[i]!;
        }
    }


    return min;
}

minNumber87([200,1,2,3,10,20,0]);
minNumber87(arr1);


// – створити функцію sum(arr), яка приймає масив чисел, сумує значення елементів масиву та повертає його. Приклад sum([1,2,10]) //->13


let arrNumbers777:number[] = [10,20,40,30];
let sum777 = (arr:number[]):void =>{
    let sumNumber:number = 0;
    for (const arrElement of arr) {
        sumNumber = sumNumber+arrElement;
    }
    console.log(sumNumber);
}

sum777(arrNumbers777);
sum777([5,10,5,20]);

let arrNumbers888:any[] = [1,2,3,4,5];
let swap7 = (arr:any[],index1:number,index2:number) =>{
    let tempIndex:any = arr[index2];
    arr[index2] = arr[index1];
    arr[index1] = tempIndex;
    console.log(arr);
}

swap7(arrNumbers,2,4);
swap7([10,20,30,40,50],0,1);

// – Написати функцію обміну валюти exchange(sumUAH,currencyValues,exchangeCurrency)
//
// Приклад exchange(10000,[{currency:’USD’,value:40},{currency:’EUR’,value:42}],’USD’) // => 250
type curType = {currency:string,value:number};

let arrСurrencies:curType[]= [{currency:"USD",value:40},{currency:"EUR",value:42}];
let exchangeСurrency = (sum:number, arrСurrency:curType[], typeCurrency:string) =>{
    let exchangeSum:number = 0;
    for (const arrСurrencyElement of arrСurrency) {
        if (arrСurrencyElement["currency"]===typeCurrency){
           exchangeSum = sum/arrСurrencyElement["value"];
        }
    }
    console.log(exchangeSum)
}

exchangeСurrency(10000, arrСurrencies,"USD");
exchangeСurrency(10000, arrСurrencies, "EUR");


let str1:string = "Hello okten";
console.log(str[0])
for (const strElement of str) {
    console.log(strElement)
}



let s22 = new String("hjgjg");
console.log(typeof s22);


let str3:string = "Hello okten";
console.log(str.concat(" !!!")); // добвляет стрингу к стринге, оставляя первоначальный обьект неизменным
console.log(str);


let str4:string = "Hello okten";
console.log(str.toUpperCase()); //переводит все буквы в капслок, те что уже были большими не изменятся оставляя первоначальный обьект неизменным
console.log(str);


let str5:string = "Hello okten";
console.log(str.toLocaleLowerCase());//переводит все буквы в нижний регистр, те что уже біли в нем не изменятся оставляя первоначальный обьект неизменным
console.log(str);

let str6:string = "Hello okten";
console.log(str.startsWith("Hell")); // если стринга начинается с указанной сиквенции символов, то этот метод возвращает true, если нет - то false

let str7:string = "Hello okten";
console.log(str.endsWith("o okten")); // если стринга заканчивается с указанной сиквенции символов, то этот метод возвращает true, если нет - то false


let str9:string = "Hello okten";
console.log(str.substring(0,4));// обрезает стрингу с первого указанного индекса по второй указанный инедкс НЕ включая второй указанный индекс - обрезается все кроме указанного диапазона - В этом примере получим Hell. Если ввести доин индекс - обрежет все что стоит перед ним, если ввести ноль скопирует всю стрингу

let str10:string = "Hello okten";
console.log(str.indexOf("l")); //показывает номер индекса указанной буквы, только первое вхождение - номер первого индекса где встретилась такая буква

let str11:string = "Hello okten";
console.log(str.lastIndexOf("o")); //показывает номер индекса указанной буквы, но перебирать стрингу начинает с конца. Показывает номер индекса первого вхождения этой буквы, но перебор с конца (номера индексов как всегда - справа на лево)

let str12:string= "Hello okten";
console.log(str.indexOf("o",5));// ищет номер индекса с вхождением указанной буквы, искать начинает с указанного индекса. Если в нем такая буква, то его номер и покажет.


let str13:string = "Hello okten";
console.log(str.charAt(10)); //возвращает букву, которая находится в этом номере индекса


let str14:string = "Hellok okten";
console.log(str.replace("k", "OL")); //заменяет значение указанное в первом операнде, на значене указанное во втором опернде ТОЛЬКО один раз - первый встреченный в стринге, чтобы заменить все встречающиеся в стринге такие значения используется метод replaceALL. Так же можно указывать не один символ, а сиквенцию символов
console.log(str.replaceAll("k", "OL"));
console.log(str.replaceAll("ok", "**"));

let str15:string = "Hello okten";
console.log(str.split(" ")); //возвращает массив разделяя стрингу по указанному значению. Элементы амссива - те кусочки стринги которые разделились. Сам указанный элемент в массив не попадает, он вырезается.
console.log(str.split("o"));

 let arr:any[] = [];
console.log(Array.isArray(arr));// отдает тру если обьект является массивом и фелс если нет

arr[arr.length] = 1;
arr[arr.length] = 2;
console.log(arr);
// arr.push("new element1");// добавляет элемент массива в конец массива - применяя методы к массиву мы получаем измепнения в данном массиве, а НЕ получаем новый обновленный иассив
// arr.push("new element2");
// arr.push("new element3");
// arr.push("new element4");
// arr.push("new element5");


// / // – Перевести до великого регістру наступні стрінгові значення
// //
// //       ‘hello world’, ‘lorem ipsum’, ‘javascript is cool’

// let arrStr = ["hello world","lorem ipsum", "javascript is cool"];
// arrStr.forEach(value => console.log(value.toUpperCase()));


// ------------------------------------------------------------------------------------
//     – Перевести до нижнього регістру наступні стрінгові значення
//
//       ‘HELLO WORLD’, ‘LOREM IPSUM’, ‘JAVASCRIPT IS COOL’

let arrStr1:string[]= ["HELLO WORLD","LOREM IPSUM", "JAVASCRIPT IS COOL"];
arrStr1.forEach( (value:string):void => console.log(value.toLowerCase()));


arrStr1.forEach( (value:string):void =>{document.write(`<div style="margin: 40px; font-size: 40px">`); document.write(`${value.toLowerCase()} jkl`);document.write(`</div>`)});

let s2:string = "HELLO WORLD";
s2 = s2.toLowerCase();
console.log(s2);

//     – Є “брудна” стрінга let str = ‘ dirty string   ‘ . Почистити її від зайвих пробілів.
//
let s:string = " dirty string   ";
let s1:string = s.trim()// удаляет лишние пробелы из грязной стринги
console.log(s1);
console.log(s.length);
console.log(s1.length);

  // – Напишіть функцію stringToarray(str), яка перетворює рядок на масив слів.
//
//     let str20:string = "Ревуть воли як ясла повні";


function stringToarray(str:string):string[]{
    if (typeof str === "string"){
        const split:string[] = str.split(" ");
        return split;
    }
    return [""];

}
console.log(stringToarray(""));

     // – є масив чисел [10,8,-7,55,987,-1011,0,1050,0] . за допомоги map  перетворити всі об’єкти в масиві на стрінгові.

let arrNumber:number[] = [10,8,-7,55,987,-1011,0,1050,0];
let arrStringnumber:string[] = arrNumber.map((value:number) => {

        let value1:string = `${value}`;

    return value1;
})
console.log(arrStringnumber);


const stringified = arrNumber.map(String);
console.log(stringified);

//     – створити функцію sortNums(array,direction), яка приймає масив чисел, та сортує його від більшого до меншого, або навпаки  – залежно від значення аргументу direction.
//
    let nums:number[] = [11,21,3];

// sortNums(nums,’ascending’) // [3,11,21]
//
// sortNums(nums,’descending’) // [21,11,3]

let arrNumbs:number[] = [ 11,21,3];
function sortNums(arr:number[],direction:string){
    if (direction === "top"){
       return   arr.sort((a,b) => b-a);
    } if (direction === "buttom") {
        return arr.sort((a, b) => a- b);
    }
    return "vvedy prav word";
}

let result:number[]|string = sortNums(arrNumbs, "top");
console.log(result);
let result1 = sortNums(arrNumbs, "buttom");
console.log(result1);
let result2:string|number[] = sortNums(arrNumbs, "5465");
console.log(result2);

// /     – є масив
//
// let coursesAndDurationArray = [
//
//     {title: ‘JavaScript Complex’, monthDuration: 5},
//
// {title: ‘Java Complex’, monthDuration: 6},
//
// {title: ‘Python Complex’, monthDuration: 6},
//
// {title: ‘QA Complex’, monthDuration: 4},
//
// {title: ‘FullStack’, monthDuration: 7},
//
// {title: ‘Frontend’, monthDuration: 4}
//
// ];
//
//  — відсортувати його за спаданням за monthDuration
//
//  — відфільтрувати, залишивши тільки курси з тривалістю понад 5 місяців
//
//  — за допомоги map перетворити кожен елемент на наступний тип {id,title,monthDuration}




type coursType1 = {title: string, monthDuration: number};
type coursType1WithId = coursType & {id: number};

let arrCours:coursType1[] = [

    {title: "JavaScript Complex", monthDuration: 5},

{title: "Java Complex", monthDuration: 6},

{title: "Python Complex", monthDuration: 6},

{title: "QA Complex", monthDuration: 4},

{title: "FullStack", monthDuration: 7},

{title: "Frontend", monthDuration: 4}

];

let sortArr:coursType[] = arrCours.sort((a,b) =>b.monthDuration-a.monthDuration);
console.log(sortArr);


let filterArr:coursType[] = arrCours.filter(value => value.monthDuration >5);
console.log(filterArr);

let newArr:coursType1WithId[] = arrCours.map((value, index) => {
    return    {...value, id: index + 1}

})
console.log(newArr);


// let newArr2:coursType1WithId[] = arrCours.map((value, index) => {
//     value.id = index+1;
//     return value
// })
// console.log(newArr2);

// let newarr4 = arrCours
//     .sort((a,b) =>b.monthDuration-a.monthDuration)
//     .filter(value => value.monthDuration >5)
//     .map((value, index) => {
//     value.id = index+1;
//     return value
// });
//
// console.log(newarr4);

let newarr5:coursType1WithId[] = arrCours
    .sort((a,b) =>b.monthDuration-a.monthDuration)
    .filter(value => value.monthDuration >5)
    .map((value, index) => ({...value, id: index+1}));

console.log(newarr5);


let user =
    {
        name: "Nica",
        age: 18,
        status: true
    };

let userId = {...user, id: 8};
console.log(userId);


// -------------------------------

// описати колоду карт (від 6 до туза без джокерів). Більшу частину колоди можна описати з використанням циклу
//
// Після опису, використовуючи функції масивів:
//
//     – знайти піковий туз
//
//  – всі шістки
//
//  – всі червоні карти
//
//  – всі буби
//
//  – всі трефи від 9 та більше
//
//
//
// Приклад моделі об’єкту карти:
//
// {
//
//     cardSuit: ”, // ‘spade’, ‘diamond’,’heart’, ‘clubs’
//
//     value: ”, // ‘6’-’10’, ‘ace’,’jack’,’queen’,’king’
//
//     color:”, // ‘red’,’black’
//
// }
//
//
//
//
//
//
//
// #EP5I1UUzAX
//
// Взяти описану колоду карт, та за допомогою reduce “упакувати” всі карти по “мастях” в об’єкт
//
// Приклад моделі кінцевого об’єкту
//
// {
//
//     spades:[],
//
//         diamonds:[],
//
//     hearts:[],
//
//     clubs:[]
//
// }
//

// Приклад моделі об’єкту карти:
//
// {
//
//     cardSuit: ”, // ‘spade’, ‘diamond’,’heart’, ‘clubs’
//
//     value: ”, // ‘6’-’10’, ‘ace’,’jack’,’queen’,’king’
//
//     color:”, // ‘red’,’black’
//
// }

const  arrSuits:string[] = ["spade", "diamond", "heart", "clubs"];
const arrValue:string[] = ["6","7","8","9","10","ace","jack","queen","king"];

type cardType = {cardSuit:string; value: string};
let arrCards:cardType[] = [];
for (const arrValueElement of arrValue) {
    for (const arrSuitElement of arrSuits) {
        let card:cardType = {
            cardSuit: arrSuitElement,
            value: arrValueElement,
        };
        arrCards.push(card);
    }
}
console.log(arrCards);
type cardTypeWithColor = cardType & {color:string};
let arrCardColor: cardTypeWithColor[] = arrCards.map(value => (
    {...value, color: (value.cardSuit === "diamond" || value.cardSuit === "heart") ? "red" : "black"

    }
 ));

// for (const arrCard of arrCards) {
//     if (arrCard.cardSuit === "diamond" || arrCard.cardSuit === "heart"){
//         arrCard.color = "red";
//     } else {
//         arrCard.color = "black";
//     }
// }

console.log(arrCards);
// 0
// :
// {cardSuit: 'spade', value: '6', color: red}
// • 	spade — пика
// • 	diamond — бубна
// • 	heart — черва
// • 	clubs — трефа


// – знайти піковий туз

let spadAce:cardTypeWithColor|undefined = arrCardColor.find(value => (value.cardSuit === "spade" && value.value === "ace"));
console.log(spadAce);

// – знайти всі шістки

let sixes:cardTypeWithColor[] = arrCardColor.filter(value => (value.value === "6"));
console.log(sixes);

// знайти – всі червоні карти

let redCards:cardTypeWithColor[] = arrCardColor.filter(value => (value.color === "red"));
console.log(redCards);

// знайти– всі буби

let diamondCards = arrCardColor.filter(value => (value.cardSuit === "diamond"));
console.log(diamondCards);

//знайти – всі трефи від 9 та більше
// ’jack’,’queen’,’king’

let clubsCardsTop9 = arrCardColor.filter(value => (value.cardSuit === "clubs" && (value.value ==="9" || value.value ==="10" || value.value === "ace" || value.value === "ace" || value.value === "jack" || value.value === "queen" || value.value === "king")));
console.log(clubsCardsTop9);

let topValue = ["9","10","ace","jack","queen","king"];
let clubsCardsTop9_1 = arrCardColor.filter(value => (value.cardSuit === "clubs" && topValue.includes(value.value)));
console.log(clubsCardsTop9_1);


//Взяти описану колоду карт, та за допомогою reduce “упакувати” всі карти по “мастях” в об’єкт
// //
// // Приклад моделі кінцевого об’єкту
// //
// // {
// //
// //     spades:[],
// //
// //         diamonds:[],
// //
// //     hearts:[],
// //
// //     clubs:[]
// //
// // }
type deckCardSuitType = {spades: cardTypeWithColor[]; diamonds: cardTypeWithColor[]; hearts: cardTypeWithColor[]; clubs: cardTypeWithColor[]};
const initial: deckCardSuitType = {
    spades: [],
    diamonds: [],
    hearts: [],
    clubs: []
};




let deckCardSuit:deckCardSuitType = arrCardColor.reduce((acc, card:cardTypeWithColor) => {
    if (card.cardSuit === "spade"){
        acc.spades.push(card);
    } else if (card.cardSuit === "diamond"){
        acc.diamonds.push(card);
    } else if (card.cardSuit === "heart"){
        acc.hearts.push(card);
    } else{
        acc.clubs.push(card);
    }
    return acc;

}, initial
)

console.log(deckCardSuit);

// // – Створити функцію конструктор для об’єктів User з полями id, name, surname , email, phone
// //
// // створити пустий масив, наповнити його 10 об’єктами new User(….)
//
//@ts-ignore
class User7877 {
    // id: number;
    // name: string;
    // surname: string;
    // email: string;
    // phone:string;
    //
    // constructor(id: number, name: string, surname: string, email: string, phone: string) {
    //     this.id = id;
    //     this.name = name;
    //     this.surname = surname;
    //     this.email = email;
    //     this.phone = phone;
    // }

constructor(private _id: number, private _name: string, private _surname: string, private _email: string, private _phone: string){} //{такая форма записи  полостью заменяет то что закоментировано вверху. Но только если нам нужен приват. Чтобы обращаться к приватным полям нужно сделать гетеры и сетеры

    get id(): number {
        return this._id;
    }

    set id(value: number) {
        this._id = value;
    }

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        this._name = value;
    }

    get surname(): string {
        return this._surname;
    }

    set surname(value: string) {
        this._surname = value;
    }

    get email(): string {
        return this._email;
    }

    set email(value: string) {
        this._email = value;
    }

    get phone(): string {
        return this._phone;
    }

    set phone(value: string) {
        this._phone = value;
    }
}

// function User88(id:number,name:string,surname:string,email:string, phone:number){
//     this.id = id;
//     this.name = name;
//     this.surname = surname;
//     this.email = email;
//     this.phone = phone;
// }
//
//@ts-ignore
let arrUsers78787 = [];
arrUsers78787.push(new User7877(1, "Nic_a", "Bortkova", "nic@mail", "777-77-77"));
arrUsers78787.push(new User7877(2, "Mic_a", "Nortkova", "mic@mail", "888-88-88"));
arrUsers78787.push(new User7877(3, "Dic_a", "Dortkova", "dic@mail", "333-33-33"));

// //или так
//
let arrUsers_2 = [
    new User7877(1, "Nic", "Dfklk", "nic@fdd", "777-33-2200"),
    new User7877(2, "Mic", "Dfklnmk", "mic@fdd", "773-73-2200"),
    new User7877(7, "Bic", "Dfklnmk", "mic@fdd", "773-73-2200"),
    new User7877(3, "Dic", "Afklnmk", "mic@fdd", "773-78-2200"),
    new User7877(5, "Lic", "Dfklnmk", "mic@fdd", "773-73-2200"),
    new User7877(6, "Tic", "Dfklnmk", "mic@fdd", "773-73-2200"),
    new User7877(8, "Sic", "Dfklnmk", "mic@fdd", "773-73-2200"),
    new User7877(9, "Cic", "Dfklnmk", "mic@fdd", "773-73-2200"),
    new User7877(4, "Jic", "Dfklnmk", "mic@fdd", "773-73-2200"),
    new User7877(10, "Wic", "Dfklnmk", "mic@fdd", "773-73-2200"),
    new User7877(100, "Wic", "Dfklnmk", "mic@fdd", "773-73-2200")
]

// // – Взяти масив з  User[] з попереднього завдання, та відфільтрувати, залишивши тільки об’єкти з парними id (filter)
//
let arrNumberEvenId = arrUsers_2.filter(value => {
    if (value.id%2===0){
        return value;
    }
}
);

console.log(arrNumberEvenId);

// / // – Взяти масив з  User[] з попереднього завдання, та відсортувати його по id. по зростанню (sort)
arrUsers_2.sort((a,b) => a.id-b.id);
console.log(arrUsers_2);


// – створити конструктор для об’єктів Client з полями id, name, surname , email, phone, order (поле є масивом зі списком товарів)
// //
// // створити пустий масив, наповнити його 10 об’єктами Client
//
// function Client (id, name, surname , email, phone, order){
//     this.id = id;
//     this.name = name;
//     this.surname = surname;
//     this.email = email;
//     this.phone = phone;
//     this.order = order;
// }
//
class Client{
    id: number;
    name:string;
    surname:string;
    email:string;
    phone:string;
    order:Product[];


    constructor(id: number, name: string, surname: string, email: string, phone: string, order: Product[]) {
        this.id = id;
        this.name = name;
        this.surname = surname;
        this.email = email;
        this.phone = phone;
        this.order = order;
    }
}
class Product{
    tite:string;
    price:number;

    constructor(tite: string, price: number) {
        this.tite = tite;
        this.price = price;
    }
}

let arrClients1:Client[]  = [];
arrClients1.push(new Client(1, "Nica", "Bortkova", "hjk@khjh", "777-77-77", [{tite:"milk", price: 10 }]));

// – Взяти масив (Client [] з попереднього завдання). Відсортувати його за кількістю товарів в полі order по зростанню. (sort)
//
//
arrClients1.sort((a,b) => a.order.length - b.order.length);
console.log(arrClients1);
//


// // – Створити функцію конструктор, яка дозволяє створювати об’єкти car, з властивостями модель, виробник, рік випуску, максимальна швидкість, об’єм двигуна. додати в об’єкт функції:
// //
// //     — drive () – яка виводить в консоль `їдемо зі швидкістю ${максимальна швидкість} на годину`
// //
// //     — info () – яка виводить всю інформацію про автомобіль в форматі `назва поля – значення поля`
// //
// //     — increaseMaxSpeed (newSpeed) – яка підвищує значення максимальної швидкості на значення newSpeed
// //
// //     — changeYear (newValue) – змінює рік випуску на значення newValue
// //
// //     — addDriver (driver) – приймає об’єкт який “водій” з довільним набором полів, і додає його в поточний об’єкт car
//
// class Car {
//     constructor(model, producer, year, maxspeed, engineVolume) {
//         this.model = model;
//         this.producer = producer;
//         this.year = year;
//         this.maxspeed = maxspeed;
//         this.engineVolume = engineVolume;
//     }
//     drive (){
//         console.log(`їдемо зі швидкістю ${this.maxspeed} на годину`);
//     }
//     info (){
//         for (const argumentsKey in this) {
//             console.log(`${argumentsKey} - ${this[argumentsKey]}`)
//         }
//
//     }
//
//     increaseMaxSpeed (newSpeed){
//      this.maxspeed = this.maxspeed + newSpeed;
//     }
//     changeYear (newValue){
//         if (newValue > 1815)
//         this.year = newValue;
//     }
//
//     addDriver (driver){
//         if (driver) this.driver = driver;
//     }
//
// }
class Car {
    model: string;
    producer: string;
    year: number;
    maxspeed: number;
    engineVolume: string
    driver: any;

    constructor(model: string, producer: string, year: number, maxspeed: number, engineVolume: string, driver?:any ) {
        this.model = model;
        this.producer = producer;
        this.year = year;
        this.maxspeed = maxspeed;
        this.engineVolume = engineVolume;
    }
    drive (){
        console.log(`їдемо зі швидкістю ${this.maxspeed} на годину`);
    }
    info () {
        for (const argumentsKey in this) {
            console.log(`${argumentsKey} - ${this[argumentsKey]}`)
        }
    }

    increaseMaxSpeed (newSpeed:number){
     this.maxspeed = this.maxspeed + newSpeed;
    }
    changeYear (newValue:number){
        if (newValue > 1815)
        this.year = newValue;
    }

    addDriver (driver:any){
        if (driver) this.driver = driver;
    }

}




let car_1 = new Car("volvo", "produsre1", 1988, 150, "20 l");
car_1.drive();
car_1.info();
car_1.increaseMaxSpeed(20);
console.log(car_1.maxspeed);
car_1.changeYear(1977);
console.log(car_1.year);
car_1.addDriver({name: "Nica", age: 22});
console.log(car_1);

// // – створити клас/функцію конструктор попелюшка з полями ім’я, вік, розмір ноги. Створити масив з 10 попелюшок.
// //
// //     Створити об’єкт класу “принц” за допомоги класу який має поля ім’я, вік, туфелька яку він знайшов.
// //
// //     За допомоги циклу знайти, яка попелюшка повинна бути з принцом.
// //
// // ! Додатково, знайти необхідну попелюшку за допомогою функції масиву find та відповідного колбеку
//
// class Cinderella{
//     constructor(name, age, footSize) {
//         this.name = name;
//         this.age = age;
//         this.footSize = footSize;
//     }
// }
//
class Cinderella {
    name: string;
    age: number;
    footSize: number;

    constructor(name: string, age: number, footSize: number) {
        this.name = name;
        this.age = age;
        this.footSize = footSize;
    }
}


let cinderellas:Cinderella[] = [
    new Cinderella("1Lin", 17, 35),
    new Cinderella("2Vin", 18, 36),
    new Cinderella("3Hin", 27, 37),
    new Cinderella("4Kin", 37, 38),
    new Cinderella("5Cin", 22, 39),
    new Cinderella("6Yin", 23, 40),
    new Cinderella("7Gin", 25, 37),
    new Cinderella("8Din", 24, 39),
    new Cinderella("9Pin", 27, 34),
    new Cinderella("10Xin", 18, 37),
]
//
// class Prince{
//     constructor(name, age, shoeFoundSize) {
//         this.name = name;
//         this.age = age;
//         this.shoeSize = shoeFoundSize;
//     }
// }
class Prince{
    name:string;
    age:number;
    shoeFoundSize:number;

    constructor(name: string, age: number, shoeFoundSize: number) {
        this.name = name;
        this.age = age;
        this.shoeFoundSize = shoeFoundSize;
    }
}

let prince = new Prince("Dik", 30, 34);

console.log(cinderellas);
console.log(prince);

for (const cinderellElement of cinderellas) {
    if (cinderellElement.footSize === prince.shoeFoundSize){
        console.log(cinderellElement)
    }
}
//
let trueCinderella:Cinderella|undefined = cinderellas.find(value => value.footSize === prince.shoeFoundSize);
console.log(trueCinderella);

//
//
//
// // Через Array.prototype. створити власний foreach, filter
//
// cinderellas.forEach((value, index, array) => {
//     console.log(value);
//     console.log(index);
//     console.log(array)
//
// }
// )
declare global {

    interface Array<T>{
    myForeach: (cb: (value:T, index?:number, arr?:any[]) => void) => void;
    }
}

Array.prototype.myForeach = function (cb):void{
    for (let i = 0; i<this.length; i++){
        cb(this[i],i, this);
    }
}

let arr33 = new Array(10,20,30);
arr.myForeach((value, index, array) => console.log(value, index, array));


//filter

declare global {

    interface Array<T>{
        myFilter: (cb: (value:T, index:number, arr:any[]) => boolean) => T[];
    }
}
Array.prototype.myFilter = function (cb){
    let arrF = [];
    for (let i = 0; i<this.length; i++){
        if (cb(this[i],i, this)){
            arrF.push(this[i]);
        }
    }
    return arrF;
};

let arr_2 = arr.myFilter(value => value>10);
console.log(arr_2);

let arr_3 = arr.myFilter(((value, index) => value>10 && index>1));
console.log(arr_3);



// // за допомогою map перетворити кожен елемент на наступний тип {id,title,monthDuration
// //
// //     Зробити все ВИКЛЮЧНО за допомогою інлайн конструкції
//
let coursesAndDurationArray1 = [

    {title: "JavaScript Complex", monthDuration: 5},

{title: "Java Complex", monthDuration: 6},

{title: "Python Complex", monthDuration: 6},

{title: "QA Complex", monthDuration: 4},

{title: "FullStack", monthDuration: 7},

{title: "Frontend", monthDuration: 4}

];
interface Cours_11 {
title: string;
monthDuration: number;
}

interface Cours_12 extends Cours_11{
    id: number;
}


let i7 = 0;
// coursesAndDurationArray.map(value =>
// {
//     i++;
//     value.id = i;
//     return value;
// });
// console.log(coursesAndDurationArray);

let newArr77:Cours_12[] = coursesAndDurationArray.map<Cours_12>((course:Cours_11, index:number) => ({...course, id: index + 1}));//	Круглые скобки важны: без них  интерпретировалось бы как тело функции, а не как объектный литерал.
// • 	Скобки “говорят”: это выражение, верни этот объект.

// console.log(coursesAndDurationArray.map((course, index) => {
//     course.id = index + 1;
//     return course;
// }));;
// console.log(newArr);
// console.log(coursesAndDurationArray);

interface IN {
    name:string;
    age: number;
}
interface INWithId extends IN{
    id:number;
}
let example:IN = {name: "Nica", age:27};
let newExamle:INWithId = {...example, id:1};
console.log(example);
console.log(newExamle);

let coursesAndDurationArrayWithID:Cours_12[] = coursesAndDurationArray.map<Cours_12>((courses:Cours_11, index:number):Cours_12 => ({...courses,id:index+1}));

console.log(coursesAndDurationArrayWithID);
console.log(coursesAndDurationArray);



// Створити функцію, яка робить глибоку копію об’єкта.
//
// Додати перевірки на undefined, null, NaN.
//
// Подумати і реалізувати логіку, в якій кінцевий об’єкт буде мати функції, які в нього були до цього моменту.

type FunctionClonObject = {functionClone: Function; key: string};
function cloner<T>(obj:T):T {
    if (obj) {
        let functions:FunctionClonObject[] = [];
        for (const key in obj) {
            if (typeof obj[key] === 'function') {
                const functionClone = (obj[key] as Function).bind({});
                functions.push({functionClone, key});
            }
        }
        const cloneObj:T = JSON.parse(JSON.stringify(obj));
        for (const func of functions) {
            (cloneObj as any)[func.key] = func.functionClone;
        }

        // console.log(cloneObj);
        return cloneObj;

    }

    throw new Error('!!!!!');

}


type exampleType = {name:string; age: number;  greeting1227: () => void;
    foo: () => void;}
let example12:exampleType = {
    name:"Nic",
    age: 27,
    greeting1227 (){
        console.log("Hi");
    },
    foo (){
        console.log("JJJJ")
    }
};
console.log(example12);
let copy:exampleType = cloner(example12);
console.log(copy);
console.log(copy.foo === example12.foo);
copy.foo();
example12.foo();
copy.greeting1227();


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