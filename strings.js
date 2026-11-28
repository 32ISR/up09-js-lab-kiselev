const sentence = "  javascript — это просто!  "
console.log(sentence.trim().toUpperCase().slice(0))

const firstname = "Иванов Иван"
const group = "ИСР-21"
const srbal = "4.75"
console.log(`Студент: ${firstname}, группа: ${group}, средний бал: ${srbal}`)

const data = "2025-03-15"
const split = data.split("-")
console.log(`${split[2]}-${split[1]}-${split[0]}`)

const check = "Node.js разработчик"

console.log(check.startsWith("Node.js"))
console.log(check.endsWith("разработчик"))

console.log("42".padStart(8, "0")) 
