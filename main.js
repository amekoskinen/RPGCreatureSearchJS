const searchInput = document.getElementById("search-input");
const searchButton =document.getElementById("search-button");

async function getCreatures(input) {
  const url = `https://rpg-creature-api.freecodecamp.rocks/api/creature/${input}`
  try{
    const response = await fetch(url);
    const result = await response.json();
    console.log(result)
  if (!result){
      alert("Creature not found")
  }
  else{
      addSkills(input, result);
  }
  }
  catch(error){
    alert("Creature not found")
    console.log(error);
  }
}

const checkIds = (input, data) =>{
  for (let i=0; i<data.length; i++){
    if(input == data.id){
      return i+1;
    }
  }
}
const checkNames = (input, data) =>{
  for (let i=0; i<data.length; i++){
    if(input.toLowerCase() == data[i].name.toLowerCase()){
      return input;
    }
  }
}
const addSkills = (id,data) => {
  document.getElementById("creature-name").innerText=`${data.name}`;
  document.getElementById("creature-id").innerText=`#${data.id}`;
  document.getElementById("weight").innerText=`Weight: ${data.weight}`;
  document.getElementById("height").innerText=`Height: ${data.height}`;
  const {types} = data;
  for (let i=0; i<types.length; i++){
    document.getElementById("types").innerHTML+=`<p>${types[i].name.toUpperCase()}</p>`;
  }
  const {stats} = data; 
  console.log(stats)
  document.getElementById("hp").innerText=`${stats[0].base_stat}`
  document.getElementById("attack").innerText=`${stats[1].base_stat}`
  document.getElementById("defense").innerText=`${stats[2].base_stat}`
  document.getElementById("special-attack").innerText=`${stats[3].base_stat}` 
  document.getElementById("special-defense").innerText=`${stats[4].base_stat}` 
  document.getElementById("speed").innerText=`${stats[5].base_stat}`  



}
const reset = () => {
  document.getElementById("creature-name").innerText="";
  document.getElementById("creature-id").innerText="";
  document.getElementById("weight").innerText=``;
  document.getElementById("height").innerText=``;
  document.getElementById("types").innerText=``;
  document.getElementById("hp").innerText=``
  document.getElementById("attack").innerText=``
  document.getElementById("defense").innerText=``
  document.getElementById("special-attack").innerText=`` 
  document.getElementById("special-defense").innerText=`` 
  document.getElementById("speed").innerText=``  
}


searchButton.addEventListener("click", () =>{
  reset();
  getCreatures(searchInput.value);
})