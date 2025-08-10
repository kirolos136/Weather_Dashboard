import React, { useState } from 'react'
import CityWeatherCard from '../CityWeatherCard/CityWeatherCard';
import "./MainDashboard.css";

const MainDashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [newCity,setNewCity] = useState("");
  const [cities,setCities] = useState(["London", "Cairo", "Paris", "Tokyo", "New York"]);

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleAddCity(){
    if(newCity.trim() === "" || cities.includes(newCity.trim())) return;

    setCities([...cities,newCity.trim()]);
    setNewCity("");
  }

  return (
    <div className='MainDashboardContainer'>
      <input
        type="text"
        placeholder='Search For A City'
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="search-input"
      />

      <div className='addCityContainer'>
        <input type="text" placeholder='Type New City' value={newCity} onChange={(e)=>{setNewCity(e.target.value)}} onKeyDown={(e) => e.key === "Enter" && handleAddCity()}/>
        <button onClick={()=>{handleAddCity()}}>Add City</button>
      </div>

      <div className='citiesContainer'>
        {filteredCities.map((city) => (
          <CityWeatherCard key={city} city={city} />
        ))}
      </div>
    </div>
  );
};

export default MainDashboard;
