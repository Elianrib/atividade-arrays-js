let frutas=["maçã","banana","laranja"]
for (let i=0; i < frutas.length; i++){
    console.log(frutas[i]);}

for (let i = frutas.length-1; i>=0; i--){
    console.log(frutas[i]);}

console.log("------------------------------------------------------------------")

for (let i in frutas){
    console.log(i,frutas[i]);
}

for (let fruta of frutas) {
    console.log(fruta);
}

