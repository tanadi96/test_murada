/**
 * Product Grid JavaScript
 * Handles interactions and enhanced functionality for the product grid
 */

define([
    'jquery',
    'mage/url',
    'mage/translate',
    'Magento_Customer/js/customer-data',
    'mage/storage',
    'Magento_Ui/js/modal/alert'
], function ($, urlBuilder, $t, customerData, storage, alert) {
    'use strict';

    $.widget('custom.productGridBlock', {
        options: {
            addToCartButtonSelector: '.btn-add-to-cart',
            addToCartFormSelector: '[data-role="tocart-form"]',
            productItemSelector: '.product-item',
            loadingClass: 'loading',
            disabledClass: 'disabled'
        },

        /**
         * Widget initialization
         */
        _create: function () {
            this._bind();
            this._initLazyLoading();
            this._initAnimations();
        },

        /**
         * Bind events
         */
        _bind: function () {
            var self = this;

            // Add to cart form submission
            this.element.on('submit', this.options.addToCartFormSelector, function (e) {
                e.preventDefault();
                self._handleAddToCart($(this));
            });

            // Product item hover effects
            this.element.on('mouseenter', this.options.productItemSelector, function () {
                self._onProductHover($(this));
            });

            this.element.on('mouseleave', this.options.productItemSelector, function () {
                self._onProductLeave($(this));
            });

            // Handle responsive grid changes
            $(window).on('resize', $.proxy(this._handleResize, this));
        },

        /**
         * Handle add to cart functionality
         */
        _handleAddToCart: function (form) {
            var self = this,
                button = form.find(this.options.addToCartButtonSelector),
                productId = button.data('product-id'),
                formData = form.serialize();

            // Show loading state
            this._setButtonLoading(button, true);

            // Disable form to prevent double submission
            form.addClass(this.options.disabledClass);

            // Submit form via AJAX
            $.ajax({
                url: form.attr('action'),
                type: 'POST',
                data: formData,
                dataType: 'json',
                success: function (response) {
                    self._handleAddToCartSuccess(response, button, productId);
                },
                error: function (xhr, status, error) {
                    self._handleAddToCartError(error, button);
                },
                complete: function () {
                    // Reset button state
                    self._setButtonLoading(button, false);
                    form.removeClass(self.options.disabledClass);
                }
            });
        },

        /**
         * Handle successful add to cart
         */
        _handleAddToCartSuccess: function (response, button, productId) {
            var self = this;

            if (response.success) {
                // Update cart data
                customerData.reload(['cart'], false);

                // Show success feedback
                this._showSuccessFeedback(button);

                // Trigger custom event
                $(document).trigger('product-added-to-cart', {
                    productId: productId,
                    response: response
                });

                // Optional: Show mini cart
                if (typeof window.checkout !== 'undefined' && window.checkout.sidebar) {
                    window.checkout.sidebar.show();
                }
            } else {
                this._handleAddToCartError(response.message || $t('Unable to add item to cart.'), button);
            }
        },

        /**
         * Handle add to cart error
         */
        _handleAddToCartError: function (error, button) {
            console.error('Add to cart error:', error);
            
            alert({
                title: $t('Error'),
                content: error || $t('Unable to add item to cart. Please try again.'),
                actions: {
                    always: function () {
                        button.focus();
                    }
                }
            });
        },

        /**
         * Set button loading state
         */
        _setButtonLoading: function (button, isLoading) {
            if (isLoading) {
                button.addClass(this.options.loadingClass)
                      .prop('disabled', true);
            } else {
                button.removeClass(this.options.loadingClass)
                      .prop('disabled', false);
            }
        },

        /**
         * Show success feedback
         */
        _showSuccessFeedback: function (button) {
            var originalText = button.find('.btn-text').text();
            var successText = $t('Added!');

            // Temporarily change button text
            button.find('.btn-text').text(successText);
            button.addClass('success');

            // Reset after 2 seconds
            setTimeout(function () {
                button.find('.btn-text').text(originalText);
                button.removeClass('success');
            }, 2000);
        },

        /**
         * Handle product hover
         */
        _onProductHover: function (productItem) {
            productItem.addClass('hovered');
            
            // Optional: Preload product image if not loaded
            var img = productItem.find('.product-image');
            if (img.length && !img.data('loaded')) {
                this._preloadImage(img);
            }
        },

        /**
         * Handle product leave
         */
        _onProductLeave: function (productItem) {
            productItem.removeClass('hovered');
        },

        /**
         * Preload image
         */
        _preloadImage: function (img) {
            var src = img.attr('src');
            if (src) {
                var preloadImg = new Image();
                preloadImg.onload = function () {
                    img.data('loaded', true);
                };
                preloadImg.src = src;
            }
        },

        /**
         * Initialize lazy loading for images
         */
        _initLazyLoading: function () {
            if ('IntersectionObserver' in window) {
                var imageObserver = new IntersectionObserver(function (entries, observer) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            var img = entry.target;
                            img.src = img.dataset.src || img.src;
                            img.classList.remove('lazy');
                            imageObserver.unobserve(img);
                        }
                    });
                });

                this.element.find('.product-image[data-src]').each(function () {
                    imageObserver.observe(this);
                });
            }
        },

        /**
         * Initialize animations
         */
        _initAnimations: function () {
            // Add staggered animation to product items
            this.element.find(this.options.productItemSelector).each(function (index) {
                $(this).css('animation-delay', (index * 0.1) + 's');
            });
        },

        /**
         * Handle window resize
         */
        _handleResize: function () {
            // Update grid columns based on screen size
            var width = $(window).width();
            var columns = 4;

            if (width <= 480) {
                columns = 1;
            } else if (width <= 768) {
                columns = 2;
            } else if (width <= 1024) {
                columns = 3;
            }

            this.element.find('.products-grid').css('--grid-columns', columns);
        },

        /**
         * Public method to refresh the grid
         */
        refresh: function () {
            this._initAnimations();
            this._handleResize();
        },

        /**
         * Public method to add product programmatically
         */
        addToCart: function (productId, qty) {
            qty = qty || 1;
            var form = this.element.find('[data-product-id="' + productId + '"]').closest('form');
            
            if (form.length) {
                // Add quantity if not present
                if (!form.find('input[name="qty"]').length) {
                    form.append('<input type="hidden" name="qty" value="' + qty + '">');
                }
                
                this._handleAddToCart(form);
            }
        }
    });

    // Auto-initialize on page load
    $(document).ready(function () {
        $('.product-grid-cms-block').productGridBlock();
    });

    // Return the widget for manual initialization
    return $.custom.productGridBlock;
});

/**
 * Additional CSS for JavaScript enhancements
 */
var additionalStyles = `
<style>
.product-item.hovered {
    z-index: 10;
}

.btn-add-to-cart.success {
    background: linear-gradient(135deg, #27ae60, #229954) !important;
}

.btn-add-to-cart.loading {
    position: relative;
}

.btn-add-to-cart.loading::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 20px;
    height: 20px;
    margin: -10px 0 0 -10px;
    border: 2px solid transparent;
    border-top: 2px solid #ffffff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.product-image.lazy {
    opacity: 0;
    transition: opacity 0.3s ease;
}

.product-image.lazy.loaded {
    opacity: 1;
}

/* Enhanced hover effects */
.product-item.hovered .product-details {
    transform: translateY(-2px);
}

/* Mobile touch improvements */
@media (max-width: 768px) {
    .product-item:active {
        transform: scale(0.98);
    }
    
    .btn-add-to-cart:active {
        transform: scale(0.95);
    }
}
</style>
`;

// Inject additional styles
if (typeof document !== 'undefined') {
    document.head.insertAdjacentHTML('beforeend', additionalStyles);
}
