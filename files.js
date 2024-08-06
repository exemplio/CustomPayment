define(
    [
        'jquery',
        'ko',
        'uiComponent',
        'jquery/file-uploader',
        'Magento_Checkout/js/model/full-screen-loader',
        'Magento_Ui/js/modal/alert',
        'mage/translate'
    ],
    function ($, ko, Component, jQfileUpload, fullScreenLoader, alert) {
        'use strict';
        var quoteData = window.checkoutConfig.quoteData;
        var mediaPath = window.checkoutConfig.orderupload.mediaPath;
        var tempMediaPath = window.checkoutConfig.orderupload.tempMediaPath;
        var removeUrlid = window.checkoutConfig.orderupload.removeUrlid;
        var removeUrlrif = window.checkoutConfig.orderupload.removeUrlrif;
        var removeUrlpass = window.checkoutConfig.orderupload.removeUrlpass;
        var removeUrlrifpass = window.checkoutConfig.orderupload.removeUrlrifpass;
        var enabledModule = window.checkoutConfig.orderupload.enabledModule;
        var allowedSize = window.checkoutConfig.orderupload.allowedSize;
        var maxFileSize = window.checkoutConfig.orderupload.maxFileSize;
        var allowComment = window.checkoutConfig.orderupload.allowComment;
        var extArray = allowedSize.split(',');
        var form_data = new FormData();
        ko.bindingHandlers.fileUpload = {

            init: function (element, valueAccessor) {
                if (quoteData.id_file) {
                    var idfileObj = $.parseJSON(quoteData.id_file);
                    console.log(idfileObj);
                    for (var i=0; i<idfileObj.length; i++){
                        var cls = 'idrnf'+i;
                        var removeText = $.mage.__('Remove');

                        var idfileUrl = mediaPath + idfileObj[i]['file'];
                        jQuery('div.idfilePreview').append('<p id="'+cls+'" class="idorderupload-link"><a target="_blank" href="' + idfileUrl + '">' + idfileObj[i]['name'] + '</a><span class="idremove-btn inits"><a class="'+cls+'" href="javascript:void(0)" data-value="'+idfileObj[i]['name']+'">'+removeText+'</a></span></p>');
                    }
                }
                if (quoteData.rif_file) {
                    var riffileObj = $.parseJSON(quoteData.rif_file);
                    for (var j=0; j<riffileObj.length; j++){
                        var cls = 'rifrnf'+j;
                        var removeText = $.mage.__('Remove');

                        var riffileUrl = mediaPath + riffileObj[j]['file'];
                        jQuery('div.riffilePreview').append('<p id="'+cls+'" class="riforderupload-link"><a target="_blank" href="' + riffileUrl + '">' + riffileObj[j]['name'] + '</a><span class="rifremove-btn inits"><a class="'+cls+'" href="javascript:void(0)" data-value="'+riffileObj[j]['name']+'">'+removeText+'</a></span></p>');
                    }
                }
                if (quoteData.pass_file) {
                    var passfileObj = $.parseJSON(quoteData.pass_file);
                    for (var k=0; k<passfileObj.length; k++){
                        var cls = 'passrnf'+k;
                        var removeText = $.mage.__('Remove');

                        var passfileUrl = mediaPath + passfileObj[k]['file'];
                        jQuery('div.passfilePreview').append('<p id="'+cls+'" class="passorderupload-link"><a target="_blank" href="' + passfileUrl + '">' + passfileObj[k]['name'] + '</a><span class="passremove-btn inits"><a class="'+cls+'" href="javascript:void(0)" data-value="'+passfileObj[k]['name']+'">'+removeText+'</a></span></p>');
                    }
                }

                if (quoteData.rifpass_file) {
                    var rifpassfileObj = $.parseJSON(quoteData.rifpass_file);
                    for (var l=0; l<rifpassfileObj.length; l++){
                        var cls = 'rifpassrnf'+l;
                        var removeText = $.mage.__('Remove');
                        var rifpassfileUrl = mediaPath + rifpassfileObj[l]['file'];
                        jQuery('div.rifpassfilePreview').append('<p id="'+cls+'" class="rifpassorderupload-link"><a target="_blank" href="' + rifpassfileUrl + '">' + rifpassfileObj[l]['name'] + '</a><span class="rifpassremove-btn inits"><a class="'+cls+'" href="javascript:void(0)" data-value="'+rifpassfileObj[l]['name']+'">'+removeText+'</a></span></p>');
                    }
                }
                

                jQuery('#file_types').text($.mage.__('Allowed file types :') +' '+ allowedSize);
                  
                $('#idfileupload').fileupload({

                    add: function (e, data) {
                        // console.log(data.files[0].name);
                        // $('#' + data.paramName).next().val(data.files[0].name);
                        $(this).attr("data-value", data.files[0].name);
                            var uploadError = [];
                            var ext = data.originalFiles[0].name.split('.').pop().toLowerCase();
                            if ($.inArray(ext, extArray) === -1) {
                                uploadError.push($.mage.__('The file you attached is not valid, try again with a valid file type attachment.'));
                            }
                            if (data.originalFiles[0].size > (maxFileSize * 1024 * 1024)) { //2 MB
                                uploadError.push($.mage.__('Filesize is too big'));
                            }
                        },
                        start: function (e) {
                        },
                        dataType: 'json',
                        url: window.checkoutConfig.orderupload.idfileupload,
                        done: function (e, data) {
                        }

                    }); 
                 $('span.idremove-btn.inits > a').on("click",function(e){
                    $('#idfileupload').attr("data-value", '');
                    var fName = $(this).attr("data-value");
                    var rmFileUrl = removeUrlid + 'fileName/' + fName;
                    var clss = $(this).attr("class");
                    fullScreenLoader.startLoader();
                    $.ajax({
                        url: rmFileUrl,
                        type: "GET",
                        data: fName,
                        success: function (data) {
                            fullScreenLoader.stopLoader();
                            $('#'+clss).remove();
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            self.addError(thrownError);
                        },
                        cache: false,
                        contentType: false,
                        processData: false
                    });
                }).trigger('click');;      
                $('#riffileupload').fileupload({
                    add: function (e, data) {
                        // console.log(data.files[0].name);
                        // $('#' + data.paramName).next().val(data.files[0].name);
                        $(this).attr("data-value", data.files[0].name);
                            var uploadError = [];
                            var ext = data.originalFiles[0].name.split('.').pop().toLowerCase();
                            if ($.inArray(ext, extArray) === -1) {
                                uploadError.push($.mage.__('The file you attached is not valid, try again with a valid file type attachment.'));
                            }
                            if (data.originalFiles[0].size > (maxFileSize * 1024 * 1024)) {//2 MB
                                uploadError.push($.mage.__('Filesize is too big'));
                            }
                        },
                        start: function (e) {
                        },
                        dataType: 'json',
                        url: window.checkoutConfig.orderupload.riffileupload,
                        done: function (e, data) {
                        }

                    });    
                $('span.rifremove-btn.inits > a').on("click",function(e){
                     $('#riffileupload').attr("data-value", '');
                    var fName = $(this).attr("data-value");
                    var rmFileUrl = removeUrlrif + 'fileName/' + fName;
                    var clss = $(this).attr("class");
                    fullScreenLoader.startLoader();
                    $.ajax({
                        url: rmFileUrl,
                        type: "GET",
                        data: fName,
                        success: function (data) {
                            fullScreenLoader.stopLoader();
                            $('#'+clss).remove();
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            self.addError(thrownError);
                        },
                        cache: false,
                        contentType: false,
                        processData: false
                    });
                }).trigger('click');;
                $('#passportfileupload').fileupload({

                    add: function (e, data) {
                        // console.log(data.files[0].name);
                        $(this).attr("data-value", data.files[0].name);
                            var uploadError = [];
                            var ext = data.originalFiles[0].name.split('.').pop().toLowerCase();
                            if ($.inArray(ext, extArray) === -1) {
                                uploadError.push($.mage.__('The file you attached is not valid, try again with a valid file type attachment.'));
                            }
                            if (data.originalFiles[0].size > (maxFileSize * 1024 * 1024)) {//2 MB
                                uploadError.push($.mage.__('Filesize is too big'));
                            }
                        },
                        start: function (e) {
                        },
                        dataType: 'json',
                        url: window.checkoutConfig.orderupload.passportfileupload,
                        done: function (e, data) {
                        }

                    });
                $('span.passremove-btn.inits > a').on("click",function(e){
                    $('#passportfileupload').attr("data-value", '');
                    var fName = $(this).attr("data-value");
                    var rmFileUrl = removeUrlpass + 'fileName/' + fName;
                    var clss = $(this).attr("class");
                    fullScreenLoader.startLoader();
                    $.ajax({
                        url: rmFileUrl,
                        type: "GET",
                        data: fName,
                        success: function (data) {
                            fullScreenLoader.stopLoader();
                            $('#'+clss).remove();
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            self.addError(thrownError);
                        },
                        cache: false,
                        contentType: false,
                        processData: false
                    });
                }).trigger('click');;
                $('#rifpassfileupload').fileupload({

                    add: function (e, data) {
                        // console.log(data.files[0].name);
                        $(this).attr("data-value", data.files[0].name);
                            var uploadError = [];
                            var ext = data.originalFiles[0].name.split('.').pop().toLowerCase();
                            if ($.inArray(ext, extArray) === -1) {
                                uploadError.push($.mage.__('The file you attached is not valid, try again with a valid file type attachment.'));
                            }
                            if (data.originalFiles[0].size > (maxFileSize * 1024 * 1024)) {//2 MB
                                uploadError.push($.mage.__('Filesize is too big'));
                            }
                        },
                        start: function (e) {
                        },
                        dataType: 'json',
                        url: window.checkoutConfig.orderupload.passportriffileupload,
                        done: function (e, data) {
                        }

                    });
                $('span.rifpassremove-btn.inits > a').on("click",function(e){
                    $('#rifpassfileupload').attr("data-value", '');
                    var fName = $(this).attr("data-value");
                    var rmFileUrl = removeUrlrifpass + 'fileName/' + fName;
                    var clss = $(this).attr("class");
                    fullScreenLoader.startLoader();
                    $.ajax({
                        url: rmFileUrl,
                        type: "GET",
                        data: fName,
                        success: function (data) {
                            fullScreenLoader.stopLoader();
                            $('#'+clss).remove();
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            self.addError(thrownError);
                        },
                        cache: false,
                        contentType: false,
                        processData: false
                    });
                }).trigger('click');;
            },
        };
        return Component.extend({
            defaults: {
                template: 'Meetanshi_OrderUpload/orderupload/files'
            },
            canVisibleFileUpload: enabledModule,
            canAllowComment: allowComment,
            drop: function(data, event) {
                var droppedFiles = event.originalEvent.dataTransfer.files;
                this.uploadFiles(droppedFiles);
            },

            idInputChange: function(event){
                var data= event.target.value;
                if (Boolean(data)) {                    
                    localStorage.setItem('id-input', data);
                }
                // window.checkoutConfig.orderupload.idNumber=event.target.value;
            },

            rifInputChange: function(event){
                var data= event.target.value;
                if (Boolean(data)) {                    
                    localStorage.setItem('rif-input', data);
                }
                // window.checkoutConfig.orderupload.rifNumber=event.target.value;
            },

            selectFilesid: function(data, event) { 
                var droppedFiles = event.target.files;
                this.uploadFilesid(droppedFiles);
            },
            selectFilesrif: function(data, event) { 
                var droppedFiles = event.target.files;
                this.uploadFilesrif(droppedFiles);
            },
            selectFilespass: function(data, event) { 
                var droppedFiles = event.target.files;
                this.uploadFilespass(droppedFiles);
            },
             selectFilesrifpass: function(data, event) { 
                var droppedFiles = event.target.files;
                this.uploadFilesrifpass(droppedFiles);
            },
            uploadFilesid: function(addedFiles) {
                var errorFlag = true;
                var uploadErrors = [];
                
                for (var i = 0; i < addedFiles.length; i++) {
                    var ext = addedFiles[i].name.split('.').pop().toLowerCase();
                    if ($.inArray(ext, extArray) === -1) {
                        uploadErrors.push($.mage.__('The file you attached is not valid, try again with a valid file type attachment.'));
                    }
                    if (addedFiles[i].size > (maxFileSize * 1024 * 1024)) {//2 MB
                        uploadErrors.push($.mage.__('Filesize is too big'));
                    }
                    if (uploadErrors.length > 0) {
                        fullScreenLoader.stopLoader();
                        alert({
                            title: 'Error',
                            content: uploadErrors.join("\n"),
                            actions: {
                                always: function () {
                                }
                            }
                        });
                        uploadErrors = [];
                        errorFlag = false;
                        form_data.delete('idfileupload[]');
                    } else {
                        form_data.append('idfileupload[]', addedFiles[i]);
                    }

                    if (!errorFlag){
                        form_data.delete('idfileupload[]');
                    }

                }
                fullScreenLoader.startLoader();
                if (errorFlag) {
                    var removeText = $.mage.__('Remove');
                    $.ajax({
                        url: window.checkoutConfig.orderupload.idfileupload,
                        type: "POST",
                        data: form_data,
                        success: function (data) {
                            jQuery('.idorderupload-link').remove();
                            fullScreenLoader.stopLoader();
                            var i = 0;
                                var cls = 'idrnf'+i;
                                var idfileUrl = tempMediaPath + 'tmp/orderupload' + data[i].file;
                                jQuery('div.idfilePreview').append('<p id="'+cls+'" class="idorderupload-link"><a href="' + idfileUrl + '">' + data[i].name + '</a><span class="idremove-btn uploaded"><a class="'+cls+'" href="javascript:void(0)" data-value="'+data[i].name+'">'+removeText+'</a></span></p>');

                            $('span.idremove-btn.uploaded > a').on("click",function(e){
                                $('#idfileupload').attr("data-value", '');
                                var fName = $(this).attr("data-value");
                                var rmFileUrl = removeUrlid + 'fileName/' + fName;
                                var clss = $(this).attr("class");
                                fullScreenLoader.startLoader();
                                $.ajax({
                                    url: rmFileUrl,
                                    type: "GET",
                                    data: fName,
                                    success: function (data) {
                                        fullScreenLoader.stopLoader();
                                        $('#'+clss).remove();
                                    },
                                    error: function (xhr, ajaxOptions, thrownError) {
                                        self.addError(thrownError);
                                    },
                                    cache: false,
                                    contentType: false,
                                    processData: false
                                });
                            });
                            form_data.delete('idfileupload[]');
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            self.addError(thrownError);
                        },
                        cache: false,
                        contentType: false,
                        processData: false
                    });
                }
            },
            uploadFilesrif: function(addedFiles) {
                var errorFlag = true;
                var uploadErrors = [];
                
                for (var i = 0; i < addedFiles.length; i++) {
                    var ext = addedFiles[i].name.split('.').pop().toLowerCase();
                    if ($.inArray(ext, extArray) === -1) {
                        uploadErrors.push($.mage.__('The file you attached is not valid, try again with a valid file type attachment.'));
                    }
                    if (addedFiles[i].size > (maxFileSize * 1024 * 1024)) {//2 MB
                        uploadErrors.push($.mage.__('Filesize is too big'));
                    }
                    if (uploadErrors.length > 0) {
                        fullScreenLoader.stopLoader();
                        alert({
                            title: 'Error',
                            content: uploadErrors.join("\n"),
                            actions: {
                                always: function () {
                                }
                            }
                        });
                        uploadErrors = [];
                        errorFlag = false;
                        form_data.delete('riffileupload[]');
                    } else {
                        form_data.append('riffileupload[]', addedFiles[i]);
                    }

                    if (!errorFlag){
                        form_data.delete('riffileupload[]');
                    }
                }
                fullScreenLoader.startLoader();
                if (errorFlag) {
                    var removeText = $.mage.__('Remove');
                    $.ajax({
                        url: window.checkoutConfig.orderupload.riffileupload,
                        type: "POST",
                        data: form_data,
                        success: function (data) {
                            jQuery('.riforderupload-link').remove();
                            fullScreenLoader.stopLoader();
                            var j = 0;
                                var cls = 'rifrnf'+j;
                                var riffileUrl = tempMediaPath + 'tmp/orderupload' + data[j].file;
                                jQuery('div.riffilePreview').append('<p id="'+cls+'" class="riforderupload-link"><a href="' + riffileUrl + '">' + data[j].name + '</a><span class="rifremove-btn uploaded"><a class="'+cls+'" href="javascript:void(0)" data-value="'+data[j].name+'">'+removeText+'</a></span></p>');

                            $('span.rifremove-btn.uploaded > a').on("click",function(e){
                                $('#riffileupload').attr("data-value", '');
                                var fName = $(this).attr("data-value");
                                var rmFileUrl = removeUrlrif + 'fileName/' + fName;
                                var clss = $(this).attr("class");
                                fullScreenLoader.startLoader();
                                $.ajax({
                                    url: rmFileUrl,
                                    type: "GET",
                                    data: fName,
                                    success: function (data) {
                                        fullScreenLoader.stopLoader();
                                        $('#'+clss).remove();
                                    },
                                    error: function (xhr, ajaxOptions, thrownError) {
                                        self.addError(thrownError);
                                    },
                                    cache: false,
                                    contentType: false,
                                    processData: false
                                });
                            });
                            form_data.delete('riffileupload[]');
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            self.addError(thrownError);
                        },
                        cache: false,
                        contentType: false,
                        processData: false
                    });
                }
            },
            uploadFilespass: function(addedFiles) {
                var errorFlag = true;
                var uploadErrors = [];
                
                for (var i = 0; i < addedFiles.length; i++) {
                    var ext = addedFiles[i].name.split('.').pop().toLowerCase();
                    if ($.inArray(ext, extArray) === -1) {
                        uploadErrors.push($.mage.__('The file you attached is not valid, try again with a valid file type attachment.'));
                    }
                    if (addedFiles[i].size > (maxFileSize * 1024 * 1024)) {//2 MB
                        uploadErrors.push($.mage.__('Filesize is too big'));
                    }
                    console.log(addedFiles);
                    if (uploadErrors.length > 0) {
                        fullScreenLoader.stopLoader();
                        alert({
                            title: 'Error',
                            content: uploadErrors.join("\n"),
                            actions: {
                                always: function () {
                                }
                            }
                        });
                        uploadErrors = [];
                        errorFlag = false;
                        form_data.delete('passportfileupload[]');
                    } else {
                        form_data.append('passportfileupload[]', addedFiles[i]);
                    }

                    if (!errorFlag){
                        form_data.delete('passportfileupload[]');
                    }
                }
                fullScreenLoader.startLoader();
                if (errorFlag) {
                    var removeText = $.mage.__('Remove');
                    $.ajax({
                        url: window.checkoutConfig.orderupload.passportfileupload,
                        type: "POST",
                        data: form_data,
                        success: function (data) {
                            jQuery('.passorderupload-link').remove();
                            fullScreenLoader.stopLoader();
                            var i = 0;
                                var cls = 'passrnf'+i;
                                var passfileUrl = tempMediaPath + 'tmp/orderupload' + data[i].file;
                                jQuery('div.passfilePreview').append('<p id="'+cls+'" class="passorderupload-link"><a href="' + passfileUrl + '">' + data[i].name + '</a><span class="passremove-btn uploaded"><a class="'+cls+'" href="javascript:void(0)" data-value="'+data[i].name+'">'+removeText+'</a></span></p>');
                           
                            $('span.passremove-btn.uploaded > a').on("click",function(e){
                                 $('#passportfileupload').attr("data-value", '');
                                var fName = $(this).attr("data-value");
                                var rmFileUrl = removeUrlpass + 'fileName/' + fName;
                                var clss = $(this).attr("class");
                                fullScreenLoader.startLoader();
                                $.ajax({
                                    url: rmFileUrl,
                                    type: "GET",
                                    data: fName,
                                    success: function (data) {
                                        fullScreenLoader.stopLoader();
                                        $('#'+clss).remove();
                                    },
                                    error: function (xhr, ajaxOptions, thrownError) {
                                        self.addError(thrownError);
                                    },
                                    cache: false,
                                    contentType: false,
                                    processData: false
                                });
                            });
                            form_data.delete('passportfileupload[]');
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            self.addError(thrownError);
                        },
                        cache: false,
                        contentType: false,
                        processData: false
                    });
                }
            },
            uploadFilesrifpass: function(addedFiles) {
                var errorFlag = true;
                var uploadErrors = [];
                
                for (var i = 0; i < addedFiles.length; i++) {
                    var ext = addedFiles[i].name.split('.').pop().toLowerCase();
                    if ($.inArray(ext, extArray) === -1) {
                        uploadErrors.push($.mage.__('The file you attached is not valid, try again with a valid file type attachment.'));
                    }
                    if (addedFiles[i].size > (maxFileSize * 1024 * 1024)) {//2 MB
                        uploadErrors.push($.mage.__('Filesize is too big'));
                    }
                    console.log(addedFiles);
                    if (uploadErrors.length > 0) {
                        fullScreenLoader.stopLoader();
                        alert({
                            title: 'Error',
                            content: uploadErrors.join("\n"),
                            actions: {
                                always: function () {
                                }
                            }
                        });
                        uploadErrors = [];
                        errorFlag = false;
                        form_data.delete('rifpassfileupload[]');
                    } else {
                        form_data.append('rifpassfileupload[]', addedFiles[i]);
                    }

                    if (!errorFlag){
                        form_data.delete('rifpassfileupload[]');
                    }
                }
                fullScreenLoader.startLoader();
                if (errorFlag) {
                    var removeText = $.mage.__('Remove');
                    $.ajax({
                        url: window.checkoutConfig.orderupload.passportriffileupload,
                        type: "POST",
                        data: form_data,
                        success: function (data) {
                            jQuery('.rifpassorderupload-link').remove();
                            fullScreenLoader.stopLoader();
                            var i = 0;
                                var cls = 'rifpassrnf'+i;
                                var rifpassfileUrl = tempMediaPath + 'tmp/orderupload' + data[i].file;
                                jQuery('div.rifpassfilePreview').append('<p id="'+cls+'" class="rifpassorderupload-link"><a href="' + rifpassfileUrl + '">' + data[i].name + '</a><span class="rifpassremove-btn uploaded"><a class="'+cls+'" href="javascript:void(0)" data-value="'+data[i].name+'">'+removeText+'</a></span></p>');
                            $('span.rifpassremove-btn.uploaded > a').on("click",function(e){
                                 $('#rifpassfileupload').attr("data-value", '');
                                var fName = $(this).attr("data-value");
                                var rmFileUrl = removeUrlrifpass + 'fileName/' + fName;
                                var clss = $(this).attr("class");
                                fullScreenLoader.startLoader();
                                $.ajax({
                                    url: rmFileUrl,
                                    type: "GET",
                                    data: fName,
                                    success: function (data) {
                                        fullScreenLoader.stopLoader();
                                        $('#'+clss).remove();
                                    },
                                    error: function (xhr, ajaxOptions, thrownError) {
                                        self.addError(thrownError);
                                    },
                                    cache: false,
                                    contentType: false,
                                    processData: false
                                });
                            });
                            form_data.delete('rifpassfileupload[]');
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            self.addError(thrownError);
                        },
                        cache: false,
                        contentType: false,
                        processData: false
                    });
                }
            },
            radioSelectIdentity: function(event) {
                $(".passport-section").removeClass("passport-section-rquire");
                $(".identy-subsection").addClass("identy-subsection-require");
                $('.passport-section').hide();
                $('.identy-subsection').show();
            },
            radioPassport: function(event) {
                $(".identy-subsection").removeClass("identy-subsection-require");
                $(".passport-section").addClass("passport-section-rquire");
                $('.identy-subsection').hide();
                $('.passport-section').show();
            },
        });
    }
);