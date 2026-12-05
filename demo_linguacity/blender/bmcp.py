# Client nhỏ gửi lệnh tới add-on Blender MCP (localhost:9876).  python bmcp.py <type> [file.py | json]
import socket, json, sys
def call(t, params):
    s = socket.create_connection(('localhost', 9876), timeout=1800)
    s.sendall(json.dumps({"type": t, "params": params}).encode()); buf = b''
    while True:
        c = s.recv(65536)
        if not c: break
        buf += c
        try: return json.loads(buf)
        except json.JSONDecodeError: pass
    return json.loads(buf)
if __name__ == '__main__':
    t = sys.argv[1]; arg = sys.argv[2] if len(sys.argv) > 2 else None
    p = {"code": open(arg, encoding='utf-8').read()} if t == 'execute_code' else (json.loads(arg) if arg else {})
    print(json.dumps(call(t, p), ensure_ascii=False)[:3000])
