# Recovers the model frame of each park from level 5: registers refs/<ID>/wide_plain.png (model frame) to wide.png (north up).
# Result: compass bearing home plate -> center field, and the home plate pixel on wide.png. Writes bearings.json.
import cv2, json, math, os, sys, numpy as np
sys.path.insert(0, '/home/claude/lvl6'); from show import ALL
FT = 1.6404; S = 0.5; X0, Z0 = -2000, -2200
out = {}
for i in ALL:
    a, b = f'/home/claude/refs/{i}/wide_plain.png', f'/home/claude/refs/{i}/wide.png'
    if not (os.path.exists(a) and os.path.exists(b)): out[i] = None; print(i, 'no sheet'); continue
    A = cv2.imread(a, 0); B = cv2.imread(b, 0)
    orb = cv2.ORB_create(8000); ka, da = orb.detectAndCompute(A, None); kb, db = orb.detectAndCompute(B, None)
    m = cv2.BFMatcher(cv2.NORM_HAMMING).knnMatch(da, db, k=2); good = [x for x, y in m if x.distance < 0.75 * y.distance]
    if len(good) < 30: out[i] = None; print(i, 'few matches', len(good)); continue
    pa = np.float32([ka[g.queryIdx].pt for g in good]); pb = np.float32([kb[g.trainIdx].pt for g in good])
    M, inl = cv2.estimateAffinePartial2D(pa, pb, method=cv2.RANSAC, ransacReprojThreshold=2.0)
    if M is None: out[i] = None; print(i, 'no fit'); continue
    sc = math.hypot(M[0, 0], M[1, 0]); ux, uy = -M[0, 1] / sc, -M[1, 1] / sc; rx, ry = -uy, ux
    brg = math.degrees(math.atan2(ux, -uy)) % 360
    hx = M[0, 2] - (X0 * rx - Z0 * ux) / FT; hy = M[1, 2] - (X0 * ry - Z0 * uy) / FT
    out[i] = {'bearing': round(brg, 1), 'home': [round(float(hx), 1), round(float(hy), 1)], 'inliers': int(inl.sum()), 'scale': round(sc * S * FT, 4)}
    print(f'{i:26} bearing {brg:6.1f}  home ({hx:7.1f}, {hy:7.1f})  inliers {int(inl.sum()):5d}  scale check {sc * S * FT:.4f}')
json.dump(out, open('/home/claude/lvl6/bearings.json', 'w'), indent=0)
