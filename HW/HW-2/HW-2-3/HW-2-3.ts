

// / – Створити масив з 10 об’єктами, які описують сутніть “користувач”. Поля: name, username,password. Вивести в консоль пароль кожного користувача
// let users = [
//     {
//         name: "ivan",
//         username: "vano",
//         password: "pas1"
//     },
//
//     {
//         name: "ivan2",
//         username: "vano2",
//         password: "pas2"
//     },
//
//     {
//         name: "ivan3",
//         username: "vano3",
//         password: "pas3"
//     },
//
//     {
//         name: "ivan4n",
//         username: "vano4",
//         password: "pas4"
//     },
//
//     {
//         name: "ivan5",
//         username: "vano5",
//         password: "pas5"
//     },
//
//     {
//         name: "ivan6",
//         username: "vano6",
//         password: "pas6"
//     },
//
//     {
//         name: "ivan7",
//         username: "vano7",
//         password: "pas7"
//     },
//
//     {
//         name: "ivan8",
//         username: "vano8",
//         password: "pas8"
//     },
//
//     {
//         name: "ivan9",
//         username: "vano9",
//         password: "pas9"
//     },
//
//     {
//         name: "ivan10",
//         username: "vano10",
//         password: "pas10"
//     }
//     ];
// console.log(users[0].password, users[1].password, users[2].password, users[3].password, users[4].password, users[5].password, users[6].password, users[7].password, users[8].password, users[9].password);

type UserType = {name:string; username:string; password:string};
let arrUsers:UserType[] = [
    {
        name: "ivan",
        username: "vano",
        password: "pas1"
    },

    {
        name: "ivan2",
        username: "vano2",
        password: "pas2"
    },

    {
        name: "ivan3",
        username: "vano3",
        password: "pas3"
    },

    {
        name: "ivan4n",
        username: "vano4",
        password: "pas4"
    },

    {
        name: "ivan5",
        username: "vano5",
        password: "pas5"
    },

    {
        name: "ivan6",
        username: "vano6",
        password: "pas6"
    },

    {
        name: "ivan7",
        username: "vano7",
        password: "pas7"
    },

    {
        name: "ivan8",
        username: "vano8",
        password: "pas8"
    },

    {
        name: "ivan9",
        username: "vano9",
        password: "pas9"
    },

    {
        name: "ivan10",
        username: "vano10",
        password: "pas10"
    }
    ];
console.log(arrUsers[0]?.password, arrUsers[1]?.password, arrUsers[2]?.password, arrUsers[3]?.password, arrUsers[4]?.password, arrUsers[5]?.password, arrUsers[6]?.password, arrUsers[7]?.password, arrUsers[8]?.password, arrUsers[9]?.password);