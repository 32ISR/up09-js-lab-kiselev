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

const men15000 = products.filter(burmalda => burmalda.price < 10000)
const vivod2 = men15000.map(burmalda => `Товары меньше 10000: ${burmalda.name}`)
console.log(vivod2)
const vivod3 = products.map(burmalda2 => `Товар: ${burmalda2.name}`)
console.log(vivod3)
const sumProduct = products.reduce((acc, burmalda3) => acc + burmalda3.price, 0)
console.log(`Сумма всеx товаров ${sumProduct}`)

const nums = [12, 45, 7, 33, 18]

console.log(nums.some(n1 => n1 > 40))
console.log(nums.every(n1 => n1 > 5))
