let box2=document.querySelector(".box002")
import { cartL,arr,removeFromCart,changeCount,getCart  } from "../../../src/cartLogic.js";
let mainBox=document.querySelector(".mainBox")

let totalSum=document.querySelector(".totalSum")
let total1=document.querySelector(".total1")
let products=JSON.parse(localStorage.getItem("cartList"))||[]


let checkoutBtn=document.querySelector(".checkout-btn")

checkoutBtn.onclick=()=>{
  location.href="../../../src/checkout/order.html"
}





products.forEach(p=>{
  let div=document.createElement("div")
div.innerHTML=`
<div class="cart-row grid grid-cols-[2.4fr_1fr_1.3fr_1fr_40px] items-center py-[20px] " id="row-${p.id}">
                    <div class="flex items-center gap-[16px] ">
                        <img src="${p.thumbnail}" alt="${p.title}" class="w-[64px] h-[64px] rounded-[8px] object-cover bg-[#F3F3F3]">
                        <div>
                            <p class="text-[15px] font-medium">${p.title}</p>
                            <p class="text-[12px] text-[#7A7A7A] mt-[4px]">SKU: FIPR000958GRT</p>
                        </div>
                    </div>
                    <p class="text-[14px]">$${p.price}</p>
                    <div class="flex items-center gap-[14px]">
                        <button  class="qty-btn minus w-[24px] h-[24px] rounded-full bg-[#46A358] text-white flex items-center justify-center">–</button>
                        <span class="cnt text-[14px] font-medium">${p.discount}</span>
                        <button  class="qty-btn plus w-[24px] h-[24px] rounded-full bg-[#46A358] text-white flex items-center justify-center">+</button>
                    </div>
                    <p class="text-[14px] font-semibold text-[#46A358]">$${(p.price*p.discount).toFixed(2)}</p>
                    <button  class="del text-[#8A8A8A] hover:text-[#D9534F]">🗑</button>
                </div>
`
 let plus=div.querySelector(".plus")
 let cnt=div.querySelector(".cnt")
    let minus=div.querySelector(".minus")


plus.onclick=()=>{
  changeCount(p.id, 1)
  location.reload()
}

minus.onclick=()=>{
  changeCount(p.id, -1)
  location.reload()
}


 let del=div.querySelector(".del")
del.onclick=(e)=>{
  e.preventDefault()
  removeFromCart(p.id)
  location.reload();
}


  

  mainBox.append(div)
})




let sum = products.reduce((acc, el) => {
    acc += el.price * el.discount;
    return acc;
}, 0);

total1.textContent = `$${sum.toFixed(2)}`;
totalSum.textContent = `$${(sum + 16).toFixed(2)}`;






export function showUsers(data = []) {
  box2.innerHTML = data.length > 0 ? "" : `<h1>No products in stock</h1>`;

  data.forEach((user) => {
    let card = document.createElement("div");
    card.innerHTML = `
    <div class="flex flex-col items-center relative group">
    <img src="${user.thumbnail}" alt="" class="a w-[258px] object-cover h-[300px]" >


<div class="btns flex items-center gap-[25px] absolute bottom-[1px]    opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
<img src="../../Images/Vector (2).png" alt="" class="w-[25px] cursor-pointer transition-transform duration-200 hover:scale-125  cart" >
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




    box2.append(card);
  });
}


