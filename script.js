    function mostrarResultado() {
    
      const aluno = {
        nome: "Bruno",
        notas: [8, 7, 9],

        calcularMedia() {
          const soma = this.notas.reduce((total, nota) => total + nota, 0);
          return soma / this.notas.length;
        }
      };

      const { nome } = aluno;

      const novasNotas = [...aluno.notas, 10];

      const resultado = `
        <p><strong>Nome do aluno:</strong> ${nome}</p>
        <p><strong>Notas originais:</strong> ${aluno.notas.join(", ")}</p>
        <p><strong>Notas atualizadas:</strong> ${novasNotas.join(", ")}</p>
        <p><strong>Média original:</strong> ${aluno.calcularMedia().toFixed(2)}</p>
      `;
      
      document.getElementById("resultado").innerHTML = resultado;
    }