//=====================================
console.log("       Task: 1")
//=====================================
// 1. Маючи об'єкт user, безпечно дістань user.address.city через ?., щоб код не падав, якщо address немає.

const user = {
    name: "Mariia",
    age: 34,
}

const user11 = {
    name: "Julia",
    age: 35,
    address: {
        city: "Kyiv",
    }
}

console.log(user.address?.city);
console.log(user11.address?.city);



//=====================================
console.log("       Task: 2")
//=====================================
// 2. Виведи user.name, а якщо його немає — рядок 'Гість', використавши ??.

const user2 = {
    age: 35,
    city: "Rivne",
};

const user22 = {
    name: "Anna",
    age: 20,
    city: "Poltawa"
}
console.log(user2.name ?? "Гість");
console.log(user22.name ?? "Гість");



//=====================================
console.log("       Task: 3")
//=====================================
// 3. Поясни різницю між || та ?? на прикладі значення 0.

//логічний оператор || шукає перше істинне значення, та повертає його
// для оператора || 0 це false значення, тому у першому прикладі ми отримаємо значення 5

// оператор ??  підставляє праву частину виразу, тоді, коли у лівій частині є null або undefined
//тому у другому прикладі результатом буде 0

console.log(0 || 5);
console.log(0 ?? 5);


//=====================================
console.log("       Task: 4")
//=====================================
// 4. Виклич метод об'єкта через ?., якщо такий метод існує (user.getName?.()).

const user3 = {
    name: "Olena",
    age: 34,
    city: "Lwow",
    getName () {
        return this.name;
    }
  };

   const user33 = {
    age: 21,
    city: "Warszaw"
   }

console.log(user3.getName?.())
console.log(user33.getName?.())