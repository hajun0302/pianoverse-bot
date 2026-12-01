const http = require('http');
const WebSocket = require('ws');

const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Always-on room Keeper Bot is Active!');
}).listen(PORT, () => console.log(`Server running on port ${PORT}`));

const joinRoomPacket = Buffer.concat([
  Buffer.from([0x08, 0x02, 0x22, 0x12, 0x0a, 0x0e]),
  Buffer.from('Always-on room', 'utf8')
]);

function startBot() {
  // ★ 핵심 수정: 두 번째 인자로 서브프로토콜 'pianoverse' 지정!
  const ws = new WebSocket('wss://pianoverse.net/', 'pianoverse', {
    headers: {
      'Origin': 'https://pianoverse.net',
      'Host': 'pianoverse.net',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36',
      'Cookie': 'session=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJteDFvM2d2OCIsImhhc2giOiJlNTFjN2JmMGZhYzRmNTA1ODE4NjcyYWQ1ODQwMDNkY2ZjMmQ5NjA4YjI0OTMxYWYxMWI2YjlmYzMyY2M1YmU3IiwiZ29vZ2xlSWQiOiIxMTY3ODIwMzc5MjQ3NTA0NjU4NTEiLCJwcm92aWRlciI6Imdvb2dsZSIsImlhdCI6MTc5NjEyNTEzNH0.sJiYbKJRrXGXh4u2mtLIa8-a9U16oPxPtSVcZwhq_SE; token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJoYXNoIjoiZTUxYzdiZjBmYWM0ZjUwNTgxODY3MmFkNTg0MDAzZGNmYzJkOTYwOGIyNDkzMWFmMTFiNmI5ZmMzMmNjNWJlNyIsImlhdCI6MTc5NjEyNjE5N30.z3o2ZQTDKOfE-b9VCNXiGCq92ofJT4t-BujjsS39PSw'
    }
  });

  ws.on('open', () => {
    console.log('Pianoverse 서버 연결 성공! Always-on room 입장 중...');
    ws.send(joinRoomPacket);
  });

  ws.on('message', (data) => {});

  ws.on('close', () => {
    console.log('연결 끊김. 5초 후 자동 재접속...');
    setTimeout(startBot, 5000);
  });

  ws.on('error', (err) => {
    console.error('소켓 에러:', err.message);
  });
}

startBot();
