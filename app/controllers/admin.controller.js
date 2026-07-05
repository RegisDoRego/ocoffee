import dataMapper from "../dataMapper.js";

const adminController = {
    addCoffee: async function(req, res) {
        try {
            const count = await dataMapper.addCoffee(req.body);

            if(count === 1) {
                
                res.redirect(`/catalog`);
            } else {
                
                res.status(500).send("Jus de chaussettes !");
            }

        } catch (error) {
            console.log(error);
            res.status(500).send("Ricard peinard");
        }
        
    }
    
};

export default adminController;