  function _bankMessage(s) {
      if (typeof(bankMessage)!='undefined' && bankMessage[s]) {
           return bankMessage[s];
       }
       return "";
  }

  function calculateIva(price,iva){
    return price*iva;
  }

  function capitalizeOnly(data) {
    if (data == null || data == undefined) {
      return "";
    } else {
      var aux = data.charAt(0).toUpperCase() + data.slice(1).toLowerCase();
      return aux;
    }
  };

  function formattingIntegerPart(integerPart) {
    var auxCaracter = "";
    var isNegative = false;
    auxCaracter = integerPart.charAt(0);
    var enteroAux = integerPart;
    if (auxCaracter == '-') {
      integerPart = integerPart.substring(1, integerPart.length);
      isNegative = true;
    }
    var cadena = '';
    var posicion = 0;
    if (integerPart.length > 3) {
      for (var i = 0; i < integerPart.length; i++) {
        if (i == 0) {
          posicion = integerPart.length;
        }
        if (posicion <= 3) {
          cadena = integerPart.substring(0, posicion) + cadena;
          if (isNegative) {
            cadena = '-' + cadena;
          }
          return cadena;
        } else {
          cadena = '.' + integerPart.substring(posicion - 3, posicion) + cadena;
          posicion = posicion - 3;
        }
      }
    } else {
      cadena = integerPart;
    }
    if (isNegative) {
      cadena = '-' + cadena;
    }
    return cadena;
  }
  
  function utils_keyNumber(data) {
      var patron = /^[0-9]*$/;
      if (patron.test(data))
          return true;
        else
          return false;
  }
  function maskCard(e){
    if (Boolean(e)) {
      var str = e.replace(/\d(?=\d{4})/g, "*");
      return str;
    }else{
      return null;
    }
  }
  function proccessIntDate2(e){
      var date = replaceAll(e, "T", " ");
      var newDate = new Date(date);
      var y = newDate.getFullYear();
      var m = newDate.getMonth() + 1;
      return `${y}${m}`
  }
  function validationPhoneNumber(telefono){
      telefono=telefono+"".trim();
      if(!utils_keyNumber(telefono)){
          return "El formato del número de teléfono es incorrecto, sólo deben ser números";
      }
      if(telefono.length<7){
          return "El número de teléfono esta incompleto";
      }
      return null;
  }
  function verifyIsNumber(data){
    var patron = /^[0-9]*$/;
      if (patron.test(data)){
          return true;
      }else{
          return false;
      }
  }
  function utils_phone_number(value){
    let patron = /^[414|424][0-9]{4,9}$/;
    if(patron.test(value)){
      return true;
    }
    return false;
  }
  function utils_unmask_phone(value){
    if (value) {
        return value.replaceAll("(","").replaceAll(")","").replaceAll("-","").replaceAll(" ","");
    }else{
        return null;
    }
  }
  function replaceAll(text, busca, reemplaza) {
    if (text == null || text == undefined) {
      return text;
    } else {
      while (text.toString().indexOf(busca) != -1)
        text = text.toString().replace(busca, reemplaza);
      return text;
    }
  }
  function formatearNumeroCuenta(cuenta) {
    var numeroCtaFormt;
    if (cuenta != undefined) {
      if (cuenta.length >= 12) {
        var aux = cuenta;
        numeroCtaFormt = aux.substring(0, 4) + ' ' + aux.substring(4, 8) + ' ' + aux.substring(8, 10) + ' ' + aux.substring(10, aux.length);
      } else {
        numeroCtaFormt = cuenta;
      }
      return numeroCtaFormt;
    }
  }
  function formattingDate(date) {
      if(date==null || date==undefined || date==""){
          return null;
      }
    date = replaceAll(date, "T", " ");
    var newDate = new Date(date);
    var hora = "00";
    var minutos = "00";
    if (newDate.getHours() < 10) {
      hora = "0" + newDate.getHours();
    } else {
      hora = newDate.getHours();
    }
    if (newDate.getMinutes() < 10) {
      minutos = "0" + newDate.getMinutes();
    } else {
      minutos = newDate.getMinutes();
    }
    var dia = newDate.getDate();
    if (dia < 10) {
      dia = "0" + newDate.getDate();
    }
    var mes=newDate.getMonth() + 1;
    if (mes < 10) {
      mes = "0" + mes;
    }
    var dateFormatting = dia + '-' + mes + '-' + newDate.getFullYear() + ' ' + hora + ':' + minutos;
    return dateFormatting;
  }

  function cypherKeyCards() {
    let key = `A9279120481620090701AA30`
    return key;
  }
  function cypherKeyC2P() {
    let key = `A7986914472220130129EP01`
    return key;
  }
  function amountFormattingObject(amount) {
    var retorno = {
      integerPart: '',
      decimalPart: ''
    };
    var monto = amount / 100;
    var parteDecimal = '';
    var parteEntera = '';
    if (monto.toString().indexOf('.') > 0) {
      var array = monto.toString().split('.');
      parteEntera = array[0];
      if (array[1].length < 2) {
        parteDecimal = array[1] + '0';
      } else {
        parteDecimal = array[1];
      }
    } else {
      parteEntera = monto.toString();
      parteDecimal = '00';
    }
    retorno.integerPart = formattingIntegerPart(parteEntera);
    retorno.decimalPart = parteDecimal;
    return retorno;
  }
  function parseAmount(n, p, ts, dp){
    try {
      var t = [];
          if (typeof p  == 'undefined') p  = 2;
          if (typeof ts == 'undefined') ts = ',';
          if (typeof dp == 'undefined') dp = '.';
        
          n = Number(n).toFixed(p).split('.');
          for (var iLen = n[0].length, i = iLen? iLen % 3 || 3 : 0, j = 0; i <= iLen; i+=3) {
            t.push(n[0].substring(j, i));
            j = i;
          }
          return t.join(ts) + (n[1]? dp + n[1] : '');
    } catch (error) {
      console.log(error);
    }
  }
  
  function parseCedula(e) {
    try {
      var cedula_p = e.substring(0,1);
      var cedula_v = e.substring(1,10);
      var cedula_no_zeros = Number(cedula_v).toString();
      return cedula_p + cedula_no_zeros;
    } catch (error) {
      console.log(error);
    }
  }
  
  function parsePhone(e) {
    try {
      return e.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    } catch (error) {
      console.log(error);
    }
  }
  function parseDate(e){
    let date = e.split("T")[0];
    let [y,m,d] = date.split("-");
    return `${d}/${m}/${y}`
  }
  function allBanks() {
    return [
      {
        "value": "0114",
        "to_show": "Bancaribe C.A. Banco Universal",
        "rif": "J000029490",
        "tooltip":_bankMessage("0114")
      },
      {
        "value": "0172",
        "to_show": "Bancamica, Banco Microfinanciero C.A.",
        "rif": "J316287599",
        "tooltip":_bankMessage("0172")
      },
      {
        "value": "0169",
        "to_show": "Mi Banco, Banco Microfinanciero C.A.",
        "rif": "J315941023",
        "tooltip":_bankMessage("0169")
      },
      {
            "value": "0102",
            "to_show": "Banco de Venezuela S.A.C.A. Banco Universal",
            "rif": "G200099976",
            "tooltip":_bankMessage("0102")
        },
        {
          "value": "0105",
          "to_show": "Banco Mercantil, C.A. Banco Universal",
          "rif": "J000029610",
          "tooltip":_bankMessage("0105")
        },
        {
          "value": "0108",
          "to_show": "Banco Provincial, S.A. Banco Universal",
          "rif": "J000029679",
          "tooltip":_bankMessage("0108")
        },
        {
          "value": "0168",
          "to_show": "Bancrecer, S.A. Banco Microfinanciero",
          "rif": "J316374173",
          "tooltip":_bankMessage("0168")
      },
        {
            "value": "0104",
            "to_show": "Venezolano de Crédito, S.A. Banco Universal",
            "rif": "J000029709",
            "tooltip":_bankMessage("0104")
        },
        
       
      
        {
            "value": "0115",
            "to_show": "Banco Exterior C.A. Banco Universal",
            "rif": "J000029504",
            "tooltip":_bankMessage("0115")
        },
        {
            "value": "0116",
            "to_show": "Banco Occidental de Descuento, Banco Universal C.A",
            "rif": "J300619460",
            "tooltip":_bankMessage("0116")
        },
        {
            "value": "0128",
            "to_show": "Banco Caroní C.A. Banco Universal",
            "rif": "J095048551",
            "tooltip":_bankMessage("0128")
        },
        {
            "value": "0134",
            "to_show": "Banesco Banco Universal S.A.C.A.",
            "rif": "J070133805",
            "tooltip":_bankMessage("0134")
        },
        {
            "value": "0137",
            "to_show": "Banco Sofitasa, Banco Universal",
            "rif": "J090283846",
            "tooltip":_bankMessage("0137")
        },
        {
            "value": "0138",
            "to_show": "Banco Plaza, Banco Universal",
            "rif": "J002970553",
            "tooltip":_bankMessage("0138") 
        },
        {
            "value": "0146",
            "to_show": "Banco de la Gente Emprendedora C.A",
            "rif": "J301442040"
        },
        {
            "value": "0151",
            "to_show": "BFC Banco Fondo Común C.A. Banco Universal",
            "rif": "J000723060",
            "tooltip":_bankMessage("0151")    
            
        },
        {
            "value": "0156",
            "to_show": "100% Banco, Banco Universal C.A.",
            "rif": "J085007768",
            "tooltip":_bankMessage("0156")
        },
        {
            "value": "0157",
            "to_show": "DelSur Banco Universal C.A.",
            "rif": "J000797234"
        },
        {
            "value": "0163",
            "to_show": "Banco del Tesoro, C.A. Banco Universal",
            "rif": "G200051876",
            "tooltip":_bankMessage("0163")
        },
        {
            "value": "0166",
            "to_show": "Banco Agrícola de Venezuela, C.A. Banco Universal",
            "rif": "G200057955"
        },
        {
            "value": "0171",
            "to_show": "Banco Activo, Banco Universal",
            "rif": "J080066227",
            "tooltip":_bankMessage("0171")
        },
        
        {
            "value": "0173",
            "to_show": "Banco Internacional de Desarrollo, C.A. Banco Universal",
            "rif": "J294640109"
        },
        {
            "value": "0174",
            "to_show": "Banplus Banco Universal, C.A",
            "rif": "J000423032",
            "tooltip":_bankMessage("0174")   
        },
        {
            "value": "0175",
            "to_show": "Banco Bicentenario del Pueblo de la Clase Obrera, Mujer y Comunas B.U.",
            "rif": "G200091487",
            "tooltip":_bankMessage("0175")
        },
        {
            "value": "0177",
            "to_show": "Banco de la Fuerza Armada Nacional Bolivariana, B.U.",
            "rif": "G200106573"
        },
        {
            "value": "0191",
            "to_show": "Banco Nacional de Crédito, C.A. Banco Universal",
            "rif": "J309841327",
            "tooltip":_bankMessage("0191")
        },
        {
            "value": "0601",
            "to_show": "Instituto Municipal de Crédito Popular",
            "rif": "G200068973"
        }
    ];
  }
  function findBankInfo(data){
    return allBanks().find(element => element.value ==data);
  }
  function verifyFieldsDateS(evt){
    var regEx = /^[/0-9]+$/;
      if(evt.key.match(regEx)){
          return true;
      }
      else{
          return false;
      }
  }
  function verifyFieldsNumeric(evt){
    evt = (evt) ? evt : window.event;
      var charCode = (evt.which) ? evt.which : evt.keyCode;
      if (charCode > 31 && (charCode < 48 || charCode > 57)) {
          return false;
      }
      return true;
  }
  function checkBankOtpBank(data){
    let list=["0169","0172","0163","0114","0168","0177","0102"];
    let found = list.find(element => element ==data);
    if(Boolean(found)){
      return true;
    }else{
      return false;
    }
  }
  function getListMonedas(){
      return [
          {value:"VED",name:"Bolivar"},
          {value:"USD",name:"Dolar americano"},
          {value:"EUR",name:"Euro"},
          {value:"CLP",name:"Peso chileno"},
          {value:"COP",name:"Peso colombiano"},
          {value:"DOP",name:"Peso Dominicano"},
          {value:"ARS",name:"Peso argentino"},
          {value:"BOB",name:"Bolivian Boliviano"},
          {value:"BRL",name:"Real brasilero"},
          {value:"MXN",name:"Peso mexicano"},
          {value:"UYU",name:"Peso Uruguayo"},
          {value:"AUD",name:"Dólar Australiano"},
          {value:"CAD",name:"Dólar canadiense"},
          {value:"CHF",name:"Franco suizo"},
          {value:"GBP",name:"Libra británica"},
          {value:"CNY",name:"Yuan chino"},
          {value:"JPY",name:"Yen Japones"},
          {value:"SEK",name:"Corona sueca"},
          {value:"AED",name:"Dírham de los Emiratos Árabes Unidos"},
          {value:"AFN",name:"Afghanistan Afghani"},
          {value:"ALL",name:"Lek albanés"},
          {value:"AMD",name:"Dram armenio"},
          {value:"AOA",name:"Kwanza angoleño"},
          {value:"AWG",name:"Florín de Aruba"},
          {value:"AZN",name:"Manat de Azerbaiyán"},
          {value:"BAM",name:"Bosnian Convertible"},
          {value:"BBD",name:"Dólar de Barbados"},
          {value:"BDT",name:"Bangladesh Taka"},
          {value:"BGN",name:"Bulgarian Lev"},
          {value:"BHD",name:"Bahrain Dinar"},
          {value:"BIF",name:"Franco de Burundi"},
          {value:"BMD",name:"Dólar bermudeño"},
          {value:"BND",name:"Dólar de Brunei"},
          {value:"BSD",name:"Dólar bahameño"},
          {value:"BTN",name:"DBhutan Ngultrum"},
          {value:"BWP",name:"Botswana Pula"},
          {value:"BYN",name:"Belarusian Ruble"},
          {value:"BZD",name:"Dólar de belize"},
          {value:"CDF",name:"Franco Congoleño"},
          {value:"CRC",name:"Colon de Costa rica"},
          {value:"CVE",name:"Escudo de Cabo Verde"},
          {value:"CYP",name:"Libra chipriota"},
          {value:"CZK",name:"Corona Checa"},
          {value:"DJF",name:"Franco Djibouti"},
          {value:"DKK",name:"Corona Danesa"},
          {value:"DZD",name:"Dinar argelino"},
          {value:"EEK",name:"Corona de Estonia"},
          {value:"EGP",name:"Libra Egipcia"},
          {value:"ERN",name:"Nakfa de Eritrea"},
          {value:"ETB",name:"Birr Etíope"},
          {value:"FJD",name:"Dólar Fiji"},
          {value:"FKP",name:"Libra Islas Malvinas"},
          {value:"GEL",name:"Lari georgiano"},
          {value:"GHS",name:"Cedi de Ghana"},
          {value:"GIP",name:"Libra de Gibraltar"},
          {value:"GMD",name:"Gambia Dalasi"},
          {value:"GNF",name:"Franco de Guinea"},
          {value:"GQE",name:"Eqguinea Ekwele"},
          {value:"GTQ",name:"Quetzal de Guatemala"},
          {value:"GWP",name:"Peso GuineaBissau"},
          {value:"GYD",name:"Dólar Guyana"},
          {value:"HKD",name:"Dólar Hong Kong"},
          {value:"HNL",name:"Hondura Lempira"},
          {value:"HRK",name:"Croatian Kuna"},
          {value:"HTG",name:"Haiti Gourde"},
          {value:"HUF",name:"Florín Hungaro"},
          {value:"IDR",name:"Rupia de Indonesia"},
          {value:"ILS",name:"Nuevo shekel israelí"},
          {value:"INR",name:"Rupia india"},
          {value:"IQD",name:"Dinar iraquí"},
          {value:"IRR",name:"Rial Iraní"},
          {value:"ISK",name:"Corona Islandesa"},
          {value:"JMD",name:"Dólar jamaicano"},
          {value:"JOD",name:"Dinar Jordano"},
          {value:"KES",name:"Chelín Keniano"},
          {value:"KGS",name:"Kyrgyzstan Som"},
          {value:"KHR",name:"Riel Camboyano"},
          {value:"KMF",name:"Franco Comorano"},
          {value:"KRW",name:"Won Surcoreano"},
          {value:"KWD",name:"Dinar Kuwaiti"},
          {value:"KYD",name:"Dólar Islas Caimán"},
          {value:"KZT",name:"Kazakhstan Tenge"},
          {value:"LAK",name:"Laotian Kip"},
          {value:"LBP",name:"Libra libanesa"},
          {value:"LKR",name:"Rupia de Sri Lanka"},
          {value:"LRD",name:"Dólar liberiano"},
          {value:"LSL",name:"Lesotho Loti"},
          {value:"LTL",name:"Lithuanian Litas"},
          {value:"LVL",name:"Latvian Lats"},
          {value:"LYD",name:"Dinar Libio"},
          {value:"MAD",name:"Dírham marroquí"},
          {value:"MDL",name:"Leu moldavo"},
          {value:"MGA",name:"Malagasy Ariary"},
          {value:"MKD",name:"Macedonian Denar"},
          {value:"MMK",name:"Myanmar Kyat"},
          {value:"MNT",name:"Mongolia Tugrik"},
          {value:"MOP",name:"Macau Pataca"},
          {value:"MRO",name:"Mauritania Ouguiya"},
          {value:"MRU",name:"Mauritania Ouguiya"},
          {value:"MTL",name:"Lira Maltesa"},
          {value:"MUR",name:"Rupia de Mauricio"},
          {value:"MVR",name:"Maldives Rufiyaa"},
          {value:"MWK",name:"Malawi Kwacha"},
          {value:"MYR",name:"Malaysian Ringgit"},
          {value:"MZN",name:"Mozambique Metical"},
          {value:"NAD",name:"Dólar de Namibia"},
          {value:"NGN",name:"Nigeria Naira"},
          {value:"NIO",name:"Nicarag Cordoba Oro"},
          {value:"NOK",name:"Norwegian Krone"},
          {value:"NPR",name:"Rupia Nepalí"},
          {value:"NZD",name:"Dolar de Nueva Zelanda"},
          {value:"OMR",name:"Oman Rial"},
          {value:"PAB",name:"Balboa de Panama"},
          {value:"PEN",name:"Peru Nuevo Sol"},
          {value:"PGK",name:"Papua Ng Kina"},
          {value:"PHP",name:"Peso Filipino"},
          {value:"PKR",name:"Rupia de Pakistán"},
          {value:"PLN",name:"Polish New Zloty"},
          {value:"PYG",name:"Paraguay Guarani"},
          {value:"QAR",name:"Qatar Rial"},
          {value:"RON",name:"Romanian Lei"},
          {value:"RSD",name:"Serbia Dinar"},
          {value:"RUB",name:"Rublo ruso"},
          {value:"RWF",name:"Franco Rwanda"},
          {value:"SAR",name:"Saudi Riyal"},
          {value:"SBD",name:"Dólar Is."},
          {value:"SCR",name:"Rupia Seychelles"},
          {value:"SDG",name:"Libra sudanesa"},
          {value:"SEK",name:"Corona sueca"},
          {value:"SGD",name:"Dólar de Singapur"},
          {value:"SHP",name:"Libra St. Helena"},
          {value:"SIT",name:"Tólar esloveno"},
          {value:"SKK",name:"Corona Eslovaca"},
          {value:"SLL",name:"Sierra L Leone"},
          {value:"SOS",name:"Chelín Somali"},
          {value:"SRD",name:"Dólar Surinam"},
          {value:"SSP",name:"Libra South Sudanese"},
          {value:"STD",name:"Sao Tome Dobra"},
          {value:"STN",name:"Sao Tome Dobra"},
          {value:"SVC",name:"Colón El Salvador"},
          {value:"SYP",name:"Libra siria"},
          {value:"SZL",name:"Swazi Lilangeni"},
          {value:"THB",name:"Thai Baht"},
          {value:"TJS",name:"Tajikistan Somoni"},
          {value:"TMT",name:"Turkmenistan Manat"},
          {value:"TND",name:"Tunisian Dinar"},
          {value:"TOP",name:"Tonga Paanga"},
          {value:"TRY",name:"Lira Turca"},
          {value:"TTD",name:"TrinidadTobago Dol."},
          {value:"TWD",name:"Dólar New Taiwan"},
          {value:"TZS",name:"Chelín Tanzano"},
          {value:"UAH",name:"Ukranian Hryvnia"},
          {value:"UGX",name:"Chelín ugandés"},
          {value:"UZS",name:"Uzbekistan Sum"},
          {value:"VND",name:"Viet Nam Dong"},
          {value:"VUV",name:"Vanuatu Vatu"},
          {value:"WST",name:"Samoa Tala"},
          {value:"XAF",name:"Cfa Franc Beac"},
          {value:"XCD",name:"Dólar E. Caribbean"},
          {value:"XOF",name:"Cfa Franc Bceao"},
          {value:"XPF",name:"Cfp Franc"},
          {value:"YER",name:"Yemeni Rial"},
          {value:"ZAR",name:"South African Rand"},
          {value:"ZMW",name:"Zambian Kwacha"},
          {value:"ZWL",name:"Dólar Zimbabwe"},
      ];
  }
  
  function verifyFieldsAlpha(evt){
    evt = (evt) ? evt : window.event;
          var charCode = (evt.which) ? evt.which : evt.keyCode;
          if (charCode > 32 && (charCode < 65 || charCode > 90)
          && (charCode < 97 || charCode > 122)
          && (charCode < 129 || charCode > 163)
          && (charCode < 209 || charCode > 249)) {
              return false;
          }
          return true;
  }
  function verifyFieldsDate(evt){
    evt = (evt) ? evt : window.event;
          var charCode = (evt.which) ? evt.which : evt.keyCode;
          if (charCode > 31 && (charCode < 47 || charCode > 57)) {
              return false;
          }
          return true;
  }
  function addZeros(number, length){
    var n = '' + number;
          while (n.length < length) {
              n = '0' + n;
          }
          return  n;
  }
  function bankLis2(){
    return [
        {
            "code":"0102",
            "name":"Banco de Venezuela S.A.C.A. Banco Universal",
            "shortName":"Banco de Venezuela",
            "rif":"G200099976",
            "url":"images/thumbnails/issuingBank/bdv.png"
        },
        {
            "code":"0104",
            "name":"Venezolano de Crédito, S.A. Banco Universal",
            "shortName":"Venezolano de Crédito",
            "rif":"J000029709",
            "url":"images/thumbnails/issuingBank/bvc.jpg"
        },
        {
            "code":"0105",
            "name":"Banco Mercantil, C.A. Banco Universal",
            "shortName":"Mercantil",
            "rif":"J000029610",
            "url":"images/thumbnails/issuingBank/mercantil.png"
        },
        {
            "code":"0108",
            "name":"Banco Provincial, S.A. Banco Universal",
            "shortName":"Banco Provincial - BBVA",
            "rif":"J000029679",
            "url":"images/thumbnails/issuingBank/provincial.png"
        },
        {
            "code":"0114",
            "name":"Bancaribe C.A. Banco Universal",
            "shortName":"Bancaribe",
            "rif":"J000029490",
            "url":"images/thumbnails/issuingBank/bancaribe.png"
        },
        {
            "code":"0115",
            "name":"Banco Exterior C.A. Banco Universal",
            "shortName":"Banco Exterior",
            "rif":"J000029504",
            "url":"images/thumbnails/issuingBank/exterior.png"
        },
        {
            "code":"0116",
            "name":"Banco Occidental de Descuento, Banco Universal C.A",
            "shortName":"BOD",
            "rif":"J300619460",
            "url":"images/thumbnails/issuingBank/bod.png"
        },
        {
            "code":"0128",
            "name":"Banco Caroni C.A. Banco Universal ",
            "shortName":"Banco Caroni",
            "rif":"J095048551",
            "url":"images/thumbnails/issuingBank/banco_caroni.png"
        },    
        {
            "code":"0134",
            "name":"Banesco Banco Universal S.A.C.A.",
            "shortName":"Banesco",
            "rif":"J070133805",
            "url":"images/thumbnails/issuingBank/banesco.png"
        },
        {
            "code":"0137",
            "name":"Banco Sofitasa, Banco Universal",
            "shortName":"Sofitasa",
            "rif":"J090283846",
            "url":"images/thumbnails/issuingBank/sofitasa.png"
        },
        {
            "code":"0138",
            "name":"Banco Plaza, Banco Universal C.A",
            "shortName":"Banco Plaza",
            "rif":"J002970553",
            "url":"images/thumbnails/issuingBank/banco_plaza.png"
        },
        {
            "code":"0151",
            "name":"Banco Fondo Común C.A. Banco Universal",
            "shortName":"Banco Fondo Comun",
            "rif":"J000723060",
            "url":"images/thumbnails/issuingBank/bfc.png"
            
        },  
        {
            "code":"0156",
            "name":"100% Banco, Banco Universal C.A.",
            "shortName":"100% Banco",
            "rif":"J085007768",
            "url":"images/thumbnails/issuingBank/100_banco.png"
        },
        {
            "code":"0157",
            "name":"DelSur, Banco Universal C.A.",
            "shortName":"DelSur ",
            "rif":"J000797234",
            "url":"images/thumbnails/issuingBank/banco_del_sur.png"
        },
        {
            "code":"0163",
            "name":"Banco del Tesoro, C.A. Banco Universal",
            "shortName":"Banco del Tesoro",
            "rif":"G200051876",
            "url":"images/thumbnails/issuingBank/tesoro.png"
        },
        {
            "code":"0166",
            "name":"Banco Agrícola de Venezuela, C.A. Banco Universal",
            "shortName":"Banco Agrícola",
            "rif":"G200057955",
            "url":"images/thumbnails/issuingBank/agricola.png"
        },    
        {
            "code":"0168",
            "name":"Bancrecer, S.A. Banco Microfinanciero ",
            "shortName":"Bancrecer",
            "rif":"J316374173",
            "url":"images/thumbnails/issuingBank/bancrecer.png"
        },
        {
            "code":"0169",
            "name":"Mi Banco, Banco Microfinanciero C.A.",
            "shortName":"Mi Banco",
            "rif":"J315941023",
            "url":"images/thumbnails/issuingBank/mibanco.png"
        },
        {
            "code":"0171",
            "name":"Banco Activo, Banco Universal ",
            "shortName":"Banco Activo",
            "rif":"J080066227",
            "url":"images/thumbnails/issuingBank/activo.png"
        },
        {
            "code":"0172",
            "name":"Bancamica, Banco Microfinanciero C.A. ",
            "shortName":"Bancamica",
            "rif":"J316287599",
            "url":"images/thumbnails/issuingBank/banca_amiga.png"
        },
        {
            "code":"0173",
            "name":"Banco Internacional de Desarrollo, C.A. Banco Universal",
            "shortName":"Banco Internacional de Desarrollo",
            "rif":"J294640109",
            "url":"images/thumbnails/issuingBank/nd.png"
            
        },
        {
            "code":"0174",
            "name":"Banplus Banco Universal, C.A  ",
            "shortName":"Banplus",
            "rif":"J000423032",
            "url":"images/thumbnails/issuingBank/banplus.png"
        },
        {
            "code":"0175",
            "name":"Banco Bicentenario del Pueblo de la Clase Obrera, Mujer y Comunas B.U.",
            "shortName":"Banco Bicentenario",
            "rif":"G200091487",
            "url":"images/thumbnails/issuingBank/bicentenario.png"
        },
        {
            "code":"0177",
            "name":"Banco de la Fuerza Armada Nacional Bolivariana, B.U.",
            "shortName":"BANFANB",
            "rif":"G200106573",
            "url":"images/thumbnails/issuingBank/banfanb.png"
        },
        {
            "code":"0190",
            "name":"Citibank N.A.",
            "shortName":"Citibank",
            "rif":"J000526621",
            "url":"images/thumbnails/issuingBank/citibank.png"
        },
        {
            "code":"0191",
            "name":"Banco Nacional de Crédito, C.A. Banco Universal",
            "shortName":"BNC",
            "rif":"J309841327",
            "url":"images/thumbnails/issuingBank/bnc.png"   
        }
    ]
  }
  function bankList(){
    return [
        {
            "code":"0102",
            "name":"Banco de Venezuela S.A.C.A. Banco Universal",
            "shortName":"Banco de Venezuela",
            "rif":"G200099976",
            "url":"assets/images/bancos/bdv.png"
        },
        {
            "code":"0104",
            "name":"Venezolano de Crédito, S.A. Banco Universal",
            "shortName":"Venezolano de Crédito",
            "rif":"J000029709",
            "url":"assets/images/bancos/ve_credito.png"
        },
        {
            "code":"0105",
            "name":"Banco Mercantil, C.A. Banco Universal",
            "shortName":"Mercantil",
            "rif":"J000029610",
            "url":"assets/images/bancos/mercantil.png"
        },
        {
            "code":"0108",
            "name":"Banco Provincial, S.A. Banco Universal",
            "shortName":"Banco Provincial - BBVA",
            "rif":"J000029679",
            "url":"assets/images/bancos/provincial.png"
        },
        {
            "code":"0114",
            "name":"Bancaribe C.A. Banco Universal",
            "shortName":"Bancaribe",
            "rif":"J000029490",
            "url":"assets/images/bancos/bancaribe.png"
        },
        {
            "code":"0115",
            "name":"Banco Exterior C.A. Banco Universal",
            "shortName":"Banco Exterior",
            "rif":"J000029504",
            "url":"assets/images/bancos/exterior.png"
        },
        {
            "code":"0116",
            "name":"Banco Occidental de Descuento, Banco Universal C.A",
            "shortName":"BOD",
            "rif":"J300619460",
            "url":"assets/images/bancos/bod.png"
        },
        {
            "code":"0128",
            "name":"Banco Caroni C.A. Banco Universal ",
            "shortName":"Banco Caroni",
            "rif":"J095048551",
            "url":"assets/images/bancos/caroni.png"
        },    
        {
            "code":"0134",
            "name":"Banesco Banco Universal S.A.C.A.",
            "shortName":"Banesco",
            "rif":"J070133805",
            "url":"assets/images/bancos/banesco.png"
        },
        {
            "code":"0137",
            "name":"Banco Sofitasa, Banco Universal",
            "shortName":"Sofitasa",
            "rif":"J090283846",
            "url":"assets/images/bancos/sofitasa.png"
        },
        {
            "code":"0138",
            "name":"Banco Plaza, Banco Universal C.A",
            "shortName":"Banco Plaza",
            "rif":"J002970553",
            "url":"assets/images/bancos/banco_plaza.png"
        },
        {
            "code":"0151",
            "name":"Banco Fondo Común C.A. Banco Universal",
            "shortName":"Banco Fondo Comun",
            "rif":"J000723060",
            "url":"assets/images/bancos/bfc.png"
            
        },  
        {
            "code":"0156",
            "name":"100% Banco, Banco Universal C.A.",
            "shortName":"100% Banco",
            "rif":"J085007768",
            "url":"assets/images/bancos/100_banco.png"
        },
        {
            "code":"0157",
            "name":"DelSur, Banco Universal C.A.",
            "shortName":"DelSur ",
            "rif":"J000797234",
            "url":"assets/images/bancos/banco_del_sur.png"
        },
        {
            "code":"0163",
            "name":"Banco del Tesoro, C.A. Banco Universal",
            "shortName":"Banco del Tesoro",
            "rif":"G200051876",
            "url":"assets/images/bancos/tesoro.png"
        },
        {
            "code":"0166",
            "name":"Banco Agrícola de Venezuela, C.A. Banco Universal",
            "shortName":"Banco Agrícola",
            "rif":"G200057955",
            "url":"assets/images/bancos/agricola.png"
        },    
        {
            "code":"0168",
            "name":"Bancrecer, S.A. Banco Microfinanciero ",
            "shortName":"Bancrecer",
            "rif":"J316374173",
            "url":"assets/images/bancos/bancrecer.png"
        },
        {
            "code":"0169",
            "name":"Mi Banco, Banco Microfinanciero C.A.",
            "shortName":"Mi Banco",
            "rif":"J315941023",
            "url":"assets/images/bancos/mibanco.png"
        },
        {
            "code":"0171",
            "name":"Banco Activo, Banco Universal ",
            "shortName":"Banco Activo",
            "rif":"J080066227",
            "url":"assets/images/bancos/activo.png"
        },
        {
            "code":"0172",
            "name":"Bancamica, Banco Microfinanciero C.A. ",
            "shortName":"Bancamica",
            "rif":"J316287599",
            "url":"assets/images/bancos/bancamiga.png"
        },
        {
            "code":"0173",
            "name":"Banco Internacional de Desarrollo, C.A. Banco Universal",
            "shortName":"Banco Internacional de Desarrollo",
            "rif":"J294640109",
            "url":"assets/images/bancos/nd.png"
            
        },
        {
            "code":"0174",
            "name":"Banplus Banco Universal, C.A  ",
            "shortName":"Banplus",
            "rif":"J000423032",
            "url":"assets/images/bancos/banplus.png"
        },
        {
            "code":"0175",
            "name":"Banco Bicentenario del Pueblo de la Clase Obrera, Mujer y Comunas B.U.",
            "shortName":"Banco Bicentenario",
            "rif":"G200091487",
            "url":"assets/images/bancos/bicentenario.png"
        },
        {
            "code":"0177",
            "name":"Banco de la Fuerza Armada Nacional Bolivariana, B.U.",
            "shortName":"BANFANB",
            "rif":"G200106573",
            "url":"assets/images/bancos/banfanb.png"
        },
        {
            "code":"0190",
            "name":"Citibank N.A.",
            "shortName":"Citibank",
            "rif":"J000526621",
            "url":"assets/images/bancos/citibank.png"
        },
        {
            "code":"0191",
            "name":"Banco Nacional de Crédito, C.A. Banco Universal",
            "shortName":"BNC",
            "rif":"J309841327",
            "url":"assets/images/bancos/bnc.png"   
        }
    ]
  }
  function getTypesIdDoc(){
      return ["V","E","J","G"];
  }
  function getPrefixArea(){
      return [{to_show: "(414)", value:"414"},{to_show: "(424)", value:"424"},{to_show: "(412)", value:"412"},{to_show: "(416)", value:"416"},{to_show: "(426)", value:"426"}];
  }
  function keypressNumbersInteger(event) {
    var key = event.keyCode || event.which;
    var tecla = String.fromCharCode(key).toLowerCase();
    var letras = "0123456789";
    var especiales = [8,13];
    var tecla_especial = false
    for (var i in especiales) {
      if (key == especiales[i]) {
        tecla_especial = true;
        break;
      }
    }
    if (letras.indexOf(tecla) == -1 && !tecla_especial)
      return false;
  }
  function verifyBankImage(code){
    let code_ = code;
    let data_banks = bankList();
    let bank_url = data_banks.filter(function (e) {
      return e.code === code_ ? e.url : null;
    });
    return bank_url;
  }
  function verifyBankImage2(code){
    let code_ = code;
    let data_banks = bankLis2();
    let bank_url = data_banks.filter(function (e) {
      return e.code === code_ ? e.url : null;
    });
    return getStatic() + bank_url[0].url;
  }
  function validateDateCard(valor) {
    let regex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/i;
    if (regex.test(valor)) {
      return true;
    } else {
      return false;
    }
  }
  function encrypt_aes(plainText){
    var key_utf8 = CryptoJS.enc.Utf8.parse(key_raw);
          let key = CryptoJS.SHA256(key_utf8).toString(CryptoJS.enc.Hex).toLowerCase();//segundo paso (primer parte)
          let key_16 = key.slice(0, 16);//segundo paso (segunda parte)
          var data = plainText;
          // var key_2 = key.slice(0, 16);
          var srcs = CryptoJS.enc.Utf8.parse(data);
          var encrypted = CryptoJS.AES.encrypt(srcs, key, {mode:CryptoJS.mode.ECB,padding: CryptoJS.pad.Pkcs7});
          
          return encrypted.ciphertext.toString(CryptoJS.enc.Base64);
  }

  function translate(s) {
    if (typeof(i18n)!='undefined' && i18n[s]) {
       return i18n[s];
     }
     return s;
  }

  var bankMessage = {
    "0102": "<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\"><p style=\"font-size:12px;\"> A continuación, conoce el paso a paso para realizar pagos y cobros a través de “PuntoYA BDV”</b></p>"+
      "<h5 style=\"font-size:12px;\"><b>Para realizar pagos por medio de un mensaje de texto (SMS):</b></h5>"+
      "<ol style=\"font-size:12px;\"><li>Indica al comercio que realizarás el pago a través de un “SMS”.</li><li>Suministra los datos que solicitará el comercio.</li><li>Recibirás un mensaje de texto con el monto a debitar y un código de validación.</li> <li>Suministra el código de validación al comercio.</li> </ol> "+
      " <h5 style=\"font-size:12px;\"><b>Para realizar pagos por medio del Código QR:</b></h5>"+
      "<ol style=\"font-size:12px;\"><li>Ingresa a la página web <a href=\"https://www.bancodevenezuela.com\">www.bancodevenezuela.com</a>, desde tu teléfono móvil y selecciona PunYaBDV.</li>"+
      "<li>Elige la opción “Personas”, en la URL <a href=\"https://bdvapi.banvenez.com/loginext/loginPage.\">https://bdvapi.banvenez.com/loginext/loginPage.</a></li>"+
      "<li>Inicia sesión con los mismos datos de BDV en Línea.</li>"+
      "<li>Introduce el código de autenticación enviado a tu celular afiliado en el sistema.</li>"+
      "<li>Configura tu clave de acceso al dispositivo móvil de cuatro dígitos numéricos.</li>"+
      "<li>Indica al comercio el método de pago (Código QR).</li>"+
      "<li>Ingrese el código de confirmación suministrado por el comercio o selecciona “EscanearQR”.</li>"+
      "<li>Escanea el código QR que te muestra el comercio en la pantalla de su dispositivo.</li>"+
      "<li>Valida la operación en la pantalla resumen que te arroja el sistema y haz clic “Confirmar”.</li></ol>"+
      "<h5 style=\"font-size:12px;\"><b>Para realizar cobros por medio de un mensaje de texto (SMS):</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresa a la página web <a href=\"https://www.bancodevenezuela.com\">https://www.bancodevenezuela.com</a> desde tu teléfono móvil y selecciona PunYaBDV.</li>"+
      "<li>Elige la opción “Comercio”, en la URL <a href=\"https://puntoyapos.com.ve/pos/\">https://puntoyapos.com.ve/pos/</a>.</li>"+
      "<li>Elige la opción “Operador”.</li>"+
      "<li>Ingresa tu usuario y contraseña suministrado por el “Administrador” y haz clic “Entrar”.</li>"+
      "<li>Introduce la nacionalidad y el número de cédula del cliente, y presiona “Buscar”.</li>"+
      "<li>Elige el instrumento de pago del cliente (Debe estar afiliado a PagoClave).7.- Ingresa el monto a cobrar, selecciona el método de autenticación (Vía SMS) y haz clic en “Generación de pago”.</li>"+
      "<li>Introduce el código suministrado por el cliente, enviado al celular afiliado a “ClaveMovil”.</li>"+
      "<li>Recibe la confirmación de la transacción y haz clic en “Aceptar”.</li>"+
      "</ol> "+
      "<h5 style=\"font-size:12px;\"><b>Para realizar cobros por medio del Código QR:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresa a la página web <a href=\"https://www.bancodevenezuela.com\">https://www.bancodevenezuela.com</a> desde tu teléfono móvil y selecciona PunYaBDV.</li>"+
      "<li>Elige la opción “Comercio”, en la URL <a href=\"https://puntoyapos.com.ve/pos/\">https://puntoyapos.com.ve/pos/</a>.</li>"+
      "<li>Elige la opción “Operador”.</li>"+
      "<li>Ingresa tu usuario y contraseña suministrado por el “Administrador” y haz clic “Entrar”.</li>"+
      "<li>Introduce la nacionalidad y el número de cédula del cliente, y presiona “Buscar”.</li>"+
      "<li>Elige el instrumento de pago del cliente (Debe estar afiliado a PagoClave).</li>"+
      "<li>Ingresa el monto a cobrar, selecciona el método de autenticación (Código QR) y haz clic en “Generación de pago”.</li>"+
      "</ol></div>",
  
    "0151":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\"><p style=\"font-size:12px;\">"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Descarga e instala en tu dispositivo la Aplicación “Pago Móvil BFC”, disponible para sistemas operativos Android (a partir de la versión 4.0.3 y hasta la 9.0) y iOS (a partir de la versión 9.3.5 y hasta la 11.2).</li>"+
      "<li>Ingresa con tu usuario y clave de BFC en línea. Si la olvidaste o no la recuerdas, recupera tu acceso en la sección Usuarios Registrados.</li>"+
      "<li>Consulta los parámetros definidos por ti a través de BFC en Línea.  Si deseas conocer como modificarlos, haz clic.</li>"+
      "<li>Realiza tus pagos a personas y/o comercios.  Si así lo deseas, guarda los datos en el directorio “Pagos Frecuentes”. </li>"+
      "<li>Consulta tus pagos enviados y/o recibidos de los últimos 6 meses. </li>"+
      "<li>Comparte el recibo de tu operación a través de las aplicaciones que tengan instaladas en tu dispositivo móvil.</li>"+
      "</ol  style=\"font-size:12px;\"> "+
      "<h5  style=\"font-size:12px;\"><b>Pasos para realizar la Clave Pago Comercio C2P:</b></h5>"+
      "<p style=\"font-size:12px;\">A través de la APP, cuentas con la opción que te permite generar la clave, para autorizar tus transacciones de pago a Comercios afiliados a C2P. El establecimiento o comercio afiliado al servicio, se encarga de realizar la operación, tu solo gestionas la clave para autorizar la compra.</p>"+
      "<p style=\"font-size:12px;\"><b>Nota:</b> Se requiere estar afiliado al servicio Pago Móvil P2C y tener actualizados tus parámetros de uso.</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresar al dispositivo la Aplicación “Pago Móvil BFC”.</li>"+
      "<li>Una vez ingresado seleccionar en “Cuenta afiliada”, aparecerá dos opciones, 1) Pago a Personas y la 2) Pago a Comercios.</li>"+
      "<li>Luego se genera un clave y colocar la clave a la aplicación.</li>"+
      "</ol> "+
      "</div>",
  
      "0174":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\"><p style=\"font-size:12px;\"> A continuación, conoce el paso a paso para realizar pagos y cobros a través de “PuntoYA BDV”</b></p>"+
      "<p style=\"font-size:12px;\">El beneficiario, en este caso el negocio, debe estar registrado al cobro C2P de su banco, y si el usuario Banplus desea activar esta opción, debe realizar los siguientes pasos:</p>"+
      "<ol style=\"font-size:12px;\"><li>Ingresar a Banplus On Line, <a href=\"https://www.banplusonline.com/SIBEL/ClienteNatural/Login.aspx\">https://www.banplusonline.com/SIBEL/ClienteNatural/Login.aspx</a>, seleccionando “Pago Plus” apartado “Afiliación/Desafiliación”.</li></ol> "+
      "<p style=\"font-size:12px;\">"+
      "En cuanto al proceso de pago, el cliente deberá autorizarlo a través del servicio C2P. Cuando ya se haya generado la clave especial o una “Clave de pago a Comercios”, "+
      "esta tendrá un tiempo máximo de uso de cinco (05) minutos, que podrá expirar pasado el tiempo invitando al usuario a generar una nueva, por medidas de seguridad. Actualmente el servicio posee un límite máximo diario, el cual podrá ser consultado en su página pública."+
      "</p>"+
      "</div>",
  
      "0138":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\"><p style=\"font-size:12px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Si eres una persona natural y necesitas cobrar a tus clientes, ahora tienes Tu DineroYa sin esperar por liquidación, sin tener que invertir en un punto de venta. Afíliate y recibe tu dinero al instante. Solo tienes que dar tu número de teléfono, número de cédula y banco. <br>"+
      "Ideal para que puedas cobrar si eres médico, taxista, mecánico, vendedor. Si eres profesional de libre ejercicio o trabajador independiente esta es tu solución de pagos. <br>"+
      "Para tu seguridad Banco Plaza te envía un SMS notificándote el monto y teléfono desde el cual te están enviando el dinero.  ¡Así cobrar es más fácil!"+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Desde la App Tu DineroYa en la opción Generar Token.</li>"+
      "<li>Por Tu Plaza en Línea Personas, en el menú de Tu DineroYa, ubica la opción Clave O enviando un mensaje de texto al número 1470. Escribe la palabra CLAVE + V, E o P, según sea tu identificación + tu número de cédula.</li>"+
      "</ol> "+
      "</div>",
  
      "0191":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\"><p style=\"font-size:12px;\">"+
      "<p style=\"font-size:12px;\">Ofrece un sistema de pagos Comercio a Persona (C2P) para facilitar las transacciones en cadenas comerciales y evitar el problema del vuelto cuando se paga en divisas. <br>La entidad ofrece un sistema sencillo, ágil y seguro que solo requiere del consumidor el número de cédula de identidad, el celular asociado al sistema de pago móvil interbancario y la generación de una clave C2P en línea. <br>La siguiente infografía ilustra el paso a paso del funcionamiento del sistema C2P del BNC.</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresa a <a href=\"https://www.bnc.com.ve\">https://www.bnc.com.ve</a>, opción Personas y completa los datos solicitados.</li>"+
      "<li>Presiona en el menú principal, la pestaña Pagos / Pago Móvil.</li>"+
      "<li>Haz clic en el botón Generador de Clave C2P.</li>"+
      "<li>Selecciona la cantidad de claves a generar y presiona la opción continuar.</li>"+
      "<li>Introduzca el número de control y luego el número de coordenadas de tu BINGO BINC, que solicite el sistema y seguido haz clic en continuar.</li>"+
      "<li>Se mostrará en la pantalla el resultado de la operación efectuada indicando “Sus claves C2P han sido generadas exitosamente, para completar el proceso presione el botón imprimir”.</li>"+
      "</ol>"+
      "<p style=\"font-size:12px;\"><b>Nota:</b> Con las claves generadas se podrán realizar pagos en aquellos comercios afiliados al sistema C2P. Cada clave sirve como autorización de un pago, y tendrán vigencia hasta las 11:59 pm del día de la generación.</p>",
      
      "0105":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<h5 style=\"font-size:12px;\"><b>Tpago</b></h5>"+
      "<p style=\"font-size:12px;\">"+
          "Es la red que te permite enviar y recibir pagos móviles al instante (1) de forma rápida y segura, entre personas afiliadas al servicio."+
          "Solo necesitas conocer el número de teléfono celular y la cédula de identidad o RIF de la persona que recibe los fondos (2). "+
          "En comercios afiliados al servicio C2P (3), solo requieres solicitar una Clave de Pago y suministrarla para autorizar la compra."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
          "<li>Este servicio está disponible en Mercantil en Línea Personas, en la URL <a href=\"https://www30.mercantilbanco.com/olb/InitMerc\">https://www30.mercantilbanco.com/olb/InitMerc</a>, o descargando la aplicación Tpago (4) para teléfonos inteligentes y tabletas.</li>"+
          "<li>Tener activa la Clave Telefónica. Si no la tienes o no la recuerdas, ingresa a Mercantil en Línea Personas, opción servicios Adicionales > Gestión de Usuario y Claves > Clave Telefónica > Crear o Cambiar, según sea el caso.</li>"+
          "<li>Contar con un equipo móvil inteligente con sistema operativo Android o iOS.</li>"+
          "<li>Tener activo el servicio de Internet y plan de datos o red WiFi.</li>"+
      "</ol> "+
      "<h5 style=\"font-size:12px;\"><b>Pasos en la aplicación Tpago:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Este servicio está disponible en Mercantil en Línea Personas, en la URL <a href=\"https://www30.mercantilbanco.com/olb/InitMerc\">https://www30.mercantilbanco.com/olb/InitMerc</a>, o descargando la aplicación Tpago (4) para teléfonos inteligentes y tabletas.</li>"+
      "<li>Tener activa la Clave Telefónica. Si no la tienes o no la recuerdas, ingresa a Mercantil en Línea Personas, opción servicios Adicionales > Gestión de Usuario y Claves > Clave Telefónica > Crear o Cambiar, según sea el caso.</li>"+
      "<li>Luego haz clic en solicitar la clave de pago.</li>"+
      "<li>Recibe la clave de Pago.</li>"+
      "<li>Indica tus datos al comercio.</li>"+
      "</ol> "+
      "<h5 style=\"font-size:12px;\"><b>Pasos a través de SMS:</b></h5>"+
      " <ol style=\"font-size:12px;\">"+
      "<li>Consultar si el comercio recibe pagos móviles (C2P).</li>"+
      "<li>Solicitar tu clave de Pago, enviando el mensaje SCP al número 24024 vía SMS.</li>"+
      "<li>Indicar tus datos al comercio que son:"+
      "<ul>"+
      "<li>Número de teléfono.</li>"+
      "<li>Número de cédula de identidad.</li>"+
      "<li>Banco: Mercantil.</li>"+
      " <li>Clave de pago generada.</li>"+
      "</ul>  "+
      " </li>"+
      "</ol> "+   
      "</div>",
  
      "0134":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\"><p style=\"font-size:12px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Banesco Pago Móvil es un servicio de nuestra Banca Digital que permite recibir pagos en línea o enviar dinero a terceros en Banesco y "+
      "otros bancos de forma fácil y segura, a través de una aplicación móvil, web o SMS. Para disfrutar del servicio no necesitas el número "+
      "de cuenta de la persona a la que realizarás el pago, solo su número de teléfono, cédula de identidad o RIF y el banco destino."+ 
      "Ahora con el servicio Banesco Pago Móvil también podrás realizar el pago de tus compras en los comercios afiliados o tiendas virtuales "+
      "a través del nuevo servicio C2P."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Disponibilidad de código QR para recibir pagos en línea o enviar dinero a otros usuarios desde la aplicación BanescoMóvil en la opción Pago Móvil > Mi QR. Descarga tu QR personalizado desde la aplicación y compártelo fácilmente al momento de recibir un pago.</li>"+
      "<li>Para recibir pagos, solo necesitas estar afiliado al servicio Banesco Pago Móvil en BanescOnline, en la URL <a href=\"https://www.banesconline.com/mantis/Website/Login.aspx.\">https://www.banesconline.com/mantis/Website/Login.aspx.</a></li>"+
      "<li>Para enviar pagos, solo necesitas el número de cédula o RIF, teléfono afiliado y banco destino del beneficiario. No requieres la Clave de Operaciones Especiales.</li>"+
      "<li>Ya no tendrás que ajustar parámetros de monto y cantidad de transacciones, ya que estos vendrán preestablecidos por el banco.</li>"+
      "<li>Ya no es necesario el registro del dispositivo en BanescOnline. Luego de Afiliarte desde BanescOnline, descarga la aplicación y podrás realizar el registro de manera fácil, rápida y segura, directamente desde tu dispositivo.</li>"+
      "<li>Podrás realizar el pago de tus compras en los comercios afiliados o tiendas virtuales a través del servicio de C2P.</li>"+
      "<li>Para hacer uso de este servicio deberás generar tus Claves Dinámicas de manera previa a través del portal de Mis Solicitudes Banesco, en la URL <a href=\"https://www.missolicitudes.banesco.com/\">www.missolicitudes.banesco.com</a>, o enviando un SMS al número 2846 de la siguiente forma: <br>"+
      "Colocando la palabra clave dinámica, el tipo de literal: V, E ó J, según sea el caso, y el número de cédula o RIF. Recuerda dejar un espacio entre cada dato. <b>Ejemplo:</b> clave dinámica V 00000000. <br>"+
      "<b>Nota:</b> El beneficiario del pago debe estar afiliado al servicio Pago Móvil de su banco."+
      " </li>"+
      "</ol> "+
      "</div>",
  
      "0108":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\"><p style=\"font-size:12px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Con la aplicación de pago móvil Dinero Rápido puedes realizar y recibir pagos, así como autorizar los pagos de las compras que realices en comercios afilados al servicio de C2P."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Descarga la app en la Play Store o App Store que es BBVA Provincial Dinero Rápido, según tu sistema operativo.</li>"+
      "<li>Ingresa con tu número de cédula y tu clave de acceso a Provinet.</li>"+
      "<li>Elige una de tus cuentas para recibir o pagar fondos. Recuerda que esta cuenta quedará predeterminada para tus operaciones y la podrás cambiar cuando desees en el menú de configuración.</li>"+
      "</ol>"+
      "<h5 style=\"font-size:12px;\"><b>Requisitos para utilizar la aplicación:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Suministrar el número de tu cédula o pasaporte, el banco de destino (BBVA Provincial) y el número de celular afiliado (el mismo número donde recibes tu Clave Digital).</li>"+
      "<li>Estar afiliado al servicio de Pago Móvil Interbancario, de lo contrario la operación será rechazada y se cobrará una comisión.</li>"+
      "</ol> "+
      "<h5><b>Generar una clave de compra:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Descargar la aplicación por Android para efectuar el pago, descargar para Android Versión Android 5.0 o superior y descargar para iOS Versión iOS 12 o superior.</li>"+
      "<li>Indícale al comercio tus datos, número de identificación, tu banco y el número celular afiliado para iniciar tu compra.</li>"+
      "<li>Haz clic en el menú “Quiero” y selecciona la opción “Generar Clave de Compra”.</li>"+
      "<li>Presiona el botón “Generar clave”.</li>"+
      "<li>Ingresa el monto total de la compra y tu clave especial para validar el pago.</li>"+
      "<li>Una vez generada la clave, compártela con el comercio para finalizar tu compra.</li>"+
      "</ol>"+
      "</div>",
  
      "0116":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\"><p style=\"font-size:12px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Es un servicio que permite a clientes jurídicos recibir pagos de clientes BOD y de otros bancos afiliados a pago móvil de manera inmediata, desde dispositivos móviles por medio de mensaje de texto SMS."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos para afiliarse:</b></h5>"+
      "<p style=\"font-size:12px;\">"+
      "Se realiza modalidad SMS (C2P),<br> "+
      "Sigue estos simples pasos para afiliar tu comercio al servicio de pago móvil"+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresar a la URL <a href=\"https://www.bod.com.ve/\">https://www.bod.com.ve/</a>.</li>"+
      "<li>Colocar su usuario y contraseña para ingresar.</li>"+
      "<li>Luego seleccionar la opción “Servicios BOD”, para generar la solicitud.</li>"+
      "</ol> "+
      "<h5 style=\"font-size:12px;\"><b>Pago express comercio a persona afiliar:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Selecciona “Pago Express Comercio a Persona”, entre las opciones disponibles y haz clic en Afiliar.</li>"+
      "<li>Luego acepta las condiciones del servicio para continuar. El sistema refleja los campos “Números de teléfono y Correo Electrónico”, previamente registrados en el banco. "+
      "Selecciona el “check list” de color verde junto a Pago Express comercio y la cuenta que deseas asociar al servicio.</li>"+
      "</ol> "+
      "<h5 style=\"font-size:12px;\"><b>Pasos para realizar el pago:</b></h5>"+
      "<h6 style=\"font-size:12px;\"><b>Cliente:</b></h6>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Envía un mensaje de texto al 263 con la palabra “Comercio y tu cédula de identidad”, para recibir tu clave*.</li>"+
      "<li>Suministra la clave al comercio para autorizar la transacción.</li>"+
      "</ol> "+
      "<h6 style=\"font-size:12px;\"><b>Cliente:</b></h6>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Envía un mensaje de texto al 263 con los siguientes datos.</li>"+
      "<li>Realizar el pago C2P, escribe las palabras “Pago C2P”.</li>"+
      "<li>Luego escribir el número RIF del comercio. Ejemplo: “12345678”.</li>"+
      "<li>Escribir el banco afiliado al cliente, ejemplo: 0116.</li>"+
      "<li>Colocar el número de celular del cliente, ejemplo: 04161232454.</li>"+
      "<li>Colocar el número de C.l. del cliente. Ejemplo: “12345678”.</li>"+
      "<li>Colocar la clave de comercio, Ejemplo: 10000000.</li>"+
      "<li>El monto a pagar.</li>"+
      "</ol>"+
      "</div>",
  
      "0175":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Interbancarios comercios a personas c2p, es un servicio donde los comercios originan la operación de cobro en tiempo real, a los clientes de forma fácil y segura, utilizando únicamente el número de documento de identidad (cédula de identidad, RIF, pasaporte, entre otros.) y número de teléfono móvil asociado a la cuenta.</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Descargar “Tu Banca Móvil”, en la aplicación ANDROID.</li>"+
      "<li>Luego buscar la opción otras operaciones / pago móvil.</li>"+
      "<li>Realice la afiliación, llenando unos requisitos.</li>"+
      "<li>Una vez llenado los datos, colocar la tarjeta de coordenadas y introduzca la clave de operaciones especiales.</li>"+
      " <li>Ya se realiza el pago móvil.</li>"+                                
      "</ol>"+
      "</div>",
  
      "0172":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Bancamiga Pago Móvil, es un servicio de nuestra Banca Digital que permite recibir pagos en línea o enviar dinero a terceros en Bancamiga y otros bancos de forma fácil y segura, a través de una aplicación móvil o web."+
      "Para disfrutar del servicio solo necesitas el número de teléfono, cédula de identidad o RIF y el banco de destino."+
      "</p>"+
      " <h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Seleccionar en la URL <a href=\"https://adminpagos.bancamiga.com.ve/login\">https://adminpagos.bancamiga.com.ve/login</a>.</li>"+
      "<li>Una vez ingresado al sistema, dar clic en la opción los “Servicios”, agregue el banco.</li>"+
      "<li>Una vez ingresado al sistema, dar clic en la opción los “Servicios”, agregue el banco.</li>"+
      "<li>Agregar el tipo de documento y colocar la cédula de identidad.</li>"+
      "<li>Colocar el número de telefónico.</li>"+
      "<li>Introduzca el monto que se va a transferir.</li>"+
      "<li>Introducir la clave de OTP.</li>"+
      "<li>Confirmar la cantidad.</li>"+
      "<li>Luego la transacción se enviará y el resultado final aparecerá en pantalla.</li>"+
      "<li>Después de aprobado el pago, pulse ENTER para continuar.</li>"+
      "</ol>"+
      "</div>",
  
      "0114":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Ahora Bancaribe cuenta con el Servicio de Cobro para Comercio, C2P, que permite recibir pagos de los clientes que se encuentren afiliados al servicio de pago móvil interbancarios en línea de forma inmediata con la alianza entre Bancaribe y Neeru de Suiche 7B. <br>"+
      "Con este servicio tu comercio no necesita dispositivos de POS, y tus clientes no requieren del uso de tarjetas para movilizar su dinero, con solo tener la aplicación de Neeru, podrás administrar dichos pagos. Para acceder a ella haz clic aquí. <br>"+
      "Para realizar pagos C2P tus clientes solo tienen que acceder a su aplicación pago, solicitar una clave dinámica y entregártela con el monto a pagar para que puedas procesar la operación. <br>"+
      "Desde ya puedes disfrutar de todos los servicios asociados a C2P solo debes afiliarte a través de Conexión Bancaribe. Siguiendo estos simples pasos:"+
      "</p>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresa a Mi Conexión Bancaribe Jurídica.</li>"+
      "<li>Sigue la ruta: Haz clic en la pestaña Servicio al cliente > Administración de Seguridad > Administración de cuentas > Servicios a la Empresa.</li>"+
      "<li>Selecciona la opción de Afiliación de Servicios Mi Pago – C2P y selecciona el botón Siguiente.</li>"+
      "<li>Haz clic en el link Incluir, registra la información solicitada, pulsa Continuar, espera las credenciales que llegarán a tu correo y ya estás afiliado.</li>"+
      "<li>Descarga la App de Neeru aquí y empieza a cobrar a tus clientes.</li>"+
      "</ol> "+
      "</div>",
  
      "0156":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<p style=\"font-size:12px;\">"+
      "En 100%Banco nos adaptamos a tus necesidades y te ayudamos a optimizar tu tiempo por ello ponemos a tu disposición el nuevo servicio 100%Pago Móvil. <br>"+
      "Ahora podrás realizar tus pagos de forma efectiva, rápida y segura con solo enviar un mensajito de texto o si lo prefieres, también podrás hacerlo desde 100%Internet Personas y a través de la Web Móvil. <br>"+
      "100%Pago Móvil es dinero efectivo desde tu celular a tu cuenta bancaria al instante. Podrás realizar y recibir pagos en tiempo real de persona a persona, del mismo banco u otros bancos sin lapso de espera. <br>"+
      "Paso para realizar la afiliación de 100%Pago Móvil: <br>"+
      "Servicio de Pago Móvil Comercio a Persona (C2P), solicitar la clave adicional:"+
      "</p>"+
      "<p style=\"font-size:12px;\">"+
      "<b>Opción 1: SMS.</b> <br>"+
      "Tan solo debes enviar un mensaje de texto con la palabra: C2P (espacio) seguido de la palabra pago (espacio), el monto (espacio) y la clave de Transacciones Especiales de Pago Móvil. Enviar al número 100102 para todas las operadoras (Digitel, Movistar o Movilnet). "+
      " Ejemplo: C2P pago 250000 2596."+
      "</p>"+
      "<p style=\"font-size:12px;\">"+
      "<b>Opción 2: 100% Internet Personas.</b> <br>"+
      "En el menú principal ubica la sección Código de Autorización – C2P y da clic en: Solicitud del código de autorización."+
      "</p>"+
      "<p style=\"font-size:12px;\">"+
      "<b>Opción 3: Web Móvil.</b> <br>"+
      "En el menú principal da clic a Pago Móvil, escoge la opción Código de Autorización – C2P, por último, selecciona “Solicitud del Código de Autorización”."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos para afiliarse al servicio 100% Pago Móvil:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresar a la URL <a href=\"https://www.100x100banco.com\">www.100x100banco.com</a>, haz clic en la sección “Personas”, ingresa tu usuario y clave.</li>"+
      "<li>En el menú principal, ubica la opción 100%Pago Móvil y selecciona “Afiliación al Servicio”.</li>"+
      "<li>Responde correctamente las preguntas de seguridad que se presentan y presiona “Aceptar”.</li>"+
      "<li>Lee, revisa y acepta el contrato del servicio 100%Pago Móvil y presiona “Aceptar”.</li>"+
      "<li>Habilita la opción “Recibir Pagos” y selecciona el “número de celular” y la “cuenta receptora”. Repite esta operación en la sección “Enviar Pagos”, selecciona “número de celular” y la “cuenta receptora”. En los siguientes pasos debes establecer: Monto máximo por transacción, monto máximo diario y número máximo de transacciones y presiona “Aceptar”.</li>"+
      "<li>Verificar la información registrada e ingresa la clave de un solo uso, la cual fue remitida a tu teléfono celular y/o correo electrónico y presiona “Aceptar” para crear tu “Clave de transacciones 100%Pago Móvil”.</li>"+
      "<li>Crear la “Clave de transacciones 100%Pago Móvil” con el uso del “Teclado Virtual”, genera la misma con “04 dígitos numéricos”.</li>"+
      "<li>Ya está afiliado al servicio de 100%Pago Móvil, te llegará un SMS a tu teléfono celular y/o correo electrónico.</li>"+
      "</ol>  "+
      "<h5 style=\"font-size:12px;\"><b>Pasos para crear la clave envío SMS del 100%Pago Móvil:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Visita nuestra página web: <a href=\"https://www.100x100banco.com\">www.100x100banco.com</a>. Haz clic en la sección “Personas” e ingresa tu usuario y clave.</li>"+
      "<li>Ubica la opción del menú: “100%Pago Móvil” y selecciona “Gestión de clave envío de SMS”.</li>"+
      "<li>Responde las preguntas de seguridad y presiona “Aceptar”.</li>"+
      "<li>Ingresar y repite la contraseña de 4 dígitos deseada. Tilda “Aceptar”.</li>"+
      "</ol>"+
      "</div>",
  
      "0171":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<p style=\"font-size:12px;\">"+
      "En esta primera fase con Pago Activo (P2P) puedes enviar y recibir pagos interbancarios de forma inmediata desde una aplicación en tu teléfono inteligente y Activo en Línea.  "+                      
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos para realizar la afiliación:</b></h5>"+
      "<p>"+
      "En Banco Activo, el proceso de afiliación al servicio de Móvil Activo es muy sencillo."+
      "</p>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresa a la URL <a href=\"https://www.bancoactivo.com\">https://www.bancoactivo.com</a>.</li>"+
      "<li>Ubica la sección “Activo en Línea” al lado derecho de la página y pulsa el botón “Personas”.</li>"+
      "<li>En la pantalla de ingreso al servicio, pulsa el botón “Regístrese” ubicado al lado derecho de la pantalla, en la sección “Usuario Nuevo”.</li>"+
      "<li>Lee el contrato “Condiciones Generales del Servicio Activo en Línea”, si estás de acuerdo escriba la palabra “Acepto” en el espacio de abajo, y pulsa el botón Acepto.</li>"+
      "<li>Sigue las instrucciones que te indique el sistema hasta completar tu registro.</li>"+
      "<li>Luego de tener tu usuario y clave, descarga la aplicación de los distintos App Store o Markets de los sistemas operativos Android, Blackberry e iOS.</li>"+
      "</ol> "+
      " <h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Envía y recibe pagos interbancarios en tiempo real.</li>"+
      "<li>Consulta tus movimientos de pagos desde la APP (últimos movimientos) y desde Activo en Línea (todas las operaciones).</li>"+
      "<li>Recuerda que para poder utilizar Pago Activo debes estar afiliado en Activo en Línea.</li>"+
      "</ol>"+
      "</div>",
  
      "0163":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Descargar la aplicación Android “Tesoro Pago Móvil (P2P)”.</li>"+
      "<li>El cliente natural se dirige al comercio a realizar la compra del bien o servicio.</li>"+
      "<li>El comercio inicia la operación solicitando los siguientes datos del cliente: Cédula de identidad, Número de celular y Nombre del banco.</li>"+
      "<li>El cliente natural solicita un código, vía SMS o ingresando a la aplicación Android “Tesoro Pago Móvil (P2P)”.</li>"+
      "<li>El comercio complemente la información con el monto de la operación y la clave dinámica (token) indicada por el Cliente Natural, luego que este verificar la cantidad en bolívares.</li>  "+                              
      "<li>El Banco del Tesoro, como banco del comercio acredita a la cuenta del mismo, mientras que el banco del cliente debita de su cuenta afiliada.</li>      "+                          
      "<li>El comercio recibe el comprobante de la transacción en la aplicación web, mientras que el monto de la operación queda disponible en internet banking para consulta del cliente natural.</li>"+
      "</ol> "+
      "</div>",
  
      "0104":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresa a Venezolano Online en la URL <a href=\"https://vol.venezolano.com/\">https://vol.venezolano.com/</a>, con tu nombre de usuario, imagen y clave. Para afiliarte o modificar tu afiliación, elige en el menú: Pagos > Pago Móvil BVC > “Afiliación al servicio”.</li>"+
      "<li>Llenar los campos, para realizar la afiliación.</li>"+
      "<li>Luego generar la clave de confirmación.</li>"+
      "<li>Elige las cuentas a afiliar, ya sea para enviar (Pagador) y/o recibir (Receptor) pagos, e ingresa tu clave de confirmación de acceso al sistema. Llena los datos requeridos y confirma la afiliación haciendo clic en “Aceptar”.e)	Al finalizar la afiliación, los parámetros de uso asignados por el sistema serán los valores máximos. Si deseas asignar tus propios límites, puedes hacerlo desde: Diseñe su Banco > Personalizar Opciones > Parámetros Personales > en la pantalla que despliega, elige Pago Móvil BVC y los valores de tu preferencia.El comercio complemente la información con el monto de la operación y la clave dinámica (token) indicada por el Cliente Natural, luego que este verificar la cantidad en bolívares.</li> "+                               
      " </ol>"+
      "</div>",
  
      "0128":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Servicio que permite a nuestros clientes (Personas Jurídicas o Firmas personales) recibir pagos al instante, de personas naturales con cuenta en Banco Caroní o de cualquier otro banco afiliado al pago móvil interbancario (C2P). <br>"+
      "Este funcionará mediante el uso de un teléfono móvil o a través de un emulador de la aplicación para instalar en un computador o tableta."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ser cliente activo del servicio clic Caroní.</li>"+
      "<li>Afiliarse al servicio a través de clic Caroní (Empresas) pestaña Otros Servicios / opción Caroní Pagos Comercio (C2P).</li>"+
      "<li>Una vez afiliado debe descargar la aplicación Caroní Pagos Comercio.</li>"+
      "</ol> "+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingrese a <a href=\"https://www.bancocaroni.com.ve\">www.bancocaroni.com.ve</a>, ubique la sección clic Caroní Empresas.</li>"+
      "<li>Ingrese su usuario y contraseña.</li>"+
      "<li>Ubique la pestaña Otros servicios y seleccione la opción Caroní Pagos Comercios C2P.</li>"+
      "<li>Acepte la Oferta Pública del Servicio.</li>"+
      "<li>Seleccione la cuenta receptora de los fondos.</li>"+
      "<li>Agregar el correo electrónico y número de celular que desea asociar al servicio.</li>"+
      "<li>Ingresar los valores correspondientes de la tarjeta de coordenadas.</li>"+
      "<li>Una vez finalizada la afiliación, el sistema mostrará Afiliación Exitosa y el Código de Afiliado.</li>"+
      "</ol>"+ 
      "</div>",
  
      "0115":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<h5 style=\"font-size:12px;\"><b>Exterior NEXO pago móvil:</b></h5>"+
      "<p style=\"font-size:12px;\">"+
      "Con este servicio los clientes afiliados a Exterior Nexo Jurídico, podrán recibir pagos interbancarios de manera "+
      "inmediata y en tiempo real persona natual EXTERIOR y de otros bancos proporcionando el número de teléfono celular"+
      "afiliado, el RIF y el banco destino. Para disfrutar de este novedoso servicio deberás afiliarte a Exterior NEXO"+
      "Pago Móvil – P2C."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos para la afiliación:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ser cliente Banco Exterior.</li>"+
      "<li>Estar afiliado y auto registrado al servicio Exterior NEXO Jurídico y poseer activos usuario y clave.</li>"+
      "<li>Estar afiliado al servicio Exterior NEXO pago móvil.</li>"+
      "<li>Disponer de una línea telefónica móvil celular.</li>"+
      "</ol>  "+
      "<p style=\"font-size:12px;\">"+
      "<b>Pasos para realizar la afiliación:</b> <br>"+
      "El proceso de afiliación es muy sencillo, realiza los siguientes pasos:"+
      " </p>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresa a <a href=\"https://www.bancoexterior.com\">www.bancoexterior.com</a>."+
      "<li>Ubica la sección Exterior NEXO en línea dispuesta en la esquina superior derecha de la página web y pulsa el botón “Empresas”</li>"+
      "<li>Luego, pulsa el botón “Ingresar” que se encuentra debajo de la sección Exterior NEXO Jurídico.</li>"+
      "<li>Suministra el usuario y pulsa el botón “Aceptar” ubicado al lado derecho.</li>"+
      "<li>Verifica la imagen antiphishing que se muestra y si es correcta ingresa la clave de acceso.</li>"+
      "<li>Ubica en el menú la opción “Afiliación Transf. y Pagos”, y selecciona la opción “Afiliación / Desafiliación pago móvil”.</li>"+
      "<li>Lee el contrato “Condiciones Generales del Servicio”, y pulsa el botón “Acepto”.</li>"+
      "<li>Verifica que el número de teléfono celular sea el correcto. En caso contrario, dirígete a tu agencia Banco Exterior y solicita a tu ejecutivo de negocios la actualización del número celular y posteriormente deberás ingresar a Exterior NEXO jurídico para afiliarte al servicio.</li>"+
      "<li>Seguidamente, selecciona la cuenta receptora de pagos.</li>"+
      "<li>Confirma la operación presionando el botón “Aceptar”.</li>"+
      "<li>El sistema mostrará un mensaje de confirmación con los datos del Número celular y cuenta seleccionada, de estar correctos, pulsa el botón “Aceptar”.</li>"+
      "<li>Luego, ingresa la clave dinámica enviada a tu correo electrónico y/o numérico de celular y al pulsar el botón “Aceptar”, el sistema arrojará un mensaje indicando que la afiliación se ha realizado satisfactoriamente.</li>"+
      " </ol>"+
      "</div>",
  
      "0169":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Mi banco móvil para comercios, permite a los Comerciantes a través de una red de servicio interbancario, recibir pagos de clientes por concepto de servicios y/o compras desde dispositivos móviles, y/o la aplicación disponible en sus cajas."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Ingresa a Mi Banco móvil para Persona Jurídica.</li>"+
      "<li>Selecciona la opción “Cobrar”.</li>"+
      "<li>Solicita y rellena los siguientes datos:</li>"+
      "<ul>"+
      "<li>Banco del Cliente.</li>"+
      "<li>Cédula de identidad.</li>"+
      "<li>Número de Teléfono.</li>"+
      "<li>Clave Temporal. (De ser cliente Mi Banco, puede solicitarle a través de Mi Banco móvil o mandando un SMS con la persona “Pagar” o 22622).</li>"+
      "<li>Monto.</li>"+
      "</ul>"+
      "<li>Presiona “Cobrar”.</li>"+
      "</ol>"+
      "</div>",
  
      "0168":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<p style=\"font-size:12px;\">"+
      "Pag@Ya, puedes pagar de manera rápida y sencilla, tanto a personas como comercios, a"+
      "través de nuestra aplicación o mediante un SMS y tu pago se hará efectivo al instante. "+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos a seguir:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Descarga la aplicación por android “Pag@Ya” tu pago será efectivo al instante tanto a una persona o comercio.</li>"+
      "<li>Puedes recuperar tu contraseña o cambiarla cuando lo requieras. También dispones de un directorio de pagos frecuentes y el historial de pagos realizados.</li>"+
      "</ol>  "+
      "<h5 style=\"font-size:12px;\"><b>Pasos para ingresar por la aplicación web:</b></h5>"+
      "<ol style=\"font-size:12px;\">"+
      "<li>Verifica que estas en la página segura del banco, en la URL <a href=\"https://www.bancrecerdigital.com/bankzilla_bancrecer_front/login.jsp\">https://www.bancrecerdigital.com/bankzilla_bancrecer_front/login.jsp</a>.</li>"+
      "<li>Introduzca la clave y la contraseña.</li>"+
      "<li>Luego realizar los pasos de la operación para realizar el pago. </li>"+
      "</ol>"+ 
      "</div>",
  
      "0137":"<div class=\"p-3\" style=\"background-color: #E5E5E5;border-radius: 8px;\">"+
      "<h5 style=\"font-size:12px;\"><b>Servicio Pago Móvil P2C:</b></h5>"+
      "<p style=\"font-size:12px;\">"+
      "Es el servicio del Banco Sofitasa que permitirá a nuestros usuarios empresariales recibir pagos en línea a través de la red del servicio interbancario (Suiche7B – Conexus), "+
      "sin importar el banco, la operación se hará efectiva al instante, solo suministrando a su cliente el número celular afiliado, "+
      "Rif del comercio y banco."+
      "</p>"+
      "<h5 style=\"font-size:12px;\"><b>Pasos para la afiliación SofiMóvil:</b></h5>"+
      " <ol style=\"font-size:12px;\">"+
      "<li>Ingrese a Sofinet desde <a href=\"https://www.sofitasa.com\">www.sofitasa.com</a>.</li>"+
      "<li>Coloque su usuario, número de cédula y contraseña. Haga clic en “Ingresar”.</li>"+
      "<li>Seleccione Sofimóvil > Afiliación P2P o P2C.</li>"+
      "<li>Ingrese el número de celular afiliado al banco, haga clic en “Aceptar”.</li>"+
      "<li>Selecciones la cuenta bancaria que afiliará.</li>"+
      "<li>Elija los medios por donde enviará el dinero (App Sofimóvil y/o Banca en línea).</li>"+
      "<li>Defina los montos límites para la transacción y haga clic en “Aceptar”.</li>"+
      "<li>Descargue o actualice la App desde su celular en Play Store.</li>"+
      " </ol> "+
      "</div>"
  };