"""Development front end only. Room and other Worker endpoints stay on Sites."""
from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
args=ArgumentParser()
args.add_argument('--port',type=int,default=5173)
args.add_argument('--host',default='127.0.0.1')
args.add_argument('--strictPort',action='store_true')
opts=args.parse_args()
assets=Path(__file__).resolve().parent.parent/'dist'/'client'
with ThreadingHTTPServer((opts.host,opts.port),partial(SimpleHTTPRequestHandler,directory=str(assets))) as http:
    http.serve_forever()
