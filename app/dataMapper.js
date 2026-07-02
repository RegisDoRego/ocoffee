import client from './db_client.js';

const dataMapper = {
    
    latestThree: async function() {
        const sql_query = "SELECT id, name FROM coffee LIMIT 3";
    const result = await client.query(sql_query);
    return result.rows;
    },
};

export default dataMapper;