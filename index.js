import menuArr from './data'

let cart = [];
let orderCompleted = false;

document.addEventListener("click", function(e) {
    if (e.target.dataset.add) {
        handleAddBtnClick(e.target.dataset.add);
    } else if (e.target.dataset.remove) {
        handleRemoveBtnClick(e.target.dataset.remove)
    } else if (e.target.id === 'order-btn') {
        handleOrderBtnClick()
    } else if (e.target.id === 'pay-btn') {
        handlePayBtnClick(e)
    } else if (e.target.dataset.star) {
        handleStarBtnClick(e)
    }
})

function handleAddBtnClick(itemId) {
    const targetItemObj = menuArr.filter(function(item) {
        return item.id == itemId
    })[0];
    
    if (!cart.includes(targetItemObj)) {
        cart.push(targetItemObj)
        orderCompleted = false;
    }
    render()
}

function handleRemoveBtnClick(itemId) {
    let targetIndex = ""
    cart.filter(function(item, index) {
        if (item.id == itemId) {
            targetIndex = index;
            return true;
        }
    })[0];
    
    cart.splice(targetIndex, 1)
    render()
}

function handleOrderBtnClick() {
    const modalEl = document.getElementById('modal');
    const modalBack = document.querySelector('.modal-backdrop')
    
    modalEl.classList.toggle('hidden');
    modalBack.classList.toggle('hidden')
}

function handlePayBtnClick(e) {
    e.preventDefault();
    const cvv = document.getElementById('cvv');
    const name = document.getElementById('name');
    const cardNumber = document.getElementById('card-number');
    
    if (!cvv.value || !name.value || !cardNumber.value) {
        alert('Please fill out all fields before continuing!')
        return;
    }
    handleOrderBtnClick();
    cart = [];
    orderCompleted = true;
    render();
}

function handleStarBtnClick(e) {
    const star1 = document.getElementById('star-btn-1')
    const star2 = document.getElementById('star-btn-2')
    const star3 = document.getElementById('star-btn-3')
    const star4 = document.getElementById('star-btn-4')
    const star5 = document.getElementById('star-btn-5')
    
    resetStars([star1, star2, star3, star4, star5])
    
    switch (e.target.id) {
        case "star-btn-1":
            toggleStar(star1)
            break
        case "star-btn-2":
            toggleStar(star1)
            toggleStar(star2)
            break
        case "star-btn-3":
            toggleStar(star1)
            toggleStar(star2)
            toggleStar(star3)
            break
        case "star-btn-4":
            toggleStar(star1)
            toggleStar(star2)
            toggleStar(star3)
            toggleStar(star4)
            break
        case "star-btn-5":
            toggleStar(star1)
            toggleStar(star2)
            toggleStar(star3)
            toggleStar(star4)
            toggleStar(star5)
            break
    }
}

function resetStars(starArr) {
    for (let star of starArr) {
        if (star.classList.contains('fa-solid')) {
            star.classList.toggle('fa-solid')
            star.classList.toggle('fa-regular')
        }
    }
}

function toggleStar(star) {
    star.classList.toggle('fa-solid')
    star.classList.toggle('fa-regular')
}

function getDisplayItems() {
    let isHidden = !cart.length ? "hidden" : "";
    let isCompleted = orderCompleted ? "" : "hidden";
    
    let totalPrice = 0;
    let orderSummaryItemHTML = "";
    let itemHTML = menuArr.map(function(item) {
        if (cart.includes(item)) {
            orderSummaryItemHTML += `
                    <div class="order-summary-item-container">
                        <p class="order-summary-item">${item.name}</p>
                        <button class="remove-btn" data-remove="${item.id}">remove</button>
                        <p class="order-summary-price">$${item.price}</p>
                    </div>`
            totalPrice += item.price;
        }
        
        return `
            <section class="item-container">
                <p class="item-emoji">${item.emoji}</p>
                <div class="item-text-container">
                    <p class="item-name">${item.name}</p>
                    <p class="item-makeup">${item.ingredients.join(',')}</p>
                    <p class="item-cost">$${item.price}</p>
                </div>
                <button class="add-btn" data-add="${item.id}">+</button>
            </section>
            `
    })
    
    totalPrice = Math.round(applyDiscount(totalPrice), 2);
    
    itemHTML.push(
        `<div class="order-summary-container ${isHidden}">
            <h3 class="order-summary-title">Your order</h3>
            <div class="order-summary-items">
                ${orderSummaryItemHTML}
            </div>
            <div class="total-price-container">
                <p class="total-price-label">Total price:</p>
                <p class="total-price-amount">$${totalPrice}</p>
            </div>
            <button class="order-btn" id="order-btn">Complete Order</button>
        </div>
        <div class="completed-container ${isCompleted}">
            <p class="thank-you-message">Thanks, James! Your order is on its way!</p>
            <p>Please rate your experience today!</p>
            <div class="star-container">
                <i class="fa-regular fa-star" data-star="1" id="star-btn-1"></i>
                <i class="fa-regular fa-star" data-star="2" id="star-btn-2"></i>
                <i class="fa-regular fa-star" data-star="3" id="star-btn-3"></i>
                <i class="fa-regular fa-star" data-star="4" id="star-btn-4"></i>
                <i class="fa-regular fa-star" data-star="5" id="star-btn-5"></i>
            </div>
        </div>`)
    return itemHTML.join('')
    
}

function applyDiscount(totalPrice) {
    const burgerObj = menuArr.filter(function(item) {
        return item.id == 1;
    })[0]
    const beerObj = menuArr.filter(function(item) {
        return item.id == 2;
    })[0]
    if (cart.includes(burgerObj) && cart.includes(beerObj)) {
        return totalPrice * 0.8
    }
    return totalPrice
}

function render() {
    const mainContainer = document.getElementById('main-container');
    mainContainer.innerHTML = getDisplayItems();
}

render();