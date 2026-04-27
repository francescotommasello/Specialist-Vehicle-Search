window.addEventListener('load', start);
var searchForm = document.forms.searchForm
var cars = getCars();

function getCars() {
    return fetch("carData.json")
        .then(function (data) {
            return data.json();
        })
}

console.log(cars)

function createDropdown(carsData, fieldID) {
    carsData.then(function (allCars) {
        var data = allCars.map(function (item) {
            return item[fieldID];
        });
        data = new Set(data);
 
        var dropDownContainer = document.getElementById(fieldID + 'Select');
        data.forEach(function (item) {
            var option = document.createElement('option');
            option.value = item.toLowerCase();
            option.innerText = item;
            dropDownContainer.appendChild(option);
        });
    })
}

function handleCarSearch(e) {
    e.preventDefault();
 
 
    cars.then(function (car) {
        searchAndResults(car)
    })
}

function filterBy(data, searchString, prop) {
    return data.filter(function (item) {
        if (searchString === "") return true
        if (typeof(item[prop])==="boolean") return item[prop] === searchString
        return item[prop].toLowerCase() === searchString
    })
}

function searchAndResults(car) {
    var makeChosen = searchForm.makeSelect.value
    var modelChosen = searchForm.modelSelect.value
    var transmissionChosen = searchForm.transmissionSelect.value
    var fuelTypeChosen = searchForm.fuelTypeSelect.value
 
    var carsFound = filterBy(car, makeChosen, "make")
    carsFound = filterBy(carsFound, modelChosen, "model")
    carsFound = filterBy(carsFound, transmissionChosen, "transmission")
    carsFound = filterBy(carsFound, fuelTypeChosen, "fuelType")
 
    var minPrice = Number(document.getElementById('minPrice').value) || 0
    var maxPrice = Number(document.getElementById('maxPrice').value) || Infinity
    var minYear = Number(document.getElementById('minYear').value) || 0
    var maxYear = Number(document.getElementById('maxYear').value) || Infinity
    var minMileage = Number(document.getElementById('minMileage').value) || 0
    var maxMileage = Number(document.getElementById('maxMileage').value) || Infinity
    carsFound = carsFound.filter(function (item) {
        return item.price >= minPrice && item.price <= maxPrice
    })
    carsFound = carsFound.filter(function (item) {
        return item.year >= minYear && item.year <= maxYear
    })
    carsFound = carsFound.filter(function (item) {
        return item.mileage >= minMileage && item.mileage <= maxMileage
    })
    console.log(carsFound)

    var grid = document.getElementById('grid');

    function renderCars() {

    grid.innerHTML = " ";

    carsFound.forEach(function(car){

        var card = document.createElement("div");
        card.className = "card";
        
        var makeEl = document.createElement('h1');     
        makeEl.textContent = car.make;                 

        var modelEl = document.createElement('h2');     
        modelEl.textContent = car.model;              

        var transmissionEl = document.createElement('p');
        transmissionEl.textContent = "Transmission = " + car.transmission;

        var fuelTypeEl = document.createElement('p');
        fuelTypeEl.textContent = "Fuel Type = " + car.fuelType;

        var yearEl = document.createElement('p');
        yearEl.textContent = "Year = " + car.year;

        var mileageEl = document.createElement('p');
        mileageEl.textContent = "Mileage = " + car.mileage;

        var priceEl = document.createElement('p');
        priceEl.textContent = "Price = " + car.price;

        var taxEl = document.createElement('p');
        taxEl.textContent = "Tax = " + car.tax;

        var engineSizeEl = document.createElement('p');
        engineSizeEl.textContent = "Engine size = " + car.engineSize;

        var mpgEl = document.createElement('p');
        mpgEl.textContent = "Miles per Gallon = " + car.mpg;
        
        card.append(makeEl, modelEl, transmissionEl, fuelTypeEl, engineSizeEl, mpgEl, mileageEl, yearEl, priceEl, taxEl)
        grid.appendChild(card)

    })    
}
renderCars()
}

/* code to only print 50 results at a time (not working) 

function splitCars(array, size) {
    const split_cars = [];
    let index = 0;
    while (index < array.length) {
        split_cars.push(array.slice(index, size + index));
        index += size;
    }
    return split_cars;
}

splitCars(carsFound,50)
*/

function start() {
 
    createDropdown(cars, "make");
    createDropdown(cars, "model");
    createDropdown(cars, "transmission");
    createDropdown(cars, "fuelType");
    searchForm.addEventListener('submit', handleCarSearch)
}
