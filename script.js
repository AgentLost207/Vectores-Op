function calcular(){
  // Obtener componentes del vector A
  const A = [
    parseFloat(document.getElementById("a1").value),
    parseFloat(document.getElementById("a2").value),
    parseFloat(document.getElementById("a3").value)
  ];

  // Obtener componentes del vector B
  const B = [
    parseFloat(document.getElementById("b1").value),
    parseFloat(document.getElementById("b2").value),
    parseFloat(document.getElementById("b3").value)
  ];

  const op = document.getElementById("operacion").value;
  let result;

  if(op === "suma"){
    result = [A[0]+B[0], A[1]+B[1], A[2]+B[2]];
  }

  else if(op === "resta"){
    result = [A[0]-B[0], A[1]-B[1], A[2]-B[2]];
  }

  else if(op === "punto"){
    result = A[0]*B[0] + A[1]*B[1] + A[2]*B[2];
  }

  else if(op === "cruz"){
    result = [
      A[1]*B[2] - A[2]*B[1],
      A[2]*B[0] - A[0]*B[2],
      A[0]*B[1] - A[1]*B[0]
    ];
  }

  document.getElementById("resultado").innerText =
    "Resultado: " + (Array.isArray(result) ? "["+result.join(", ")+"]" : result);
}
