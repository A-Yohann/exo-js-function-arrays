const fruits = ['pomme', 'banane', 'fraise'];

fruits.forEach(fruit => {
    const capitalized = fruit.charAt(0).toUpperCase() + fruit.slice(1).toLowerCase();
    console.log(capitalized);
});
