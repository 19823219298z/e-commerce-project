let payData = null;
let totalAmount = 0;

window.addEventListener('load', () => {
    const container = document.getElementById('container');

    const goodsData = JSON.parse(localStorage.getItem('payGoods'));
    if (goodsData) {
        payData = goodsData;
        totalAmount = payData.price;
    } else {
        // 再检查是否有购物车数据
        const cartData = JSON.parse(localStorage.getItem('payCart'));
        if (cartData && cartData.length > 0) {
            payData = cartData;
            // 累加计算总金额
            totalAmount = payData.reduce((sum, item) => sum + item.price * item.num, 0);
            // 保留两位小数
            totalAmount = Number(totalAmount.toFixed(2));
            
        } else {
            // 没有找到有效数据
            container.innerHTML = '<div class="empty-tip">无效的支付请求</div>';
            return;
        }
    }
    // 渲染支付页面
    render(payData, totalAmount);
});

// 渲染支付页面
function render(data, amount) {
    const container = document.getElementById('container');
    const renderData = Array.isArray(data) ? data : [data];
    
    let html = `
        <h1>订单支付</h1>
        <div class="payment-info"><h3>支付信息</h3></div>
        <div class="goods-list"><h3>商品清单</h3>
    `;
    
    renderData.forEach(item => {
        const quantity = item.num || 1;
        html += `
            <div class="goods-item">
                <img src="${item.img.trim()}" alt="${item.name}">
                <div class="goods-info">
                    <div class="goods-name">${item.name}</div>
                    <div class="goods-price">￥${item.price}</div>
                    <div>数量：${quantity}</div>
                </div>
            </div>
        `;
    });

    html += `
        </div>
        <div class="payment-method">
            <h3>支付方式</h3>
            <div class="payment-option">
                <input type="radio" name="payment" value="alipay" id="alipay" checked>
                <label for="alipay">支付宝</label>
            </div>
            <div class="payment-option">
                <input type="radio" name="payment" value="wechat" id="wechat">
                <label for="wechat">微信支付</label>
            </div>
            <div class="payment-option">
                <input type="radio" name="payment" value="bank" id="bank">
                <label for="bank">银行卡支付</label>
            </div>
        </div>
        <div class="total-amount">总金额：￥${amount}</div>
        <button class="pay-btn" onclick="submitPayment()">确认支付</button>
    `;

    container.innerHTML = html;
}

// 保存订单
function saveOrder(orderData) {
    const orders = JSON.parse(localStorage.getItem('myOrders') || '[]');
    orders.unshift({ status: '已完成', ...orderData });
    localStorage.setItem('myOrders', JSON.stringify(orders));
}

// 提交支付
function submitPayment() {
    const products = Array.isArray(payData) ? payData.map(item => ({
        name: item.name,
        spec: item.categoryName,
        price: Number(item.price),
        quantity: item.num,
        image: item.img
    })) : [{
        name: payData.name,
        spec: payData.categoryName,
        price: Number(payData.price),
        quantity: payData.num,
        image: payData.img
    }];
    
    const totalAmount = Number(products.reduce((sum, p) => sum + p.price * p.quantity, 0).toFixed(2));
    
    saveOrder({ products, totalAmount });
    localStorage.removeItem('payGoods');
    localStorage.removeItem('payCart');
    showPopup('支付成功！', '恭喜');
    setTimeout(() => window.location.href = 'personal.html', 2000);
}
