import urllib.request
import os

urls = [
    "https://www.apostasonlinept.pt/wp-content/uploads/2023/12/placard.png",
    "https://www.apostasonlinept.pt/wp-content/uploads/2022/05/Bwin-2.jpg"
]

out_dir = "/Users/zzleman/Desktop/PT-1(PT-ID-Base)/top-cassinos/public/brands"
os.makedirs(out_dir, exist_ok=True)

for url in urls:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    filename = url.split('/')[-1]
    out_path = os.path.join(out_dir, filename)
    with urllib.request.urlopen(req) as response, open(out_path, 'wb') as out_file:
        data = response.read()
        out_file.write(data)
    print(f"Downloaded {filename}")
