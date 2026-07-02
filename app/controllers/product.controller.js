import dataMapper from "../dataMapper.js";

const productController = {
    productDetails: async function(req, res) {
        const targetId = req.params.id;
        try {
            const coffee = await dataMapper.productCall(targetId);
                if (`${coffee.availability}` == `false`) {
                    coffee.availability = "Non";
                } else {
                     coffee.availability = "Oui";
                }
            res.render("product", {coffee});
        } catch (error) {
            console.log(error);
            res.status(500).send('You came out of lightspeed too close to the system')
        }
        
    },
};

export default productController;