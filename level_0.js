// lv0 (必做) : 通过解构赋值的方式获取对象中所有属性 
const person = {
    name: '小明',
    age: 18,
    address: {
        city: 'ChongQing',
        area: 'RedRock'
    },
    title: ['student', { year: 2025, title: 'GoodStudent' }]
}
let { name, age } = person
year = age
let { address: { city, area: mountain } } = person
let { title: [title1] } = person
let { title: [, title2] } = person

console.log(name) // 小明
console.log(year) // 18
console.log(city) // ChongQing
console.log(mountain) // RedRock
console.log(title1) // student
console.log(title2) // GoodStudent