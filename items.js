const itemsList = document.getElementById("itemsList"); // html mai jo list hai jiski id itemslist hai.. use js mai select kr rhe hain. 

const products = JSON.parse(localStorage.getItem("products")) || [];  //localStorage se products lao ,agar kuch nahi mila to empty array bana do


products.forEach(function(item) { // iska matlb product array ke har ek item ko ek ek krke lana.. 
  const li = document.createElement("li"); // nya list item li create kiya
  li.innerText = item; // isme product ka name daal diya
  itemsList.appendChild(li)

  
const deletebtn = document.createElement("button");
deletebtn.innerText = "Delete";

deletebtn.addEventListener("click", ()=>{
   
  const index = products.indexOf(item);

  if (index !== -1) {
    products.splice(index, 1);
  }

  localStorage.setItem("products", JSON.stringify(products)); // storage update krke.. updated array ko save karna.. 

  li.remove();
});

li.appendChild(deletebtn);

});