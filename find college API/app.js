//CODE of COLLeges on INDIA
// let url ="http://universities.hipolabs.com/search?name=india";
// let btn = document.querySelector("button");
// btn.addEventListener("click",async ()=>{
//   let input=document.querySelector("input").value;
//   let value= await get();
//   let states = value.filter(uni => uni["state-province"] === input);
//   let ul=document.querySelector("ul");
//   ul.innerHTML = "";
//   for(state of states){
//     let li=document.createElement("li");
//     li.innerText=state.name;
//     ul.appendChild(li);
//   }
//   if(ul.innerHTML === ""){
//     let li = document.createElement("li");
//     li.innerText="No Data Available"
//     let li2 = document.createElement("li");
//     li2.innerText="Sorry!";
//     ul.appendChild(li);
//     ul.appendChild(li2);
//     ul.classList.add("end");
//   }
// });

// async function get(state) {
//   try{
//     let result=await axios.get(url);
//     return result.data;
//   }
//   catch(e){
//     console.log("error in loading is:",e);
//   }
// };


//CODE of COLLeges on World
let url ="http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");

btn.addEventListener("click",async ()=>{
  let input=document.querySelector("input").value;
  let values= await get(input);
  console.log(values);
  let ul=document.querySelector("ul");
  ul.innerHTML = "";
  for(value of values){
    let li=document.createElement("li");
    li.innerText=value.name;
    ul.appendChild(li);
  }
  if(ul.innerHTML === ""){
    let li = document.createElement("li");
    li.innerText="No Data Available"
    let li2 = document.createElement("li");
    li2.innerText="Sorry!";
    ul.appendChild(li);
    ul.appendChild(li2);
    ul.classList.add("end");
  }
});

async function get(input) {
  try{
    let result=await axios.get(url+input);
    return result.data;
  }
  catch(e){
    console.log("error in loading is:",e);
  }
};
