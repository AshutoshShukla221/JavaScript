const name="Ashutosh"
const repocount=4

// console.log(name+repocount+"value")
// 
//This type of String Embedding is not preffered instead we prefer String Interpolation



//String Interpolation

console.log(`Hello my name is ${name} and my repo count is ${repocount}`)

//String Creation

const goodName=new String("Ashutosh Shukla")

console.log(goodName)


console.log(goodName[0])
console.log(goodName.__proto__
)

console.log(goodName.length)

console.log(goodName.toLowerCase())

console.log(goodName.toUpperCase())

console.log(goodName.italics())

console.log(goodName.charAt(5))
console.log(goodName.indexOf('h'))

const newName="Ashu-Shukla"

const newSubString=newName.substring(0,5)

console.log(newSubString)

const revString=newName.slice(-5,10)

console.log(revString)

const stringInput='     mohit  '

console.log(stringInput)
console.log(stringInput.trim())


const url= "https://times%20ofindia.indiatimes.com/"

console.log(url.replace('%20','-'))

console.log(url.includes('russia'))

const myIntro = 'Ashutosh-Shukla-is-a-Student'

console.log(myIntro.split('-'))




