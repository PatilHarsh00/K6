import http from "k6/http";

export default function () {
  const body = JSON.stringify({
    username: "Tester",
    password: "qa1234",
  });

  const params = {
    headers: {
        "Content-Type": "application/json"
    }
  }
  let res = http.post("http://localhost:8000/auth/token/login/", body, params);
  const accessToken = res.json().access;

  http.get(
    'http://localhost:8000/my/crocodiles/',
    {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    }
  )
}
