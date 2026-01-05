import http from 'k6/http';
import { sleep, check, group } from 'k6';

export const options = {
    thresholds: {
        http_req_duration: ['p(95)<500'],
        'http_req_duration{group:::Main Page}': ['p(95)<500'],
        'http_req_duration{group:::Main Page::Asset}': ['p(95)<500'],
    }
}

export default function () {
    group('Main Page', function () {
        let res = http.get('https://quickpizza.grafana.com/test.k6.io/');
        check(res, { 'status is 200': (r) => r.status === 200 });

        group('Asset', function () {
            http.get('https://quickpizza.grafana.com/test.k6.io/static/css/site.css');
        })
    });
    
    group('News Page', function () {
        let res2 = http.get('https://quickpizza.grafana.com/news.php');
        check(res2, { 'status is 200': (r) => r.status === 200 });
    });

    sleep(1);
}
