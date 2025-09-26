const express = require('express')
const path = require('path')
const axios = require('axios')
const app = express();
const PORT = process.env.PORT || 5000;

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

//search
app.get('/', 
    (req, res) => {
        res.render('index', { message: null });
});

//random recipe
app.get('/random', 
    async (req, res) => {
        try {
            const response = await axios.get('https://www.thecocktaildb.com/api/json/v1/1/random.php');
            const drink = response.data.drinks[0];
            let ingredients = [];
        for (let i = 1; i <= 15; i++) {
            let ingredient = drink[`strIngredient${i}`];
            let measure = drink[`strMeasure${i}`];
            if (ingredient) {
                ingredients.push(`${measure ? measure : ''} ${ingredient}`);
            }
        }

        const instructions = drink.strInstructions;
        const image = drink.strDrinkThumb;
            
            //ejs
            res.render('cocktail', { 
                cocktail: drink, 
                ingredients, 
                instructions, 
                image,
                message: null
            });
        } catch (error) {
            console.error(error.message)
            res.render('index', {error: "Failed to fetch a cocktail. Please try again!"});
        }
});

app.listen(PORT, () => {
    console.log(`Recipe Finder running at http://localhost:${PORT}`)
});