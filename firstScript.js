import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 10, // Number of virtual users
  duration: '10s', // Duration of the test
};

export default function () {
  http.get('https://quickpizza.grafana.com/test.k6.io');
  sleep(1); // Sleep for 1 second between requests
}