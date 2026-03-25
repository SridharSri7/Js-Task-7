

// Task-1

let input1 = " naveen kumar "

let output = (name) => name.trim().replace(" ","_").toUpperCase();

console.log(output(input1));

// Task-2

let Email = "test@gmail.com"

let condition = (mail) => {
    return mail.includes("@") && mail.endsWith(".com") ? "Valid Email" : "Invalid Email";
}
console.log(condition(Email));

// Task-3

let input2 = "javascript is very powerful language"

let output2 = (define) => {
    return define.split(" ").length;
    
}
console.log(output2(input2));

// Task-4

let input3 = "python python developer"

let newword = "javascript"

let result = (input,newword) => {
    let words = input.split(" ")
    if(words[1] === "python"){
        words[1] = newword
    }
    return words.join(" ")
}
console.log(result(input3,newword));

// Task-5
let givenpassword = "Abc12345"
let PasswordStrength = (password)=> {
    const minLength = password.length >= 8;
    const upcase = /[A-Z]/ .test(password)
    const lowcase = /[a-z]/ .test(password)
    const num = /[0-9]/ .test(password)

    return minLength && upcase && lowcase && num ? "strong" : "weak" ;

}            
console.log(PasswordStrength(givenpassword));

// Task-6

let input4 = "hello"
let output4 = (input) => {
    return input.split("").reverse().join("")
}
console.log(output4(input4));

// Task-7

let date = 14
let year = 2004
let month = 5

let data = new Date()

let weekdays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]

let findDay = (data.getDay())

data.setDate(year)
data.getMonth(month-1)
data.getFullYear(year)

console.log(weekdays[findDay]);

// Task-8


const startclock = () => {
    setInterval(() => {
        const now = new Date()
        const hours = String(now.getHours())
        const minutes = String(now.getMinutes())
        const seconds = String(now.getSeconds())


        const time = `${hours}:${minutes}:${seconds}`
        console.log(time);
        
    },1000)
}

// startclock()

// Task-9

const datediff = (date1,date2) => {
    const d1 = new Date(date1)
    const d2 = new Date(date2)

    const difftime = Math.abs(d2-d1)

    const diffdays = Math.ceil(difftime / ( 1000*60*60*24))

    return diffdays
}

console.log(datediff("2026-03-25", "2026-03-20"));

// Task-10

let input6 = "javascript"

let final = (inp) => {
    const freq = {}
    
    for (let char of inp){
        if(freq[char]){
            freq[char] += 1
        }else{
            freq[char] =1
        }
    }
    return freq
}
console.log(final(input6));
