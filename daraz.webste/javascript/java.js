let boxes= document.querySelectorAll(".box");
let button=document.querySelector("#reset");
let newbutton= document.querySelector("#new-btn");
let msgcontainer= document.querySelector(".msg-container");
let msg= document.querySelector("#msg");

let turno=true; // palyerx playero

const winpatterns=[
    [0, 1 , 2],
    [0, 3, 6],
    [0, 4, 8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetgame=()=>{
    turno=true;
    enableboxes();
    msgcontainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", ()=>{
        
        if (turno){
            //pllayer 0
            box.innerText="o";
         turno=false;
        }else{
            //playerx
            box.innerText="x";
            turno=true;
        }
      box.disabled=true;
    checkwinner();

  });
});


const disibleboxes= ()=>{
    for(let box of boxes){
        box.disabled =true;
    }
};

const enableboxes= ()=>{
    for(let box of boxes){
        box.disabled =false;
        box.innerText="";
    }
};



const showwinner =(winner) => {
msg.innerText = ` congraulations, winner is ${winner}`;
msgcontainer.classList.remove("hide");
disibleboxes();
}
const checkwinner= ()=>{
    for( let pattern of winpatterns){
        // console.log(pattern[0],pattern[1], pattern[2]);
    let pos1value= boxes[pattern[0]].innerText;
    let pos2value=  boxes[pattern[1]].innerText;
    let pos3value= boxes[pattern[2]].innerText;

    if (pos1value != "" && pos2value !="" && pos3value != ""){
        if ( pos1value==pos2value && pos2value==pos3value){
            console.log("winner" ,pos1value)
            showwinner(pos1value);

        }
    }

    }
};

newbutton.addEventListener("click", resetgame);
button.addEventListener("click", resetgame);

