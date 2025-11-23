require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();
// Cloud la "process.env.PORT" irukkum, illana 3000 eduthukkum
const PORT = process.env.PORT || 3000; 

app.use(express.static('public'));

app.get('/weather', async (req, res) => {
    const city = req.query.city;
    // Cloud la irukka "Secret Box" la irundhu Key edukkum
    const apiKey = process.env.API_KEY; 

    if (!city) {
        return res.json({ error: "Ooru perai sollu macha!" });
    }

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await axios.get(url);
        const data = response.data;

        const weatherData = {
            city: data.name,
            temp: data.main.temp,
            desc: data.weather[0].description,
            icon: data.weather[0].icon,
            humidity: data.main.humidity,
            wind: data.wind.speed
        };

        res.json(weatherData);

    } catch (error) {
        res.json({ error: "Andha ooru enga irukku nu theriyala macha! 😅" });
    }
});

app.listen(PORT, () => {
    console.log(`Weather App Running!`);
});
