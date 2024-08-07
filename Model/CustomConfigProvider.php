<?php

namespace Telefonica\CustomPayment\Model;

use Magento\Checkout\Model\ConfigProviderInterface;
use Magento\Checkout\Model\Session;
use Magento\Framework\ObjectManagerInterface;

class CustomConfigProvider implements ConfigProviderInterface
{    
 
    public function __construct(ObjectManagerInterface $objectManager)
    {
        $this->objectManager = $objectManager;
    }

    public function getConfig(){
        $objectManager = \Magento\Framework\App\ObjectManager::getInstance();
        $agreements = $objectManager->create('Magento\CheckoutAgreements\Model\Agreement')->load(1);
        return [
            $agreements->getContent()
        ];
    }
        
    //     public function getConfig()
    //     {
    //     $orderId = 206;
    //     // 205
    //     $objectManager = \Magento\Framework\App\ObjectManager::getInstance();
    //     $order = $objectManager->create('\Magento\Sales\Model\OrderRepository')->get($orderId);
    //     $orderUpload = $this->objectManager->get('Meetanshi\OrderUpload\Block\Sales\Order\View\Fileuploads');
    //     $files = $orderUpload->getAttachedFiles($order);
    //         return [
    //             'custom' => [
    //                 $files,
    //             ],
    //         ];                
    // }
}