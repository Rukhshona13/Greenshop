const url="http://localhost:8000/plants"
import { showUsers } from "../../../src/cart/js/dom.js"


export async function get(){
try {
    let {data}=await axios.get(`${url}?_limit=${5}`)
    console.log(data)
    showUsers(data)
} catch (error) {
    console.error(error);
    
}
}