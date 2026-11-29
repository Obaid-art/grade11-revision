import io
import os

here = os.path.dirname(os.path.abspath(__file__))
NL = chr(10)


def rd(name):
    return io.open(os.path.join(here, 'src', name), encoding='utf-8').read()


head, body = rd('head.html'), rd('body.html')
js = NL.join(rd(n) for n in ('engine.js', 'content1.js', 'content2.js', 'content3.js', 'boot.js'))
script = '<script>' + NL + '(()=>{' + NL + js + NL + '})();' + NL + '</script>' + NL

# page.html is the published page (the host adds the outer skeleton).
# index.html opens on its own from disk.
with io.open(os.path.join(here, 'page.html'), 'w', encoding='utf-8', newline=NL) as f:
    f.write(head + body + script)
with io.open(os.path.join(here, 'index.html'), 'w', encoding='utf-8', newline=NL) as f:
    f.write('<!doctype html>' + NL + '<html lang="en">' + NL + '<head>' + NL + '<meta charset="utf-8">' + NL
            + '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' + NL
            + head + '</head>' + NL + '<body>' + NL + body + script + '</body>' + NL + '</html>' + NL)
print('built', len(head + body + script), 'characters')
