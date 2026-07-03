import dataMapper from "../dataMapper.js";

const mainController = {
    homePage: async function(req, res) {
        try {
            const coffees = await dataMapper.latestThree();
            res.render("home", {coffees});
        } catch (error) {
            console.log(error);
            res.status(500).send("You have failed me for the last time!");
        }
        
    },

    catalog: async function(req, res) {
        try {
            const coffees = await dataMapper.coffeeList();
            res.render("catalog", {coffees});
        } catch (error) {
            console.log(error);
            res.status(500).send("You have failed me for the last time!");
        }
        
    },

    selecta: async function(req, res) {
        try {
            const coffees = await dataMapper.searchCoffee();
            res.render("catalog", {coffees})
        } catch (error) {
            console.log(error);
            res.status(500).send("U dun goofed!");
        }
    }
}

export default mainController;