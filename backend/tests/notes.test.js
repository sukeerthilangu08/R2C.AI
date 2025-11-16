const request = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');
const notesRouter = require('../src/routes/notes');
const authRouter = require('../src/routes/auth');

// Mock the db connection
jest.mock('../src/config/db', () => ({
  __esModule: true,
  default: jest.fn().mockResolvedValue(true),
}));


const app = express();
app.use(bodyParser.json());
app.use('/api/notes', notesRouter);
app.use('/api/auth', authRouter);


describe('Notes API', () => {
  it('should not allow access to notes without a token', async () => {
    const res = await request(app).get('/api/notes');
    expect(res.statusCode).toEqual(401);
    expect(res.body.msg).toBe('No token, authorization denied');
  });
});
