// 월별 데이터
const monthlyData = {
    labels: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
    income: [3500000, 3200000, 4100000, 3800000, 4500000, 4200000, 3900000, 3700000, 4300000, 4600000, 4100000, 5200000],
    expense: [2800000, 2600000, 3200000, 3000000, 3400000, 3300000, 4200000, 3100000, 3500000, 3700000, 3400000, 4100000]
};

// 차액 계산
const difference = monthlyData.income.map((income, index) => income - monthlyData.expense[index]);

// 누적 잔액 계산 (시작 잔액 0원에서 시작)
const cumulativeBalance = [];
let runningBalance = 0;
difference.forEach(diff => {
    runningBalance += diff;
    cumulativeBalance.push(runningBalance);
});

// User ID 유효성 검사
function validateUserId() {
    const userIdInput = document.getElementById('userId');
    const userId = userIdInput.value;
    const feedback = document.getElementById('userIdFeedback');
    const feedbackItems = feedback.querySelectorAll('div');
    
    // ===== 규칙 체크 =====
    
    // 규칙 1: 최소 길이 8자 이상
    // - userId.length로 문자열 길이를 확인
    // - 8자 이상이면 true, 미만이면 false
    const hasMinLength = userId.length >= 8;
    
    // 규칙 2: 대문자 포함 여부
    // - 정규식 /[A-Z]/: A부터 Z까지의 대문자 중 하나라도 포함되어야 함
    // - test() 메서드: 패턴이 문자열에 존재하면 true 반환
    const hasUpperCase = /[A-Z]/.test(userId);
    
    // 규칙 3: 특수문자 포함 여부
    // - 정규식: 허용되는 특수문자 목록 !@#$%^&*()_+-=[]{};':"\\|,.<>/?
    // - 이 중 하나라도 포함되어야 함
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(userId);
    
    // 규칙 4: 허용된 문자만 사용 (알파벳 + 특수문자만 허용, 숫자/한글/공백 등 불허)
    // - 정규식 ^[...]$: 문자열 전체가 대괄호 안의 문자들로만 구성되어야 함
    // - a-z: 소문자, A-Z: 대문자, 나머지: 허용 특수문자
    // - +: 1개 이상의 문자가 있어야 함
    const onlyAllowedChars = /^[a-zA-Z!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/.test(userId);
    
    // 각 조건에 따라 피드백 업데이트
    feedbackItems[0].className = hasMinLength ? 'valid' : '';
    feedbackItems[0].textContent = hasMinLength ? '✓ 8자 이상' : '✗ 8자 이상';
    
    feedbackItems[1].className = hasUpperCase ? 'valid' : '';
    feedbackItems[1].textContent = hasUpperCase ? '✓ 대문자 최소 1개 포함' : '✗ 대문자 최소 1개 포함';
    
    feedbackItems[2].className = hasSpecialChar ? 'valid' : '';
    feedbackItems[2].textContent = hasSpecialChar ? '✓ 특수문자 최소 1개 포함' : '✗ 특수문자 최소 1개 포함';
    
    // 모든 조건 만족 시 파란색 테두리, 아니면 빨간색
    if (hasMinLength && hasUpperCase && hasSpecialChar && onlyAllowedChars && userId.length > 0) {
        userIdInput.classList.remove('invalid');
        userIdInput.classList.add('valid');
    } else {
        userIdInput.classList.remove('valid');
        userIdInput.classList.add('invalid');
    }
}

// 숫자를 천 단위 구분 기호로 포맷
function formatNumber(num) {
    return num.toLocaleString();
}

// 입력값에서 숫자만 추출
function parseNumber(str) {
    return parseInt(str.replace(/[^0-9]/g, '')) || 0;
}

// 월별 카드 생성
function createMonthlyCards() {
    const container = document.getElementById('monthlyCardsContainer');
    container.innerHTML = '';
    
    for (let i = 0; i < 12; i++) {
        const diff = monthlyData.income[i] - monthlyData.expense[i];
        const diffClass = diff >= 0 ? 'text-success' : 'text-danger';
        const diffSign = diff >= 0 ? '+' : '';
        
        const card = document.createElement('div');
        card.className = 'col-lg-3 col-md-4 col-sm-6 mb-3';
        card.innerHTML = `
            <div class="card h-100">
                <div class="card-header bg-primary text-white">
                    <h6 class="mb-0">${monthlyData.labels[i]}</h6>
                </div>
                <div class="card-body">
                    <div class="mb-2">
                        <label class="form-label small text-muted mb-1">수입</label>
                        <input type="text" class="form-control form-control-sm income-input" 
                               data-month="${i}" value="${formatNumber(monthlyData.income[i])}" 
                               placeholder="0">
                    </div>
                    <div class="mb-2">
                        <label class="form-label small text-muted mb-1">지출</label>
                        <input type="text" class="form-control form-control-sm expense-input" 
                               data-month="${i}" value="${formatNumber(monthlyData.expense[i])}" 
                               placeholder="0">
                    </div>
                    <div>
                        <label class="form-label small text-muted mb-1">차액</label>
                        <div class="difference-display ${diffClass} fw-bold" data-month="${i}">
                            ${diffSign}${formatNumber(diff)}원
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    }
    
    // 입력 이벤트 리스너 추가
    attachInputListeners();
}

// 입력 필드에 이벤트 리스너 추가
function attachInputListeners() {
    // 수입 입력
    document.querySelectorAll('.income-input').forEach(input => {
        input.addEventListener('input', function() {
            const month = parseInt(this.dataset.month);
            const value = parseNumber(this.value);
            monthlyData.income[month] = value;
            this.value = formatNumber(value);
            updateDifference(month);
            updateTotals();
            updateCharts();
        });
    });
    
    // 지출 입력
    document.querySelectorAll('.expense-input').forEach(input => {
        input.addEventListener('input', function() {
            const month = parseInt(this.dataset.month);
            const value = parseNumber(this.value);
            monthlyData.expense[month] = value;
            this.value = formatNumber(value);
            updateDifference(month);
            updateTotals();
            updateCharts();
        });
    });
}

// 특정 월의 차액 업데이트
function updateDifference(month) {
    const diff = monthlyData.income[month] - monthlyData.expense[month];
    const diffElement = document.querySelector(`.difference-display[data-month="${month}"]`);
    
    if (diffElement) {
        const diffClass = diff >= 0 ? 'text-success' : 'text-danger';
        const diffSign = diff >= 0 ? '+' : '';
        diffElement.className = `difference-display ${diffClass} fw-bold`;
        diffElement.textContent = `${diffSign}${formatNumber(diff)}원`;
    }
}

// 연간 합계 업데이트
function updateTotals() {
    const totalIncome = monthlyData.income.reduce((sum, val) => sum + val, 0);
    const totalExpense = monthlyData.expense.reduce((sum, val) => sum + val, 0);
    const totalDiff = totalIncome - totalExpense;
    
    document.getElementById('totalIncome').textContent = formatNumber(totalIncome) + '원';
    document.getElementById('totalExpense').textContent = formatNumber(totalExpense) + '원';
    
    const totalDiffElement = document.getElementById('totalDifference');
    const diffSign = totalDiff >= 0 ? '+' : '';
    totalDiffElement.textContent = diffSign + formatNumber(totalDiff) + '원';
    totalDiffElement.className = totalDiff >= 0 ? 'text-success' : 'text-danger';
}

// 차트 업데이트 (차트가 이미 생성된 경우)
function updateCharts() {
    // 차액 재계산
    const newDifference = monthlyData.income.map((income, index) => income - monthlyData.expense[index]);
    
    // 누적 잔액 재계산
    const newCumulativeBalance = [];
    let balance = 0;
    newDifference.forEach(diff => {
        balance += diff;
        newCumulativeBalance.push(balance);
    });
    
    // 차트 인스턴스가 있으면 업데이트
    if (window.incomeExpenseChart) {
        window.incomeExpenseChart.data.datasets[0].data = monthlyData.income;
        window.incomeExpenseChart.data.datasets[1].data = monthlyData.expense;
        window.incomeExpenseChart.update();
    }
    
    if (window.differenceChart) {
        window.differenceChart.data.datasets[0].data = newDifference;
        window.differenceChart.data.datasets[0].pointBackgroundColor = 
            newDifference.map(val => val >= 0 ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)');
        window.differenceChart.data.datasets[1].data = newCumulativeBalance;
        window.differenceChart.update();
    }
}

// 페이지 로드 후 초기화
document.addEventListener('DOMContentLoaded', function() {
    // User ID 입력 필드 이벤트 리스너
    const userIdInput = document.getElementById('userId');
    if (userIdInput) {
        userIdInput.addEventListener('input', validateUserId);
        // 초기 상태 설정
        validateUserId();
    }
    
    // 월별 카드 생성
    createMonthlyCards();
    updateTotals();
    
    // 수입/지출 비교 차트
    const ctx1 = document.getElementById('incomeExpenseChart');
    if (ctx1) {
        window.incomeExpenseChart = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: monthlyData.labels,
                datasets: [
                    {
                        label: '수입',
                        data: monthlyData.income,
                        backgroundColor: 'rgba(54, 162, 235, 0.6)',
                        borderColor: 'rgba(54, 162, 235, 1)',
                        borderWidth: 1
                    },
                    {
                        label: '지출',
                        data: monthlyData.expense,
                        backgroundColor: 'rgba(255, 99, 132, 0.6)',
                        borderColor: 'rgba(255, 99, 132, 1)',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: '월별 수입 vs 지출',
                        font: {
                            size: 16
                        }
                    },
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString() + '원';
                            }
                        }
                    }
                }
            }
        });
    }

    // 차액 및 누적 잔액 차트
    const ctx2 = document.getElementById('differenceChart');
    if (ctx2) {
        window.differenceChart = new Chart(ctx2, {
            type: 'line',
            data: {
                labels: monthlyData.labels,
                datasets: [
                    {
                        label: '월별 차액 (수입 - 지출)',
                        data: difference,
                        backgroundColor: 'rgba(75, 192, 192, 0.2)',
                        borderColor: 'rgba(75, 192, 192, 1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: difference.map(val => val >= 0 ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)'),
                        yAxisID: 'y'
                    },
                    {
                        label: '누적 잔액',
                        data: cumulativeBalance,
                        backgroundColor: 'rgba(255, 206, 86, 0.2)',
                        borderColor: 'rgba(255, 206, 86, 1)',
                        borderWidth: 3,
                        fill: false,
                        tension: 0.4,
                        pointRadius: 6,
                        pointBackgroundColor: 'rgba(255, 206, 86, 1)',
                        yAxisID: 'y'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    title: {
                        display: true,
                        text: '월별 차액 및 누적 잔액',
                        font: {
                            size: 16
                        }
                    },
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left',
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString() + '원';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // 차트 다운로드 버튼 이벤트
    const downloadChart1Btn = document.getElementById('downloadChart1');
    if (downloadChart1Btn) {
        downloadChart1Btn.addEventListener('click', function() {
            downloadChartAsImage(window.incomeExpenseChart, '월별_수입_지출_차트.png');
        });
    }
    
    const downloadChart2Btn = document.getElementById('downloadChart2');
    if (downloadChart2Btn) {
        downloadChart2Btn.addEventListener('click', function() {
            downloadChartAsImage(window.differenceChart, '월별_차액_누적잔액_차트.png');
        });
    }
});

// 차트를 이미지로 다운로드하는 함수
function downloadChartAsImage(chart, filename) {
    if (!chart) {
        alert('차트가 로드되지 않았습니다.');
        return;
    }
    
    // 캔버스를 이미지로 변환
    const url = chart.canvas.toDataURL('image/png');
    
    // 임시 링크 생성하여 다운로드
    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
