// Geometry is expressed in the displayed, rotated image's normalised coordinates.
export function validZoneCalibration(c) {
  return c?.version === 1 && c.units === 'm' && /^\d+$/.test(String(c.map_id)) && Number(c.map_id) > 0
    && ['image_width', 'image_height', 'pixels_per_metre'].every(k => Number.isFinite(c[k]) && c[k] > 0)
    && (c.world_to_image === undefined
      ? ['padding', 'min_x', 'max_y'].every(k => Number.isFinite(c[k])) && c.padding >= 0
      : validZoneTransform(c.world_to_image, c.pixels_per_metre))
    && /^[a-f0-9]{64}$/.test(c.image_sha256);
}

// Quarter-turn, uniformly scaled transforms preserve the robot's axis-aligned
// rectangles. Reject shear/arbitrary angles rather than enlarging a target.
function validZoneTransform(matrix, scale) {
  if (!Array.isArray(matrix) || matrix.length !== 6 || !matrix.every(Number.isFinite)) return false;
  const [a,b,,d,e] = matrix, near = value => Math.abs(Math.abs(value)-scale) <= scale*1e-10;
  const determinant=a*e-b*d;
  return Number.isFinite(determinant) && determinant !== 0
    && ((b === 0 && d === 0 && near(a) && near(e)) || (a === 0 && e === 0 && near(b) && near(d)));
}

export function zoneRobotRectangle(rect, calibration, rotation = 0) {
  if (!validZoneCalibration(calibration) || ![0, 90, 180, 270].includes(rotation)
      || !Array.isArray(rect) || rect.length !== 4 || rect.some(v => !Number.isFinite(v) || v < 0 || v > 1)
      || rect[0] >= rect[2] || rect[1] >= rect[3]) throw new Error('Invalid zone geometry');
  const points = [[rect[0], rect[1]], [rect[2], rect[1]], [rect[2], rect[3]], [rect[0], rect[3]]].map(([u, v]) => {
    const [x, y] = rotation === 90 ? [v, 1-u] : rotation === 180 ? [1-u, 1-v] : rotation === 270 ? [1-v, u] : [u, v];
    if (calibration.world_to_image) {
      const [a,b,tx,d,e,ty] = calibration.world_to_image, determinant = a*e-b*d;
      const px=x*calibration.image_width-tx, py=y*calibration.image_height-ty;
      return [(e*px-b*py)/determinant, (a*py-d*px)/determinant];
    }
    return [calibration.min_x + (x * calibration.image_width - calibration.padding) / calibration.pixels_per_metre,
      calibration.max_y - (y * calibration.image_height - calibration.padding) / calibration.pixels_per_metre];
  });
  return [Math.min(...points.map(p => p[0])), Math.min(...points.map(p => p[1])),
    Math.max(...points.map(p => p[0])), Math.max(...points.map(p => p[1]))];
}

// Reproject saved robot metres onto the current verified image. Image bounds,
// dimensions and display rotation are not persistent zone coordinates.
export function zoneImageRectangle(rectangle, c, rotation = 0) {
  if (!validZoneCalibration(c) || ![0,90,180,270].includes(rotation)
      || !Array.isArray(rectangle) || rectangle.length !== 4 || rectangle.some(v => !Number.isFinite(v))
      || rectangle[0] >= rectangle[2] || rectangle[1] >= rectangle[3]) throw new Error('Invalid zone geometry');
  const points = [[rectangle[0],rectangle[1]],[rectangle[0],rectangle[3]],
    [rectangle[2],rectangle[1]],[rectangle[2],rectangle[3]]].map(([x,y]) => {
    const [a,b,tx,d,e,ty] = c.world_to_image ?? [c.pixels_per_metre,0,c.padding-c.min_x*c.pixels_per_metre,0,-c.pixels_per_metre,c.padding+c.max_y*c.pixels_per_metre];
    const u = (a*x+b*y+tx)/c.image_width;
    const v = (d*x+e*y+ty)/c.image_height;
    return rotation === 90 ? [1-v,u] : rotation === 180 ? [1-u,1-v] : rotation === 270 ? [v,1-u] : [u,v];
  });
  const rect = [Math.min(...points.map(p => p[0])),Math.min(...points.map(p => p[1])),
    Math.max(...points.map(p => p[0])),Math.max(...points.map(p => p[1]))];
  if (rect.some(v => v < -1e-8 || v > 1+1e-8)) throw new Error('The saved zone is outside the current map image.');
  return rect.map(v => Math.max(0,Math.min(1,v)));
}

