// grafico_de_preces.js

const ctx = document.getElementById('meuGrafico').getContext('2d');

// Verifica se o gráfico é criado corretamente ao carregar a página
window.onload = () => {
  const meuGrafico = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Saúde', 'Dinheiro', 'Amor'],
      datasets: [{
        label: 'Preces Atendidas',
        data: [50, 30, 70], // Valores de preces atendidas
        backgroundColor: ['#FF5733', '#33FF57', '#3357FF'],
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
};
