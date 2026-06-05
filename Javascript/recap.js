let person1 = "white"

if (person1 = "red") {
    console.log("Red is the color of blood")
}
else if (person == "black") {
    console.log ("Black is the color of emptiness")
}
else if (person1 !== undefined){
    console.log("no favourite color")
}

let vegetables = [ "lettuce", "tomato", "avocado", "carrot"]
for(let i = 0; i < vegetables.length ; i++) {
    console.log ((i+1) + "." + vegetables[i])
}
if ( vegetables[3] === "carrot" || vegetables[2] === "avocado") {
    console.log("Yes there is a " + vegetables[3] + "s" + " and there are " + vegetables[2]+  "es")
}
