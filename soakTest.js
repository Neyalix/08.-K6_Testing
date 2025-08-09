import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  stages: [
    {
      duration: '5m',
      target: 1000,
    },
    {
      duration: '24h',
      target: 1000
    },
    {
      duration: '5m',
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
  sleep(1); // Sleep for 1 second between requests
}