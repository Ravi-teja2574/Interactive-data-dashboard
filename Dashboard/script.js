function generateUser(){

    const loader = document.getElementById("user-loader");
    loader.style.display = "inline-block";

    fetch("https://randomuser.me/api/")
    .then(function(response){
        return response.json();
    })
    .then(function(data){

        const user = data.results[0];

        const card = document.createElement("div");
        card.className = "user-entry-card";

        card.innerHTML =
        "<img src='" + user.picture.medium + "'>" +
        "<p><strong>" +
        user.name.first + " " + user.name.last +
        "</strong><br>" +
        user.email + "<br>" +
        user.location.country +
        "</p>";

        document.getElementById("user-list").appendChild(card);

        loader.style.display = "none";
    });
}

function clearUsers(){
    document.getElementById("user-list").innerHTML = "";
}

document.getElementById("get-user-btn").onclick = generateUser;
document.getElementById("clear-users-btn").onclick = clearUsers;

function getWeather(){

    const city = document.getElementById("city-input").value;

    if(city === "") return;

    fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1")
    .then(function(response){
        return response.json();
    })
    .then(function(data){

        const lat = data.results[0].latitude;
        const lon = data.results[0].longitude;
        const name = data.results[0].name;

        fetch("https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&current_weather=true")
        .then(function(response){
            return response.json();
        })
        .then(function(weather){

            const temp = weather.current_weather.temperature;
            const wind = weather.current_weather.windspeed;

            document.getElementById("weather-display").innerHTML =
            "<h3>"+name+"</h3>" +
            "<p>Temp: "+temp+"°C</p>" +
            "<p>Wind: "+wind+" km/h</p>";
        });

    });
}

document.getElementById("get-weather-btn").onclick = getWeather;

let todos = JSON.parse(localStorage.getItem("myTodos")) || [];

function updateTodos(){

    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    for(let i = 0; i < todos.length; i++){

        const item = document.createElement("div");
        item.className = "todo-item";

        if(todos[i].done){
            item.className += " completed";
        }

        item.innerHTML =
        "<span>"+todos[i].text+"</span>" +
        "<div class='todo-actions'>" +
        "<button class='complete-btn' onclick='toggleTodo("+i+")'>✓</button>" +
        "<button class='delete-btn' onclick='removeTodo("+i+")'>✕</button>" +
        "</div>";

        list.appendChild(item);
    }

    localStorage.setItem("myTodos", JSON.stringify(todos));
}

function toggleTodo(i){
    todos[i].done = !todos[i].done;
    updateTodos();
}

function removeTodo(i){
    todos.splice(i,1);
    updateTodos();
}

function addTodo(){

    const input = document.getElementById("todo-input");

    if(input.value.trim() === "") return;

    todos.push({
        text: input.value,
        done: false
    });

    input.value = "";
    updateTodos();
}

document.getElementById("add-todo-btn").onclick = addTodo;

document.getElementById("todo-input").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTodo();
    }
});

updateTodos();

function searchProducts(){

    const searchText = document.getElementById("search-bar").value.toLowerCase();

    const items = document.getElementsByClassName("product-item");

    for(let i = 0; i < items.length; i++){

        const text = items[i].innerText.toLowerCase();

        if(text.indexOf(searchText) > -1){
            items[i].style.display = "list-item";
        } 
        else{
            items[i].style.display = "none";
        }
    }
}

document.getElementById("search-bar").onkeyup = searchProducts;

function toggleTheme(){

    const body = document.body;

    if(body.dataset.theme === "dark"){
        body.dataset.theme = "light";
    } 
    else{
        body.dataset.theme = "dark";
    }
}

document.getElementById("theme-toggle").onclick = toggleTheme;