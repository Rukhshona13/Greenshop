
import { cartL ,arr} from "../../src/cartLogic.js";
import { get } from "../../src/js/api.js";
let box = document.querySelector(".box");
let scan = document.querySelector(".scan");

let page=1

scan.onclick=()=>{
  location.href="../../src/camera.html"
}



// =================ShowUsers========================
export function showUsers(data = []) {
  box.innerHTML = data.length > 0 ? "" : `<h1>No products in stock</h1>`;

  data.forEach((user) => {
    let card = document.createElement("div");
    card.innerHTML = `
    <div class="flex flex-col items-center relative group">
    <img src="${user.thumbnail}" alt="" class="a w-[258px] object-cover h-[300px]" >


<div class="btns flex items-center gap-[25px] absolute bottom-[1px]    opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
<img src="../../Images/Vector (2).png" alt="" class="w-[25px] cursor-pointer transition-transform duration-200 hover:scale-125 cart">
<img src="../../Images/heart 1.png" alt="" class="w-[20px] cursor-pointer transition-transform duration-200 hover:scale-125">
<img src="../../Images/Vector (1).png" alt="" class="lupa w-[20px] cursor-pointer transition-transform duration-200 hover:scale-125">
</div>
    </div>

<p class="text-[#3D3D3D] ">${user.title}</p>
<p class="font-medium text-[18px] text-[#46A358]" >$${user.price}</p>

`;
let a=card.querySelector(".a")
let lupa=card.querySelector(".lupa")
let cart=card.querySelector(".cart")
cart.onclick=()=>{
cartL()
arr(user)
}



a.classList.add("hover:shadow-xl", "hover:scale-103","hover:border-t-2","hover:border-[#46A358]");


lupa.onclick=()=>{
  localStorage.setItem("pInfo",JSON.stringify(user))
  location.href="../../src/info/info.html"
}

    box.append(card);
  });
}







import { selectS } from "../../src/js/api.js";
document.querySelectorAll(".filter").forEach(btn=>{
  
    btn.onclick=async()=>{
 
 document.querySelectorAll(".filter").forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

        let value=btn.innerText
        if(value==="All"){
           let data=await get()
           showUsers(data)
    
        }
        else{
            const data=await selectS(value)
            showUsers(data)
            
        }
    }
})















// Range Filter Prices=========================



let filterb=document.querySelector(".filterb")
import { filterP } from "../../src/js/api.js";

let range=document.querySelector(".range")
let rangeValue=document.querySelector(".rangeValue")
range.oninput=()=>{
  rangeValue.innerText=range.value
}
filterb.onclick=async()=>{
  
    rangeValue.innerText=range.value
    let value=Number(range.value)
  let data=await filterP(value)
  showUsers(data)
}





let corzina=document.querySelector(".corzina")
let corzina2=document.querySelector(".corzina2")

corzina.onclick=()=>{
cartL()

}
corzina2.onclick=()=>{
cartL()

}










