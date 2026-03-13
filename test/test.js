// const autocannon = require('autocannon');

// const instance = autocannon({
//   url: 'http://localhost:3000',
//   connections: 10,
//   duration: 30,
// }, (err, results) => {
//   if (err) {
//     console.error(err);
//   }
// });

// autocannon.track(instance, { renderProgressBar: true });

// instance.on('done', (results) => {
//   console.log(`\nTotal requests: ${results.requests.total}`);
//   console.log(`Test duration: ${results.duration} seconds`);
// });

const autocannon = require('autocannon');

const urls = [
  'http://localhost:3000',
  'http://localhost:3000/stress-test'
];

// Function to run a single test and return a promise with its results
function runTest(url) {
  return new Promise((resolve, reject) => {
    const instance = autocannon({
      url,
      connections: 10,
      duration: 30,
    }, (err, results) => {
      if (err) {
        reject(err);
      }
      // 'results' is also available here, but we'll rely on the 'done' event
    });

    // Track real-time progress and print final tables
    autocannon.track(instance, { renderProgressBar: true });

    // Resolve the promise when the test completes
    instance.on('done', resolve);
  });
}

// Run both tests concurrently
(async () => {
  try {
    const startTime = Date.now();

    // Start both tests in parallel
    const [results1, results2] = await Promise.all([
      runTest(urls[0]),
      runTest(urls[1])
    ]);

    // After both tests finish, log the summary
    console.log('\n========== SUMMARY ==========');
    console.log(`Test 1 (${urls[0]}):`);
    console.log(`  Total requests: ${results1.requests.total}`);
    console.log(`  Duration: ${results1.duration} seconds`);

    console.log(`\nTest 2 (${urls[1]}):`);
    console.log(`  Total requests: ${results2.requests.total}`);
    console.log(`  Duration: ${results2.duration} seconds`);

    console.log(`\nTotal elapsed time: ${(Date.now() - startTime) / 1000} seconds`);
  } catch (err) {
    console.error('An error occurred:', err);
  }
})();