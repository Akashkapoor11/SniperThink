require('dotenv').config();

const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const REDIS_PORT = parseInt(process.env.REDIS_PORT) || 6379;

let fileProcessingQueue = null;
let redisAvailable = false;

// Try to create a Bull queue - falls back gracefully if Redis not available
async function createQueue() {
  try {
    const Bull = require('bull');
    const queue = new Bull('fileProcessing', {
      redis: {
        host: REDIS_HOST,
        port: REDIS_PORT,
        maxRetriesPerRequest: 1,
        connectTimeout: 3000,
      },
      settings: {
        maxStalledCount: 3,
        lockDuration: 30000,
      },
      defaultJobOptions: {
        attempts: 3,
        backoff: { type: 'exponential', delay: 2000 },
        removeOnComplete: false,
        removeOnFail: false,
      },
    });

    // Verify connection
    await new Promise((resolve, reject) => {
      queue.client.ping((err, result) => {
        if (err || result !== 'PONG') reject(err || new Error('No PONG'));
        else resolve(result);
      });
      setTimeout(() => reject(new Error('Redis timeout')), 3000);
    });

    redisAvailable = true;
    console.log('✅ Redis connected – using Bull queue');
    return queue;
  } catch (err) {
    console.warn('⚠️  Redis not available – using in-memory mock queue');
    console.warn('   Install & start Redis for production use');
    redisAvailable = false;
    return createMockQueue();
  }
}

// In-memory mock queue for environments without Redis
function createMockQueue() {
  const EventEmitter = require('events');
  const emitter = new EventEmitter();
  const jobs = new Map();
  let jobIdCounter = 1;

  const mockQueue = {
    _handlers: [],
    _isReady: false,

    add(data, opts) {
      const jobId = `mock-${jobIdCounter++}`;
      const job = {
        id: jobId,
        data,
        opts: opts || {},
        progress() { return 0; },
        async update() {},
        async moveToCompleted() {},
        async moveToFailed() {},
      };
      jobs.set(jobId, job);

      // Process asynchronously
      setImmediate(async () => {
        for (const handler of this._handlers) {
          try {
            await handler(job, () => {});
          } catch (e) {
            console.error('Mock queue job error:', e);
          }
        }
      });

      return Promise.resolve({ id: jobId });
    },

    process(handler) {
      this._handlers.push(handler);
    },

    on(event, handler) {
      emitter.on(event, handler);
      return this;
    },

    getJob(id) {
      return Promise.resolve(jobs.get(id) || null);
    },

    isRedisAvailable() { return false; },
  };

  return mockQueue;
}

async function getQueue() {
  if (!fileProcessingQueue) {
    fileProcessingQueue = await createQueue();
  }
  return fileProcessingQueue;
}

module.exports = { getQueue, isRedisAvailable: () => redisAvailable };
