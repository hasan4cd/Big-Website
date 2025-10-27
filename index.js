function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}

function toggleBox() {
  let box = document.getElementById('box');

  if (box.style.display === "none" || box.style.display === "") {
    box.style.display = "block";
  } else {
    box.style.display = "none";
  }
}

function boxToggle() {
  let boxes = document.getElementById('boxes');

  if (boxes.style.display === "none" || boxes.style.display === "") {
    boxes.style.display = "block";
  } else {
    boxes.style.display = "none";
  }
}

function toggle() {
  let unbox = document.getElementById('unbox');

  if (unbox.style.display === "none" || unbox.style.display === "") {
    unbox.style.display = "block";
  } else {
    unbox.style.display = "none";
  }
}

function box() {
  let smallbox = document.getElementById('smallbox');

  if (smallbox.style.display === "none" || smallbox.style.display === "") {
    smallbox.style.display = "block";
  } else {
    smallbox.style.display = "none";
  }
}

function magicBox() {
  let magicbox = document.getElementById('magicbox');

  if (magicbox.style.display === "none" || magicbox.style.display === "") {
    magicbox.style.display = "block";
  } else {
    magicbox.style.display = "none";
  }
}

function magic() {
  let magic = document.getElementById('magic');

  if (magic.style.display === "none" || magic.style.display === "") {
    magic.style.display = "block";
  } else {
    magic.style.display = "none";
  }
}

function trouble() {
  let trouble = document.getElementById('trouble');

  if (trouble.style.display === "none" || trouble.style.display === "") {
    trouble.style.display = "block";
  } else {
    trouble.style.display = "none";
  }
}

function balloon() {
  let balloon = document.getElementById('balloon');

  if (balloon.style.display === "none" || balloon.style.display === "") {
    balloon.style.display = "block";
  } else {
    balloon.style.display = "none";
  }
}

function change() {
  let change = document.getElementById('change');

  if (change.style.display === "none" || change.style.display === "") {
    change.style.display = "block";
  } else {
    change.style.display = "none";
  }
}

function original() {
  let original = document.getElementById('original');

  if (original.style.display === "none" || original.style.display === "") {
    original.style.display = "block";
  } else {
    original.style.display = "none";
  }
}

var products = document.querySelector("#products")
async function getData() {

  let dataFetch = await fetch("https://fakestoreapi.com/products")
  let data = await dataFetch.json()
  return showAllProduct(data)
}
getData()

async function showAllProduct(d) {
  console.log(d);

  d.forEach(product => {
    products.innerHTML += `<div class="card" style="width: 18rem; height: 530px">
  <img src="${product.image}" class="card-img-top h-50 px-3 pt-3" alt="...">
  <div class="card-body">
    <h5 class="card-title overflow-hidden">${product.title}</h5>
    <p class="card-text">${product.price}</p>
    <button class="btn btn-primary" onclick="addToCart(${product.id},${product.price})">Add to Cart</button>
  </div>
</div>`

  });
}