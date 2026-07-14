import urllib.request
import re

url = "https://www.apostasonlinept.pt/"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    images = re.findall(r'<img[^>]+src="([^">]+)"', html)
    for img in images:
        if 'bwin' in img.lower() or 'placard' in img.lower():
            print("Found image:", img)
except Exception as e:
    print("Error:", e)
