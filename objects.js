const book = {
    title: "Мастер и Маргарита",
    author: "Булгаков М. А.",
    year: 1967 ,
    pages: 480,
    availavel: true,

    info(){
        return `${this.title}, ${this.author}, ${this.year} г., ${this.pages} стр`
    }
}

console.log(book.info())

const {title, author, rating = 0} = book
console.log(`Название : ${title}`)
console.log(`Автор : ${author}`)
console.log(`Рейтинг : ${rating}`)


const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]

const PassedName = students.filter(burmalda => burmalda.passed == true)
const vivod = PassedName.map(burmalda => `Сдали экзамен: ${burmalda.name}`)
console.log(vivod)

const bestStudent = students.find(burmalda2 => burmalda2.grade > 4.5 )
console.log(bestStudent)

const avg = students.reduce((acc, n) => acc + n.grade, 0) / students.length
console.log(avg)

function mergeUsers(user1, user2){
    return {...user1, ...user2}
}

const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }

console.log(mergeUsers(u1, u2))


function countByField(arr, field){
    const res = {}

    for (const i of arr){
        const value = i[field]

        res[value] = (res[value] || 0) + 1
    }
    return res
}

console.log(countByField(students, "passed"))