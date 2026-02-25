const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function ask(question){
    return new Promise((resolve) => {
        rl.question(question,resolve)
    })
}

async function place(){
    const place = await ask("Enter a country: ")

    if(place === ""){
        console.log("Invaild country")
        return null
    }

    return place
}

const result = async (place) => {
    try{
        const URL = `https://restcountries.com/v3.1/name/${place}`

        const response = await fetch(URL)

        if(!response.ok){
            throw new Error(`HTTP status code ${response.status}`)
        }

        const data = await response.json()
        const country = data[0]
        console.log(`Country: ${country.name.common}`)
        console.log(`Capital: ${country.capital?.[0] ?? "N/A"}`)
        console.log(`Population: ${country.population}`)
        console.log(`Region: ${country.region}`)

        const currencyKey = Object.keys(country.currencies)[0]
        console.log(`Currency: ${country.currencies[currencyKey].name}`)
    }catch(error){
        console.log(error.message)
    }
}

async function flow(){
    const country = await place()

    if(country === null){
        rl.close()
        return
    }

    await result(country)
    return
}

flow()