


const fmt = n => "$" + n.toFixed(2);

let orderRows = document.querySelector("#orderRows");
let totalSum = document.querySelector(".totalSum");
let totalSum2 = document.querySelector(".totalSum2");

let total1 = document.querySelector(".total1");
let ordered= document.querySelector(".ordered");

let closeDialog= document.querySelector(".closeDialog");

closeDialog.onclick=()=>{
    ordered.close()
    localStorage.removeItem("cartList")
    location.reload()
}


let addressForm=document.querySelector(".addressForm")



let products = JSON.parse(localStorage.getItem("cartList")) || [];






products.forEach(p => {
    let div = document.createElement("div");
    div.className = "flex items-center justify-between py-[14px] border-b-[1px] border-[#EDEDED]";
    div.innerHTML = `
        <div class="flex items-center gap-[14px]">
            <img src="${p.thumbnail}" alt="${p.title}" class="w-[54px] h-[54px] rounded-[8px] object-cover bg-[#F3F3F3]">
            <div>
                <p class="text-[14px] font-medium text-[#3D3D3D]">${p.title}</p>
                <p class="text-[12px] text-[#7A7A7A] mt-[2px]">SKU: 1995751877966</p>
            </div>
            <span class="text-[13px] text-[#7A7A7A]">(x ${p.discount})</span>
        </div>
        <span class="text-[14px] font-semibold text-[#46A358]">${fmt(p.price * p.discount)}</span>
    `;



    orderRows.append(div);

    
});


let subtotal = products.reduce((acc, p) => {
    return acc + p.price * p.discount;
}, 0);

let shipping = products.length ? 16 : 0;
let grandTotal = subtotal + shipping;

total1.textContent = fmt(subtotal);
totalSum.textContent = fmt(grandTotal);
totalSum2.textContent = fmt(grandTotal);






let korzina = document.querySelector(".korzina");

    korzina.onclick = () => {
       
        location.href="../../../src/cart/cart.html"
    };




let pp=document.querySelector(".pp")

products.forEach(p=>{
    let c = document.createElement("div");
    c.className = "flex items-center justify-between py-[14px] border-b-[1px] border-[#EDEDED]";
    c.innerHTML = `
        <div class="flex items-center gap-[14px]">
            <img src="${p.thumbnail}" alt="${p.title}" class="w-[54px] h-[54px] rounded-[8px] object-cover bg-[#F3F3F3]">
            <div>
                <p class="text-[14px] font-medium text-[#3D3D3D]">${p.title}</p>
                <p class="text-[12px] text-[#7A7A7A] mt-[2px]">SKU: 1995751877966</p>
            </div>
            <span class="text-[13px] text-[#7A7A7A]">(x ${p.discount})</span>
        </div>
        <span class="text-[14px] font-semibold text-[#46A358]">${fmt(p.price * p.discount)}</span>
    `;

  
    pp.append(c)
})



let placeOrder=document.querySelector(".place-order-btn")
let vv=document.querySelector(".vv")
let closeV=document.querySelector(".closeV")



placeOrder.onclick=()=>{
    if (products.length>0 ) {
  localStorage.setItem("UserAddress",JSON.stringify({
        firstName:addressForm["firstName"].value,
       lastName:addressForm["lastName"].value,
       country:addressForm["country"].value,
      city:addressForm["city"].value,
       email:addressForm["email"].value,
      phone:addressForm["phone"].value,
       notes:addressForm["notes"].value
    }))
    addressForm.reset()
    ordered.showModal()
   
    
} else {
  vv.showModal()
}
    
    
}
closeV.onclick=()=>{
    vv.close()
}



