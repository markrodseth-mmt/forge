import http from 'node:http';
import pg from 'pg';
import { readyForReview } from './readiness.js';
const pool = new pg.Pool({connectionString: process.env.DATABASE_URL});
http.createServer(async (req,res) => {
  res.setHeader('Content-Type','application/json');
  if(req.method !== 'GET' || req.url !== '/api/tasks') {res.writeHead(404);res.end('{}');return;}
  try {
    const {rows}=await pool.query('SELECT * FROM tasks ORDER BY id');
    res.end(JSON.stringify(rows.map(t=>({...t,readyForReview:readyForReview(t)}))));
  } catch {res.writeHead(503);res.end(JSON.stringify({error:'Database unavailable'}));}
}).listen(3000,'0.0.0.0');
