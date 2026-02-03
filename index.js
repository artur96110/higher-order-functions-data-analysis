let cities = [];
let persons = [];
let specializations = [];

async function loadData() {
    cities = await fetch('./cities.json').then(res => res.json());
    persons = await fetch('./person.json').then(res => res.json());
    specializations = await fetch('./specializations.json').then(res => res.json());

    console.log('Данные загружены');

    runApp();
}

loadData();

// ===== Вспомогательные функции =====
function getCityName(id) {
    return cities.find(city => city.id === id)?.name;
}

function getSpecName(id) {
    return specializations.find(spec => spec.id === id)?.name;
}

function getAge(birthday) {
    const [day, month, year] = birthday.split('.');
    const birthDate = new Date(year, month - 1, day);
    const diff = Date.now() - birthDate.getTime();
    return new Date(diff).getUTCFullYear() - 1970;
}

// ===== Функция getInfo (this + call) =====
function getInfo() {
    const city = getCityName(this.personal.locationId);
    return `${this.personal.firstName} ${this.personal.lastName}, ${city}`;
}

// ===== Основная логика =====
function runApp() {
    console.log(cities);
    console.log(persons);
    console.log(specializations);
    console.log(getInfo.call(persons[0]));

    const designersWithFigma = persons.filter(person =>
        getSpecName(person.personal.specializationId) === 'designer' &&
        person.skills.some(skill => skill.name === 'Figma')
    );

    designersWithFigma.forEach(p => console.log(getInfo.call(p)));

    const firstFrontendWithReact = persons.find(person =>
        getSpecName(person.personal.specializationId) === 'frontend' &&
        person.skills.some(skill => skill.name === 'React')
    );

    if (firstFrontendWithReact) {
        console.log(getInfo.call(firstFrontendWithReact));
    }

    const allAdults = persons.every(person =>
        getAge(person.personal.birthday) >= 18
    );

    console.log('Все старше 18 лет:', allAdults);

    const backendFromMoscowFullTime = persons
        .filter(person =>
            getSpecName(person.personal.specializationId) === 'backend' &&
            getCityName(person.personal.locationId) === 'Москва' &&
            person.request.some(
                r => r.name === 'Тип занятости' && r.value === 'Полная'
            )
        )
        .sort((a, b) => {
            const sa = a.request.find(r => r.name === 'Зарплата').value;
            const sb = b.request.find(r => r.name === 'Зарплата').value;
            return sa - sb;
        });

    backendFromMoscowFullTime.forEach(p => console.log(getInfo.call(p)));

    const strongDesigners = persons.filter(person => {
        if (getSpecName(person.personal.specializationId) !== 'designer') return false;
        const figma = person.skills.find(s => s.name === 'Figma');
        const photoshop = person.skills.find(s => s.name === 'Photoshop');
        return figma?.level >= 6 && photoshop?.level >= 6;
    });

    strongDesigners.forEach(p => console.log(getInfo.call(p)));

    const bestDesigner = persons
        .filter(p => getSpecName(p.personal.specializationId) === 'designer')
        .sort((a, b) => {
            const fa = a.skills.find(s => s.name === 'Figma')?.level || 0;
            const fb = b.skills.find(s => s.name === 'Figma')?.level || 0;
            return fb - fa;
        })[0];

    const bestFrontendAngular = persons
        .filter(p => getSpecName(p.personal.specializationId) === 'frontend')
        .sort((a, b) => {
            const aa = a.skills.find(s => s.name === 'Angular')?.level || 0;
            const ab = b.skills.find(s => s.name === 'Angular')?.level || 0;
            return ab - aa;
        })[0];

    const bestBackendGo = persons
        .filter(p => getSpecName(p.personal.specializationId) === 'backend')
        .sort((a, b) => {
            const ga = a.skills.find(s => s.name === 'Go')?.level || 0;
            const gb = b.skills.find(s => s.name === 'Go')?.level || 0;
            return gb - ga;
        })[0];

    console.log('Команда проекта:');
    console.log(getInfo.call(bestDesigner));
    console.log(getInfo.call(bestFrontendAngular));
    console.log(getInfo.call(bestBackendGo));
}

