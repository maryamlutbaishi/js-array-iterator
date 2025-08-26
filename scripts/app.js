
// Inventors
const inventors = [
  { first: 'Albert', last: 'Einstein', year: 1879, passed: 1955 },
  { first: 'Isaac', last: 'Newton', year: 1643, passed: 1727 },
  { first: 'Galileo', last: 'Galilei', year: 1564, passed: 1642 },
  { first: 'Marie', last: 'Curie', year: 1867, passed: 1934 },
  { first: 'Johannes', last: 'Kepler', year: 1571, passed: 1630 },
  { first: 'Nicolaus', last: 'Copernicus', year: 1473, passed: 1543 },
  { first: 'Max', last: 'Planck', year: 1858, passed: 1947 },
  { first: 'Katherine', last: 'Blodgett', year: 1898, passed: 1979 },
  { first: 'Ada', last: 'Lovelace', year: 1815, passed: 1852 },
  { first: 'Sarah E.', last: 'Goode', year: 1855, passed: 1905 },
  { first: 'Lise', last: 'Meitner', year: 1878, passed: 1968 },
  { first: 'Hanna', last: 'Hammarström', year: 1829, passed: 1909 },
];
// People
const people = [
  'Becker, Carl',
  'Beckett, Samuel',
  'Beddoes, Mick',
  'Beecher, Henry',
  'Beethoven, Ludwig',
  'Begin, Menachem',
  'Belloc, Hilaire',
  'Bellow, Saul',
  'Benchley, Robert',
  'Benenson, Peter',
  'Ben-Gurion, David',
  'Benjamin, Walter',
  'Benn, Tony',
  'Bennington, Chester',
  'Benson, Leana',
  'Bent, Silas',
  'Bentsen, Lloyd',
  'Berger, Ric',
  'Bergman, Ingmar',
  'Berio, Luciano',
  'Berle, Milton',
  'Berlin, Irving',
  'Berne, Eric',
  'Bernhard, Sandra',
  'Berra, Yogi',
  'Berry, Halle',
  'Berry, Wendell',
  'Bethea, Erin',
  'Bevan, Aneurin',
  'Bevel, Ken',
  'Biden, Joseph',
  'Bierce, Ambrose',
  'Biko, Steve',
  'Billings, Josh',
  'Biondo, Frank',
  'Birrell, Augustine',
  'Black, Elk',
  'Blair, Robert',
  'Blair, Tony',
  'Blake, William',
];
// Travel Methods
const travelMethods = [
  'car',
  'car',
  'truck',
  'truck',
  'bike',
  'walk',
  'car',
  'van',
  'bike',
  'walk',
  'car',
  'van',
  'car',
  'truck',
];
// Devs
const devs = [
  { name: 'Alex', year: 1988 },
  { name: 'Dani', year: 1986 },
  { name: 'Matt', year: 1970 },
  { name: 'Wes', year: 2015 },
];
// Comments
const comments = [
  { text: 'Love this!', id: 523423 },
  { text: 'Super good', id: 823423 },
  { text: 'You are the best', id: 2039842 },
  { text: 'Ramen is my fav food ever', id: 123523 },
  { text: 'Nice Nice Nice!', id: 542328 },
];

// Exercise 1: Array.prototype.filter():
const OldInventors= inventors.filter(function(oneInventor){
    if(  oneInventor.year >1500 && oneInventor.year < 1599){
        return true
    }
})
// Exercise 2: Array.prototype.map():
console.log('Exercise 1 my result: ', OldInventors);

const inventorNames=inventors.map(function(oneInventor){
    return{
        first: oneInventor.first,
        last: oneInventor.last
    }

})
    
console.log('Exercise 2 my result: ', inventorNames);
// Exercise 3: Array.prototype.sort():
const sortedByBirthYear = inventors.sort(function(a,b){
    return a.year-b.year
})
console.log('Exercise 3 my result: ', sortedByBirthYear);

// Exercise 4: Array.prototype.find():
 const inventorNamedAda=inventors.find(function(oneIteam){
    return oneIteam.first='Ada'
 })

console.log('Exercise 4 my result: ', inventorNamedAda);

// Exercise 5: Array.prototype.map():
const firstLast =people.map(function(name){
    const part=name.split(',')
    return `${part[1] } ${part[2]}`
})

console.log('Exercise 5 my result: ', firstLast);

// Exercise 6: Array.prototype.some():
const isAdultPresent =devs.some((one)=>{
  age=2025-one.year
  if(age>=18){
    return true
  }else{
    return false
  }
})

console.log('Exercise 6 my result: ', isAdultPresent);
// Exercise 7: Array.prototype.every()
const isEveryone19OrOlder = devs.every((one)=>{
  age=2025-one.year
  if(age>=19){
    return true
  }else{
    return false
  }
})

console.log('Exercise 7 my result: ', isEveryone19OrOlder);

// Exercise 8: Array.prototype.find()
const commentById = comments.find(comment=>{
  if (comment.id===823423){
    return comment
  }
})

console.log('Exercise 8 my result: ', commentById);

// Exercise 9: Array.prototype.findIndex()
const idx = comments.findIndex(comment=>{
  if (comment.id===123523){
    return comment
  }
})

console.log('Exercise 9 my result: ', idx);
