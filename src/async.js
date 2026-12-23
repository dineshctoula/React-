function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function loadUser() {
    console.log('1. Loading user...');

    await wait(2000);

    console.log('2. User loaded!');
}

console.log('3. Program started');

loadUser();

console.log('4. Program finished');