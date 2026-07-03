let box=document.querySelector(".box")
let tbody=document.querySelector(".tbody")
import { deleteUser,editP,addP ,get2} from "../../../src/admin/js/api.js"
import { cartL } from "../../../src/cartLogic.js"

let dialogDelete=document.querySelector(".dialogDelete")
let dialogEdit=document.querySelector(".dialogEdit")
let formEdit=document.querySelector(".formEdit")
let dialogAdd=document.querySelector(".dialogAdd")
let formAdd=document.querySelector(".formAdd")
let  closeI=document.querySelector(".close")
let  add=document.querySelector(".add")


   function base64(files){
        let currentFile=files[0]
        let reader=new FileReader()
        reader.readAsDataURL(currentFile)
        return new Promise((res)=>{
            reader.onload=()=>{
               res(reader.result) 
            }
        })
    }
let file=null;
formAdd["file"].onchange=async()=>{
file=await base64(formAdd["file"].files)
}




add.onclick=()=>{
    dialogAdd.showModal()
}

formAdd.onsubmit=(e)=>{
e.preventDefault()
let newP={
     
      slug:0,
      oldPrice: null,
      discount: 0,
      rating: 5,
      reviews: 234,
      stock: 67,
     title: formAdd["inpTitle"].value,
     thumbnail: file,
    price: formAdd["inpPrice"].value,
    category:formAdd["inpCat"].value,
    status: formAdd["select"].value==="true",
      images: [],
      description: "kjkijrtikjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj",
      tags: [jknjnj],
      featured: false
}


addP(newP)
dialogAdd.close()
formAdd.reset()
}







closeI.onclick=()=>{
    dialogAdd.close()
    formAdd.reset()
}




export function showUsers(data=[]){
tbody.innerHTML=data.length>0?"":`<h1>No products found</h1>`
data.forEach(user=>{
let {id,title,slug,price,oldPrice,discount,rating,reviews,stock,status,category,thumbnail,images,description,tags,featured}=user

    let tr=document.createElement("tr")
tr.innerHTML=`
<td>
<img src="${thumbnail}" alt="" >
</td>
<td>
<p class="text-[black] font-semibold">${title}</p>
</td>
<td>
<p>$${price}</p>
</td>
<td>
<p class="text-[grey] font-semibold">${category}</p>
</td>
<td>
<p class="${status?"green":"red"}">${status?"In Stock":"Out of Stock"}</p>
</td>
<td>
   <div class="flex items-center gap-[10px]">
          <button data-id="${id}" class="edit w-[32px] h-[32px] flex items-center justify-center rounded-[8px] border border-[#E5E7EB] hover:bg-[#EAF7EC] hover:border-[#46A358] transition-colors">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#46A358" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button data-id="${id}" class="delete w-[32px] h-[32px] flex items-center justify-center rounded-[8px] border border-[#E5E7EB] hover:bg-[#FDECEC] hover:border-[#E14A4A] transition-colors">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#E14A4A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
</td>
`
let img=tr.querySelector("img")
img.style.width="60px"
img.style.height="60px"

let del=tr.querySelector(".delete")
let edit=tr.querySelector(".edit")

del.onclick=()=>{
    dialogDelete.showModal()
    let yes=document.querySelector(".yes")
    yes.onclick=()=>{
        deleteUser(id)
        dialogDelete.close()
    }
}
let no=document.querySelector(".no")
no.onclick=()=>{
    dialogDelete.close()
}



edit.onclick=()=>{
    dialogEdit.showModal()
    formEdit["inpTitle"].value=title
    formEdit["inpPrice"].value=price
    formEdit["inpCat"].value=category
    formEdit["select"].value=status

    formEdit.onsubmit=(e)=>{
e.preventDefault()
let edited={
    ...user,
    title: formEdit["inpTitle"].value,
    price: formEdit["inpPrice"].value,
    category:formEdit["inpCat"].value,
    status: formEdit["select"].value==="true"
}
editP(edited)
dialogEdit.close()
formEdit.reset()
    }

}

tbody.append(tr)
})
}

let cancel=formEdit.querySelector(".cancel")
cancel.onclick=()=>{
    dialogEdit.close()
formEdit.reset()
}




let filterStatus=document.querySelector("#filterStatus")

let searchInput=document.querySelector("#searchInput")





searchInput.oninput = () => {
    get2(
        searchInput.value,
        
       filterStatus.value
    )
}


filterStatus.onchange = () => {
    get2(
        searchInput.value,
     
        filterStatus.value
    )
}




let cart=document.querySelector(".cart")
cart.onclick=()=>{
    cartL()
}

