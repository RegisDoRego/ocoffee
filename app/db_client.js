import pg from 'pg';

const client = new pg.Client(process.env.DB_URL);
client.connect();

export default client;