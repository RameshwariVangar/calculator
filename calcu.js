let btns = document.querySelectorAll(".smalldiv");
for(btn of btns){
    btn.addEventListener("click", btnpress);
}


function btnpress(){
    if(text.innerText == "Enter"){
           text.innerText = "";
    }
    let btn = this;
    colorchange(btn);
    let tapbtn = btn.getAttribute("id");
    let lastchar = text.innerText.slice(-1);
    console.log(lastchar);
    if(((tapbtn.includes("*"))||(tapbtn.includes("+"))||(tapbtn.includes("/"))||(tapbtn.includes("-"))) && 
    ((lastchar.includes("*"))||(lastchar.includes("+"))||(lastchar.includes("-"))||(lastchar.includes("/"))))
    {    
        text.innerText = text.innerText.slice(0,-1) + tapbtn;
    }
    else{
    text.innerText += tapbtn;}

}

function colorchange(btn){
    btn.classList.add("colorchange");
    setTimeout( function(){
   btn.classList.remove("colorchange");
    },500);
}
let text =  document.querySelector(".div1b h2");
let anstext = document.querySelector(".div1s h2");

let calcu = document.querySelector(".equalto");
calcu.addEventListener("click", function(){
    colorchange(calcu);
     let lastchar = text.innerText.slice(-1);
    if((lastchar.includes("*"))||(lastchar.includes("+"))||(lastchar.includes("-"))||(lastchar.includes("/")))
    {
        alert("OOPs! Wrong Input. Plz Enter the Write Input");
        text.innerText = "Enter";
        anstext.innerText = "Ans";
    }
    else{
     
    anscalcu(); }
    
});

function anscalcu(){
  let ans = eval(text.innerText);
     anstext.innerText = ans; 
}


let back = document.querySelector(".backspace");
    back.addEventListener("click",function(){
    
         console.log(text.innerText);
         console.log(anstext.innerText);
        colorchange(back);
        if(!(text.innerText == "Enter")){
        text.innerText = text.innerText.slice(0,-1);
        if(text.innerText === ""){
            anstext.innerText ="Ans";
            text.innerText ="Enter";
        }
    }
    });




