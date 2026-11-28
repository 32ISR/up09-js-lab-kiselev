const ocenki = [4, 5, 3, 5, 2, 4, 5, 3]
const sumOcenki = ocenki.reduce((acc, n) => acc + n, 0)
const srOcenki = sumOcenki/8
console.log(srOcenki.toFixed(2))

const moreThree = ocenki.filter(n => n > 3)
const vivod = moreThree.map(n => `Оценка: ${n}`)
console.log(vivod)

const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"]
fruits.sort()
console.log(fruits.join(", "))

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]

const more15000 = ocenki.filter(n => n > 3)
