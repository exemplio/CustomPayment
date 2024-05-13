define(
    [
        'Magento_Checkout/js/view/payment/default',
        'underscore',
        'Magento_Customer/js/model/customer',
        'Magento_Checkout/js/model/quote',
        'ko',
    ],
    function (
        Component,
        _,
        customer,
        quote,
        ko,
    ) {
        'use strict';

        function getProductInfo(){
            var info = JSON.parse(localStorage.getItem("mage-cache-storage"));
            info = info?.cart?.items
            for (const iterator of info) {                
                return iterator;
            }
            
        }

        function getIdDocument(){
            var info = localStorage.getItem("id-input");
            return info;            
        }

        function showModal(id) {
            waitDocumentId(id, 5000)
            .then((elemento) => {
                elemento.style.display= "block";
            })
            .catch((error) => {
                console.error('Error:', error.message);
            }); 
            // setTimeout(() => {              
            //     document.getElementById(id).style.display = 'block';
            // }, "100");
        };

        function getCardStorage() {
            var info = localStorage.getItem("card-info");
            return JSON.parse(info);
        };

        function getResponseStorage() {
            var info = localStorage.getItem("response-sequence");
            return JSON.parse(info);            
        };

        function getCollectMethodsStorage() {
            var info = localStorage.getItem("collect-methods-info");
            return JSON.parse(info);            
        };

        function closeAll(){
            if (Boolean(document.getElementById('pagoMovilBancaribe'))) {
                document.getElementById('pagoMovilBancaribe').className = 'accordion-collapse collapse'                
            }
            if (Boolean(document.getElementById('pagoMovilMercantil'))) {
                document.getElementById('pagoMovilMercantil').className = 'accordion-collapse collapse'                
            }
            if (Boolean(document.getElementById('pagoMovil'))) {
                document.getElementById('pagoMovil').className = 'accordion-collapse collapse'
            }
            if (Boolean(document.getElementById('tdcButton'))) {
                document.getElementById('tdcButton').className = 'accordion-collapse collapse'
            }
            if (Boolean(document.getElementById('tddButton'))) {
                document.getElementById('tddButton').className = 'accordion-collapse collapse'
            }
            if (Boolean(document.getElementById('tddButtonMercantil'))) {
                document.getElementById('tddButtonMercantil').className = 'accordion-collapse collapse'
            }
        };

        function waitDocumentId(elementId, tiempoMaximo) {
            return new Promise((resolve, reject) => {
              const inicio = Date.now();
          
              function verificar() {
                const elemento = document.getElementById(elementId);
          
                if (elemento) {
                  resolve(elemento);
                } else if (Date.now() - inicio >= tiempoMaximo) {
                  reject(new Error('Tiempo de espera agotado'));
                } else {
                  setTimeout(verificar, 100); // Revisar cada 100 milisegundos
                }
              }
          
              verificar();
            });
        }

        return Component.extend({
            defaults: {
                template: 'Telefonica_CustomPayment/payment/metodos-pago'
            },

            //Inicializacion de variables

            ojito_pin : getDemo() + "login/assets/images/eye-fill.svg",
            ojito_ccv : getDemo() + "login/assets/images/eye-fill.svg",
            master_img : getStatic() + "images/thumbnails/issuingBank/master_card.png",  
            mercantil_img : getStatic() + "images/mercantil.png",
            bancaribe_img : getStatic() + "images/thumbnails/issuingBank/bancaribe.png",
            credicard_img : getStatic() + "images/thumbnails/issuingBank/credicard.png",
            visa_img : getStatic() + "images/thumbnails/issuingBank/visa.png",
            maestro_img : getStatic() + "images/thumbnails/issuingBank/maestro.png",
            bdv_img : getStatic() + "images/thumbnails/issuingBank/bdv.png",
            mi_banco_img : getStatic() + "images/thumbnails/issuingBank/mibanco.png",
            bancrecer_img : getStatic() + "images/thumbnails/issuingBank/bancrecer.png",
            bancamiga_img : getStatic() + "images/thumbnails/issuingBank/bancamiga.png",
            banfanb_img : getStatic() + "images/thumbnails/issuingBank/banfanb.png",
            tesoro_img : getStatic() + "images/thumbnails/issuingBank/tesoro.png",
            bicentenario_img : getStatic() + "images/thumbnails/issuingBank/logo-bicentenario.png",

            /**
            *
            * @returns {*}
            */
            initialize: function () {
                this._super();
                if (Boolean(localStorage.getItem("collect-methods-info"))) {
                    localStorage.removeItem("collect-methods-info");
                }
                if (Boolean(localStorage.getItem("card-info"))) {
                    localStorage.removeItem("card-info");
                }
                this.warningMessage = ko.observable("Error");
                this.successMessage = ko.observable("Success");
                this.amountCommission = ko.observable();
                this.data = ko.observable();
                this.query = ko.observable();
                this.credential_name = ko.observable();
                this.listTDCCredicard = ko.observable(false);
                this.listTDDCredicard = ko.observable(false);
                this.listTDDMercantil = ko.observable(false);
                this.listC2PBancaribe = ko.observable(false);
                this.listC2PMercantil = ko.observable(false);
                this.p2p_pay_validation = ko.observable(false);
                this.agreementsCheckout = ko.observable(true);
                this.listP2P = ko.observable(false);
                this.showBillResult= ko.observable(false);
                this.phone_p2p_number = ko.observable("0"),
                this.rif_p2p_number = ko.observable("0"),                 
                this.publication_name= ko.observable("");
                this.payment_info= ko.observable("");
                this.sequence= ko.observable("");
                this.client_name= ko.observable("");
                this.actual_status= ko.observable("");
                this.actual_status_icon = ko.observable("");
                this.client_id_doc= ko.observable("");
                this.client_phone= ko.observable("");
                this.client_email= ko.observable("");
                this.created_at= ko.observable("");
                this.updated_at= ko.observable("");
                this.collector_bank_name = ko.observable("");
                this.collector_bank_thumbnail = ko.observable("");
                this.card_type = ko.observable("");
                this.payment_ccr = ko.observable("");
                this.ccr_collector_bank = ko.observable();
                this.affiliate = ko.observable("");
                this.terminal = ko.observable("");
                this.trace = ko.observable("");
                this.approval = ko.observable("");
                this.payment_method = ko.observable("");
                this.payer_id_doc = ko.observable("");
                this.payer_phone = ko.observable("");
                this.external_reference = ko.observable("");
                this.total_converted_amount = ko.observable("");
                this.total_amount = ko.observable("");
                this.total_iva = ko.observable("");
                this.collector_bank_acronym = ko.observable("");
                this.paid_at = ko.observable("");
                this.serial = ko.observable("");
                this.expiration_day = ko.observable("");
                this.bancaribe_c2p_bank = ko.observableArray([]);
                this.bancaribe_c2p_bank_value = ko.observable();
                this.p2p_monto = ko.observable("0,00");
                this.partialRecibo = ko.observable(true);
                this.completeRecibo = ko.observable(true);
                this.payments = ko.observableArray([]);                
                allBanks().forEach(element => {
                    this.bancaribe_c2p_bank.push(element.to_show);
                });
                this.mercantil_c2p_bank = ko.observableArray([]);
                this.mercantil_c2p_bank_value = ko.observable();
                allBanks().forEach(element => {
                    this.mercantil_c2p_bank.push(element.to_show);
                });
                waitDocumentId('agreementsCheckout', 5000)
                .then((elemento) => {
                    elemento.style.display= "none";
                })
                .catch((error) => {
                    console.error('Error:', error.message);
                });
                this.createOrder();
                return this;
            },

            print : function(){
                var contenidoHTML = document.getElementById('showPrint').innerHTML;
                var tempElement = document.createElement('div');
                tempElement.innerHTML = contenidoHTML;    
                var botonImpresion = tempElement.querySelector('button');
                botonImpresion.style.display = 'none';    
                var ventanaImpresion = window.open('', '_blank');
                ventanaImpresion.document.write('<html><head><title>Copy</title></head><body>');
                ventanaImpresion.document.write(tempElement.innerHTML);
                ventanaImpresion.document.write('</body></html>');    
                ventanaImpresion.print();
                ventanaImpresion.close();
            },

            getShippingMethods : function () {
                var shippingInfo = localStorage.getItem("mage-cache-storage");
                var paymentInfo = JSON.parse(shippingInfo);
                return paymentInfo['checkout-data'];
            },
            
            collapseAccordion : function (id) {                
                var accordionButton = document.getElementById(id);
                switch (accordionButton.className) {
                    case 'accordion-collapse collapse':
                        closeAll();
                        accordionButton.className ='accordion-collapse collapsed';
                        break;
                    case 'accordion-collapse collapsed':
                        accordionButton.className ='accordion-collapse collapse';
                        break;
                    default:
                        break;
                }
            },

            keypressNumbersInteger : function(data, event) {
            var charCode = event.which || event.keyCode;
            if (charCode < 48 || charCode > 57) {
                event.preventDefault();
                return false;
            }
            return true;
            },

            //Limpiar inputs

            cleanCredit : function(){               
                document.getElementById('credit_card_holder').value = ""
                document.getElementById('credit_id_doc').value = ""
                document.getElementById('credit_nro_tarjeta').value = ""
                document.getElementById('credit_expiracion').value = ""
                document.getElementById('credit_ccv').value = ""
                document.getElementById('credit_token').value = ""
                document.getElementById('credit_nro_tarjeta').type = 'password';
                document.getElementById('credit_type_document').value = "V"                           
                document.getElementById('credit_bank').innerHTML = `<div id="credit_bank"></div>`
                document.getElementById('credit_bank_name').innerHTML = `<div id="credit_bank_name"></div>`
                document.getElementById('credit_token_bank').style.display= "none";
                document.getElementById('credit_token_ccr').style.display= "none";
                document.getElementById('credit_otp_bank').style.display= "none";
                document.getElementById('credit_done_button').className ='col-lg-12 col-md-12 col-sm-12 col-12';
            },

            cleanDebit : function(){
                document.getElementById('debit_card_holder').value = ""
                document.getElementById('debit_id_doc').value = ""
                document.getElementById('debit_nro_tarjeta').value = ""
                document.getElementById('debit_expiracion').value = ""
                document.getElementById('debit_ccv').value = ""
                document.getElementById('pin').value = ""
                document.getElementById('debit_token').value = ""
                document.getElementById('debit_nro_tarjeta').type = 'password';
                document.getElementById('debit_type_document').value = "V"
                document.getElementById('debit_tipo_cuenta').value = "CORRIENTE"                           
                document.getElementById('debit_bank').innerHTML = `<div id="debit_bank"></div>`
                document.getElementById('debit_bank_name').innerHTML = `<div id="debit_bank_name"></div>`
                document.getElementById('debit_token_bank').style.display= "none";
                document.getElementById('debit_token_ccr').style.display= "none";
                document.getElementById('debit_otp_bank').style.display= "none";
                document.getElementById('debit_done_button').className ='col-lg-12 col-md-12 col-sm-12 col-12';
            },

            cleanMercantil : function(){
                document.getElementById('mercantil_card_holder').value = ""
                document.getElementById('mercantil_id_doc').value = ""
                document.getElementById('mercantil_nro_tarjeta').value = ""
                document.getElementById('mercantil_expiracion').value = ""
                document.getElementById('mercantil_ccv').value = ""
                document.getElementById('mercantil_token').value = ""
                document.getElementById('mercantil_nro_tarjeta').type = 'password';
                document.getElementById('mercantil_type_document').value = "V"
                document.getElementById('mercantil_c2p_type_document').value = "V"
                document.getElementById('mercantil_tipo_cuenta').value = "CC"
            },

            cleanC2PBancaribe : function(){
                document.getElementById('c2p_id_doc').value = ""
                document.getElementById('c2p_phone').value = ""
                document.getElementById('c2p_token').value = ""
                document.getElementById('c2p_type_document').value = "V"
                document.getElementById('c2p_code_phone').value = "414"
                document.getElementById('bancaribe_c2p_bank_value').value = "0102"
                this.bancaribe_c2p_bank_value("Bancaribe C.A. Banco Universal");
            },

            cleanC2PMercantil : function(){
                document.getElementById('mercantil_c2p_id_doc').value = ""
                document.getElementById('mercantil_c2p_phone').value = ""
                document.getElementById('mercantil_c2p_token').value = ""  
                document.getElementById('mercantil_c2p_type_document').value = "V"
                document.getElementById('mercantil_c2p_code_phone').value = "414"                
                this.mercantil_c2p_bank_value("Bancaribe C.A. Banco Universal");                
            },

            cleanP2P : function(){
                document.getElementById('p2p_phone').value = ""
                document.getElementById('p2p_id_doc').value = ""
                document.getElementById('p2p_monto').value = "0,00"  
                document.getElementById('p2p_reference').value = ""  
                document.getElementById('p2p_type_document').value = "V"
                document.getElementById('p2p_code_phone').value = "414"
            },

            //Cambiar input de password a text

            cambiarTipo : function (valors) {
                var inputElement = document.getElementById(valors);
                if (inputElement.type === 'password') {
                    inputElement.type = 'text';
                } else {
                    inputElement.type = 'password';
                }
            },

            //Cerrar modales

            closeModal : function (id) {
                document.getElementById(id).style.display = 'none';
            },

            //Crear, confirmar y/o obtener orden

            createOrder : function () {
                let shippingMethods = this.getShippingMethods();
                var query = `?app-id=${getClient()}&user_email=${shippingMethods?.validatedEmailValue}&country=VE`;
                const regex = /^0+/;
                var mensajeAll = translate("message_err_1");
                var data;
                var documento_id = `${'V'}${addZeros(getIdDocument(), 9)}`;
                if (Boolean(getIdDocument())) {
                    documento_id = `${'V'}${addZeros(getIdDocument(), 9)}`
                }else{
                    waitDocumentId('agreementsCheckout', 5000)
                    .then((elemento) => {
                        elemento.style.display= "block";
                    })
                    .catch((error) => {
                        console.error('Error:', error.message);
                    });
                    var response = getResponseStorage()
                    this.getOrder(response)
                    return;  
                }
                
                waitDocumentId('agreementsCheckout', 5000)
                .then((elemento) => {
                    elemento.style.display= "block";
                })
                .catch((error) => {
                    console.error('Error:', error.message);
                });

                var tipo_producto = getProductInfo()?.product_name.toUpperCase();
                switch (tipo_producto) {
                    case "PREPAGO":
                        tipo_producto = "ECOMMERCE_B2C"                    
                    break;
                    case "POSPAGO":          
                        tipo_producto = "ECOMMERCE_B2C_POSTPAID"                
                    break;            
                    case "REPOSICION":          
                        tipo_producto = "ECOMMERCE_B2C"                
                    break;            
                    default:
                        break;
                }

                var sku_id = getProductInfo()?.product_sku;
                if (Boolean(shippingMethods?.newCustomerBillingAddress)) {
                    if(regex.test(shippingMethods?.newCustomerBillingAddress?.telephone)){
                        var client_phone_new_billing = shippingMethods?.newCustomerBillingAddress?.telephone;                        
                        client_phone_new_billing = client_phone_new_billing.replace(/^0+/, '');
                    }else{
                        client_phone_new_billing = shippingMethods?.newCustomerBillingAddress?.telephone;
                    }
                    data ={client_name:shippingMethods?.newCustomerBillingAddress?.firstname.toUpperCase() + " " + shippingMethods?.newCustomerBillingAddress?.lastname.toUpperCase(),client_id_doc:documento_id,client_email:shippingMethods?.validatedEmailValue,
                    client_phone:client_phone_new_billing,client_address:shippingMethods?.newCustomerBillingAddress?.street[0],client_type:tipo_producto, publications:[{id:sku_id}]}
                }else{
                    if(regex.test(shippingMethods?.shippingAddressFromData?.telephone)){
                        var client_phone_shipping = shippingMethods?.shippingAddressFromData?.telephone;                        
                        client_phone_shipping = client_phone_shipping.replace(/^0+/, '');
                    }else{
                        client_phone_shipping = shippingMethods?.shippingAddressFromData?.telephone;
                    }
                    data ={client_name:shippingMethods?.shippingAddressFromData?.firstname.toUpperCase() + " " + shippingMethods?.shippingAddressFromData?.lastname.toUpperCase(),client_id_doc:documento_id,client_email:shippingMethods?.validatedEmailValue,
                    client_phone:client_phone_shipping,client_address:shippingMethods?.shippingAddressFromData?.street[0],client_type:tipo_producto, publications:[{id:sku_id}]}                    
                }
                if (Boolean(localStorage.getItem("id-input"))) {
                    localStorage.removeItem("id-input");
                }
                if (Boolean(localStorage.getItem("rif-input"))) {
                    localStorage.removeItem("rif-input");
                }
                callServicesHttp('create-order',query,data).then((response) => {
                    if (Boolean(response.code)) {
                        showModal('msgWarning');
                        this.warningMessage(processMessageError(response,mensajeAll));
                        return;                    
                    }else{
                        waitDocumentId('agreementsCheckout', 5000)
                        .then((elemento) => {
                            elemento.style.display= "block";
                        })
                        .catch((error) => {
                            console.error('Error:', error.message);
                        });
                        localStorage.setItem('response-sequence', JSON.stringify(response));
                        this.confirmOrder(response);                       
                    }
                })
            },

            confirmOrder : function(response) {
                var mensajeAll = translate("message_err_1");
                setTimeout(() => {              
                    var sequence = response.sequence;
                    var query = `/${sequence}`;
                    callServicesHttp('confirm-order',query).then((response) => {
                        if (Boolean(response.code)) {
                            showModal('msgWarning');
                            this.warningMessage(processMessageError(response,mensajeAll));
                            return;                             
                        }else{
                            this.getOrder(response)                        
                        }
                    });
                }, "1000");
            },
            
            getOrder : function(response) {
                var mensajeAll = translate("message_err_1");
                let query = `?id=${response?.id}&realm=${response?.realm}&business_id=${response?.business_id}`;
                callServicesHttp('get-order-movistar',query).then((response) => {
                    if (Boolean(response?.code)) {
                        showModal('msgWarning');
                        this.warningMessage(processMessageError(response,mensajeAll));
                        return;                             
                    }else{
                        localStorage.setItem('collect-methods-info', JSON.stringify(response));        
                        this.p2p_monto(response?.order?.total.toFixed(2));  
                        this.p2p_monto().replace('.', ','); 
                        if (!(response?.order?.payments.length==0 || response?.order?.payments.length==null || response?.order?.payments==[] || response?.order?.payments==undefined) && !response?.order?.paid) {                                
                            this.payments(response?.order?.payments)
                            response?.collect_methods.forEach(element => {
                                if (element.credential_service=="BANCARIBE_MOBILE_PAYMENT_SEARCH") {
                                    this.phone_p2p_number(element?.phone);
                                    this.rif_p2p_number(element?.id_doc);
                                }
                            });
                            this.showReciboPartial(response?.order)                          
                        }else{
                            this.validatePaymentMethods(response);
                        }
                    }
                });
            },

            //Verificar métodos de pago disponibles

            validatePaymentMethods : function(response) {
                if (Boolean(response)) {
                    if (Boolean(response.order)) {
                        if (response.order.payments==[] || response.order.payments.length==0) {
                            var info = response;
                            info?.collect_methods.forEach(element => {
                                if (element.credential_service=="BANCARIBE_C2P") {
                                    this.listC2PBancaribe(true);
                                }
                                if (element.credential_service=="MERCANTIL_C2P") {
                                    this.listC2PMercantil(true);
                                }
                                if (element.credential_service=="BANCARIBE_MOBILE_PAYMENT_SEARCH") {
                                    this.listP2P(true);
                                    this.phone_p2p_number(element.phone);
                                    this.rif_p2p_number(element.id_doc);
                                }
                                if (element.credential_service=="CREDICARD_PAGOS_TDC") {
                                    this.listTDCCredicard(true);
                                }
                                if (element.credential_service=="CREDICARD_PAGOS_TDD") {
                                    this.listTDDCredicard(true);
                                }
                                if (element.credential_service=="MERCANTIL_TDD") {
                                    this.listTDDMercantil(true);
                                }
                            });                    
                        }else{
                            waitDocumentId('agreementsCheckout', 5000)
                            .then((elemento) => {
                                elemento.style.display= "block";
                            })
                            .catch((error) => {
                                console.error('Error:', error.message);
                            }); 
                            this.placeOrder();
                            this.setReciboInfo(response.order);
                        }                        
                    }                    
                }
            },

            //Enviar token de tarjeta

            sendBankToken : function(id,type,product_name,credential_name) {
                switch (product_name) {
                    case 'TDC_API':
                        var sequence = getResponseStorage().sequence;
                        for (const iterator of getCollectMethodsStorage().collect_methods) {
                            if (iterator.product_name==product_name) {
                                if (iterator.credential_service==credential_name) {                            
                                    var collect_method_id = iterator.id;
                                }
                            }
                        }
                        var nro_tarjeta = document.getElementById('credit_nro_tarjeta').value;
                        var type_document = document.getElementById('credit_type_document').value;
                        var id_doc = document.getElementById('credit_id_doc').value;
                        var query = `?sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                        if (nro_tarjeta=="" || nro_tarjeta==undefined || nro_tarjeta==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de tarjeta no puede estar vacío");
                            return;                    
                        }
                        if (type_document=="" || type_document==undefined || type_document==null) {
                            showModal('msgWarning');
                            this.warningMessage("El tipo de documento no puede estar vacío");
                            return;                    
                        }
                        if (id_doc=="" || id_doc==undefined || id_doc==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de documento no puede estar vacío");
                            return;                    
                        }
                        break;
                    case 'TDD_API':
                        var sequence = getResponseStorage().sequence;
                        for (const iterator of getCollectMethodsStorage().collect_methods) {
                            if (iterator.product_name==product_name) {
                                if (iterator.credential_service==credential_name) {                            
                                    var collect_method_id = iterator.id;
                                }
                            }
                        }
                        var nro_tarjeta = document.getElementById('debit_nro_tarjeta').value;
                        var type_document = document.getElementById('debit_type_document').value;
                        var id_doc = document.getElementById('debit_id_doc').value;
                        var query = `?sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                        if (nro_tarjeta=="" || nro_tarjeta==undefined || nro_tarjeta==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de tarjeta no puede estar vacío");
                            return;                    
                        }
                        if (type_document=="" || type_document==undefined || type_document==null) {
                            showModal('msgWarning');
                            this.warningMessage("El tipo de documento no puede estar vacío");
                            return;                    
                        }
                        if (id_doc=="" || id_doc==undefined || id_doc==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de documento no puede estar vacío");
                            return;                    
                        }
                        break;            
                    default:
                        break;
                }
                var data =
                {
                    "bank_code": getCardStorage()?.bank_info?.code,
                    "rif": `${type_document}${addZeros(id_doc, 9)}`
                }
                var mensajeAll = translate("message_err_1");
                if (Boolean(data)) {
                    callServicesHttp('send-bank-token',query,data).then((response) => {
                        if (Boolean(response.code)) {
                            showModal('msgWarning');
                            this.warningMessage(processMessageError(response,mensajeAll));
                            return;                             
                        }else{
                            showModal('msgSuccess');
                            this.successMessage(translate("Token enviado"));
                            return;                             
                        }
                    });
                }
            },

            sendTokenWithCard : function(id,type,product_name,credential_name) {
                var checkbox = document.querySelector('.required-entry');
                if (checkbox.value==1) {
                    showModal('msgWarning');
                    this.warningMessage("Debe aceptar los términos y condiciones para avanzar");
                    return;
                }
                var mensajeAll = translate("message_err_1");
                switch (product_name) {
                    case 'TDC_API':
                        this.closeModal('payTransactionCredit');
                        var card_holder = document.getElementById('credit_card_holder').value;
                        var type_document = document.getElementById('credit_type_document').value;
                        var id_doc = document.getElementById('credit_id_doc').value;
                        var nro_tarjeta = document.getElementById('credit_nro_tarjeta').value;
                        var expiracion = document.getElementById('credit_expiracion').value;
                        var ccv = document.getElementById('credit_ccv').value;
                        var token = document.getElementById('credit_token').value;
                        for (const iterator of getCollectMethodsStorage().collect_methods) {
                            if (iterator.product_name==product_name) {
                                if (iterator.credential_service==credential_name) {                            
                                    var collect_method_id = iterator.id;
                                }
                            }
                        }
                        if (card_holder=="" || card_holder==undefined || card_holder==null) {
                            showModal('msgWarning');
                            this.warningMessage("El nombre y apellido no puede estar vacío");
                            return;
                        }
                        if (type_document=="" || type_document==undefined || type_document==null) {
                            showModal('msgWarning');
                            this.warningMessage("El tipo de documento no puede estar vacío");
                            return;
                        }
                        if (id_doc=="" || id_doc==undefined || id_doc==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de documento no puede estar vacío");
                            return;
                        }
                        if (nro_tarjeta=="" || nro_tarjeta==undefined || nro_tarjeta==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de tarjeta no puede estar vacío");
                            return;                    
                        }
                        if (expiracion=="" || expiracion==undefined || expiracion==null) {
                            showModal('msgWarning');
                            this.warningMessage("La fecha de expiración no puede estar vacía");
                            return;
                        }else{
                            try{
                                let month=parseInt(expiracion.split("/")[0]);
                                if (!(Boolean(month))) {
                                    showModal('msgWarning');
                                    this.warningMessage("El mes de expiración de la tarjeta no puede estar vacio");
                                    return;
                                }
                                if(month<1 || month>12){
                                    showModal('msgWarning');
                                    this.warningMessage("El mes de expiración de la tarjeta tiene formato incorrecto");
                                    return;
                                }
                                let year=parseInt(expiracion.split("/")[1]);
                                if (!(Boolean(year))) {
                                    showModal('msgWarning');
                                    this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                    return;
                                }
                                if(year<20){
                                    showModal('msgWarning');
                                    this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                    return;
                                }
                            }catch(er){
                                showModal('msgWarning');
                                this.warningMessage("El formato de la fecha de expiración es incorrecto");
                                return;
                            }
                        }
                        if (ccv=="" || ccv==undefined || ccv==null) {
                            showModal('msgWarning');
                            this.warningMessage("El ccv no puede estar vacío");
                            return;
                        }
                        var sequence = getResponseStorage().sequence;
                        var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                        var data = {                            
                                "credit_card": {
                                  "card_number": nro_tarjeta,
                                  "expiration_month":parseInt(expiracion.split("/")[0]),
                                  "expiration_year": parseInt(expiracion.split("/")[1]),
                                  "holder_name": card_holder,
                                  "holder_id_doc": "RIF",
                                  "holder_id":`${type_document}${addZeros(id_doc, 9)}`,
                                  "cvc": ccv,
                                  "currency": "VED"
                                }                              
                        }
                        break;
                    case 'TDD_API':
                        switch (credential_name) {
                            case 'CREDICARD_PAGOS_TDD':
                                this.closeModal('payTransactionDebit');
                                var card_holder = document.getElementById('debit_card_holder').value;
                                var type_document = document.getElementById('debit_type_document').value;
                                var id_doc = document.getElementById('debit_id_doc').value;
                                var nro_tarjeta = document.getElementById('debit_nro_tarjeta').value;
                                var expiracion = document.getElementById('debit_expiracion').value;
                                var ccv = document.getElementById('debit_ccv').value;
                                var tipo_cuenta = document.getElementById('debit_tipo_cuenta').value;                        
                                var password = document.getElementById('pin').value;
                                var $key = RSA.getPublicKey(publicKeyPay());
                                var pin=RSA.encrypt(password, $key);
                                var token = document.getElementById('debit_token').value;
                                for (const iterator of getCollectMethodsStorage().collect_methods) {
                                    if (iterator.product_name==product_name) {
                                        if (iterator.credential_service==credential_name) {                            
                                            var collect_method_id = iterator.id;
                                        }
                                    }
                                }
                                if (card_holder=="" || card_holder==undefined || card_holder==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El nombre y apellido no puede estar vacío");
                                    return;
                                }
                                if (type_document=="" || type_document==undefined || type_document==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El tipo de documento no puede estar vacío");
                                    return;
                                }
                                if (id_doc=="" || id_doc==undefined || id_doc==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El número de documento no puede estar vacío");
                                    return;
                                }
                                if (nro_tarjeta=="" || nro_tarjeta==undefined || nro_tarjeta==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El número de tarjeta no puede estar vacío");
                                    return;                    
                                }
                                if (expiracion=="" || expiracion==undefined || expiracion==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("La fecha de expiración no puede estar vacía");
                                    return;
                                }
                                try{
                                    let month=parseInt(expiracion.split("/")[0]);
                                    if (!(Boolean(month))) {
                                        showModal('msgWarning');
                                        this.warningMessage("El mes de expiración de la tarjeta no puede estar vacio");
                                        return;
                                    }
                                    if(month<1 || month>12){
                                        showModal('msgWarning');
                                        this.warningMessage("El mes de expiración de la tarjeta tiene formato incorrecto");
                                        return;
                                    }
                                    let year=parseInt(expiracion.split("/")[1]);
                                    if (!(Boolean(year))) {
                                        showModal('msgWarning');
                                        this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                        return;
                                    }
                                    if(year<20){
                                        showModal('msgWarning');
                                        this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                        return;
                                    }
                                }catch(er){
                                    showModal('msgWarning');
                                    this.warningMessage("El formato de la fecha de expiración es incorrecto");
                                    return;
                                }
                                if (ccv=="" || ccv==undefined || ccv==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El ccv no puede estar vacío");
                                    return;
                                }
                                if (tipo_cuenta=="" || tipo_cuenta==undefined || tipo_cuenta==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El tipo de cuenta no puede estar vacío");
                                    return;
                                }
                                if (password=="" || password==undefined || password==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El pin no puede estar vacío");
                                    return;
                                }
                                var sequence = getResponseStorage().sequence;
                                var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                                var data = {                                    
                                    "debit_card": {
                                        "card_number": nro_tarjeta,
                                        "expiration_month":parseInt(expiracion.split("/")[0]),
                                        "expiration_year": parseInt(expiracion.split("/")[1]),
                                        "holder_name": card_holder,
                                        "holder_id_doc": "RIF",
                                        "holder_id":`${type_document}${addZeros(id_doc, 9)}`,
                                        "cvc": ccv,
                                        "account_type": tipo_cuenta,
                                        "pin": pin,
                                        "currency": "VED"
                                    }                                      
                                }
                                break;                        
                            default:
                                break;
                        }
                        break;            
                    default:
                        break;
                }
                if (Boolean(data)) {
                    callServicesHttp('send-token-with-card', query, data).then((response) => {
                        if (Boolean(response.code)) {
                            showModal('msgWarning');
                            this.warningMessage(processMessageError(response,mensajeAll));
                            return;                             
                        }else{
                            showModal('msgSuccess');
                            this.successMessage(translate("Token enviado"));
                            return;   
                        }
                    });
                }
            },

            getMercantilToken : function(product_name,credential_name) {                
                var sequence = getResponseStorage().sequence;
                var mensajeAll = translate("message_err_1");
                for (const iterator of getCollectMethodsStorage().collect_methods) {
                    if (iterator.product_name==product_name) {
                        if (iterator.credential_service==credential_name) {                            
                            var collect_method_id = iterator.id;
                        }
                    }
                }
                var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                var card_number = document.getElementById('mercantil_nro_tarjeta').value;
                var type_document = document.getElementById('mercantil_type_document').value;
                var id_doc = document.getElementById('mercantil_id_doc').value;
                if (card_number=="" || card_number==undefined || card_number==null) {
                    showModal('msgWarning');
                    this.warningMessage("El número de tarjeta no puede estar vacío");
                    return;                    
                }
                if (type_document=="" || type_document==undefined || type_document==null) {
                    showModal('msgWarning');
                    this.warningMessage("El tipo de documento no puede estar vacío");
                    return;                    
                }
                if (id_doc=="" || id_doc==undefined || id_doc==null) {
                    showModal('msgWarning');
                    this.warningMessage("El número de documento no puede estar vacío");
                    return;                    
                }
                var data =
                {
                    "card_number": card_number,
                    "payer_id_doc": `${type_document}${addZeros(id_doc, 9)}`
                }
                if (Boolean(data)) {
                    callServicesHttp('send-mercantil-token',query,data).then((response) => {
                        if (Boolean(response.code)) {
                            showModal('msgWarning');
                            this.warningMessage(processMessageError(response,mensajeAll));
                            return;                             
                        }else{
                            showModal('msgSuccess');
                            this.successMessage(translate("Token enviado"));
                            return;                            
                        }                 
                    });                          
                }
            },

            //Mostrar coletilla c2p

            setTooltip : function(banco,coletilla){
                var bank = document.getElementById(banco).value;
                allBanks().forEach(element => {
                    if (element.to_show==bank) {
                        bank = element.value;
                    }
                }); 
                let aux=findBankInfo(bank)
                if(Boolean(aux)){
                    let texto=aux.tooltip;
                    if(Boolean(texto)){
                        document.getElementById(coletilla).innerHTML=texto;
                    }else{
                        document.getElementById(coletilla).innerHTML="";
                    }
                }
            },

            //Obtener info de la tarjeta

            getCardInfo : function (id,product_name,credential_name) {
                document.getElementById('credit_token_bank').style.display= "none";
                document.getElementById('credit_token_ccr').style.display= "none";
                document.getElementById('debit_token_bank').style.display= "none";
                document.getElementById('debit_token_ccr').style.display= "none";
                document.getElementById('credit_otp_bank').style.display= "none";
                document.getElementById('debit_otp_bank').style.display= "none";
                document.getElementById('credit_done_button').className ='col-lg-12 col-md-12 col-sm-12 col-12';
                document.getElementById('debit_done_button').className ='col-lg-12 col-md-12 col-sm-12 col-12';
                var sequence= getResponseStorage().sequence;
                var nro_tarjeta = document.getElementById(id).value;
                for (const iterator of getCollectMethodsStorage().collect_methods) {
                    if (iterator.product_name==product_name) {
                        if (iterator.credential_service==credential_name) {                            
                            var collect_method_id = iterator.id;
                        }
                    }
                }
                var data = {
                    "card_number": nro_tarjeta,
                    "publication_id": getResponseStorage().publication_id                    
                }
                var query = `?sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                var mensajeAll = translate("message_err_1");
                if (Boolean(nro_tarjeta)) {
                    if (nro_tarjeta.length>13) {
                        callServicesHttp('verify-card',query,data).then((response) => {
                            localStorage.setItem('card-info', JSON.stringify(response));
                            if (Boolean(response.code)) { 
                                showModal('msgWarning');
                                this.warningMessage(processMessageError(response,mensajeAll));
                                return;
                            }else{
                                switch (product_name) {
                                    case "TDC_API":
                                        if(Boolean(response.bank_info)){
                                            let bank_name = response.bank_info.name
                                            let bank = getStatic() + response.bank_info.thumbnail;
                                            document.getElementById('credit_bank').innerHTML = `<img src=${bank} height="40px" width="200px" style="object-fit:contain;"/>`;
                                            document.getElementById('credit_bank_name').innerHTML = `<h5 class="title" data-role="title">${bank_name}</h5>`;
                                            if(response.bank_info.card_validation_config.TDC=='OTP_BANK') {
                                                if(response.bank_info.acronym=="BANCAMIGA" || response.bank_info.acronym=="TESORO" || response.bank_info.acronym=="BANFANB"  || response.bank_info.acronym=="BDV"){
                                                    let bankCodigo = response.bank_info;
                                                    document.getElementById('credit_token_bank').style.display= "block";
                                                    document.getElementById('credit_otp_bank').style.display= "block";
                                                    document.getElementById('credit_done_button').className ='col-lg-6 col-md-6 col-sm-6 col-12';
                                                }
                                            }
                                        }else{
                                            if (Boolean(response.otp_ccr_config)) {   
                                                let bank_name = response.financial_card_emitter.name                                         
                                                let bank = getStatic() + response.financial_card_emitter.thumbnail;
                                                document.getElementById('credit_bank').innerHTML = `<img src=${bank} height="40px" width="200px" style="object-fit:contain;"/>`;
                                                document.getElementById('credit_bank_name').innerHTML = `<h5 class="title" data-role="title">${bank_name}</h5>`;
                                                document.getElementById('credit_token_ccr').style.display= "block";
                                                document.getElementById('credit_otp_bank').style.display= "block";
                                                document.getElementById('credit_done_button').className ='col-lg-6 col-md-6 col-sm-6 col-12';                                                                                    
                                            }
                                        }
                                        break;
                                    case "TDD_API":
                                        if(Boolean(response.bank_info)){
                                            let bank_name = response.bank_info.name
                                            let bank = getStatic() + response.bank_info.thumbnail;                                            
                                            document.getElementById('debit_bank').innerHTML = `<img src=${bank} height="40px" width="200px" style="object-fit:contain;"/>`;
                                            document.getElementById('debit_bank_name').innerHTML = `<h5 class="title" data-role="title">${bank_name}</h5>`;
                                            if(response.bank_info.card_validation_config.TDD=='OTP_BANK') {
                                                if(response.bank_info.acronym=="BANCAMIGA" || response.bank_info.acronym=="TESORO" || response.bank_info.acronym=="BANFANB"  || response.bank_info.acronym=="BDV"){
                                                    let bankCodigo = response.bank_info;
                                                    document.getElementById('debit_token_bank').style.display= "block";
                                                    document.getElementById('debit_otp_bank').style.display= "block";
                                                    document.getElementById('debit_done_button').className ='col-lg-6 col-md-6 col-sm-6 col-12';
                                                }
                                            }
                                        }else{
                                            if (Boolean(response.otp_ccr_config)) {                                            
                                                let bank_name = response.financial_card_emitter.name                                         
                                                let bank = getStatic() + response.financial_card_emitter.thumbnail;
                                                document.getElementById('debit_bank').innerHTML = `<img src=${bank} height="40px" width="200px" style="object-fit:contain;"/>`;
                                                document.getElementById('debit_bank_name').innerHTML = `<h5 class="title" data-role="title">${bank_name}</h5>`;
                                                document.getElementById('debit_token_ccr').style.display= "block";
                                                document.getElementById('debit_otp_bank').style.display= "block";
                                                document.getElementById('debit_done_button').className ='col-lg-6 col-md-6 col-sm-6 col-12';                                                                                    
                                            }
                                        }
                                        break;
                                
                                    default:
                                        break;
                                }
                            }
                        });                        
                    }
                }
            },

            //Calcular comisión pago credicard

            calculateCommission : function (id,type,product_name,credential_name) {
                var checkbox = document.querySelector('.required-entry');
                if (checkbox.value==1) {
                    showModal('msgWarning');
                    this.warningMessage("Debe aceptar los términos y condiciones para avanzar");
                    return;
                }
                var mensajeAll = translate("message_err_1");
                switch (product_name) {
                    case 'TDC_API':
                        var card_holder = document.getElementById('credit_card_holder').value;
                        var type_document = document.getElementById('credit_type_document').value;
                        var id_doc = document.getElementById('credit_id_doc').value;
                        var nro_tarjeta = document.getElementById('credit_nro_tarjeta').value;
                        var expiracion = document.getElementById('credit_expiracion').value;
                        var ccv = document.getElementById('credit_ccv').value;
                        var token = document.getElementById('credit_token').value;
                        if (card_holder=="" || card_holder==undefined || card_holder==null) {
                            showModal('msgWarning');
                            this.warningMessage("El nombre y apellido no puede estar vacío");
                            return;
                        }
                        if (type_document=="" || type_document==undefined || type_document==null) {
                            showModal('msgWarning');
                            this.warningMessage("El tipo de documento no puede estar vacío");
                            return;
                        }
                        if (id_doc=="" || id_doc==undefined || id_doc==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de documento no puede estar vacío");
                            return;
                        }
                        if (nro_tarjeta=="" || nro_tarjeta==undefined || nro_tarjeta==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de tarjeta no puede estar vacío");
                            return;                    
                        }else{
                            if (nro_tarjeta<13) {
                                showModal('msgWarning');
                                this.warningMessage("La tarjeta debe poseer al menos 13 dígitos");
                                return;
                            }
                            if(!utils_keyNumber(nro_tarjeta)){
                                showModal('msgWarning');
                                this.warningMessage("El formato del número de tarjeta es incorrecto");
                                return;
                            }
                        }
                        if (expiracion=="" || expiracion==undefined || expiracion==null) {
                            showModal('msgWarning');
                            this.warningMessage("La fecha de expiración no puede estar vacía");
                            return;
                        }else{
                            try{
                                let month=parseInt(expiracion.split("/")[0]);
                                if (!(Boolean(month))) {
                                    showModal('msgWarning');
                                    this.warningMessage("El mes de expiración de la tarjeta no puede estar vacio");
                                    return;
                                }
                                if(month<1 || month>12){
                                    showModal('msgWarning');
                                    this.warningMessage("El mes de expiración de la tarjeta tiene formato incorrecto");
                                    return;
                                }
                                let year=parseInt(expiracion.split("/")[1]);
                                if (!(Boolean(year))) {
                                    showModal('msgWarning');
                                    this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                    return;
                                }
                                if(year<20){
                                    showModal('msgWarning');
                                    this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                    return;
                                }
                            }catch(er){
                                showModal('msgWarning');
                                this.warningMessage("El formato de la fecha de expiración es incorrecto");
                                return;
                            }
                        }
                        if (ccv=="" || ccv==undefined || ccv==null) {
                            showModal('msgWarning');
                            this.warningMessage("El ccv no puede estar vacío");
                            return;
                        }
                        if (Boolean(getCardStorage())) {
                            if (Boolean(getCardStorage().bank_info)) {
                                if (getCardStorage().bank_info.card_validation_config.TDC=='OTP_BANK') {                            
                                    if (token=="" || token==undefined || token==null) {
                                        showModal('msgWarning');
                                        this.warningMessage("El token no puede estar vacío");
                                        return;
                                    }
                                }                            
                            }else{
                                if (Boolean(getCardStorage().otp_ccr_config)) {
                                    if (token=="" || token==undefined || token==null) {
                                        showModal('msgWarning');
                                        this.warningMessage("El token no puede estar vacío");
                                        return;
                                    }                                                       
                                }
                            }                            
                        }
                        break;
                    case 'TDD_API':
                        switch (credential_name) {
                            case 'CREDICARD_PAGOS_TDD':
                                var card_holder = document.getElementById('debit_card_holder').value;
                                var type_document = document.getElementById('debit_type_document').value;
                                var id_doc = document.getElementById('debit_id_doc').value;
                                var nro_tarjeta = document.getElementById('debit_nro_tarjeta').value;
                                var expiracion = document.getElementById('debit_expiracion').value;
                                var ccv = document.getElementById('debit_ccv').value;
                                var tipo_cuenta = document.getElementById('debit_tipo_cuenta').value;                        
                                var password = document.getElementById('pin').value;
                                var $key = RSA.getPublicKey(publicKeyPay());
                                var pin=RSA.encrypt(password, $key);
                                var token = document.getElementById('debit_token').value;
                                if (card_holder=="" || card_holder==undefined || card_holder==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El nombre y apellido no puede estar vacío");
                                    return;
                                }
                                if (type_document=="" || type_document==undefined || type_document==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El tipo de documento no puede estar vacío");
                                    return;
                                }
                                if (id_doc=="" || id_doc==undefined || id_doc==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El número de documento no puede estar vacío");
                                    return;
                                }
                                if (nro_tarjeta=="" || nro_tarjeta==undefined || nro_tarjeta==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El número de tarjeta no puede estar vacío");
                                    return;                    
                                }else{
                                    if (nro_tarjeta<13) {
                                        showModal('msgWarning');
                                        this.warningMessage("La tarjeta debe poseer al menos 13 dígitos");
                                        return;
                                    }
                                    if(!utils_keyNumber(nro_tarjeta)){
                                        showModal('msgWarning');
                                        this.warningMessage("El formato del número de tarjeta es incorrecto");
                                        return;
                                    }
                                }
                                if (expiracion=="" || expiracion==undefined || expiracion==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("La fecha de expiración no puede estar vacía");
                                    return;
                                }
                                try{
                                    let month=parseInt(expiracion.split("/")[0]);
                                    if (!(Boolean(month))) {
                                        showModal('msgWarning');
                                        this.warningMessage("El mes de expiración de la tarjeta no puede estar vacio");
                                        return;
                                    }
                                    if(month<1 || month>12){
                                        showModal('msgWarning');
                                        this.warningMessage("El mes de expiración de la tarjeta tiene formato incorrecto");
                                        return;
                                    }
                                    let year=parseInt(expiracion.split("/")[1]);
                                    if (!(Boolean(year))) {
                                        showModal('msgWarning');
                                        this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                        return;
                                    }
                                    if(year<20){
                                        showModal('msgWarning');
                                        this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                        return;
                                    }
                                }catch(er){
                                    showModal('msgWarning');
                                    this.warningMessage("El formato de la fecha de expiración es incorrecto");
                                    return;
                                }
                                if (ccv=="" || ccv==undefined || ccv==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El ccv no puede estar vacío");
                                    return;
                                }
                                if (tipo_cuenta=="" || tipo_cuenta==undefined || tipo_cuenta==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El tipo de cuenta no puede estar vacío");
                                    return;
                                }
                                if (password=="" || password==undefined || password==null) {
                                    showModal('msgWarning');
                                    this.warningMessage("El pin no puede estar vacío");
                                    return;
                                }
                                if (Boolean(getCardStorage().bank_info)) {
                                    if (getCardStorage().bank_info.card_validation_config.TDD=='OTP_BANK') {                            
                                        if (token=="" || token==undefined || token==null) {
                                            showModal('msgWarning');
                                            this.warningMessage("El token no puede estar vacío");
                                            return;
                                        }
                                    }                            
                                }else{
                                    if (Boolean(getCardStorage().otp_ccr_config)) {
                                        if (token=="" || token==undefined || token==null) {
                                            showModal('msgWarning');
                                            this.warningMessage("El token no puede estar vacío");
                                            return;
                                        }                                                       
                                    }
                                }
                                break;                        
                            default:
                                break;
                        }
                        break;            
                    default:
                        break;
                }
                var sequence = getResponseStorage().sequence;
                var monto = quote.totals()['grand_total'];                
                var nro_tarjeta = document.getElementById(id).value;
                for (const iterator of getCollectMethodsStorage().collect_methods) {
                    if (iterator.product_name==product_name) {
                        if (iterator.credential_service==credential_name) {                            
                            var collect_method_id = iterator.id;
                        }
                    }
                }
                var query= `?sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`
                if (nro_tarjeta=="" || nro_tarjeta==undefined || nro_tarjeta==null) {
                    showModal('msgWarning');
                    this.warningMessage("El número de tarjeta no puede estar vacío");
                    return;
                }
                var data = {
                    "card_number": nro_tarjeta,
                    "amount": getResponseStorage().total,
                    "currency": "VED",
                    "card_type": type,
                    "bank_type": null
                }
                
                if(Boolean(nro_tarjeta) && Boolean(data.amount)){
                    if (product_name=='TDC_API') {
                        callServicesHttp('get-commision',query,data).then((response) => {
                            if (Boolean(response.code)) {
                                showModal('msgWarning');
                                this.warningMessage(processMessageError(response,mensajeAll));
                                return;                             
                            }else{
                                this.amountCommission(response?.amount_formatted);
                                showModal('payTransactionCredit');
                            }
                        });
                    }else if(product_name=='TDD_API'){
                        callServicesHttp('get-commision',query,data).then((response) => {
                            if (Boolean(response.code)) {
                                showModal('msgWarning');
                                this.warningMessage(processMessageError(response,mensajeAll));
                                return;                             
                            }else{
                                this.amountCommission(response?.amount_formatted);
                                showModal('payTransactionDebit');
                            }
                        });
                    }
                }
            },

            //Pagar

            payWithCommission : function(id,type,product_name,credential_name) {
                var checkbox = document.querySelector('.required-entry');
                if (checkbox.value==1) {
                    showModal('msgWarning');
                    this.warningMessage("Debe aceptar los términos y condiciones para avanzar");
                    return;
                }
                var mensajeAll = translate("message_err_1");
                switch (product_name) {
                    case 'TDC_API':
                        this.closeModal('payTransactionCredit');
                        var card_holder = document.getElementById('credit_card_holder').value;
                        var type_document = document.getElementById('credit_type_document').value;
                        var id_doc = document.getElementById('credit_id_doc').value;
                        var nro_tarjeta = document.getElementById('credit_nro_tarjeta').value;
                        var expiracion = document.getElementById('credit_expiracion').value;
                        var ccv = document.getElementById('credit_ccv').value;
                        var token = document.getElementById('credit_token').value;
                        for (const iterator of getCollectMethodsStorage().collect_methods) {
                            if (iterator.product_name==product_name) {
                                if (iterator.credential_service==credential_name) {                            
                                    var collect_method_id = iterator.id;
                                }
                            }
                        }
                        var sequence = getResponseStorage().sequence;
                        var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                        var data = {
                            "credit_card": {
                                "card_number": nro_tarjeta,
                                "expiration_month":parseInt(expiracion.split("/")[0]),
                                "expiration_year": parseInt(expiracion.split("/")[1]),
                                "holder_name": card_holder.trim().toUpperCase(),
                                "holder_id_doc": "RIF",
                                "holder_id":`${type_document}${addZeros(id_doc, 9)}`,
                                "cvc": ccv,
                                "currency" : "VES",
                                "bank_card_validation": {
                                    "token": token,
                                    "bank_code": getCardStorage()?.bank_info?.code,
                                    "rif": `${type_document}${addZeros(id_doc, 9)}`,
                                }
                            },
                            "reason": "Movistar pago CREDICARD PAGOS",
                            "currency": "VED",
                            "payer_name": card_holder,
                            "card_bank_code": getCardStorage()?.bank_info?.code,
                            "bank_code": getCardStorage()?.bank_info?.code
                        }
                        break;
                    case 'TDD_API':
                        switch (credential_name) {
                            case 'CREDICARD_PAGOS_TDD':
                                this.closeModal('payTransactionDebit');
                                var card_holder = document.getElementById('debit_card_holder').value;
                                var type_document = document.getElementById('debit_type_document').value;
                                var id_doc = document.getElementById('debit_id_doc').value;
                                var nro_tarjeta = document.getElementById('debit_nro_tarjeta').value;
                                var expiracion = document.getElementById('debit_expiracion').value;
                                var ccv = document.getElementById('debit_ccv').value;
                                var tipo_cuenta = document.getElementById('debit_tipo_cuenta').value;                        
                                var $key = RSA.getPublicKey(publicKeyPay());
                                var pin=RSA.encrypt(document.getElementById('pin').value, $key);
                                var token = document.getElementById('debit_token').value;
                                for (const iterator of getCollectMethodsStorage().collect_methods) {
                                    if (iterator.product_name==product_name) {
                                        if (iterator.credential_service==credential_name) {                            
                                            var collect_method_id = iterator.id;
                                        }
                                    }
                                }
                                var sequence = getResponseStorage().sequence;
                                var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                                var data = {
                                    "debit_card": {
                                        "card_number": nro_tarjeta,
                                        "expiration_month":parseInt(expiracion.split("/")[0]),
                                        "expiration_year": parseInt(expiracion.split("/")[1]),
                                        "holder_name": card_holder.trim().toUpperCase(),
                                        "holder_id_doc": "RIF",
                                        "holder_id":`${type_document}${addZeros(id_doc, 9)}`,
                                        "cvc": ccv,
                                        "account_type": tipo_cuenta,
                                        "pin": pin,
                                        "bank_card_validation": {
                                            "token": token,
                                            "bank_code": getCardStorage()?.bank_info?.code,
                                            "rif": `${type_document}${addZeros(id_doc, 9)}`,
                                        }
                                    },
                                    "reason": "Movistar pago CREDICARD PAGOS",
                                    "currency": "VED",
                                    "payer_name": card_holder,
                                    "card_bank_code": getCardStorage()?.bank_info?.code,
                                    "bank_code": getCardStorage()?.bank_info?.code
                                }                            
                                break;                        
                            default:
                                break;
                        }
                        break;            
                    default:
                        break;
                }
                if (Boolean(data)) {
                    callServicesHttp('payment', query, data).then((response) => {
                        if (Boolean(response.code)) {
                            showModal('msgWarning');
                            this.warningMessage(processMessageError(response,mensajeAll));
                            return;                             
                        }else{
                            waitDocumentId('agreementsCheckout', 5000)
                            .then((elemento) => {
                                elemento.style.display= "none";
                            })
                            .catch((error) => {
                                console.error('Error:', error.message);
                            });
                            this.placeOrder();
                            this.setReciboInfo(response);
                        }
                    });
                }
            },

            payWithoutCommission: function(id,type,product_name,credential_name) {
                var checkbox = document.querySelector('.required-entry');
                if (Boolean(checkbox)) {
                    if (checkbox.value==1) {
                        showModal('msgWarning');
                        this.warningMessage("Debe aceptar los términos y condiciones para avanzar");
                        return;
                    }                    
                }
                switch (credential_name) {
                    case 'MERCANTIL_TDD':
                        var card_holder = document.getElementById('mercantil_card_holder').value;
                        var type_document = document.getElementById('mercantil_type_document').value;
                        var id_doc = document.getElementById('mercantil_id_doc').value;
                        var nro_tarjeta = document.getElementById('mercantil_nro_tarjeta').value;
                        var expiracion = document.getElementById('mercantil_expiracion').value;
                        var ccv = document.getElementById('mercantil_ccv').value;
                        var tipo_cuenta = document.getElementById('mercantil_tipo_cuenta').value;
                        var token = document.getElementById('mercantil_token').value;
                        for (const iterator of getCollectMethodsStorage().collect_methods) {
                            if (iterator.product_name==product_name) {
                                if (iterator.credential_service==credential_name) {                            
                                    var collect_method_id = iterator.id;
                                }
                            }
                        }
                        var sequence = getResponseStorage().sequence;
                        var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                        if (card_holder=="" || card_holder==undefined || card_holder==null) {
                            showModal('msgWarning');
                            this.warningMessage("El nombre y apellido no puede estar vacío");
                            return;
                        }
                        if (type_document=="" || type_document==undefined || type_document==null) {
                            showModal('msgWarning');
                            this.warningMessage("El tipo de documento no puede estar vacío");
                            return;
                        }
                        if (id_doc=="" || id_doc==undefined || id_doc==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de documento no puede estar vacío");
                            return;
                        }
                        if (nro_tarjeta=="" || nro_tarjeta==undefined || nro_tarjeta==null) {
                            showModal('msgWarning');
                            this.warningMessage("El número de tarjeta no puede estar vacío");
                            return;                    
                        }
                        if (expiracion=="" || expiracion==undefined || expiracion==null) {
                            showModal('msgWarning');
                            this.warningMessage("La fecha de expiración no puede estar vacía");
                            return;
                        }
                        try{
                            var month=parseInt(expiracion.split("/")[0]);
                            if (!(Boolean(month))) {
                                showModal('msgWarning');
                                this.warningMessage("El mes de expiración de la tarjeta no puede estar vacio");
                                return;
                            }
                            if(month<1 || month>12){
                                showModal('msgWarning');
                                this.warningMessage("El mes de expiración de la tarjeta tiene formato incorrecto");
                                return;
                            }
                            var year=parseInt("20"+expiracion.split("/")[1]);
                            if (!(Boolean(year))) {
                                showModal('msgWarning');
                                this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                return;
                            }
                            if(year<20){
                                showModal('msgWarning');
                                this.warningMessage("El año de expiración de la tarjeta no puede estar vacio");
                                return;
                            }
                        }catch(er){
                            showModal('msgWarning');
                            this.warningMessage("El formato de la fecha de expiración es incorrecto");
                            return;
                        }
                        if (ccv=="" || ccv==undefined || ccv==null) {
                            showModal('msgWarning');
                            this.warningMessage("El ccv no puede estar vacío");
                            return;
                        }
                        if (tipo_cuenta=="" || tipo_cuenta==undefined || tipo_cuenta==null) {
                            showModal('msgWarning');
                            this.warningMessage("El tipo de cuenta no puede estar vacío");
                            return;
                        }
                        if (token=="" || token==undefined || token==null) {
                            showModal('msgWarning');
                            this.warningMessage("La OTP no puede estar vacío");
                            return;
                        }
                        var data =
                            {
                                "card_number": nro_tarjeta,
                                "expiration_month":month,
                                "expiration_year": year,
                                "payer_id_doc": `${type_document}${addZeros(id_doc, 9)}`,
                                "cvv": ccv,
                                "otp": token,
                                "account_type": tipo_cuenta,
                                "reason": "Movistar pago MERCANTIL TDD",
                                "currency": "VED",
                                "card_bank_code": "0105"
                            }
                        
                        break;
                    case 'BANCARIBE_MOBILE_PAYMENT_SEARCH':
                        var payer_phone = document.getElementById('p2p_phone').value;
                        var payer_code_phone = document.getElementById('p2p_code_phone').value;
                        var type_document = document.getElementById('p2p_type_document').value;
                        var p2p_id_doc = document.getElementById('p2p_id_doc').value;
                        var amount = document.getElementById('p2p_monto').value;
                        var reference = document.getElementById('p2p_reference').value;
                        for (const iterator of getCollectMethodsStorage().collect_methods) {
                            if (iterator.product_name==product_name) {
                                if (iterator.credential_service==credential_name) {                            
                                    var collect_method_id = iterator.id;
                                }
                            }
                        }
                        var sequence = getResponseStorage().sequence;
                        if (payer_code_phone==null || payer_code_phone=="" || payer_code_phone==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el prefijo del telefono");
                            return;
                        }
                        if (payer_phone==null || payer_phone=="" || payer_phone==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el número del telefono");
                            return;
                        }else{
                            if (payer_phone.length<7) {
                                showModal('msgWarning');
                                this.warningMessage("El número de teléfono debe ser de al menos 7 dígitos");
                                return;
                            }
                        }
                        if (type_document==null || type_document=="" || type_document==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el tipo de documento");
                            return;
                        }
                        if (p2p_id_doc==null || p2p_id_doc=="" || p2p_id_doc==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el número de documento");
                            return;
                        }
                        if (amount==null || amount=="" || amount==undefined || amount=="0,00" || amount=="0" || amount=="0,0") {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el monto");
                            return;
                        }
                        if (reference==null || reference=="" || reference==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar la referencia");
                            return;
                        }
                        this.amountCommission(amount)
                        var monto=[];
                        try{
                            var a=null;
                            try{
                                a = amount;
                                a=a.replace(/\./g,"").replace(/,/g,"");
                                a=(replaceAll(a," ","")+"").trim();
                            }catch(e){
                                a=null;
                            }
                            if(a==null || a==undefined || a=="" || a==0){
                                this.mensaje="El monto no puede estar vacío";
                                this.msg.warning();
                                return;
                            }
                            try{
                                monto=(parseInt(a)/100).toFixed(2);
                            var amountToSend=parseFloat(monto);
                            }catch(er3){
                                monto=0;
                            }
                             if(monto==""){
                                this.mensaje="Monto vacío";
                                this.msg.warning();
                                return;
                            }
                        }catch(er1){
                            monto="";
                        }
                        var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}&amount=${amountToSend}`;
                        var data =
                            {
                                "payer_phone": `${payer_code_phone}${payer_phone}`,
                                "payer_id_doc": `${type_document}${addZeros(p2p_id_doc, 9)}`,
                                "reference": reference,
                                "reason": "Movistar pago BANCARIBE PAGO MOVIL"
                            }
                        break;                
                    case 'BANCARIBE_C2P':
                        var payer_phone = document.getElementById('c2p_phone').value;
                        var payer_code_phone = document.getElementById('c2p_code_phone').value;
                        var type_document = document.getElementById('c2p_type_document').value;
                        var c2p_id_doc = document.getElementById('c2p_id_doc').value;
                        var bank = document.getElementById('c2p_bank').value;
                        var c2p_token = document.getElementById('c2p_token').value;
                        for (const iterator of getCollectMethodsStorage().collect_methods) {
                            if (iterator.product_name==product_name) {
                                if (iterator.credential_service==credential_name) {                            
                                    var collect_method_id = iterator.id;
                                }
                            }
                        }
                        var sequence = getResponseStorage().sequence;
                        var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                        if (type_document==null || type_document=="" || type_document==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el tipo de documento");
                            return;
                        }
                        if (c2p_id_doc==null || c2p_id_doc=="" || c2p_id_doc==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el número de documento");
                            return;
                        }
                        if (payer_code_phone==null || payer_code_phone=="" || payer_code_phone==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el prefijo del telefono");
                            return;
                        }
                        if (payer_phone==null || payer_phone=="" || payer_phone==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el número del telefono");
                            return;
                        }else{
                            if (payer_phone.length<7) {
                                showModal('msgWarning');
                                this.warningMessage("El número de teléfono debe ser de al menos 7 dígitos");
                                return;
                            }
                        }
                        if (bank==null || bank=="" || bank==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el banco emisor");
                            return;
                        }
                        if (c2p_token==null || c2p_token=="" || c2p_token==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar la clave de operaciones especiales");
                            return;
                        }
                        var payer_bank_code;

                        allBanks().forEach(element => {
                            if (element.to_show==bank) {
                                payer_bank_code = element.value;
                            }
                        });
                        var data =
                            {
                                "payer_phone": `${payer_code_phone}${payer_phone}`,
                                "payer_bank_code": payer_bank_code,
                                "payer_id_doc": `${type_document}${addZeros(c2p_id_doc, 9)}`,
                                "otp": c2p_token,
                                "reason": "Movistar pago BANCARIBE C2P"
                            }
                        break;                
                    case 'MERCANTIL_C2P':
                        var payer_phone = document.getElementById('mercantil_c2p_phone').value;
                        var payer_code_phone = document.getElementById('mercantil_c2p_code_phone').value;
                        var type_document = document.getElementById('mercantil_c2p_type_document').value;
                        var c2p_id_doc = document.getElementById('mercantil_c2p_id_doc').value;
                        var bank = document.getElementById('mercantil_c2p_bank').value;
                        var c2p_token = document.getElementById('mercantil_c2p_token').value;
                        for (const iterator of getCollectMethodsStorage().collect_methods) {
                            if (iterator.product_name==product_name) {
                                if (iterator.credential_service==credential_name) {                            
                                    var collect_method_id = iterator.id;
                                }
                            }
                        }
                        var sequence = getResponseStorage().sequence;
                        var query = `?country=VE&sequence=${sequence}&product_name=${product_name}&collect_method_id=${collect_method_id}`;
                        if (type_document==null || type_document=="" || type_document==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el tipo de documento");
                            return;
                        }
                        if (c2p_id_doc==null || c2p_id_doc=="" || c2p_id_doc==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el número de documento");
                            return;
                        }
                        if (payer_code_phone==null || payer_code_phone=="" || payer_code_phone==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el prefijo del telefono");
                            return;
                        }
                        if (payer_phone==null || payer_phone=="" || payer_phone==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el número del telefono");
                            return;
                        }else{
                            if (payer_phone.length<7) {
                                showModal('msgWarning');
                                this.warningMessage("El número de teléfono debe ser de al menos 7 dígitos");
                                return;
                            }
                        }
                        if (bank==null || bank=="" || bank==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar el banco emisor");
                            return;
                        }
                        if (c2p_token==null || c2p_token=="" || c2p_token==undefined) {
                            showModal('msgWarning');
                            this.warningMessage("Debe ingresar la clave de operaciones especiales");
                            return;
                        }
                        var payer_bank_code;

                        allBanks().forEach(element => {
                            if (element.to_show==bank) {
                                payer_bank_code = element.value;
                            }
                        });
                        var data =
                            {
                                "payer_phone": `${payer_code_phone}${payer_phone}`,
                                "payer_bank_code": payer_bank_code,
                                "payer_id_doc": `${type_document}${addZeros(c2p_id_doc, 9)}`,
                                "otp": c2p_token,
                                "reason": "Movistar pago MERCANTIL C2P"
                            }
                        break;                
                    default:
                        break;
                }

                this.data(data);
                this.credential_name(credential_name);
                this.query(query);

                if (credential_name=="BANCARIBE_MOBILE_PAYMENT_SEARCH") {                    
                    this.amountCommission(amount);
                } else {                    
                    this.amountCommission("Bs. " + parseAmount(getResponseStorage().total));
                }
                showModal('payTransaction');
                
            },
            
            payWithoutCommission2 : function(){
                this.closeModal('payTransaction')
                var mensajeAll = translate("message_err_1");
                var data = this.data();
                var query = this.query();
                var credential_name = this.credential_name();
                if (Boolean(data)) {
                    callServicesHttp('payment', query, data).then((response) => {
                        if (Boolean(response.code)) {
                            showModal('msgWarning');
                            this.warningMessage(processMessageError(response,mensajeAll));
                            return;                             
                        }else{
                            waitDocumentId('agreementsCheckout', 5000)
                            .then((elemento) => {
                                elemento.style.display= "none";
                            })
                            .catch((error) => {
                                console.error('Error:', error.message);
                            });
                            this.cleanP2P();
                            closeAll();
                            this.showReciboPartial(response);
                        }
                    });
                }
            },

            //Mostrar recibo parcial

            showReciboPartial : async function(response){
                if (!response.paid) {
                    this.listTDCCredicard(false);
                    this.listTDDCredicard(false);
                    this.listTDDMercantil(false);
                    this.listC2PBancaribe(false);
                    this.listC2PMercantil(false); 
                    this.listP2P(true); 
                    this.p2p_pay_validation(true);
                    var montoTotal = [];
                    waitDocumentId('reciboPartial', 5000)
                    .then((elemento) => {
                        elemento.innerHTML = `<tr></tr>`;
                    })
                    .catch((error) => {
                        console.error('Error:', error.message);
                    });
                    response.payments.forEach(element => {
                        montoTotal.push(element?.amount);
                        var result = montoTotal.reduce((a, b) => a + b, 0);
                        var saveResult = response.total-result;                       
                        this.p2p_monto(saveResult.toFixed(2));                       
                        waitDocumentId('reciboPartial', 5000)
                        .then((elemento) => {
                            // elemento.innerHTML = `<tr></tr>`;
                            var innerRecibo;
                            innerRecibo = `
                                <tr>
                                    <td data-title="FECHA"  class="font-regular" style="padding:10px;padding-bottom:10px;word-wrap: break-word;font-size:13px;"scope="row">
                                        <label >&nbsp;<span>${formattingDate(element?.created_at)}</span></label>
                                    </td>	
                                    <td data-title="REFERENCIA"  class="font-regular" style="padding:10px;padding-bottom:10px;word-wrap: break-word;font-size:13px;"scope="row">
                                        <label >&nbsp;<span>${element?.payer_reference}</span></label>
                                    </td>	 
                                    <td data-title="MONEDA"  class="font-regular" style="padding:10px;padding-bottom:10px;word-wrap: break-word;font-size:13px;"scope="row">
                                        <label >&nbsp;<span>${element?.currency_code}</span></label>
                                    </td>	 
                                    <td data-title="MONTO"  class="font-regular" style="padding:10px;padding-bottom:10px;word-wrap: break-word;font-size:13px;"scope="row">
                                        <label>&nbsp;Bs. <span>${element?.amount}</span></label>                                                            
                                    </td>
                                </tr>`
                            elemento.innerHTML += innerRecibo;
                        })
                        .catch((error) => {
                            console.error('Error:', error.message);
                        });        
                    });                              
                }else{
                    this.placeOrder();
                    this.setReciboInfo(response);
                }
            },

            //Mostrar recibo

            setReciboInfo : async function(response){
                var payment_info = response;
                    if(Boolean(payment_info)){
                        if(Boolean(payment_info?.code)){
                            if(payment_info.code!=200 || payment_info.code!='200'){
                                showModal('msgWarning');
                                this.warningMessage(translate(payment_info?.message.toLowerCase()));
                                return;
                            }
                        }else{
                            this.listTDCCredicard(false);
                            this.listTDDCredicard(false);
                            this.listTDDMercantil(false);
                            this.listC2PBancaribe(false);
                            this.listC2PMercantil(false);
                            this.listP2P(false);
                            this.p2p_pay_validation(false);
                            this.showBillResult(true);
                            var publication_info = payment_info;
                            this.payment_info(payment_info);
                            this.publication_name(publication_info?.publication_name);
                            this.sequence(publication_info?.sequence);
                            this.client_name(publication_info?.client_name);
                            if (publication_info?.canceled == true) {
                                this.actual_status("CANCELADO");
                                this.actual_status_icon("fas fa-times icon_color_red");
                            }else if (publication_info?.paid == true){
                                this.actual_status("PAGADO")
                                this.actual_status_icon("fas fa-check icon_color_green")
                            }else if (publication_info?.confirmed === true && publication_info?.paid === false && publication_info?.canceled === false){
                                this.actual_status("CONFIRMADO")
                                this.actual_status_icon("fas fa-clock icon_color_blue");
                            }else if (publication_info?.confirmed === false && publication_info?.paid === false && publication_info?.canceled === false){
                                this.actual_status("PENDIENTE")
                                this.actual_status_icon("fas fa-clock icon_color_blue");
                            }else if (publication_info?.confirmed === true && publication_info?.paid === true && publication_info?.canceled === false){
                                this.actual_status("PAGADO")
                                this.actual_status_icon("fas fa-check icon_color_green");
                            }else if (publication_info?.confirmed === true && publication_info?.paid === false && publication_info?.canceled === true){
                                this.actual_status("CANCELADO")
                                this.actual_status_icon("fas fa-times icon_color_red");
                            }
                            this.client_id_doc(publication_info?.client_id_doc);
                            this.client_phone(publication_info?.client_phone);
                            this.client_email(publication_info?.client_email);
                            this.created_at(formattingDate(publication_info?.info?.created_at));
                            this.updated_at(formattingDate(publication_info?.info?.updated_at));
                            this.total_converted_amount(parseAmount(publication_info?.total_converted?.VED?.amount-(publication_info?.total_converted?.VED?.amount*0.16))); //price-(price*iva));
                            this.total_iva(calculateIva(publication_info?.total_converted?.VED?.amount,0.16));
                            this.total_amount(parseAmount(publication_info?.total_converted?.VED?.amount));                            
                            this.paid_at(formattingDate(publication_info?.paid_at));
                            this.sequence(publication_info?.sequence);
                            publication_info?.payments.forEach(element => {
                                this.collector_bank_name(element?.collector_bank_name);
                                this.collector_bank_acronym(element?.collector_bank_acronym);
                                this.collector_bank_thumbnail( getStatic() + element?.collector_bank_thumbnail)
                                if (element?.ccr!=null) {
                                    this.payment_ccr(element?.ccr);
                                    this.card_type(element?.ccr?.card_type);
                                    this.affiliate(element?.ccr?.affiliate);
                                    this.terminal(element?.ccr?.terminal);
                                    this.trace(element?.ccr?.trace);
                                    if(element?.ccr?.approval!=null){
                                    this.approval(element?.ccr?.approval);
                                    }
                                }else{
                                    if(element?.payer_reference!=null){
                                    this.external_reference(element?.payer_reference);
                                    }
                                    this.payment_method(element?.payment_method);
                                    this.payer_id_doc(element?.payer_id_doc);
                                    this.payer_phone(element?.payer_phone);
                                }
                            });
                            publication_info?.items.forEach(element => {
                                this.serial(element?.serial);
                                this.expiration_day(element?.expiration_day);
                            });
                            if (!Boolean(this.payment_ccr()) && Boolean(this.collector_bank_acronym())) {
                                this.ccr_collector_bank(true);
                            }
                            var paymentType;  
                            publication_info?.payments.forEach(element => {
                                    paymentType = `
                                        <p data-bind="if:payment_ccr">
                                            <label class="Poppins-regular" style="margin-top:0px;margin-bottom:0px;color:black;font-size:12px;">Método: <b>${translate(element?.payment_method.trim())}</b>&nbsp;&nbsp;&nbsp;</label>		
                                            </p>
                                            `
                                            // <label class="Poppins-regular" style="margin-top:0px;margin-bottom:0px;color:black;font-size:12px;" data-bind="if:payer_id_doc">RIF: <b>${element?.payer_id_doc}</b>&nbsp;&nbsp;&nbsp;</label>		
                                            // <label class="Poppins-regular" style="margin-top:0px;margin-bottom:0px;color:black;font-size:12px;" data-bind="if:payer_phone">Telefono: <b>${element?.payer_phone}</b>&nbsp;&nbsp;&nbsp;</label>		
                                var content;                                
                                content = `                            
                                    <div class="card">
                                        <div class="card-body" style="padding:20px;">
                                            <div class="row">
                                                <div class="col-lg-6 col-md-6 col-sm-6 col-12 d-flex">
                                                    <div data-bind="if:collector_bank_thumbnail">
                                                        <img style="max-width: 6rem !important; height: 32px !important; object-fit: contain !important;" src="${ getStatic() + element?.collector_bank_thumbnail}" height="40px">
                                                    </div>
                                                    <div style="display:flex;">
                                                        <div>
                                                        <h5 class="Poppins-light" style="margin-top:0px;margin-bottom:0px;"><span>${element?.collector_bank_name}</span></h5> 
                                                `+ paymentType + 
                                                `</div>
                                                    </div>
                                                </div>
                                                <div class="col-lg-6 col-md-6 col-sm-6 col-12" style="text-align:right;">
                                                    <h4 class="Poppins-bold" style="margin-top:0px;margin-bottom:0px;color:#5bc500;" data-bind="if:external_reference"><span data-bind="text:external_reference">${element?.payer_reference}</span></h4>
                                                    <label class="Poppins-regular" style="margin-top:0px;margin-bottom:0px;color:#757575;font-size:14px;" data-bind="if:actual_status"><i [class]="actual_status_icon" aria-hidden="true"></i>&nbsp;&nbsp;<span data-bind="text:actual_status"></span></label><br data-bind="if:actual_status">
                                                </div>
                                            </div>
                                            <div style="margin-top:15px;" class="row">
                                                <div class="col-lg-12 col-md-12 col-sm-12 col-12" style="text-align:center;" data-bind="if:total_amount">
                                                    <h2 class="Poppins-light" style="color:black;margin-bottom:0px;"><label class="Poppins-bold" style="font-size:14px;margin-bottom:0px;">Bs.</label>&nbsp;<span>${parseAmount(element?.amount)}</span></h2>
                                                </div>
                                                <div class="col-lg-12 col-md-12 col-sm-12 col-12" style="text-align:center;color:#9e9e9e;" data-bind="if:publication_name">
                                                    <h6 class="Poppins-light" style="color:black;margin-top:0px;" ><span data-bind="text:publication_name">${publication_info?.publication_name}</span></h6>
                                                </div>
                                            </div>
                                            <div style="margin-top:15px;" class="row">
                                                <table id="table-inicio" class="table table-mc-light-blue" style="background:white;border-radius:5px;">
                                                    <tbody>
                                                        <td>
                                                            <p class="Poppins-regular">
                                                                <b>Para</b><br>
                                                                Telefonica Venezolana C.A.<br>
                                                                J003439940
                                                            </p>
                                                        </td>
                                                        <td>
                                                            <p class="Poppins-regular">
                                                                <b>De</b><br>
                                                                <span data-bind="text:client_name">${publication_info?.client_name}</span><br>
                                                                <span data-bind="text:client_id_doc">${publication_info?.client_id_doc}</span>
                                                            </p>
                                                        </td>
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div style="margin-top:15px;" class="row">
                                                <div class="col-lg-6 col-md-6 col-sm-6 col-12" style="text-align:left;">
                                                    <div style="width:100%;">
                                                        <label class="Poppins-bold">Procesado por:&nbsp;<span data-bind="text:collector_bank_acronym">${element?.collector_bank_acronym}</span></b></label>
                                                        <div data-bind="if:payment_method">
                                                            <img style="max-width: 6rem !important; height: 32px !important; object-fit: contain !important;" src="${ getStatic() + element?.collector_bank_thumbnail}" height="40px">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-lg-6 col-md-6 col-sm-6 col-12" style="text-align:right;">
                                                    <label class="Poppins-regular" style="margin-top:0px;margin-bottom:0px;color:black;font-size:12px;" data-bind="if:paid_at"><span data-bind="text:paid_at">${formattingDate(publication_info?.paid_at)}</span></label><br>
                                                    <label class="Poppins-regular" style="margin-top:0px;margin-bottom:0px;color:black;font-size:10px;" data-bind="if:sequence">Nº Orden:&nbsp;&nbsp;<span data-bind="text:sequence">${publication_info?.sequence}</span></label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>`
                                if (element.payment_method=="MOBILE_PAYMENT_SEARCH_API") {
                                    this.completeRecibo(false);
                                    waitDocumentId('detailsPayment', 5000)
                                    .then((elemento) => {
                                        elemento.innerHTML += content;
                                    })
                                    .catch((error) => {
                                        console.error('Error:', error.message);
                                    });            
                                }else{
                                    this.partialRecibo(false);
                                }
                            });
                        }
                    }
            },

            //Enmascarar monto

            moneyMask : function(value){
                value = value.replace('.', '').replace(',', '').replace(/\D/g, '')
              
                const options = { minimumFractionDigits: 2 }
                const result = new Intl.NumberFormat('pt-BR', options).format(
                  parseFloat(value) / 100
                )              
                return result
            },

            devolverEventMaster : function (event, objeto) {
                const regex= /^\d+$/;
                var inputElement = document.getElementById('p2p_monto')             
                inputElement.value = this.moneyMask(inputElement.value);

                var input = document.getElementById('p2p_monto')

                
                if (!(event == null || event == undefined || event == "")) {
                    if (input.value == null || input.value=="NaN") {
                        input.value = "0,00";
                    }
                    if (event.keyCode == 8) {
                        if (input.value != null || input.value=="NaN") {
                            if (input.value == "") {
                                input.value = "0,00";
                            } else {
                                if (input.value.length == 3) {
                                    input.value = "0," + input.value.charAt(0) + input.value.charAt(2);
                                }
                            }
                        } else {
                            input.value = "0,00";
                        }
                    }
                    if (regex.test(event.key)) {
                        if (input.value != null) {
                            if (input.value.length == 4) {
                                if (input.value == "0,00") {
                                    if (event.key == 0 || event.key == "0") {
                                        return false;
                                    } else {
                                        input.value = "0,0" + event.key;
                                        return false;
                                    }
                                } else {
                                    if (input.value.substring(0, 3) == "0,0") {
                                        input.value = "0," + input.value.charAt(input.value.length - 1) + event.key;
                                        return false;
                                    } else {
                                        if (input.value.charAt(0) == "0" || input.value.charAt(0) == 0) {
                                            input.value = input.value.charAt(2) + "," + input.value.charAt(3) + event.key;
                                            return false;
                                        }
                                    }
                                }
                            }
                        }
                    } else {
                        return false;
                    }
                }
            },

            getEventMontoMaster : function (event, objeto) {
                const regex= /^\d+$/;
                var input = document.getElementById('p2p_monto')
                if (!(event == null || event == undefined || event == "")) {
                    if (regex.test(event.key)) {
                        if (input.value != null) {
                            if (input.value.length == 4) {
                                if (input.value == "0,00") {
                                    if (event.key == 0 || event.key == "0") {
                                        return false;
                                    } else {
                                        input.value = "0,0" + event.key;
                                        return false;
                                    }
                                } else {
                                    if (input.value.substring(0, 3) == "0,0") {
                                        input.value = "0," + input.value.charAt(input.value.length - 1) + event.key;
                                        return false;
                                    } else {
                                        if (input.value.charAt(0) == "0" || input.value.charAt(0) == 0) {
                                            input.value = input.value.charAt(2) + "," + input.value.charAt(3) + event.key;
                                            return false;
                                        }
                                    }
                                }
                            }
                        }
                    } else {
                        return false;
                    }
                }
            },

            moveCursorToEndMaster : function (objeto) {
                // $("#" + objeto).mask("#.##0,00", { reverse: true });

                var el = document.getElementById('p2p_monto');
                if (typeof el.selectionStart == "number") {
                    el.selectionStart = el.selectionEnd = el.value.length;
                } else if (typeof el.createTextRange != "undefined") {
                    el.focus();
                    var range = el.createTextRange();
                    range.collapse(false);
                    range.select();
                }
            },

            changeAmountMaster : function (event, objeto) {
                var input = document.getElementById('p2p_monto')
                if (!(input.value == null || input.value == undefined || input.value == "")) {
                    if (input.value.length == 1) {
                        input.value = "0,0" + input.value;
                    } else {
                        if (input.value.length == 2) {
                            input.value = "0," + input.value;
                        }
                    }
                }
            },

            inputEventMaster : function (event, objeto, tag) {
                const regex= /^\d+$/;
                var input = document.getElementById('p2p_monto')
                if (!(event == null || event == undefined || event == "")) {
                    if (!(event.data == null || event.data == undefined || event.data == "")) {
                        if (regex.test(event.data)) {
                            if (input.value != null) {
                                if (input.value.length == 4) {
                                    if (input.value == "0,00") {
                                        if (event.data == 0 || event.data == "0") {
                                            document.getElementById('p2p_monto').value = "0,00";
                                            return false;
                                        } else {
                                            document.getElementById('p2p_monto').value = "0,0" + event.data;
                                            return false;
                                        }
                                    } else {
                                        if (input.value.substring(0, 3) == "0,0") {
                                            document.getElementById('p2p_monto').value = "0," + input.value.charAt(input.value.length - 1) + event.data;
                                            return false;
                                        } else {
                                            if (input.value.charAt(0) == "0" || input.value.charAt(0) == 0) {
                                                document.getElementById('p2p_monto').value = input.value.charAt(2) + "," + input.value.charAt(3) + event.data;
                                                return false;
                                            }
                                        }
                                    }
                                }
                            }
                        } else {
                            return false;
                        }
                    } else {
                        if (event.input.valueType == "deleteContentBackward") {
                            if (input.value != null) {
                                if (input.value == "") {
                                    document.getElementById('p2p_monto').value = "0,00";
                                } else {
                                    if (input.value.length == 3) {
                                        document.getElementById('p2p_monto').value = "0," + input.value.charAt(0) + input.value.charAt(2);
                                    }
                                }
                            } else {
                                document.getElementById('p2p_monto').value = "0,00";
                            }
                        }
                    }
                }
            },

        });
    }
);