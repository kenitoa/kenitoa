"""Validate local README/Pages navigation and, by default, public destinations."""

import argparse
import re
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import unquote, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
PAGES = 'https://kenitoa.github.io/kenitoa/'


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.targets = set()
        self.anchors = set()

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        for attr in ('href', 'src'):
            if value := values.get(attr):
                self.targets.add(value)
        if srcset := values.get('srcset'):
            self.targets.update(item.strip().split()[0] for item in srcset.split(','))
        if anchor := values.get('id') or (tag == 'a' and values.get('name')):
            if anchor in self.anchors:
                raise ValueError(f'Duplicate anchor: {anchor}')
            self.anchors.add(anchor)


def inspect(path):
    text = path.read_text(encoding='utf-8')
    links = Links()
    if path.suffix == '.md':
        text = re.sub(r'^(```|~~~)[^\n]*\n.*?^\1[ \t]*$', '', text, flags=re.MULTILINE | re.DOTALL)
        links.targets.update(re.findall(r'\]\(([^)\s]+)\)', text))
        for heading in re.findall(r'^#{1,6}\s+(.+)$', text, re.MULTILINE):
            links.anchors.add(re.sub(r'[^\w\s-]', '', heading.lower()).replace(' ', '-'))
    links.feed(text)
    return links


def check_public(url):
    request = Request(url, headers={'User-Agent': 'kenitoa-profile'})
    try:
        with urlopen(request, timeout=30) as response:
            if response.status != 200:
                raise ValueError(f'{url}: HTTP {response.status}')
        return True
    except HTTPError as error:
        if error.code in (403, 429):
            print(f'::warning::HTTP {error.code}: check from a browser: {url}')
            return False
        raise ValueError(f'{url}: HTTP {error.code}') from error


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--offline', action='store_true', help='Check only repository files and navigation')
    options = parser.parse_args()
    readme = ROOT / 'README.md'
    index = ROOT / 'docs/index.html'
    pages = {path: inspect(path) for path in (readme, index)}
    public = set()
    for path, links in pages.items():
        for target in sorted(links.targets):
            url = urlsplit(target)
            if url.scheme == 'data':
                continue
            if url.scheme == 'https':
                destination = url._replace(fragment='').geturl()
                public.add(destination)
                if destination == PAGES and url.fragment and url.fragment not in pages[index].anchors:
                    raise ValueError(f'{path.name}: unknown Pages project {url.fragment}')
            elif not url.scheme and not url.netloc:
                if url.path and not (path.parent / unquote(url.path)).is_file():
                    raise ValueError(f'{path.name}: missing local asset {url.path}')
                if not url.path and url.fragment and url.fragment not in links.anchors:
                    raise ValueError(f'{path.name}: missing anchor {url.fragment}')
            else:
                raise ValueError(f'{path.name}: unsupported destination {target}')
    print('README and Pages assets, section anchors and project deep links OK.')
    if not options.offline:
        with ThreadPoolExecutor(max_workers=6) as pool:
            results = list(pool.map(check_public, sorted(public)))
        print(f'External destinations: {sum(results)} verified, {results.count(False)} require browser verification.')


if __name__ == '__main__':
    main()
