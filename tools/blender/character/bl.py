"""Send a Python file to the running Blender MCP add-on (localhost:9876) and print the result.
Usage: python bl.py script.py [script2.py ...]   (files are concatenated and run in one call)
"""
import json
import socket
import sys

code = "\n".join(open(p, encoding="utf-8").read() for p in sys.argv[1:])
s = socket.create_connection(("localhost", 9876))
s.sendall(json.dumps({"type": "execute_code", "params": {"code": code}}).encode("utf-8"))
s.settimeout(1800)
buf = b""
while True:
    chunk = s.recv(1 << 16)
    if not chunk:
        break
    buf += chunk
    try:
        resp = json.loads(buf.decode("utf-8"))
        break
    except ValueError:
        continue
s.close()
res = resp.get("result")
if isinstance(res, dict) and "result" in res:
    print(resp.get("status"), "\n", res["result"])
else:
    print(json.dumps(resp, indent=1)[:20000])
