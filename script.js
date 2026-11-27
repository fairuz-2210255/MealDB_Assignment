function connect() {
    var mealTitle = document.getElementById("mealBox").value;
    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealTitle}`;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data));
}

function display(data) {
    var area = document.getElementById("showArea");
    var message = document.getElementById("message");

    area.textContent = "";      
    message.textContent = "";

    
    if (data.meals == null) {
        message.textContent = "No meal found. Try another word.";
        return;
    }

    
    var limit = 5;
    if (data.meals.length < 5) {
        limit = data.meals.length;
    }

    for (var i = 0; i < limit; i++) {
        var newDiv = document.createElement("div");
        newDiv.innerHTML = `Meal Title: <b>${data.meals[i].strMeal}</b> <br>
        Category: ${data.meals[i].strCategory} <br>
        <img src="${data.meals[i].strMealThumb}">`;

        newDiv.classList.add("innerStyle");
        area.appendChild(newDiv);
    }
}