// 验证码相关变量
const showVer = document.getElementById('showVer');
let currentCode = '';

// 生成随机4位数字验证码
function generateVerifyCode() {
    // 创建canvas元素
    const canvas = document.createElement('canvas');
    canvas.width = 120;
    canvas.height = 40;
    const ctx = canvas.getContext('2d');
    
    // 设置背景色
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 生成4位随机数字
    currentCode = Math.floor(Math.random() * 9000 + 1000).toString();
    
    // 设置验证码字体样式
    ctx.font = '28px Arial, sans-serif';
    ctx.textAlign = 'center';
    
    // 生成随机颜色
    function getRandomColor(min, max) {
        const r = Math.floor(Math.random() * (max - min) + min);
        const g = Math.floor(Math.random() * (max - min) + min);
        const b = Math.floor(Math.random() * (max - min) + min);
        return `rgb(${r}, ${g}, ${b})`;
    }
    
    // 绘制验证码文字（每个字符不同颜色、不同旋转角度）
    for (let i = 0; i < currentCode.length; i++) {
        ctx.fillStyle = getRandomColor(50, 150); // 深色文字
        ctx.save();
        ctx.translate(30 + i * 20, 25);
        ctx.rotate(Math.random() * 0.4 - 0.2); // 随机旋转角度
        ctx.fillText(currentCode[i], 0, 0);
        ctx.restore();
    }
    
    // 绘制干扰线
    for (let i = 0; i < 8; i++) {
        ctx.strokeStyle = getRandomColor(150, 255);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.stroke();
    }
    
    // 绘制干扰点
    for (let i = 0; i < 50; i++) {
        ctx.fillStyle = getRandomColor(100, 200);
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // 将canvas转换为图片并显示
    showVer.innerHTML = '';
    showVer.appendChild(canvas);
    showVer.style.cursor = 'pointer';
    showVer.style.border = '1px solid #ddd';
    showVer.style.borderRadius = '4px';
    showVer.style.padding = '0';
    

}



// 页面DOM加载完成时生成初始验证码
document.addEventListener('DOMContentLoaded', () => {
    generateVerifyCode();
});

// 点击刷新验证码
showVer.addEventListener('click', generateVerifyCode);

// 登录表单提交处理
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async function(e) {
    e.preventDefault(); 
    
    // 获取表单数据
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const verifyCode = document.getElementById('verifyCode').value;
    
    // 简单的表单验证
    if (!username || !password || !verifyCode) {
        showPopup('请填写所有必填字段', '提示');
        return;
    }
    
    // 验证码验证
    if (verifyCode !== currentCode) {
        showPopup('验证码错误，请重新输入', '提示');
        // 重新生成验证码
        generateVerifyCode();
        return;
    }

    try {
        // 读取name.json文件数据
        const response = await fetch('jsondata/name.json');
        if (!response.ok) {
            throw new Error('无法加载用户数据');
        }
        const users = await response.json();
        // 验证用户名和密码
        const user = users.find(user => user.name === username && user.password === password);
        if (user) {
            // 设置登录状态
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', username);
            // 登录成功，显示弹窗，1.5秒后跳转
            showPopup('登录成功！', '恭喜', () => {
                window.location.href = 'index.html';
            });
        } else {
            showPopup('用户名或密码错误', '提示');
        }
    } catch (error) {
        console.error('登录失败:', error);
        showPopup('登录失败，请稍后重试', '提示');
    }
});