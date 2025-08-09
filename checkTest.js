import http from 'k6/http';
import { sleep } from 'k6';
import { check } from 'k6';


export default function () {
  const response = http.get('https://quickpizza.grafana.com/test.k6.io');
  check(response, {
    'HTTP status is 200': (r) => r.status === 200,
    'Homepage header present': (r) => r.body.includes("QuickPizza Legacy")
  });
  sleep(2); // Sleep for 2 seconds between requests
}