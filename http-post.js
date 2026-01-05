import http from "k6/http";

export default function () {
  const body = JSON.stringify({
    username: "Tester",
    first_name: "Test",
    last_name: "QA",
    email: "tes@qa.com",
    password: "qa1234",
  });

  const params = {
    headers: {
        "Content-Type": "application/json"
    }
  }
  http.post("http://localhost:8000/user/register/", body, params);
}
