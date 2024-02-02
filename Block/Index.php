<?php

namespace Telefonica\CustomPayment\Block;

use Magento\Framework\App\Action\Action;
use Magento\Framework\App\Action\Context;
use Magento\Framework\Controller\Result\JsonFactory;
use Telefonica\CustomPayment\Block\Index;

class Index extends Action
{
    protected $jsonFactory;
    protected $orderViewBlock;

    public function __construct(
        Context $context,
        JsonFactory $jsonFactory,
        OrderViewBlock $orderViewBlock
    ) {
        parent::__construct($context);
        $this->jsonFactory = $jsonFactory;
        $this->orderViewBlock = $orderViewBlock;
    }

    public function execute()
    {
        $result = $this->jsonFactory->create();

        // Call a method on your block class
        $resultData = $this->orderViewBlock->getCustomData();

        return $result->setData(['result' => $resultData]);
    }
}