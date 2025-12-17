const API_URL = "http://localhost:8000/product";

const handleFormSubmit = (e) =>{
    e.preventDefault();
const productName = document.getElementById("pname").value;
const description = document.getElementById("description").value;
const price = document.getElementById("price").value;
const quantity= document.getElementById("quantity").value;

//console.log(productname, description,price,quantity);
const productDetails = {
productName,
description,
price,
quantity
}

addProduct(productDetails);

document.getElementById("pname").value ="";
document.getElementById("description").value ="";
document.getElementById("price").value ="";
document.getElementById("quantity").value ="";


}


const addProduct = async(item) =>{
    try{
    console.log(item);
    const data = await axios.post(`${API_URL}/add`,item)
    console.log(data);
    }catch(err){
        console.log(err);
    }

}


const displayProduct = (productData)=>{
    
    const parentElem = document.getElementById("productlist")
    parentElem.innerHTML = ""
    productData.forEach((data,i) => {
        parentElem.innerHTML += `
        <li id=${data.id}>
        ${data.productName} - ${data.description} - ${data.price} - ${data.quantity}
        <button type="button" id=${data.id} onclick="handleQuantity(event,1)">BuyOne</button>
        <button type="button" id=${data.id} onclick="handleQuantity(event,2)">BuyTwo</button>
        <button type="button" id=${data.id} onclick="handleQuantity(event,3)">BuyThree</button>
        </li>
        `

    })
}


const handleQuantity = async(e,q) => {
e.preventDefault();
const quantity=q;
   try{
     const id = e.target.id;
    const res =  await axios.patch(`${API_URL}/update/${id}`,quantity)
    console.log(res);
   }catch(err){
    console.log(err);
   }
    
    

}






window.addEventListener("DOMContentLoaded", function(){
async function getData () {
 try{
    const res = await axios.get(`${API_URL}/get_data`);
    console.log(res.data);
    displayProduct(res.data)
    }catch(err){
    console.log(err);
    }
   
}
getData()
})






