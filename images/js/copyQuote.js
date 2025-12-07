$(document).ready(function () {
    $('.copy-verse').click(function (e) {
        e.preventDefault(); // Prevent Link Navigation

        // Find the related .quote-image block
        var quoteBlock = $(this).closest('.bottom-container').prev('.quote-image');
            
        // Get both divs inside .quote-image
        var verse = quoteBlock.children('div').eq(0).text().trim();
        var reference = quoteBlock.children('div').eq(1).text().trim();

        // Combine them with a formatting
        var fullText = verse + ' ' + reference;

        // Use Clipboard API if available
        if (navigator.clipboard) {
            navigator.clipboard.writeText(fullText).then(function () {
                alert('تم نسخ الآية مع الشاهد بنجاح!');
            }, function (err) {
                alert('حدث خطأ أثناء النسخ: ' + err);
            });
        } else {
            // Fallback for older browsers
            var tempInput = $('<textarea>');
            $('body').append(tempInput);
            tempInput.val(fullText).select();
            document.execCommand('copy');
            tempInput.remove();
            alert('تم نسخ الآية مع الشاهد بنجاح!');
        }
    })
})