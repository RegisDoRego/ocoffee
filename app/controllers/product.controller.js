import dataMapper from "../dataMapper.js";

const productController = {
    productDetails: async function(req, res) {
        try {
            const coffee = await dataMapper.productCall();
            if (coffee.availability = true) {
                coffee.availability = "Oui"
            } else {
                coffee.availability = "Non"
            }
            console.log(coffee)
            res.render("product", {coffee});
        } catch (error) {
            console.log(error);
            res.status(500).send('You came out of lightspeed too close to the system')
        }
        
    },
};

export default productController;