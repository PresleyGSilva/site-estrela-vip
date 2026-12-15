#!/usr/bin/env python3
"""Servidor local com suporte a Range (o iPhone exige isso p/ tocar <video>)."""
import os
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = 8901
_HERE = os.path.dirname(os.path.abspath(__file__))
_DIST = os.path.join(_HERE, "dist")
# Serve a build do React (dist/); sem build, serve a pasta raiz.
ROOT = _DIST if os.path.isdir(_DIST) else _HERE


class RangeHandler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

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
