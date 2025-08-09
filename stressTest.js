import http from 'k6/http';
import { sleep } from 'k6';

// export const options = {
//   vus: 1, // Number of virtual users
//   duration: '30s', // Duration of the test
// };

export const options = {
  vus: 20, // Number of virtual users
  stages: [
    {
      duration: '15s',
      target: 10,
    },
    {
      duration: '1m',
      target: 1,
    },
    {
      duration: '15s',
      target: 0,
    },
  ]
};

export default function () {
  http.get('https://quickpizza.grafana.com/test.k6.io');
  sleep(1); // Sleep for 1 second between requests
  http.get('https://quickpizza.grafana.com/test.k6.io/contacts.php');
  sleep(2); // Sleep for 2 seconds between requests
  http.get('https://quickpizza.grafana.com/test.k6.io/news.php');
  sleep(2); // Sleep for 2 seconds between requests
}