// 检查用户是否已登录
function checkLogin() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// 未登录时跳转到登录页面
function requireLogin() {
    if (!checkLogin()) {
        showPopup('请先登录后再操作！', '提示');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// 渲染购物车
function renderCart() {
    const cartListEl = document.getElementById('cartList');
    let cartList = JSON.parse(localStorage.getItem('cartList')) || [];

    // 空购物车提示
    if (cartList.length === 0) {
        cartListEl.innerHTML = '<div class="empty-tip">购物车空空如也~ 快去挑选商品吧！</div>';
        return;
    }

    // 计算总价
    const totalPrice = cartList.reduce((sum, item) => sum + Number(item.price) * item.num, 0).toFixed(2);
    const totalCount = cartList.reduce((sum, item) => sum + item.num, 0);

    // 拼接购物车商品html
    let html = `
        <div class="cart-header">
            <h2>我的购物车</h2>
            <span class="cart-count">共 ${cartList.length} 种商品</span>
        </div>
        <div class="cart-list">
    `;
    
    cartList.forEach(item => {
        const price = Number(item.price);
        html += `<div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="info">
                        <span class="name">${item.name}</span>
                        <span class="spec">${item.categoryName || '默认规格'}</span>
                        <span class="price">¥${price.toFixed(2)}</span>
                    </div>
                    <div class="right-section">
                        <div class="num-control">
                            <button class="num-btn" onclick="changeNum(${item.id}, -1)">-</button>
                            <span class="num-display">${item.num}</span>
                            <button class="num-btn" onclick="changeNum(${item.id}, 1)">+</button>
                        </div>
                        <button class="del-btn" onclick="deleteGoods(${item.id})">删除</button>
                    </div>
                </div>`;
    });
    
    html += `
        </div>
        <div class="settlement-bar">
            <div class="left">
                <div class="total-info">
                    <span class="total-label">合计：</span>
                    <span class="total-price">${totalPrice}</span>
                </div>
                <span class="item-count">共 ${totalCount} 件商品</span>
            </div>
            <button class="checkout-btn" onclick="goToPay()">去结算</button>
        </div>
    `;

    cartListEl.innerHTML = html;
}

// 删除购物车商品
function deleteGoods(deleteId) {
    let cartList = JSON.parse(localStorage.getItem('cartList')) || [];
    //过滤被删除的那一个
    cartList = cartList.filter(item => item.id !== deleteId);
    //更新localStorage
    localStorage.setItem('cartList', JSON.stringify(cartList));
    renderCart(); // 重新渲染
}

// 修改购物车商品数量
function changeNum(goodsId, delta) {
    let cartList = JSON.parse(localStorage.getItem('cartList')) || [];
    const existGoods = cartList.find(item => item.id === goodsId);
    
    if (existGoods) {
        existGoods.num += delta;
        if (existGoods.num <= 0) {
            cartList = cartList.filter(item => item.id !== goodsId);
        }
        localStorage.setItem('cartList', JSON.stringify(cartList));
        renderCart();
    }
}

// 页面加载时执行
window.onload = function() {
    // 检查登录状态，未登录则跳转到登录页面
    if (!requireLogin()) return;
    // 渲染购物车
    renderCart();
};

// 结算功能
function goToPay() {
    let cartList = JSON.parse(localStorage.getItem('cartList')) || [];
    if (cartList.length === 0) {
        showPopup('购物车为空，无法结算！', '提示');
        return;
    }
    localStorage.removeItem('payGoods');
    localStorage.setItem('payCart', JSON.stringify(cartList));
    window.location.href = 'pay.html';
}