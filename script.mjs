
        const addMatchBtn = document.getElementById('addMatchBtn');
        const resetBtn = document.getElementById('resetBtn');
        const matchCountEl = document.getElementById('matchCount');
        const winProbabilityEl = document.getElementById('winProbability');
        const payoutEl = document.getElementById('payout');
        const ctx = document.getElementById('probabilityChart').getContext('2d');

        let matches = [];
        let probabilityChart;

        const initialData = {
            labels: [],
            datasets: [{
                label: 'Peluang Menang (%)',
                data: [],
                backgroundColor: 'rgba(59, 130, 246, 0.5)',
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 1
            }]
        };

        const chartConfig = {
            type: 'bar',
            data: initialData,
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 55,
                        ticks: {
                            callback: function(value) {
                                return value + '%'
                            }
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Jumlah Pertandingan dalam Parlay'
                        }
                    }
                },
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += context.parsed.y.toFixed(4) + '%';
                                }
                                return label;
                            }
                        }
                    }
                }
            }
        };

        function formatCurrency(amount) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
        }

        function updateDisplay() {
            const numMatches = matches.length;
            matchCountEl.textContent = numMatches;

            if (numMatches === 0) {
                winProbabilityEl.textContent = 'N/A';
                payoutEl.textContent = formatCurrency(0);
            } else {
                const winProb = Math.pow(0.5, numMatches) * 100;
                winProbabilityEl.textContent = `${winProb.toFixed(4)}%`;

                const payout = 10000 * Math.pow(2, numMatches);
                payoutEl.textContent = formatCurrency(payout);
            }

            updateChart();
        }
        
        function updateChart() {
            probabilityChart.data.labels = matches.map((_, i) => `${i + 1}`);
            probabilityChart.data.datasets[0].data = matches;
            probabilityChart.update();
        }

        addMatchBtn.addEventListener('click', () => {
            if (matches.length < 15) { // Limit to 15 matches for display purposes
                const currentProb = Math.pow(0.5, matches.length + 1) * 100;
                matches.push(currentProb);
                updateDisplay();
            }
        });

        resetBtn.addEventListener('click', () => {
            matches = [];
            updateDisplay();
        });

        document.addEventListener('DOMContentLoaded', () => {
            probabilityChart = new Chart(ctx, chartConfig);
            updateDisplay();
        });
