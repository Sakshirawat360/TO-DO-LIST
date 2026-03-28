const addbtn = document.getElementById("addbtn");
const checkbtn = document.getElementById("checkbtn")
const items = JSON.parse(localStorage.getItem("products")) || [];  //string format mai hota hai... 


addbtn.addEventListener("click", function(){
const name = document.getElementById("prodname").value;
const price = document.getElementById("prodprice").value;
const brand = document.getElementById("prodbrand").value;
const color = document.getElementById("color").value;

const product = `${name} - ${price} - ${brand} - ${color}`;
items.push(product);

})
// ------------------------------------------

checkbtn.addEventListener("click", function(){
localStorage.setItem("products", JSON.stringify(items));  //is line ka natlb ->  items array ko browser storage mai save karna.. .stringfy items array ko string mai convert krke browser mai store kr deta hai.. 
  window.location.href = "items.html";
})
// ---------------------------------------------------------