// SHA-256 fallback for HA served over plain HTTP, where crypto.subtle is absent.
// The hash binds a camera snapshot to its calibration; it is not authentication.
export function zoneSha256(bytes) {
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const primes = [];
  for (let n = 2; primes.length < 64; n++) if (!primes.some(p => n % p === 0)) primes.push(n);
  const h = primes.slice(0, 8).map(p => (Math.sqrt(p) % 1 * 2 ** 32) >>> 0);
  const k = primes.map(p => (Math.cbrt(p) % 1 * 2 ** 32) >>> 0);
  const padded = new Uint8Array(Math.ceil((bytes.length + 9) / 64) * 64);
  padded.set(bytes); padded[bytes.length] = 128;
  const data = new DataView(padded.buffer), bits = bytes.length * 8;
  data.setUint32(padded.length - 8, Math.floor(bits / 2 ** 32)); data.setUint32(padded.length - 4, bits >>> 0);
  const w = new Uint32Array(64);
  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = data.getUint32(offset + i * 4);
    for (let i = 16; i < 64; i++) {
      const a = w[i-15], b = w[i-2];
      w[i] = w[i-16] + (rotr(a,7)^rotr(a,18)^(a>>>3)) + w[i-7] + (rotr(b,17)^rotr(b,19)^(b>>>10));
    }
    let [a,b,c,d,e,f,g,j] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (j + (rotr(e,6)^rotr(e,11)^rotr(e,25)) + ((e&f)^(~e&g)) + k[i] + w[i]) | 0;
      const t2 = ((rotr(a,2)^rotr(a,13)^rotr(a,22)) + ((a&b)^(a&c)^(b&c))) | 0;
      j=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
    }
    [a,b,c,d,e,f,g,j].forEach((v,i) => { h[i]=(h[i]+v)>>>0; });
  }
  return h.map(v => v.toString(16).padStart(8,'0')).join('');
}


// Trial UI minimum, not a confirmed firmware limit. Each side must meet it.
export function zoneMinimumSize(c, rotation = 0) {
  const rotated = rotation === 90 || rotation === 270;
  return [.55 * c.pixels_per_metre / (rotated ? c.image_height : c.image_width),
    .55 * c.pixels_per_metre / (rotated ? c.image_width : c.image_height)];
}
export function zoneHasMinimumSize(rect, c, rotation = 0) {
  if (!rect || !validZoneCalibration(c)) return false;
  const [w,h] = zoneMinimumSize(c, rotation);
  return rect[2]-rect[0]+1e-10 >= w && rect[3]-rect[1]+1e-10 >= h;
}

// Beta planning limit based on an observed RB05 run. The firmware limit is unknown.
export const MAX_ZONE_COUNT = 12;

// Both adapters use the same ordered metric targets for live starts and export.
// In a multi-zone draft, rect is only the active selection inside rects.
export function zoneTargetPayload({ rect, rects, calibration, rotation }) {
  const convert = selection => {
    const target = zoneRobotRectangle(selection, calibration, rotation);
    if (!zoneHasMinimumSize(selection, calibration, rotation) || !target.every(Number.isFinite)
        || target[0] >= target[2] || target[1] >= target[3]) throw new Error('Invalid zone geometry');
    return target;
  };
  if (rects === undefined) return { rectangle:convert(rect) };
  if (!Array.isArray(rects) || rects.length < 2 || rects.length > MAX_ZONE_COUNT) throw new Error('Invalid zone count');
  // Visit sparse entries too. Reject incomplete lists and preserve deliberate repeats.
  return { rectangles:Array.from(rects, convert) };
}

