import http from "k6/http";
import exec from "k6/execution";
import { sleep } from "k6";

const expected = open("./appointments.expected.json").trim();

export default function () {
  const response = http.get("http://127.0.0.1:3000/api/appointments");

  if (response.status !== 200) {
    exec.test.abort(`Endpoint mengembalikan HTTP ${response.status}`);
  }

  if (response.body !== expected) {
    exec.test.abort("Respons appointment berbeda dari file pembanding");
  }

  sleep(1);
}