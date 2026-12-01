const http = require('http');
const WebSocket = require('ws');

const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Always-on room Keeper Bot is Active!');
}).listen(PORT, () => console.log(`Server running on port ${PORT}`));

// ★ 완벽하게 복원된 전체 방 입장 바이너리 패킷 (맨 뒤 10 00 포함)
const joinRoomPacket = Buffer.from('080222120a0e416c776179732d6f6e20726f6f6d1000', 'hex');

function startBot() {
  const ws = new WebSocket('wss://pianoverse.net/', 'pianoverse', {
    headers: {
      'Origin': 'https://pianoverse.net',
      'Host': 'pianoverse.net',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36',
      'Cookie': '
session=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJteDFvM2d2OCIsImhhc2giOiJlNTFjN2JmMGZhYzRmNTA1ODE4NjcyYWQ1ODQwMDNkY2ZjMmQ5NjA4YjI0OTMxYWYxMWI2YjlmYzMyY2M1YmU3IiwiZ29vZ2xlSWQiOiIxMTY3ODIwMzc5MjQ3NTA0NjU4NTEiLCJwcm92aWRlciI6Imdvb2dsZSIsImlhdCI6MTc5NjEyNTEzNH0.sJiYbKJRrXGXh4u2mtLIa8-a9U16oPxPtSVcZwhq_SE; token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJoYXNoIjoiZTUxYzdiZjBmYWM0ZjUwNTgxODY3MmFkNTg0MDAzZGNmYzJkOTYwOGIyNDkzMWFmMTFiNmI5ZmMzMmNjNWJlNyIsImlhdCI6MTc5NjEyODYwMX0.p988UjfPtynI3aZXRbehUK6Rm3LgD2pKAbTG4NbM0ME'
    }
  });

  ws.on('open', () => {
    console.log('Pianoverse 서버 연결 성공! Always-on room 입장 패킷 전송!');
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

      
