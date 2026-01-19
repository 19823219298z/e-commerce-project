// 检查用户是否已登录
function checkLogin() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// 未登录时跳转到登录页面
function requireLogin() {
    if (!checkLogin()) {
        showPopup('请先登录后再操作！','提示',() => {
            window.location.href = 'login.html';
        })
        return false;
    }
    return true;
}

// 从URL中获取商品ID
function getGoodsIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id'); 
}

// 从JSON数据中获取对应商品的详细信息
function getGoodsDetail(goodsId, allGoods) {
    // 遍历所有分类的商品列表，找到匹配ID的商品
    for (const category of allGoods) {
        const matchGoods = category.goodsList.find(item => item.id == goodsId);
        if (matchGoods) {
            matchGoods.categoryName = category.name;
            return matchGoods;
        }
    }
    return null; 
}

// 渲染商品详情到页面
function renderGoodsDetail(goods) {
    const container = document.getElementById('container');
    if (!goods) {
        // 未找到商品的提示
        container.innerHTML = '<div class="empty-tip">抱歉，该商品不存在或已下架！</div>';
        return;
    }

    // 拼接商品详情的HTML结构
    const goodsHtml = `
                <div class="box1">
                    <img src="${goods.img.trim()}" alt="${goods.name}" class="goods-img">
                </div>
                <div class="box2">
                    <h1 class="goods-name">${goods.name}</h1>
                    <p class="goods-price">￥${goods.price}</p>
                    <p class="goods-sales">销量：${goods.sales}+</p>
                    <p class="goods-brand">商品品类：${goods.brand}</p>
                    <p class="goods-category">所属分类：${goods.categoryName}</p>
                    <button class="cart-btn">加入购物车</button>
                    <button class="buy-btn">立即购买</button>
                </div>
            `;

    // 将HTML插入到容器中
    container.innerHTML = goodsHtml;
    //点击加入购物车执行函数
    container.querySelector('.cart-btn').addEventListener('click', () => {
        addToCart(goods);
    });
    //点击立即购买执行函数
    container.querySelector('.buy-btn').addEventListener('click', () => {
        if (!requireLogin()) return;
        localStorage.removeItem('payCart');
        localStorage.setItem('payGoods', JSON.stringify({ ...goods, num: 1 }));
        window.open('pay.html', '_self');
    });
}


//添加购物车函数
function addToCart(goods){
    if(!goods){
        showPopup('商品信息异常，无法加入购物车！', '提示');
        return;
    }
    const cartGoods = {
        id: goods.id,
        name: goods.name,
        price: goods.price,
        img: goods.img.trim(),
        num: 1,
        categoryName:goods.categoryName
    };
    //取出并更新
    //读取已有的购物车数据
    let cartList = JSON.parse(localStorage.getItem('cartList')) || [];
    //检查商品是否存在
    const existGoods = cartList.find(item => item.id === goods.id);
    //商品已经存在
    if(existGoods){
        existGoods.num += 1;
        showPopup(`购物车中已有【${goods.name}】，数量已更新为${existGoods.num}`,'操作成功');
    }else{
        cartList.push(cartGoods);
        showPopup(`${goods.name}已成功加入购物车`,'操作成功');
    }

    //更新完毕，放回
    localStorage.setItem('cartList',JSON.stringify(cartList));
}

// 页面加载时执行
window.addEventListener('load', () => {
    // 获取商品ID
    const goodsId = getGoodsIdFromUrl();
    if (!goodsId) {
        renderGoodsDetail(null);
        return;
    }

    // 加载商品JSON数据
    fetch('./jsondata/goods.json') 
        .then(response => response.json())
        .then(data => {
            // 获取商品详情
            const goodsDetail = getGoodsDetail(goodsId, data);
            // 渲染详情
            renderGoodsDetail(goodsDetail);
        })
        .catch(error => {
            console.error('Error:', error);
            const container = document.getElementById('container');
            container.innerHTML = '<div class="empty-tip">数据加载失败，请稍后重试！</div>';
        });
});