export function fitZoneMinimum(rect, c, rotation = 0) {
  const [mw,mh] = zoneMinimumSize(c, rotation);
  const w=Math.min(1,Math.max(mw,rect[2]-rect[0])), h=Math.min(1,Math.max(mh,rect[3]-rect[1]));
  const x=Math.max(0,Math.min(rect[0],1-w)), y=Math.max(0,Math.min(rect[1],1-h));
  return [x,y,x+w,y+h];
}

// Presentation-only bounds of the original PNG. Composite transparency onto
// white, ignore near-white margins, and keep every visible component (dock,
// disconnected rooms and labels included). This does not infer room geometry.
export function zoneContentBounds({data, width, height}) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1
      || width*height > 16*1024*1024 || data?.length !== width*height*4) return null;
  let left=width, top=height, right=-1, bottom=-1, count=0;
  for (let y=0, i=0; y<height; y++) for (let x=0; x<width; x++, i+=4) {
    const alpha=data[i+3]/255;
    if (255-(255-Math.min(data[i],data[i+1],data[i+2]))*alpha >= 245) continue;
    left=Math.min(left,x); top=Math.min(top,y); right=Math.max(right,x); bottom=Math.max(bottom,y); count++;
  }
  if (count < 16 || right-left < 2 || bottom-top < 2) return null;
  const padding=Math.max(16,Math.ceil(Math.max(right-left+1,bottom-top+1)*.04));
  return [Math.max(0,left-padding)/width, Math.max(0,top-padding)/height,
    Math.min(width,right+1+padding)/width, Math.min(height,bottom+1+padding)/height];
}

// Normalised full-image coordinates remain the source of truth. Rotate only
// the viewport and expand it to retain a restored/saved selection outside it.
export function zoneViewport(bounds, rotation=0, rect=null) {
  const [x,y,x2,y2]=bounds ?? [0,0,1,1];
  const view=rotation===90 ? [1-y2,x,1-y,x2] : rotation===180 ? [1-x2,1-y2,1-x,1-y]
    : rotation===270 ? [y,1-x2,y2,1-x] : [x,y,x2,y2];
  return rect ? [Math.min(view[0],rect[0]),Math.min(view[1],rect[1]),Math.max(view[2],rect[2]),Math.max(view[3],rect[3])] : view;
}

// Display-space helpers keep movement separate from resizing.
export function adjustZone(rect, dx, dy, resize, minimum, bounds=[0,0,1,1]) {
  const [x,y,x2,y2]=rect, [mw,mh]=minimum;
  if (resize) return [x,y,Math.min(bounds[2],Math.max(x+mw,x2+dx)),Math.min(bounds[3],Math.max(y+mh,y2+dy))];
  const w=x2-x,h=y2-y,nx=Math.max(bounds[0],Math.min(bounds[2]-w,x+dx)),ny=Math.max(bounds[1],Math.min(bounds[3]-h,y+dy));
  return [nx,ny,nx+w,ny+h];
}
export function zonePillPosition(rect, width, height, pillWidth, pillHeight, gap=6, horizontalOverflow=14) {
  const [x,y,x2]=rect;
  // Use the map frame's free margin, keeping six screen pixels to the card
  // edge. The pill stays above the zone using the existing space above the map.
  const left=Math.max(-horizontalOverflow,Math.min(width+horizontalOverflow-pillWidth,(x+x2)*width/2-pillWidth/2));
  return [left,y*height-pillHeight-gap];
}

// Presentation only: robot geometry and minimum sizes remain metric.
export function zoneDimensionText(widthCm, heightCm, lengthUnit) {
  const imperial = ['mi', 'ft', 'in', 'yd'].includes(lengthUnit);
  const divisor = imperial ? 2.54 : 1;
  return `${Math.round(widthCm/divisor)} \u00d7 ${Math.round(heightCm/divisor)} ${imperial ? 'in' : 'cm'}`;
}
