let ventas = [35000, 60000, 15000, 80000, 45000, 10000, 70000];

let maximo = ventas[0];
let minimo = ventas[0];

let ventasSuperiores = 0;
let ventasInferiores = 0;

for (let i = 0; i < ventas.length; i++) {

let venta = ventas[i];

if (venta > maximo) {
	maximo = venta;
}

if (venta < minimo) {
	minimo = venta;
}

if (venta > 50000) {
	ventasSuperiores++;
}

if (venta < 20000) {
	ventasInferiores++;
}

}

function calcularPromedio(lista) {
	
	let suma = 0;

	for (let i = 0; i < lista.length; i++) {
		suma = suma + lista[i];
	}
	let promedio = suma / lista.length;

	return promedio;
}
let promedio = calcularPromedio(ventas);


document.getElementById("resultado").innerHTML = `

	<table>
	    <tr>
	       <th>resultado</th>
           <th>valor</th>
	    </tr>

	<tr>
	       <td> venta maximo</td>
           <td>${maximo}</td>
	    </tr>

	<tr>
	       <td> venta minimo</td>
           <td>${minimo}</td>
	    </tr>

	<tr>
	       <td>Ventas superiores a $50.000</td>
           <td>${ventasSuperiores}</td>
	    </tr>

	<tr>
	       <td>Ventas inferiores a $20.000</td>
           <td>${ventasInferiores}</td>
	    </tr>

	<tr>
	       <td>promedio semanal</td>
           <td>${promedio.toFixed(2)}</td>
	    </tr>
	</table>

`;
