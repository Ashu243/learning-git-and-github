const age = 25

const name1 = 'Ashu'
// const name = 'Ashu' it will show deprecated -- it means that it is available for now but not recommend to use it anymore.
// because in javascript there is already a built in global property property called window.name

function sayhello(){
    console.log(`hello ${name1}`)
}
sayhello()

function isAdult(age){
    if(age>18){
        console.log('you are an adult')
    } else{
        console.log('you are a minor')
    }
}

isAdult(age)