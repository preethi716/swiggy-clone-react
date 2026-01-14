import "./App.css";
import { useEffect, useState, useChange } from "react";

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredArray,setfilteredArray]= useState([]);
  const [loading,setLoading] = useState(true);
   useEffect(() => {
    fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=14.434555858118197&lng=79.99361895024776&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
    .then((res)=>res.json())
    .then((jsonData)=>{
      setRestaurants(jsonData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
      setfilteredArray(jsonData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
      setLoading(false);

    })
    },[])
    
    function search(){
      let filtered = restaurants.filter((obj)=>{return obj.info.name.toLowerCase().includes(searchText.toLowerCase())}
      )
      setfilteredArray(filtered);
     }
     function filter(){
      let rating=restaurants.filter((obj)=>{return obj.info.avgRating>4.5})
      setfilteredArray(rating);
     }
     function clearfilter(){
      let rating=restaurants.filter((obj)=>{return obj.info.avgRating>0})
      setfilteredArray(rating);
     }


  return (
    <div className="outer">
    <div className="nav-bar">

      <img
        className="swiggy-img"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Swiggy_Logo_2024.webp/1143px-Swiggy_Logo_2024.webp.png"
        alt="Swiggy logo"/>

     </div>
     <div className="inner">
     <div className="search"> 
      <input
      type="text"
      className="search-input"
      value={searchText}
      placeholder="Search for Dishes and Restaurants"
      onChange={(e)=>setSearchText(e.target.value)}
      />
      <button className="search-btn" onClick={search}>Search</button>
      <button className="filter-btn"onClick={filter}>Filter</button>
      <button className="filter-btn"onClick={clearfilter}>ClearFilter</button>

     </div>
     </div>
     {loading?("Loading..."):
     <div className="cards">
      {filteredArray.map((res)=>(
        <div className="card">
          <img src={"https://media-assets.swiggy.com/swiggy/image/upload/" +
          res.info.cloudinaryImageId} className="image" />
        <div className="cardData">
        <h3 className="res-name">{res.info.name}</h3>
        <p className="rating">⭐ {res.info.avgRating} • {res.info.sla.slaString}</p>
        <p className="cuisines">{res.info.cuisines.join(", ")}</p>
        <p className="area">{res.info.areaName}</p>
        </div>
          </div>
          
      ))}
      
     </div>
}
     </div>
  );
}

export default App;