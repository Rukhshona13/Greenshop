const url="http://localhost:8000/plants"
import { showUsers } from "../../../src/info/js/dom.js";

export async function get(){
try {
    let {data}=await axios.get(`${url}?_limit=${5}`)
    
    showUsers(data)
} catch (error) {
    console.error(error);
    
}
}