import client from './db_client.js';

const dataMapper = {
    
    latestThree: async function() {
        const sql_query = "SELECT id, name FROM coffee LIMIT 3";
    const result = await client.query(sql_query);
    return result.rows;
    },

    coffeeList: async function() {
        const sql_query = "SELECT coffee.id, coffee.name, price, country.name AS country FROM coffee JOIN country on country_id = country.id;";
    const result = await client.query(sql_query);
    
    return result.rows;
    },

    productCall: async function(id) {
        const sql_query = "SELECT coffee.*, country.name AS country FROM coffee JOIN country ON country_id = country.id WHERE coffee.id="+id+";";
        const result = await client.query(sql_query);
        return result.rows[0];
    },

    getAvailableCoffees: async function(req, res) {        
        const sql_query = "SELECT id, name, price FROM coffee WHERE availability = true";
        const result = await client.query(sql_query);
        return result.rows;
    },
    
    searchCoffee: async function(req, res) {
        const search = req;
        const result = await client.query(`SELECT * FROM coffee WHERE coffee.name LIKE ${search};`, [search]);
        
         
        return result.rows;
    },

    addCoffee: async function(tikwahukwa) {
        // Je vais destructurer à nouveau mon studentInfos
        const {name, description, price, availability, country_id} = tikwahukwa;
        const sql = `
            INSERT INTO coffee
                (name, description, price, availability, country_id)
            VALUES
                ('${name}', '${description}', '${price}', '${availability}', '${country_id}');
        `;
        const result = await client.query(sql);
        // result.rowCount nous retourne le nombre de ligne(s) ajoutée(s) en BDD
        return result.rowCount;
    }
};

export default dataMapper;

