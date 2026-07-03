import { showUsers } from "../../../src/admin/js/dom.js";

const url="http://localhost:8000/plants"




 let limit = 5;


       
export async function get(page = 1) {
    try {
        

        let { data } = await axios.get(
            `${url}?_page=${page}&_limit=${limit}`
        );

        showUsers(data)


        let res = await axios.get(`${url}`);
        let total = res.data.length;

        let pageCount = Math.ceil(total / limit);

        renderPagination(pageCount, page);

    } catch (error) {
        console.error(error);
    }
}






const pagination = document.querySelector(".pagination")


 function renderPagination(pageCount, currentPage) {
    pagination.innerHTML = "";

    for (let i = 1; i <= pageCount; i++) {
        let btn = document.createElement("button");
        btn.textContent = i;

        if (i === currentPage) {
            btn.style.background = "#46A358";
            btn.style.color = "white";
        }

        btn.onclick = () => {
            get(i);
        };


       btn.classList.add("w-[40px]", "h-[40px]", "text-[black]", "rounded-[4px]","border-1","border-[#E5E5E5]","shadow-xs");

        pagination.appendChild(btn);
    }
}




export async function deleteUser(id){
try {
    await axios.delete(`${url}/${id}`)
    get()
} catch (error) {
    console.error(error);
    
}
}




 export async function editP(edited){
    try {
       await axios.put(`${url}/${edited.id}`,edited)
      get()
    } catch (error) {
        console.error(error);
        
    }
}


export async function addP(newP){
    try {
       await axios.post(url,newP)
      get()
    } catch (error) {
        console.error(error);
        
    }
}


export async function get2(search="",  status=""){
    try {
        let query = []
if(status==="All"){
    return ;
}
        if (search) query.push(`q=${search}`)
        
        if (status) query.push(`status=${status}`)

        let { data } = await axios.get(
            query.length
                ? `${url}?${query.join("&")}`
                : url
        )

        showUsers(data)
    } catch (error) {
        console.error(error)
    }
}


