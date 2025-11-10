class Convertidor {

 constructor(tasa){
        this.tasa = tasa;

        this.simbolos = {
            yen: '¥',
            dolar: '$',
            euro: '€',
            libra: '£'
        };

        this.tipo = {
            yen: 'JPY',
            dolar: 'USD',
            euro: 'EUR',
            libra: 'GBP'
        };
    }

    convertirCantidad (cantidad, tipoMoneda){
        const result = cantidad * this.tasa [tipoMoneda];

        return `
        $${cantidad} MXN =
         ${this.simbolos[tipoMoneda]} ${result.toFixed(2)} ${this.tipo[tipoMoneda]}
         `;
    }
}

//tasas en base al peso mexicano
    const tasa = {
        yen: 8.34,
        libra: 0.041,
        euro: 0.047,
        dolar: 0.054 
    };

    const convertidor = new Convertidor(tasa);

    document.getElementById('btnConvertir').addEventListener('click', () =>{
        const cantidad = parseFloat(document.getElementById('cantidad').value);
        const tipoMoneda = document.getElementById('tipo').value;

        if (isNaN(cantidad) || cantidad <= 0){
            alert ('Ingresa una cantidad validad');
            return;
        }
        document.getElementById ('resultado').innerHTML = convertidor.convertirCantidad(cantidad, tipoMoneda); ;
        
    });
