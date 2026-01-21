import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {

    const [city, setCity] = useState("");
    const [temp, setTemp] = useState(null);
    const [population, setPopulation] = useState(null);

    const getTemperature = () => {
        if (city.trim() === "") return;

        setTemp(null);
        setPopulation(null);

        axios.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            { params: { name: city, count: 1 } }
        )
        .then(res => {
            if (!res.data.results || res.data.results.length === 0) {
                alert("City not found");
                return;
            }

            const { latitude, longitude, population } = res.data.results[0];

            setPopulation(population);

            return axios.get(
                "https://api.open-meteo.com/v1/forecast",
                {
                    params: {
                        latitude,
                        longitude,
                        current_weather: true
                    }
                }
            );
        })
        .then(res => {
            if (res) {
                setTemp(res.data.current_weather.temperature);
            }
        })
        .catch(err => console.error(err));
    };

    return (
        <div>
            <div className="head">
                <Link to="/">Main Page</Link>
                <Link to="/temperature">Weather Page</Link>
                <br />
                <h3>Welcome to API access via Axios - Users Page!</h3>
            </div>

            <br />
            <input
                type="text"
                placeholder="Enter City Name"
                style={{
                    width: 300,
                    height: 25,
                    padding: 20,
                    color: "blue",
                    backgroundColor: "yellow",
                    fontSize: 20
                }}
                onChange={(e) => setCity(e.target.value)}
            />
            <br /><br />

            <button onClick={getTemperature} className="glass-btn">
                Get Temperature
            </button>

            <br /><br />

            {temp !== null && <h1>Temperature: {temp} °C</h1>}
            {population !== null && (
                <h2>Population: {population.toLocaleString()}</h2>
            )}
        </div>
    );
};

export default Temperature;
