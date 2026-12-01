const http = require('http');
const WebSocket = require('ws');

// 1. Render 서버가 꺼지지 않게 유지하는 미니 웹서버
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Always-on room Keeper Bot is Active!');
}).listen(PORT, () => console.log(`Server running on port ${PORT}`));

// 2. 방 입장 바이너리 패킷 ("Always-on room")
const joinRoomPacket = Buffer.concat([
  Buffer.from([0x08, 0x02, 0x22, 0x12, 0x0a, 0x0e]),
  Buffer.from('Always-on room', 'utf8')
]);

// 3. Pianoverse 24시간 연결 유지 함수
function startBot() {
  const ws = new WebSocket('wss://pianoverse.net/', {
    headers: {
      'Origin': 'https://pianoverse.net',
      'User-Agent': 'Mozilla/5.0'
    }
  });

  ws.on('open', () => {
    console.log('Pianoverse 서버 연결 성공! Always-on room 입장 중...');
    // 연결 직후 방 입장 바이너리 패킷 전송
    ws.send(joinRoomPacket);
  });

  ws.on('message', (data) => {
    // 서버에서 오는 패킷 수신 (연결 유지용)
  });

  // 혹시라도 연결이 끊기면 5초 뒤 자동으로 다시 방에 입장
  ws.on('close', () => {
    console.log('연결 끊김. 5초 후 자동 재접속...');
    setTimeout(startBot, 5000);
  });

  ws.on('error', (err) => {
    console.error('소켓 에러:', err.message);
  });
}

startBot();
