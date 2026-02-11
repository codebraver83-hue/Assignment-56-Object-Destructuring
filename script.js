let user={
    name:"Majed",
    age:"18",
    city:"New York"
}

let {name,age,city}=user;

document.getElementById("name").innerHTML="Name: " + name;
document.getElementById("age").innerHTML="Age: " + age;
document.getElementById("city").innerHTML="City: " + city;