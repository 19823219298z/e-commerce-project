// 弹窗功能
(function() {
    document.addEventListener('DOMContentLoaded', function() {
        if (document.getElementById('popup')) return;
        
        document.body.insertAdjacentHTML('beforeend', `
            <div id="popup" class="popup">
                <div class="popup-content">
                    <div class="popup-header">
                        <span id="popup-title">提示</span>
                    </div>
                    <div class="popup-body">
                        <p id="popup-message"></p>
                    </div>
                    <div class="popup-footer">
                        <button class="popup-btn" id="popup-confirm-btn">确定</button>
                    </div>
                </div>
            </div>
        `);
    });
    
    window.showPopup = function(message, title, onConfirm) {
        const popup = document.getElementById('popup');
        if (!popup) return;
        
        document.getElementById('popup-title').textContent = title || '提示';
        document.getElementById('popup-message').textContent = message;
        
        document.getElementById('popup-confirm-btn').onclick = function() {
            popup.classList.remove('show');
            onConfirm && onConfirm();
        };
        
        popup.classList.add('show');
    };
})();