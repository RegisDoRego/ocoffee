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

    getAvailableCoffees: (req, res) => {        
        const foundCoffee = "SELECT id, name, price FROM coffee WHERE availability = true";
    
        
      }
};

export default dataMapper;

