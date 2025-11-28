console.log("hiiiiii");

let searchID = document.getElementById("search-input-id");

if (searchID) {
    searchID.addEventListener("keypress", e => {
        if (e.key === "Enter") {
            searchByID(searchID.value);
        }
    });
}

function searchByID(id) {
    fetch(`http://www.omdbapi.com/?i=${id}&plot=full&apikey=40581fd5`)
        .then(response => response.json())
        .then(data => {
           
            localStorage.setItem("movieData", JSON.stringify(data));
            
            window.location.href = "moviedetails.html";
        })
        .catch(error => console.error("Error:", error));
}


let searchid = document.getElementById("search-input")

searchid.addEventListener("keypress",e =>{
    if(e.key =="Enter"){
        apicall(searchid.value)

    }
})

let apicall = (movie) =>{

fetch(`http://www.omdbapi.com/?t=${movie}&plot=full&apikey=40581fd5`)
.then(response => response.json())
.then(data => {
    localStorage.setItem("movieData", JSON.stringify(data));
    window.location.href = "moviedetails.html";
})
.catch(error =>console.error("Error:",error));

}

let setmovie= ()=> {
    let data = JSON.parse(localStorage.getItem("movieData"));
    if (!data) return;


    let title = document.getElementById("titlename");
    let year = document.getElementById("yearname");
    let genre = document.getElementById("genrename");
    let director = document.getElementById("directorname");
    let actor = document.getElementById("actorname");
    let plot = document.getElementById("plotname");
    let idmb= document.getElementById("imdbrating");
    let poster = document.getElementById("postername");

  title.innerText= data.Title;
  year.innerText=data.Year;
  genre.innerText= data.Genre;
  director.innerText=data.Director;
  actor.innerText=data.Actors;
  plot.innerText=data.Plot;
  idmb.innerText=data.imdbRating;
  poster.src=data.Poster;

}






