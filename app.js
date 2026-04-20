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
    console.log(chocolatesFound)

}

function start() {
 
    createDropdown(cars, "make");
    createDropdown(cars, "model");
    createDropdown(cars, "transmission");
    createDropdown(cars, "fuelType");
    searchForm.addEventListener('submit', handleCarSearch)
}