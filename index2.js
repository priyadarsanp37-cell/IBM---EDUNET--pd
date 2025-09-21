const productContainer = document.querySelector(".product-list");
const isProductDetailPage = document.querySelector(".product-detail");
const iscartpage = document.querySelector(".cart");





if (productContainer) {
displayProduct();
} 
 else if (isProductDetailPage) {
displayProductDetail();
}
else if (iscartpage){
  displayCart();
}





function displayProduct() {
products.forEach(product => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");
    productCard.innerHTML = `
    <div class="img-box" >
        <img src="${product.colors[0].mainImage}">
  </div>
  <h2 class="title">${product.title}</h2>
  <span class="price">${product.price}</span>
`;

productContainer.appendChild(productCard);

const imgBox = productCard.querySelector(".img-box");
imgBox.addEventListener("click", () => {
sessionStorage.setItem("selectedProduct", JSON.stringify(product));
window.location.href = "product-detail.html";

});


});
    
}







function  displayProductDetail() {
const  productData = JSON.parse(sessionStorage.getItem("selectedProduct"));



const titleE1 = document.querySelector(".title");
const priceE1 = document.querySelector(".price");
const descriptionE1  = document.querySelector(".description");
const mainImageContainer  = document.querySelector(".main-img");
const thumbnailContainer  = document.querySelector(".thumbnail-list");
const colorContainer  = document.querySelector(".color-options");
const sizeContainer  = document.querySelector(".size-options");
const addToCartBtn = document.querySelector("#add-cart-btn");


let selectedColor = productData.colors[0];
let selectedSize = selectedColor.sizes[0];

function updateProductDisplay(colorData) {
if (!colorData.sizes.includes(selectedSize)) {
  selectedSize = colorData.sizes[0];
}


 

mainImageContainer.innerHTML = `<img src = "${colorData.mainImage}">`;

thumbnailContainer.innerHTML = "";
const allThumbnails = [colorData.mainImage].concat(colorData.thumbnails.slice(0,3));
allThumbnails.forEach(thumb => {
  const img = document.createElement("img");
  img.src = thumb;

  thumbnailContainer.appendChild(img);

  img.addEventListener("click", () => {
mainImageContainer.innerHTML = `<img src ="${thumb}">`;

  });
});

colorContainer.innerHTML = "";
productData.colors.forEach(color => {
  const img = document.createElement("img");
  img.src = color.mainImage;
  if (color.name === colorData.name) img.classList.add("selected");

  colorContainer.appendChild(img);

  img.addEventListener("click", () => {
    selectedColor = color;
    updateProductDisplay(color);
  });
});

sizeContainer.innerHTML = "";
colorData.sizes.forEach(size => {
  const btn = document.createElement("button");
  btn.textContent = size;
  if (size === selectedSize) btn.classList.add("selected");


  sizeContainer.appendChild(btn);

  btn.addEventListener("click", ()  =>  {
    document.querySelectorAll(".size-options button").forEach(el => el.classList.remove("selected"));
    btn.classList.add("selected");
    selectedSize = size;
  });

});
}






titleE1.textContent = productData.title;
priceE1.textContent = productData.price;
descriptionE1.textContent = productData.description;

updateProductDisplay(selectedColor);

addToCartBtn.addEventListener("click", ()=>{
  addToCart(productData, selectedColor , selectedSize);
});



}






function addToCart(product, color, size){
let cart = JSON.parse(sessionStorage.getItem("cart")) || [];


const existingItem = cart.find(item => item.id === product.id &&  item.color  === color.name && item.size === size);


if (existingItem){

  existingItem.quantity += 1;
}  else {
  cart.push({
    id: product.id,
    title: product.title,
    price: product.price,
    image: color.mainImage,
    color: color.name,
    size: size,
    quantity: 1

  });




}




sessionStorage.setItem("cart", JSON.stringify(cart));
updateCartBadge();

}








