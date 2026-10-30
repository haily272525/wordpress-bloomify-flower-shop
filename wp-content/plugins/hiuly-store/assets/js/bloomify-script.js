/* Bloomify Flower Store - Custom JavaScript */
jQuery(document).ready(function($) {
    // Flash Sale Countdown Logic
    function startFlashSaleTimer() {
        let hours = 2, minutes = 45, seconds = 18;
        
        setInterval(function() {
            if (seconds > 0) {
                seconds--;
            } else {
                seconds = 59;
                if (minutes > 0) {
                    minutes--;
                } else {
                    minutes = 59;
                    if (hours > 0) hours--;
                }
            }

            $('#timer-hours').text(hours < 10 ? '0' + hours : hours);
            $('#timer-minutes').text(minutes < 10 ? '0' + minutes : minutes);
            $('#timer-seconds').text(seconds < 10 ? '0' + seconds : seconds);
        }, 1000);
    }

    if ($('#bloomify-countdown').length) {
        startFlashSaleTimer();
    }

    // TikTok Reel Buy Now click
    $('.btn-buy-reel').on('click', function(e) {
        e.preventDefault();
        const productId = $(this).data('product-id');
        alert('🌸 Đã thêm sản phẩm từ TikTok Reel vào giỏ hàng! ID: ' + productId);
    });
});
