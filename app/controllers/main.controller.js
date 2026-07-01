const mainController = {
    homePage: (req, res) => {
        res.render("home");
    },

    catalog: (req, res) => {
        res.render("catalog");
    },
}

export default mainController;