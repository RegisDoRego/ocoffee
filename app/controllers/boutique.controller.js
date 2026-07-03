import dataMapper from "../dataMapper.js";

const boutiqueController = {

    shopping: async function(req, res) {
        try {
            const coffees = await dataMapper.getAvailableCoffees();
            res.render("boutique", {coffees});
        } catch (error) {
            console.log(error);
            res.status(500).send("You have failed me for the last time!");
        }
        
    },

    cartView: (req, res) => {
        res.send("Nan, sérieux là deux secondes !")
    }
};

export default boutiqueController;