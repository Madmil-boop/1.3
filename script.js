class formInput {
    constructor(name, age, job = ''){
        this.name = name;
        this.age = age;
        this.job = job;
    }
}

let info = null;
info = JSON.parse(localStorage.getItem('info')); // get data from localStorage

if (info == null) { //
    info =new formInput;
    localStorage.setItem('info', JSON.stringify(info));
}

function saveForm() {
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const job = document.getElementById('job').value;

    const user1 = new formInput(name, age, job);
    localStorage.setItem('info', JSON.stringify(user1));
    document.getElementById('name').value = '';
    document.getElementById('age').value = '';
    document.getElementById('job').value = '';

    console.log('Form saved!');

}

function loadForm() {
    const info = JSON.parse(localStorage.getItem('info'));
    if (info) {
        document.getElementById('name').value = info.name;
        document.getElementById('age').value = info.age;
        document.getElementById('job').value = info.job;
        console.log('Form loaded!');
    } else {
        console.log('No data found!');
    }
}

