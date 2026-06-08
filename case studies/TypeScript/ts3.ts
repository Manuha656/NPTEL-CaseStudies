let city: string = "Hyd";
let temp: number = 23;
let isRaining:boolean = false;
function weatherReport(city: string,temp: number,isRaining: boolean): void{
    console.log(`In ${city}, it is ${temp}°C. Is it raining? ${isRaining}`)
}

weatherReport(city, temp, isRaining);