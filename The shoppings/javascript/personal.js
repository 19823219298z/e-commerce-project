document.addEventListener('DOMContentLoaded', function() {
    // 退出登录功能
    const logoutBtn = document.querySelector('.logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('确定要退出登录吗？')) {
                // 清除登录状态
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('username');
                // 跳转到首页
                window.location.href = 'index.html';
            }
        });
    }

    loadAndRenderOrders();
});

function getOrdersFromStorage() {
    const ordersJSON = localStorage.getItem('myOrders');
    if (ordersJSON) {
        return JSON.parse(ordersJSON);
    }
    return [];
}

// 保存订单列表到localStorage
function saveOrdersToStorage(orders) {
    localStorage.setItem('myOrders', JSON.stringify(orders));
}

function loadAndRenderOrders() {
    const orderList = document.querySelector('.order-list');
    if (!orderList) return;
    
    // 获取订单数据
    let orders = getOrdersFromStorage();
    
    // 清除现有内容
    orderList.innerHTML = '';
    
    // 渲染订单
    if (orders.length === 0) {
        orderList.innerHTML = '<div class="empty-order"><p>暂无订单</p></div>';
        return;
    }
    
    orders.forEach(function(order, index) {
        let productsHTML = '';
        
        order.products.forEach(function(product) {
            productsHTML += `
                <div class="order-product">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="order-details">
                        <p class="product-name">${product.name}</p>
                        <p class="product-spec">${product.spec || '规格：默认'}</p>
                        <p class="product-price">¥${Number(product.price).toFixed(2)} × ${product.quantity}</p>
                    </div>
                </div>
            `;
        });
        
        const orderHTML = `
            <div class="order-item">
                <div class="order-products">${productsHTML}</div>
                <div class="order-summary">
                    <p class="order-total">合计：¥${Number(order.totalAmount).toFixed(2)}</p>
                    <button class="received-btn" data-index="${index}">已收货</button>
                </div>
            </div>
        `;
        orderList.innerHTML += orderHTML;
    });
    
    // 为所有"已收货"按钮添加点击事件
    const receivedBtns = document.querySelectorAll('.received-btn');
    receivedBtns.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // 阻止事件冒泡
            const index = parseInt(this.getAttribute('data-index'));
            confirmReceived(index);
        });
    });
}

// 确认收货并删除订单
function confirmReceived(index) {
    if (confirm('确认已收到该订单的商品吗？确认后订单将被删除。')) {
        deleteOrder(index);
    }
}

// 删除订单
function deleteOrder(index) {
    let orders = getOrdersFromStorage();
    if (index >= 0 && index < orders.length) {
        // 获取要删除的订单信息
        const orderToDelete = orders[index];
        // 从数组中删除该订单
        orders.splice(index, 1);
        // 保存到localStorage
        saveOrdersToStorage(orders);
        console.log('订单已删除：', orderToDelete);
        // 重新渲染订单列表
        loadAndRenderOrders();
    }
}

// 更新用户信息
function updateUserInfo() {
    const username = localStorage.getItem('username');
    if (username) {
        const usernameElement = document.querySelector('.username span');
        if (usernameElement) {
            usernameElement.textContent = username;
        }
    }
}






