const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const User = require('../models/User');
const Task = require('../models/Task');

// Set environment to test
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'testsecret123';

describe('Auth & Task API Integration Tests', () => {
  let userToken;
  let userId;
  let taskId;
  const testUsername = `testuser_${Date.now()}`;
  const testPassword = 'password123';

  beforeAll(async () => {
    // Connect to test db if not already connected
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mini_project_portal_test');
    }
    // Clean database before tests
    await User.deleteMany({});
    await Task.deleteMany({});
  });

  afterAll(async () => {
    // Cleanup and close connection
    await User.deleteMany({});
    await Task.deleteMany({});
    await mongoose.connection.close();
  });

  // --- Auth Endpoint Tests ---
  describe('POST /api/auth/register', () => {
    it('should register a new user successfully', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ username: testUsername, password: testPassword });

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('token');
      expect(res.body.username).toEqual(testUsername);
      userId = res.body._id;
    });

    it('should fail registration with short password', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ username: 'anotheruser', password: '123' });

      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('message');
    });
  });

  describe('POST /api/auth/login', () => {
    it('should authenticate user and return a token', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ username: testUsername, password: testPassword });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('token');
      userToken = res.body.token;
    });

    it('should reject invalid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ username: testUsername, password: 'wrongpassword' });

      expect(res.statusCode).toEqual(401);
    });
  });

  // --- Task CRUD Endpoint Tests ---
  describe('Protected Task CRUD Actions', () => {
    it('should prevent access without authorization headers', async () => {
      const res = await request(app)
        .get('/api/tasks');

      expect(res.statusCode).toEqual(401);
    });

    it('should create a task under the logged-in user', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          title: 'Implement unit testing suite',
          description: 'Ensure backend endpoints and database schemas are validated automatically.',
          status: 'In Progress'
        });

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('_id');
      expect(res.body.title).toEqual('Implement unit testing suite');
      taskId = res.body._id;
    });

    it('should fail creation if title is missing', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          description: 'This is a description containing at least twenty characters long.',
          status: 'Pending'
        });

      expect(res.statusCode).toEqual(400);
    });

    it('should fail creation if description is less than 20 chars', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          title: 'Valid title',
          description: 'Too short desc',
          status: 'Pending'
        });

      expect(res.statusCode).toEqual(400);
    });

    it('should retrieve list of tasks with pagination structure', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('tasks');
      expect(res.body).toHaveProperty('pagination');
      expect(res.body.tasks.length).toBeGreaterThan(0);
    });

    it('should fetch statistics matching the created task', async () => {
      const res = await request(app)
        .get('/api/tasks/stats')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toEqual(200);
      expect(res.body.total).toEqual(1);
      expect(res.body['In Progress']).toEqual(1);
    });

    it('should update status of the created task', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ status: 'Completed' });

      expect(res.statusCode).toEqual(200);
      expect(res.body.status).toEqual('Completed');
    });

    it('should delete the task', async () => {
      const res = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toEqual(200);
      expect(res.body.message).toContain('deleted successfully');
    });
  });
});
