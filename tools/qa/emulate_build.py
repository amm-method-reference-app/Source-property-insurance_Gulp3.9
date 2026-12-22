"""Python EMULATION of `gulp build` for tests: it reads the `scripts` array out of gulpfile.js, joins the files into web/js/app.min.js (NOT minified),
copies the CSS and index.html. It is NOT Gulp and proves nothing about gulp plugins, streams or task ordering."""
import io, os, re, shutil
DESCRIPTION = 'Python emulation of gulp concat + copy (no uglify, no lint)'
NOOP_OK = False


def build(root):
    g = io.open(os.path.join(root, 'gulpfile.js'), encoding='utf-8').read()
    arr = re.search(r"var scripts = \[(.*?)\];", g, re.S).group(1)
    files = re.findall(r"'(src/js/[\w.]+\.js)'", arr)
    text = '\n'.join(io.open(os.path.join(root, f), encoding='utf-8').read() for f in files)
    out = os.path.join(root, 'web')
    for d in ('js', 'css'):
        os.makedirs(os.path.join(out, d), exist_ok=True)
    io.open(os.path.join(out, 'js', 'app.min.js'), 'w', encoding='utf-8', newline='\n').write(text)
    shutil.copy(os.path.join(root, 'src', 'css', 'app.css'), os.path.join(out, 'css', 'app.css'))
    shutil.copy(os.path.join(root, 'src', 'index.html'), os.path.join(out, 'index.html'))
    return len(files) == 6


def clean(root):
    shutil.rmtree(os.path.join(root, 'web'), ignore_errors=True)
