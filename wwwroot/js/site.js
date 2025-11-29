// Cart Functions
function addToCart(productId, button) {
  var sizeSelect = document.querySelector('select[data-product-id="' + productId + '"]')
  var size = sizeSelect ? sizeSelect.value : "40"

  fetch("/Cart/Add", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "productId=" + productId + "&size=" + size,
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        // Update cart count
        updateCartCountDisplay(data.cartCount)

        // Visual feedback
        button.textContent = "¡Añadido!"
        button.classList.add("added")

        setTimeout(() => {
          button.textContent = "Añadir al Carrito"
          button.classList.remove("added")
        }, 2000)
      }
    })
    .catch((error) => {
      console.error("Error:", error)
    })
}

function updateQuantity(productId, size, quantity) {
  fetch("/Cart/UpdateQuantity", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "productId=" + productId + "&size=" + encodeURIComponent(size) + "&quantity=" + quantity,
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        location.reload()
      }
    })
    .catch((error) => {
      console.error("Error:", error)
    })
}

function removeFromCart(productId, size) {
  fetch("/Cart/Remove", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "productId=" + productId + "&size=" + encodeURIComponent(size),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        location.reload()
      }
    })
    .catch((error) => {
      console.error("Error:", error)
    })
}

function updateCartCount() {
  fetch("/Cart/GetCartCount")
    .then((response) => response.json())
    .then((data) => {
      updateCartCountDisplay(data.count)
    })
    .catch((error) => {
      console.error("Error:", error)
    })
}

function updateCartCountDisplay(count) {
  var cartCountElement = document.getElementById("cartCount")
  if (cartCountElement) {
    cartCountElement.textContent = count
  }
}

// Initialize cart count on page load
document.addEventListener("DOMContentLoaded", () => {
  var cartCountElement = document.getElementById("cartCount")
  if (cartCountElement && cartCountElement.textContent === "0") {
    updateCartCount()
  }
})
