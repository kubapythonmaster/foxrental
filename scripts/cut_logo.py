from collections import deque
from PIL import Image

src = r"c:\Users\admin\Desktop\autolawetawynajemiitp\public\images\logo.png"
img = Image.open(src).convert("RGBA")
pixels = img.load()
w, h = img.size

print("size", w, h)
print("corners", pixels[2, 2], pixels[w - 3, 2], pixels[2, h - 3], pixels[w - 3, h - 3])


def is_bg(r, g, b, a):
    if a < 20:
        return True
    if r > 200 and g > 200 and b > 200:
        return True
    if min(r, g, b) > 185 and max(r, g, b) - min(r, g, b) < 25:
        return True
    return False


visited = [[False] * h for _ in range(w)]
q = deque()
for x in range(w):
    q.append((x, 0))
    q.append((x, h - 1))
for y in range(h):
    q.append((0, y))
    q.append((w - 1, y))

cleared = 0
while q:
    x, y = q.popleft()
    if x < 0 or y < 0 or x >= w or y >= h or visited[x][y]:
        continue
    visited[x][y] = True
    r, g, b, a = pixels[x, y]
    if not is_bg(r, g, b, a):
        continue
    pixels[x, y] = (r, g, b, 0)
    cleared += 1
    q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])

bbox = img.getbbox()
print("bbox", bbox, "cleared", cleared)
cropped = img.crop(bbox)

pad = 12
out = Image.new("RGBA", (cropped.width + pad * 2, cropped.height + pad * 2), (0, 0, 0, 0))
out.paste(cropped, (pad, pad), cropped)

# Icon-only (fox + van), drop text band
mark = out.crop((0, 0, out.width, int(out.height * 0.62)))
mark_bbox = mark.getbbox()
mark = mark.crop(mark_bbox)
mpad = 8
mark_out = Image.new("RGBA", (mark.width + mpad * 2, mark.height + mpad * 2), (0, 0, 0, 0))
mark_out.paste(mark, (mpad, mpad), mark)

out_path = r"c:\Users\admin\Desktop\autolawetawynajemiitp\public\images\logo.png"
mark_path = r"c:\Users\admin\Desktop\autolawetawynajemiitp\public\images\logo-mark.png"
full_path = r"c:\Users\admin\Desktop\autolawetawynajemiitp\public\images\logo-full.png"
out.save(full_path, "PNG")
out.save(out_path, "PNG")
mark_out.save(mark_path, "PNG")
print("saved full", out.size, "mark", mark_out.size)
