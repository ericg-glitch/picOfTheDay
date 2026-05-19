document.getElementById('view-btn').addEventListener('click', fetchAPOD); // do this when view button is clicked

async function fetchAPOD() { // define function
    const dateInput = document.getElementById('date-input').value.trim(); // get value and store as dateInput
    const titleElement = document.getElementById('apod-title'); // find html element and store as reference
    const imageElement = document.getElementById('apod-image'); // find html element and store as reference
    const explanationElement = document.getElementById('explanation'); // find html element and store as reference
    const errorElement = document.getElementById('error-message'); // find html element and store as reference

    titleElement.textContent = ''; // clear previous title
    imageElement.style.display = 'none'; // hide image when loading new data
    explanationElement.textContent = ''; // clear previous text
    errorElement.textContent = ''; // clear previous error messages

    const apiKey = 'MYNOgyM90xVdKbI4lv6btmxXZ7WWlaFYMcKS4g26'; // got my own NASA API key since demo was being overused
    const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${dateInput}`; // build API request

    try { // start try block
        const response = await fetch(apiUrl); // send request to NASA API and wait, store in response
        
        if (!response.ok) { // if response is true
            throw new Error(`Error: ${response.status} - Data tracking failure`); // throw error if API request fails
        }

        const data = await response.json(); // convert response to js object

        titleElement.textContent = data.title; // set title on page
        imageElement.src = data.url; // set image source URL
        imageElement.style.display = 'block'; // make image visible again
        explanationElement.textContent = data.explanation; // display explanation text from NASA

    } catch (error) { // run if try fails
        errorElement.textContent = `Failed to fetch data: ${error.message}`; // display error message
    }
}