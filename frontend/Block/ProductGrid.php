<?php
/**
 * Product Grid Block Class
 * Handles backend logic for product grid CMS block
 */

namespace Vendor\Module\Block;

use Magento\Framework\View\Element\Template;
use Magento\Catalog\Model\ResourceModel\Product\CollectionFactory;
use Magento\Catalog\Model\CategoryFactory;
use Magento\Catalog\Helper\Image;
use Magento\Framework\Pricing\Helper\Data as PriceHelper;
use Magento\Checkout\Helper\Cart;

class ProductGrid extends Template
{
    /**
     * @var CollectionFactory
     */
    protected $productCollectionFactory;

    /**
     * @var CategoryFactory
     */
    protected $categoryFactory;

    /**
     * @var Image
     */
    protected $imageHelper;

    /**
     * @var PriceHelper
     */
    protected $priceHelper;

    /**
     * @var Cart
     */
    protected $cartHelper;

    /**
     * Constructor
     */
    public function __construct(
        Template\Context $context,
        CollectionFactory $productCollectionFactory,
        CategoryFactory $categoryFactory,
        Image $imageHelper,
        PriceHelper $priceHelper,
        Cart $cartHelper,
        array $data = []
    ) {
        $this->productCollectionFactory = $productCollectionFactory;
        $this->categoryFactory = $categoryFactory;
        $this->imageHelper = $imageHelper;
        $this->priceHelper = $priceHelper;
        $this->cartHelper = $cartHelper;
        parent::__construct($context, $data);
    }

    /**
     * Get category ID from block data
     * 
     * @return int
     */
    public function getCategoryId()
    {
        return $this->getData('category_id') ?: 2; // Default category ID
    }

    /**
     * Get category by ID
     * 
     * @return \Magento\Catalog\Model\Category
     */
    public function getCategory()
    {
        return $this->categoryFactory->create()->load($this->getCategoryId());
    }

    /**
     * Get product collection from category
     * 
     * @return \Magento\Catalog\Model\ResourceModel\Product\Collection
     */
    public function getProductCollection()
    {
        $category = $this->getCategory();
        
        $collection = $this->productCollectionFactory->create()
            ->addAttributeToSelect('*')
            ->addCategoryFilter($category)
            ->addAttributeToFilter('status', \Magento\Catalog\Model\Product\Attribute\Source\Status::STATUS_ENABLED)
            ->addAttributeToFilter('visibility', \Magento\Catalog\Model\Product\Visibility::VISIBILITY_BOTH)
            ->setPageSize($this->getProductLimit());

        return $collection;
    }

    /**
     * Get product limit
     * 
     * @return int
     */
    public function getProductLimit()
    {
        return $this->getData('product_limit') ?: 12;
    }

    /**
     * Get product image URL
     * 
     * @param \Magento\Catalog\Model\Product $product
     * @return string
     */
    public function getProductImageUrl($product)
    {
        return $this->imageHelper->init($product, 'product_base_image')->getUrl();
    }

    /**
     * Format price
     * 
     * @param float $price
     * @return string
     */
    public function formatPrice($price)
    {
        return $this->priceHelper->currency($price, true, false);
    }

    /**
     * Get add to cart URL
     * 
     * @param \Magento\Catalog\Model\Product $product
     * @return string
     */
    public function getAddToCartUrl($product)
    {
        return $this->cartHelper->getAddUrl($product);
    }

    /**
     * Check if product has special price
     * 
     * @param \Magento\Catalog\Model\Product $product
     * @return bool
     */
    public function hasSpecialPrice($product)
    {
        return $product->getFinalPrice() < $product->getPrice();
    }

    /**
     * Get grid columns count
     * 
     * @return int
     */
    public function getGridColumns()
    {
        return $this->getData('grid_columns') ?: 4;
    }
}
