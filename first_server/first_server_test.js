import http from 'k6/http';

// 200명이 동시에 10초 동안 요청을 보내는 테스트 코드
export const options = {
    vus : 200, // 가상 유저 virtual users
    duration : "10s" // 테스트를 진행할 시간(초)
}

// 성능 테스트 시 실행하는 함수이며, 전달한 경로로 get방식의 요청을 보낸다.
export default function() {
    http.get("http://localhost:8000")
}
