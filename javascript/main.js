const searchBar = document.getElementById("searchBar");
  searchBar.addEventListener("keyup", function() {
    let query = searchBar.value.toLowerCase();
    let products = document.querySelectorAll(".product");
    
    products.forEach(product => {
      if (product.textContent.toLowerCase().includes(query)) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });