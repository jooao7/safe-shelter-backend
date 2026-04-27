const pool = require('../config/db');

const createShelter = async (req, res) => {
  try {
    const { name, address, city, capacity, current_occupancy, status } = req.body;

    const result = await pool.query(
      `INSERT INTO shelters (name, address, city, capacity, current_occupancy, status)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name, address, city, capacity, current_occupancy, status]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao criar abrigo' });
  }
};

const getShelters = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM shelters');
    res.json(result.rows);
  } catch (error) {
    console.error('ERRO REAL:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createShelter,
  getShelters
};