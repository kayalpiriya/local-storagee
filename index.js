function saveName(){
    let name=document.getElementById(`nameInput`).value;
    localStorage.setItem(`Name`,name);
 }
 function getName(){
    const save=localStorage.getItem(`Name`)

   document.getElementById("output").textContent=save;
}

function clearStorage(){
    localStorage.removeItem(`Name`);
    document.getElementById("output").textContent= "no output"
}