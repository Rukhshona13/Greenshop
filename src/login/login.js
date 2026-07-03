import { cartL } from "../../src/cartLogic.js"

let userForm=document.querySelector(".userForm")

let logout=document.querySelector(".logout")
let saveChange =document.querySelector(".saveChange ")
let cart =document.querySelector(".cart ")


cart.onclick=()=>{
    cartL()
}







userForm.onsubmit=()=>{
   localStorage.setItem("myAccount",JSON.stringify({
        name:userForm["inpName"].value,
        surname:userForm["inpSurname"].value,
        email:userForm["inpEmail"].value,
        username:userForm["inpUsername"].value,
        phone:userForm["inpTel"].value,
        password:userForm["inpPassword1"].value,
        newPassword:userForm["inpPassword2"].value,
        newConfirm:userForm["inpPassword3"].value,
    }        
))
}



logout.onclick=()=>{
    localStorage.removeItem("myAccount")
    localStorage.removeItem("cartList")
    userForm.reset()
    setTimeout(() => {
location.href="../../src/index.html"
}, 400);
}




if(localStorage.getItem("myAccount")!==null){
    let el=JSON.parse(localStorage.getItem("myAccount"))
   
        userForm["inpName"].value=el.name
        userForm["inpSurname"].value=el.surname
        userForm["inpEmail"].value=el.email
        userForm["inpUsername"].value=el.username
        userForm["inpTel"].value=el.phone
        userForm["inpPassword1"].value=el.password
        userForm["inpPassword2"].value=el.newPassword
userForm["inpPassword3"].value=el.newConfirm

   
}