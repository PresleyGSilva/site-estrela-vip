#!/usr/bin/env python3
"""Servidor local com suporte a Range (o iPhone exige isso p/ tocar <video>)
e API de depoimentos (GET/POST /api/depoimentos)."""
import json
import os
import re
import time
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

PORT = 8901
_HERE = os.path.dirname(os.path.abspath(__file__))
_DIST = os.path.join(_HERE, "dist")
# Serve a build do React (dist/); sem build, serve a pasta raiz.
ROOT = _DIST if os.path.isdir(_DIST) else _HERE
# Depoimentos ficam na raiz do projeto (sobrevivem ao rebuild do dist/).
DEP_FILE = os.path.join(_HERE, "depoimentos.json")
MAX_DEP = 100


def _sem_controle(s):
    return "".join(c for c in s if c >= " " or c in "\n\t").strip()


class RangeHandler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    # ---- API de depoimentos ----
    def _send_json(self, obj, status=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _load_dep(self):
        try:
            with open(DEP_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
                return data if isinstance(data, list) else []
        except (FileNotFoundError, json.JSONDecodeError):
            return []

    def _save_dep(self, lista):
        tmp = DEP_FILE + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(lista, f, ensure_ascii=False, indent=2)
        os.replace(tmp, DEP_FILE)

    def do_GET(self):
        if urlparse(self.path).path == "/api/depoimentos":
            return self._send_json(self._load_dep())
        return super().do_GET()

    def do_POST(self):
        if urlparse(self.path).path != "/api/depoimentos":
            return self.send_error(404)
        try:
            length = int(self.headers.get("Content-Length", 0))
        except ValueError:
            return self.send_error(400)
        if length <= 0 or length > 4096:
            return self.send_error(413 if length > 4096 else 400)
        try:
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
        except (json.JSONDecodeError, UnicodeDecodeError):
            return self.send_error(400)
        if not isinstance(payload, dict):
            return self.send_error(400)
        nome = _sem_controle(str(payload.get("nome", "")))
        texto = _sem_controle(str(payload.get("texto", "")))
        try:
            estrelas = int(payload.get("estrelas", 0))
        except (TypeError, ValueError):
            return self.send_error(400)
        if not (2 <= len(nome) <= 60):
            return self.send_error(422, "nome invalido")
        if not (4 <= len(texto) <= 500):
            return self.send_error(422, "texto invalido")
        if not (1 <= estrelas <= 5):
            return self.send_error(422, "estrelas invalidas")
        lista = self._load_dep()
        novo = {
            "id": int(time.time() * 1000),
            "nome": nome,
            "texto": texto,
            "estrelas": estrelas,
            "criado_em": datetime.now().astimezone().isoformat(timespec="seconds"),
        }
        lista.append(novo)
        self._save_dep(lista[-MAX_DEP:])
        return self._send_json(novo, 201)

    def send_head(self):
        if "Range" not in self.headers:
            return super().send_head()
        path = self.translate_path(self.path)
        if not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        m = re.match(r"bytes=(\d*)-(\d*)", self.headers["Range"])
        if not m:
            return super().send_head()
        start = int(m.group(1) or 0)
        end = min(int(m.group(2) or size - 1), size - 1)
        if start >= size:
            self.send_error(416, "Range Not Satisfiable")
            return None
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        f = open(path, "rb")
        f.seek(start)
        self._range_left = end - start + 1
        return f

    def copyfile(self, source, outputfile):
        left = getattr(self, "_range_left", None)
        if left is None:
            return super().copyfile(source, outputfile)
        while left > 0:
            buf = source.read(min(65536, left))
            if not buf:
                break
            outputfile.write(buf)
            left -= len(buf)
        del self._range_left


if __name__ == "__main__":
    with ThreadingHTTPServer(("0.0.0.0", PORT), RangeHandler) as httpd:
        print(f"no ar: http://0.0.0.0:{PORT}")
        httpd.serve_forever()
