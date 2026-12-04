#!/usr/bin/env python3
"""SOLUZ / FRAME Edition: original, seamless 8-second solar atmosphere.
Creates a muted, optimized MP4 loop and its WebP poster. No stock footage,
external photo, licensing dependency, or user data. Not used by simulators.
"""
import math
import os
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
import imageio_ffmpeg

W, H, FPS, SECONDS = 960, 540, 20, 8
OUT = Path("assets")
OUT.mkdir(parents=True, exist_ok=True)
VIDEO = OUT / "soluz-solar-loop.mp4"
POSTER = OUT / "soluz-solar-poster.webp"

XX = np.arange(W, dtype=np.float32)[None, :]
YY = np.arange(H, dtype=np.float32)[:, None]
P = np.clip(YY / H, 0, 1)
FALLOFF = np.clip(1 - (np.power((XX-W*.52)/(W*.80), 2)
                           + np.power((YY-H*.48)/(H*.85), 2))*.15, .63, 1)
STARS = []
for i in range(34):
    x = 330 + (i * 2137 + 241) % 620
    y = 30 + (i * 955 + 153) % 398
    radius = 1 + (i % 3 == 0)
    STARS.append((x, y, radius, i * .61))


def frame(index):
    phase = (index / (FPS * SECONDS)) * math.tau
    breathe = math.cos(phase)
    drift = math.sin(phase)

    # Camera/light movement uses only periodic sine/cosine: a seamless loop.
    sun_x = 706 + 10 * drift
    sun_y = 183 + 5 * math.cos(phase + .35)
    rr = ((XX-sun_x)/155)**2 + ((YY-sun_y)/152)**2
    soft = np.exp(-rr*.58)
    bright = np.exp(-rr*2.4)
    core = np.exp(-rr*24)
    haze = (np.sin(XX/112 + phase)*np.cos(YY/78 - phase)*.5+.5)
    haze *= np.exp(-np.power((YY-255)/185, 2)) * .22
    high = np.clip((YY-304)/245, 0, 1)

    rgb = np.empty((H, W, 3), dtype=np.uint8)
    for ch, top, horizon, ground, boost in (
        (0, 4, 12, 8, 124),
        (1, 18, 51, 29, 83),
        (2, 35, 71, 48, 45)
    ):
        sky = top + (horizon-top)*np.minimum(P*1.55, 1)
        base = sky*(1-high)+ground*high
        light = boost*soft + (boost*.7)*bright + 112*core
        value = (base+light+(11 if ch == 0 else 9)*haze)*FALLOFF
        rgb[:,:,ch] = np.clip(value, 0, 255).astype(np.uint8)

    im = Image.fromarray(rgb, "RGB")
    d = ImageDraw.Draw(im, "RGB")

    # Distant ridge, solar horizon and a faint soft-edge sun.
    d.polygon([(0,310),(85,303),(168,306),(247,294),(356,307),
               (464,300),(562,311),(681,294),(755,296),(852,307),
               (960,302),(960,H),(0,H)], fill=(9,32,47))
    d.line([(0,312),(155,302),(300,307),(480,303),(690,300),
            (960,310)], fill=(44,94,111), width=2)

    r = int(32+1.5*breathe)
    d.ellipse([sun_x-r,sun_y-r,sun_x+r,sun_y+r],
              fill=(246,193,89), outline=(255,220,148), width=2)
    d.ellipse([sun_x-17,sun_y-20,sun_x+6,sun_y+3],
              fill=(255,225,151))

    # A stylized, reflective photovoltaic landscape drawn in perspective.
    cam_x = 8*math.sin(phase-.6)
    cam_y = 3.3*math.cos(phase)
    for i in range(5):
        top = 323 + 22*i + 8*i*i + cam_y
        left = 453 - 72*i + cam_x
        right = 1047 + 124*i + cam_x
        far_rise = 29+3*i
        thickness = 14 + 8*i
        x0, x1 = int(left), int(right)
        t0, t1 = int(top), int(top-far_rise)
        b0, b1 = int(top+thickness), int(top-far_rise+thickness)
        corners = [(x0,t0),(x1,t1),(x1,b1),(x0,b0)]
        d.polygon(corners, fill=(11+2*i,51+3*i,78+3*i))
        # Blade-shaped cyan glass edges, brighter closer to camera.
        d.line([(x0,t0),(x1,t1)], fill=(111,169,189), width=max(1,1+i//3))
        d.line([(x0,b0),(x1,b1)], fill=(8,27,44), width=3+i//3)
        d.line([(x0,t0),(x0,b0)], fill=(65,123,152), width=2)
        for k in range(1,18):
            q = k/18
            x=int(left+(right-left)*q)
            y=int(t0+(t1-t0)*q)
            d.line([(x,y),(x,y+thickness)], fill=(28,91,122),
                   width=max(1,i//3+1))
        # Electric-glass reflection creeps left/right as the light shifts.
        q=.35+.23*math.sin(phase+i*.48)
        x=int(left+(right-left)*q)
        y=int(t0+(t1-t0)*q)
        d.line([(x,y),(x+int(45+12*i),y-3)],
               fill=(160+min(i*9,50),138+min(i*8,60),64), width=1+i//3)

    # Suspended dust glints add photographic depth without noisy flicker.
    for x,y,radius,offset in STARS:
        alpha=(math.sin(phase+offset)+1)/2
        if alpha < .23: continue
        px=x+4*math.sin(phase+offset)
        py=y+3*math.cos(phase+offset)
        v=int(91+alpha*105)
        d.ellipse((px-radius,py-radius,px+radius,py+radius),
                  fill=(v,min(245,v+20),min(247,v+39)))
    return im


def main():
    first = frame(0)
    first.save(POSTER, "WEBP", quality=83, method=6)
    command = [
        imageio_ffmpeg.get_ffmpeg_exe(),"-y","-hide_banner","-loglevel","error",
        "-f","rawvideo","-vcodec","rawvideo","-pix_fmt","rgb24",
        "-s",f"{W}x{H}","-r",str(FPS),"-i","-",
        "-an","-c:v","libx264","-pix_fmt","yuv420p",
        "-profile:v","high","-preset","medium","-crf","29",
        "-movflags","+faststart","-r",str(FPS),
        "-t",str(SECONDS),str(VIDEO)
    ]
    proc = subprocess.Popen(command,stdin=subprocess.PIPE)
    try:
        for i in range(FPS*SECONDS):
            proc.stdin.write(frame(i).tobytes())
    finally:
        proc.stdin.close()
    if proc.wait() != 0:
        raise RuntimeError("ffmpeg encoding failed")
    video_bytes=VIDEO.stat().st_size
    poster_bytes=POSTER.stat().st_size
    print(f"Video: {VIDEO} / {video_bytes:,} bytes")
    print(f"Poster: {POSTER} / {poster_bytes:,} bytes")
    if video_bytes > 5_000_000 or poster_bytes > 300_000:
        raise RuntimeError("Background exceeds page asset budget")
    if video_bytes < 25_000:
        raise RuntimeError("Video appears empty")


if __name__ == "__main__":
    main()
