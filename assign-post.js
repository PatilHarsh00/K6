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
  console.log(res.json().access);
}
