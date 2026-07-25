const submit = document.getElementById('submit');
const output = document.getElementById('output');

submit.addEventListener('click', () => {
    let data1 = new Date(document.getElementById('date-1').value);
    let data2 = new Date(document.getElementById('date-2').value);

    if (data1.getTime() && data2.getTime()) {
        let timeDifference = data2.getTime() - data1.getTime();
        let days = Math.abs(timeDifference / (1000 * 3600 * 24));
        output.innerHTML = `Разница между двумя датами <span>${days}</span> дней`;
    } else {
        output.innerHTML = 'Пожалуйста, выберите дату';
    }
});
