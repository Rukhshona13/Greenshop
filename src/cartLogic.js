     let registerDialog=document.querySelector(".registerDialog")
let registerForm=document.querySelector(".registerForm")
let modalClose=document.querySelector(".modal-close")



export function arr(user){
    let cartList = getCart()
    let existing = cartList.find(it => it.id === user.id)
    if(existing){
        existing.discount = (existing.discount || 1) + 1
    } else {
        cartList.push({...user, discount: 1})
    }
    localStorage.setItem("cartList", JSON.stringify(cartList))
    console.log(cartList)
}


export function changeCount(id, delta){
    let cartList = getCart()
    let item = cartList.find(it => it.id === id)
    if(item){
        item.discount = Math.max(1, item.discount + delta)
    }
    localStorage.setItem("cartList", JSON.stringify(cartList))
}

export function getCart(){
    return JSON.parse(localStorage.getItem("cartList")) || []
}


export  function removeFromCart(id){
    let cartList = getCart().filter(it => it.id !== id)
    localStorage.setItem("cartList", JSON.stringify(cartList))
    return cartList
}




export function cartL(){
    if(localStorage.getItem("myAccount")!==null){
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
  location.href="/src/cart/cart.html"

registerDialog.close()
registerForm.reset()

}
console.clear()
console.log("Accaunt Created")


    }
}



