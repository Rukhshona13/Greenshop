import { cartL,arr } from "../../../src/cartLogic.js"

let user=JSON.parse(localStorage.getItem("pInfo"))

let {id,title,slug,price,oldPrice,discount,rating,reviews,stock,status,category,thumbnail,images,description,tags,featured}=user

function solution(a){
    let rating=''
    for (let i=1;i<=5;i++){
if(i<=a){
rating+=`<span class="text-[#F5A623]">★</span>`
}
else{
rating+=`<span class="text-[#C6C6C6]">★</span>`
}
    }
return rating
}

     let registerDialog=document.querySelector(".registerDialog")
let registerForm=document.querySelector(".registerForm")
let modalClose=document.querySelector(".modal-close")



let box1=document.querySelector(".box1")
let box01=document.querySelector(".box01")
let box02=document.querySelector(".box02")





images.forEach((image, i) => {
  let img = document.createElement("img")
  img.src = image
  img.classList.add("thumb", "w-[85px]", "h-[85px]", "object-cover", "rounded-[6px]", "bg-[#FBFBFB]", "p-[6px]")

    if (i === 0) {
    img.classList.add("active")
    img.style.border = "1px solid #46A358"
  } else {
    img.style.border = "1px solid transparent"
  }
 
   
 img.onclick = () => {
    document.querySelectorAll(".thumb").forEach(el => {
      el.classList.remove("active")
      el.style.border = "1px solid transparent"
    })
    img.classList.add("active")
    img.style.border = "1px solid #46A358"
    box02.querySelector("#mainImage").src = img.src
  }
  box01.append(img)
})



box02.innerHTML=`
                <img id="mainImage" src="${thumbnail}"  class="max-w-[500px] max-h-[380px] object-fill">

`

let bb=document.querySelector(".bb")
bb.innerHTML=`
 <p class="text-[#3D3D3D] text-[28px] font-bold">${title}</p>
    <div class="flex items-center gap-[10px]">
               <p class="text-[#46A358] text-[20px] font-bold">$${price}</p>
               <div class="flex items-center gap-[3px] pl-[10px]">
                    <span >${solution(Math.floor(rating))}</span>
                </div>
               <p class="text-[#727272] text-[13px]">14 Customer Review</p>
           </div>

            <p class="text-[#727272] text-[14px] leading-[1.7] border-t-1 border-[#46A3581A] pt-[15px]">${description}
                 The ceramic cylinder planters come with a wooden stand to help elevate you plants off the ground.
                 The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground.
          </p>
             <div class="flex flex-col gap-[8px] pt-[5px]">
                 <p class="text-[#3D3D3D] text-[14px] font-medium">Size</p>
                 <div class="flex gap-[10px]">
                     <button class="sizeBtn active border-1 border-[#46A358] rounded-[6px] px-[15px] py-[6px] text-[13px]">S</button>
                     <button class="sizeBtn border-1 border-[#C6C6C6] text-[#3D3D3D] rounded-[6px] px-[15px] py-[6px] text-[13px]">M</button>
                     <button class="sizeBtn border-1 border-[#C6C6C6] text-[#3D3D3D] rounded-[6px] px-[15px] py-[6px] text-[13px]">L</button>
                 </div>
             </div>

               <div class="flex items-center gap-[15px] pt-[10px]">
               <div class="qty flex items-center border-1 border-[#C6C6C6] rounded-[6px]">
                   <button class="qtyBtn px-[12px] py-[8px] text-[#3D3D3D]">-</button>
                   <p id="qtyValue" class="px-[10px] text-[#3D3D3D]">1</p>
                   <button class="qtyBtn px-[12px] py-[8px] text-[#3D3D3D]">+</button>
               </div>
               <button class=" text-[white] bg-[#46A358] font-medium rounded-[6px] px-[25px] py-[11px]">BUY NOW</button>
               <button class=" cartBtn2 text-[#46A358] border-1 border-[#46A358] font-medium rounded-[6px] px-[20px] py-[11px]">ADD TO CART</button>
           </div>


              <div class="flex flex-col gap-[8px] pt-[15px] border-t-1 border-[#46A3581A] mt-[10px] text-[13px]">
               <p class="text-[#727272]">SKU: <span class="text-[#3D3D3D]">FIPR000958GRT</span></p>
               <p class="text-[#727272]">Category: <span class="text-[#3D3D3D]">${category}</span></p>
               <p class="text-[#727272]">Tags: <span class="text-[#3D3D3D]">${tags.join(" , ")}</span></p>
           </div>



         
             <div class="flex items-center gap-[10px] pt-[10px]">
                 <p class="text-[#3D3D3D] text-[13px] font-medium">Share this products:</p>
                 <div class="flex gap-[8px]">
                     <img src="../../Images/Facebook (1).png" alt="Facebook" class="w-[16px] h-[16px]">
                     <img src="../../Images/Twitter (2).png" alt="Instagram" class="w-[16px] h-[16px]">
                     <img src="../../Images/Linkedin (1).png" alt="Twitter" class="w-[16px] h-[16px]">
                 </div>
             </div>

`

bb.querySelectorAll('.sizeBtn').forEach(btn => {
    btn.onclick=() => {
        bb.querySelectorAll('.sizeBtn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    };
});





let cartBtn2=bb.querySelector(".cartBtn2")
cartBtn2.onclick=()=>{
    if(localStorage.getItem("myAccount")!==null){
        arr(user)
        location.href="/src/cart/cart.html"

    }
        else{
        console.log("No accaunt")
   registerDialog.showModal()
registerForm.onsubmit=()=>{
       localStorage.setItem("myAccount",JSON.stringify({
        username:registerForm["inpUsername"].value,
        email:registerForm["inpEmail"].value,
        password:registerForm["inpPassword"].value,
        newConfirm:registerForm["inpConfirm"].value,
    }
))
registerDialog.close()
registerForm.reset()

}
console.clear()
console.log("Accaunt Created")

    
}}

let qty = 1;
const qtyValue = document.getElementById('qtyValue');
bb.querySelectorAll('.qtyBtn').forEach((btn, i) => {
    btn.onclick=() => {
     
        if (i === 0) { if (qty > 1) qty--;

         }
         else { qty++; }
        qtyValue.textContent = qty;
       
    };
});



let box2=document.querySelector(".box2")






export function showUsers(data = []) {
  box2.innerHTML = data.length > 0 ? "" : `<h1>No products in stock</h1>`;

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




    box2.append(card);
  });
}



let tab=document.querySelectorAll('.tab')
tab.forEach(tab => {
    tab.onclick=()=> {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    }});

let corzina=document.querySelector(".corzina")
corzina.onclick=()=>{
    cartL()
    
}


let corzina2=document.querySelector(".corzina2")
corzina2.onclick=()=>{
    cartL()
    
}
