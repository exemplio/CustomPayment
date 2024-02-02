define(
    [
        'uiComponent',
        'Magento_Checkout/js/model/payment/renderer-list',
    ],
    function (
        Component,
        rendererList,
    ) {        


        'use strict';
        rendererList.push(
            {
                type: 'custompayment',
                component: 'Telefonica_CustomPayment/js/view/payment/metodos-pago'
            }
        );
        return Component.extend({});
    }
);