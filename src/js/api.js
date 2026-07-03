const url="http://localhost:8000/plants"
import { showUsers } from "../../src/js/dom.js"
       let limit = 9;


       
export async function get(page = 1) {
    try {
        

        let { data } = await axios.get(
            `${url}?_page=${page}&_limit=${limit}`
        );

        showUsers(data);


        let res = await axios.get(`${url}`);
        let total = res.data.length;

        let pageCount = Math.ceil(total / limit);

        renderPagination(pageCount, page);
return data;
    } catch (error) {
        console.error(error);
        return []
    }
}



// Select by category============================


export async function selectS(value){
try {
    let {data}=await axios.get(`${url}?_limit=${9}&category=${value}`)
 return data;
    
    
} catch (error) {
    console.error(error);
    return [];
    
}
}






// Pagination=======================================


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


// Filter by Price============================


export async function filterP(value){
try {
 
    let {data}=await axios.get(`${url}?_page=${1}&_limit=${9}&price_lte=${value}`)
   
 return data;
} catch (error) {
    console.error(error);
    return []
}
}




