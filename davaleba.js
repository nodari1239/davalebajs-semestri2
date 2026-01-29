let car = {
    brand:"bmw",
    horsepower:500,
    model:129810,
    color:"black"
}
let {brand:h , model:s, ...others}=car
console.log(h);
console.log(others);


let  defaultSettings = [1 ,2 ,3 ,4 ,5 ,6]
let userSetting = [3, 4, 24 ,234 ,234 ,12]
let hahasettings = [...defaultSettings , ...userSetting]
console.log(hahasettings);

function total(...numbers){
    console.log(numbers.reduce((a,b) => a + b, 0))
}
total(1 ,1 , 2 ,12 ,12);
