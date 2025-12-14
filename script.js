const nameInput=document.querySelector("#nom");
const quantityInput=document.querySelector("#quantite");
const btnAdd=document.querySelector("#addBtn");
const listArticle=document.querySelector("#list");
const videmsg=document.querySelector("#msg");
const total=document.querySelector("#total");

btnAdd.addEventListener("click",handleClick);

function handleClick(){
    let qty=parseInt(quantityInput.value);
    if(nameInput.value==="" || isNaN(qty)){
        alert("Tout les champs sont obligatoires");
        return;
    }
    const nouvArticle=document.createElement("li");
    const nom=document.createElement("span");
    const quantite=document.createElement("span");
    nom.textContent=nameInput.value+" ";
    quantite.textContent=qty;
    const plus=document.createElement("button");
    const moins=document.createElement("button");
    plus.textContent="+";
    plus.addEventListener("click",()=>{
        qty++;
        quantite.textContent=qty;
    })
    moins.addEventListener("click",()=>{
        if(qty>1){
            qty--;
            quantite.textContent=qty;
        }
    })
    moins.textContent="-";
    nouvArticle.appendChild(nom);
    nouvArticle.appendChild(quantite);
    nouvArticle.appendChild(plus);
    nouvArticle.appendChild(moins);
    listArticle.appendChild(nouvArticle);
    nameInput.value = "";
    quantityInput.value = "";
    videmsg.textContent="";
    calcultotal();
}

function calcultotal(){
    let t = 0;
    const items = listArticle.children;
    for (let i = 0; i < items.length; i++) {
        t++;
    }
    total.textContent = `Total : ${t} articles`;
}