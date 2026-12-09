let container = document.querySelector('.container')
let categoryFilter = document.querySelector("#categoryFilter");
let sort = document.querySelector("#sort");
let input = document.querySelector(".input")
let no_item = document.querySelector(".no-item")
let Loading = document.querySelector(".Loading")

let products = []
 console.log(products);
 
 sort.addEventListener("change", (e)=>{
         
          let changed = e.target.value;
          if (changed === "low") {
             products.sort((a,b) =>{
            return a.price - b.price;
         } )
          } else if (changed === "high"){
             products.sort((a,b) =>{
            return b.price - a.price;
         } )
          }
        
         showproduct(products)
});


categoryFilter.addEventListener("change", (e)=>{
    let selected = e.target.value;
    let filterproduct = products.filter((product)=>{
         return selected === "all" || product.category === selected;
    })
    showproduct(filterproduct)
});

input.addEventListener("input",function(e){
     let search = e.target.value.toLowerCase();
      if (search === "") {
             showproduct(products)
              no_item.textContent = "";
              return;
      }
     let search_item = products.filter((items)=>{
       return items.title.toLowerCase().includes(search);
     })
     if (search_item === 0) {
              no_item.textContent = "Item Not Found";
     } else {
         no_item.textContent = "";
     }
       
       showproduct(search_item)
})



async function Getdata() {
       try {
      Loading.textContent = "Loading...."
     let Product_Api = await fetch("https://fakestoreapi.com/products")
       if(!Product_Api.ok){
            throw new Error("API Error");
        }
     let data = await Product_Api.json()
     Loading.textContent = ""
     products = data
     console.log(products);
     
    showproduct(products)
} catch (error) {
     Loading.textContent = "Something Went Wrong!"
}
        

    
    
}

function showproduct(products) {

 container.innerHTML = "";
    products.forEach((e) => {
    console.log(e);
    
    const card = document.createElement("div");
    card.className = "card";

    // Image
    const image = document.createElement("img");
    image.src = e.image;
    image.alt = e.title;

    // Title
    const title = document.createElement("h2");
    title.textContent = e.title;

    // Price
    const price = document.createElement("p");
    price.textContent = `$${e.price}`;

    // Category
    const category = document.createElement("p");
    category.textContent = `Category: ${e.category}`;

    // Rating
    const rating = document.createElement("p");
    rating.textContent = `⭐ ${e.rating.rate}`;

    // Add elements inside card
    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(category);
    card.appendChild(rating);

    // Show card on page
    container.appendChild(card);

     });
}
Getdata();