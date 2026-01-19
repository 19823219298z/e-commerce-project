document.getElementById('registerForm').addEventListener('submit', function (event) {
    event.preventDefault();

    // 获取表单输入字段的值
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // 正则表达式验证规则
    const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/; // 用户名：4-20位字母、数字或下划线
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/; // 密码：至少6位，包含大小写字母和数字

    // 验证用户名
    if (!usernameRegex.test(username)) {
        alert('用户名必须为4-20位字母、数字或下划线！');
        return;
    }

    // 验证密码
    if (!passwordRegex.test(password)) {
        alert('密码必须至少6位，包含大小写字母和数字！');
        return;
    }

    // 验证确认密码
    if (password !== confirmPassword) {
        alert('两次输入的密码不一致！');
        return;
    }

    // 所有验证通过，提示注册成功
    showPopup('注册成功！', '恭喜', () => {
        window.location.href = 'login.html';
    });
});