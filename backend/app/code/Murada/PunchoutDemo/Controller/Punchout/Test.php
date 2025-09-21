<?php
namespace Murada\PunchoutDemo\Controller\Punchout;

use Magento\Framework\App\Action\Action;
use Magento\Framework\App\Action\Context;
use Magento\Framework\Controller\ResultFactory;

class Test extends Action
{
    public function __construct(Context $context)
    {
        parent::__construct($context);
    }

    public function execute()
    {
        $result = $this->resultFactory->create(ResultFactory::TYPE_JSON);
        $result->setData(['success' => true, 'message' => 'Punchout test endpoint working!']);
        return $result;
    }
}