function displayCart()  {
const cart = JSON.parse(sessionStorage.getItem("cart")) ||  [];

const cartItemsContainer = document.querySelector(".cart-items");
const subtotalE1 = document.querySelector(".subtotal");
const grandTotalE1 = document.querySelector(".grand-total");

cartItemsContainer.innerHTML= "";

if (cart.length === 0){
  cartItemsContainer.innerHTML = "<p>Your cart is Empty.</p>";
  subtotalE1.textContent = "$0" ;
  grandTotalE1.textContent = "$0";
  return;
}



let subtotal = 0 ;

cart.forEach((item, index) =>  {
  const itemTotal = parseFloat(item.price.replace("$", "")) *item.quantity;
  subtotal  += itemTotal;


  const cartItem = document.createElement("div");
  cartItem.classList.add("cart-item");
cartItem.innerHTML = `
 <div class="product">
                    <img src="${item.image}">
                    <div class="item-detail">
                        <p>${item.title}</p>
                        <div class="size-color-box">
                            <span class="size">${item.size}</span>
                            <span class="color">${item.color}</span>
                        </div>
                    </div>
                </div>
                <span class="price">${item.price}</span>
                <div class="quantity"><input type="number" value="${item.quantity}" min="1" data-index = "${index}"></div>
                <span class="total-price">$${itemTotal}</span>
                <button class="Remove" data-index = "${index}"><i class="fa-solid fa-xmark"></i></button>




`;

cartItemsContainer.appendChild(cartItem);









});


subtotalE1.textContent = `$${subtotal.toFixed(2)}`;
grandTotalE1.textContent = `$${subtotal.toFixed(2)}`;


removeCartItem();
updateCartQuantity();

}


 
function removeCartItem() {
  document.querySelectorAll(".Remove").forEach(button => {
    button.addEventListener("click", function() {
      let cart= JSON.parse(sessionStorage.getItem("cart")) || [];
      const index = this.getAttribute("data-index");
      cart.splice(index,1);
      sessionStorage.setItem("cart", JSON.stringify(cart));
      displayCart();
      updateCartBadge();
    });

  });
}


function updateCartQuantity() {
 
document.querySelectorAll(".quantity input").forEach(input => {
input.addEventListener("change", function () {
let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
const index = this.getAttribute("data-index");
cart[index].quantity = parseInt(this.value);
sessionStorage.setItem("cart", JSON.stringify(cart));
displayCart();
updateCartBadge();
});
});
}


function updateCartBadge()  {
  const cart=JSON.parse(sessionStorage.getItem("cart")) ||[];
  const cartCount = cart.reduce((total,item)=> total + item.quantity, 0);
  const badge = document.querySelector(".cart-item-count");

  if (badge){

    if (cartCount > 0) {
      badge.textContent = cartCount;
      badge.style.display = "block";
    }else {
      badge.style.display = "none";
    }
  }
  }


  updateCartBadge();








  const chatbotToggler = document.querySelector(".chatbot-toggler");
const closeBtn = document.querySelector(".close-btn");
const chatbox = document.querySelector(".chatbox");
const chatInput = document.querySelector(".chat-input textarea");
const sendChatBtn = document.querySelector(".chat-input span");

let userMessage = null; // Variable to store user's message
const inputInitHeight = chatInput.scrollHeight;

// API configuration
const API_KEY = "AIzaSyBzIwhNVKV18mX-IpyilhJv5ak1sxNx-HA"; // Your API key here
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

const createChatLi = (message, className) => {
  // Create a chat <li> element with passed message and className
  const chatLi = document.createElement("li");
  chatLi.classList.add("chat", `${className}`);
  let chatContent = className === "outgoing" ? `<p></p>` : `<span class="material-symbols-outlined"> 
   <i class="fa-solid fa-robot"></i>
  </span><p></p>`;
  chatLi.innerHTML = chatContent;
  chatLi.querySelector("p").textContent = message;
  return chatLi; // return chat <li> element
};

const generateResponse = async (chatElement) => {
  const messageElement = chatElement.querySelector("p");

  // Define the properties and message for the API request
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: userMessage }],
        },
      ],
    }),
  };

  // Send POST request to API, get response and set the reponse as paragraph text
  try {
    const response = await fetch(API_URL, requestOptions);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error.message);

    // Get the API response text and update the message element
    messageElement.textContent = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1");
  } catch (error) {
    // Handle error
    messageElement.classList.add("error");
    messageElement.textContent = error.message;
  } finally {
    chatbox.scrollTo(0, chatbox.scrollHeight);
  }
};

const handleChat = () => {
  userMessage = chatInput.value.trim(); // Get user entered message and remove extra whitespace
  if (!userMessage) return;

  // Clear the input textarea and set its height to default
  chatInput.value = "";
  chatInput.style.height = `${inputInitHeight}px`;

  // Append the user's message to the chatbox
  chatbox.appendChild(createChatLi(userMessage, "outgoing"));
  chatbox.scrollTo(0, chatbox.scrollHeight);

  setTimeout(() => {
    // Display "Thinking..." message while waiting for the response
    const incomingChatLi = createChatLi("Thinking...", "incoming");
    chatbox.appendChild(incomingChatLi);
    chatbox.scrollTo(0, chatbox.scrollHeight);
    generateResponse(incomingChatLi);
  }, 600);
};

chatInput.addEventListener("input", () => {
  // Adjust the height of the input textarea based on its content
  chatInput.style.height = `${inputInitHeight}px`;
  chatInput.style.height = `${chatInput.scrollHeight}px`;
});

chatInput.addEventListener("keydown", (e) => {
  // If Enter key is pressed without Shift key and the window
  // width is greater than 800px, handle the chat
  if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
    e.preventDefault();
    handleChat();
  }
});

sendChatBtn.addEventListener("click", handleChat);
closeBtn.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));
