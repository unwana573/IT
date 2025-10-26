// API CONSUMPTION

// API CALLS : sending request(optional data) to url and reciving response (JSON) from url
// SYSTEM CAN COMMUNICATE WITH ONE ANOTHER IRRESPECTIOVE OF THEIR LANGUAGE

// METHOD OF CONSUMING API

// XMLHttpRequest()  - OLD METHOD

// TAKES IN URL {fetch(url)}
// fetch().then().then().catch()

// where you can use api

// GET REQ

// const api_endpoint = "http://www.omdbapi.com/?i=tt3896198&apikey=d5d24b40"

// fetch(api_endpoint, option) // send request
    
// .then(
//     function converting(rawData) {
//         return rawData.json
//     }   
// ) // converte the raw data

// .then(
//     function data(data) {
//         console.log(data)
//     }
// )// data we work with

// .catch(
//     function errorReq(err) {
//         console.log(err)
//     }
// ) // for any error


// // POST REQ
// //  what make a req
// // URL
// // header (optional)
// // body (optional)

// const api_endpoint = "https://api.nationalize.io?name=nathaniel"

// const option = {
//     method: "POST", //request type
//     headers: {
//         "Authorization": "iydiopiuh"
    
//     },
//     body: JSON.stringify(
//         {
//             firstName: "eribfiej",
//             lastName: "eribfiej",
//             email: "eribfiej",
//             password: "eribfiej",
//         }
//     )
// }

// fetch(api_endpoint, option) // send request
    
// .then(
//     function converting(rawData) {
//         return rawData.json
//     }   
// ) // converte the raw data

// .then(
//     function data(data) {
//         console.log(data)
//     }
// )// data we work with

// .catch(
//     function errorReq(err) {
//         console.log(err)
//     }
// ) // for any error


// POSTER API CONSUMPTION

const api_endpoint = "http://www.omdbapi.com/?i=tt3896198&apikey=d5d24b40"
fetch(api_endpoint) // send request
    
.then(
    function converting(rawData) {
        return rawData.json
    }   
) // converte the raw data

.then(
    function data(data) {
        console.log(data)

        // SELECTION 
        let newP = document.getElementById("newP")
        console.log(newP)

        // MODIFY
        //Changing content (element.innerHTML) & (element.textContent) - get or set the HTML content of an  element
        newP.innerHTML = "<span>hello</span>"

        console.log(newP.innerHTML)
        console.log(newP.textContent)
    }
)// data we work with

.catch(
    function errorReq(err) {
        console.log(err)
    }
) // for any error
