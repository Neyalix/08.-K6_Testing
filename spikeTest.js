import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  stages: [
    {
      duration: '20s',
      target: 100,
    },
    {
      duration: '1m',
      target: 0,
    },
  ]
};

export default function () {
  http.get('https://quickpizza.grafana.com/test.k6.io/news.php');
  sleep(1); // Sleep for 1 second between requests
}