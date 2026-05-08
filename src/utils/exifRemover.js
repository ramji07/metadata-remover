/**
 * Browser-based EXIF/metadata remover using Canvas API.
 * Re-encodes images to strip embedded metadata.
 */

export const SUPPORTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

export function formatBytes(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

export function getFileTypeLabel(mimeType) {
  const labels = {
    'image/jpeg': 'JPEG Image',
    'image/jpg': 'JPEG Image',
    'image/png': 'PNG Image',
    'image/webp': 'WebP Image',
  }
  return labels[mimeType] || mimeType || 'Unknown'
}

export async function getImageDimensions(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(`${img.naturalWidth} x ${img.naturalHeight}px`)
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve('Unknown')
    }

    img.src = url
  })
}

/**
 * Extract readable EXIF metadata from a JPEG ArrayBuffer.
 */
export function extractExifData(arrayBuffer) {
  const data = new DataView(arrayBuffer)
  const metadata = {}

  if (data.byteLength < 4 || data.getUint16(0) !== 0xFFD8) return metadata

  let offset = 2
  while (offset < data.byteLength - 4) {
    const marker = data.getUint16(offset)
    offset += 2

    if ((marker & 0xFF00) !== 0xFF00) break
    if (marker === 0xFFDA || marker === 0xFFD9) break

    const segmentLength = data.getUint16(offset)
    if (segmentLength < 2 || offset + segmentLength > data.byteLength) break

    if (marker === 0xFFE1) {
      const exifHeader = String.fromCharCode(
        data.getUint8(offset + 2),
        data.getUint8(offset + 3),
        data.getUint8(offset + 4),
        data.getUint8(offset + 5)
      )

      if (exifHeader === 'Exif') {
        Object.assign(metadata, parseExifSegment(data, offset + 8, segmentLength - 8))
      }
    }

    offset += segmentLength
  }

  return metadata
}

function parseExifSegment(data, tiffStart, length) {
  const result = {}

  try {
    if (length < 8 || tiffStart + length > data.byteLength + 1) return result

    const byteOrder = data.getUint16(tiffStart)
    const littleEndian = byteOrder === 0x4949
    if (!littleEndian && byteOrder !== 0x4D4D) return result

    const firstIfdOffset = data.getUint32(tiffStart + 4, littleEndian)
    const pointers = {}

    Object.assign(result, parseIfd(data, tiffStart, firstIfdOffset, littleEndian, getStandardTagMap(), pointers))

    if (pointers.exif) {
      Object.assign(result, parseIfd(data, tiffStart, pointers.exif, littleEndian, getStandardTagMap(), pointers))
    }

    if (pointers.gps) {
      Object.assign(result, parseGpsIfd(data, tiffStart, pointers.gps, littleEndian))
    }
  } catch {
    // Ignore malformed or partial EXIF blocks.
  }

  return result
}

function parseIfd(data, tiffStart, ifdOffset, littleEndian, tagMap, pointers = {}) {
  const result = {}
  const ifdStart = tiffStart + ifdOffset
  if (ifdStart < tiffStart || ifdStart + 2 > data.byteLength) return result

  const entryCount = data.getUint16(ifdStart, littleEndian)
  const maxEntries = Math.min(entryCount, 80)

  for (let i = 0; i < maxEntries; i++) {
    const entryOffset = ifdStart + 2 + i * 12
    if (entryOffset + 12 > data.byteLength) break

    const tag = data.getUint16(entryOffset, littleEndian)
    const type = data.getUint16(entryOffset + 2, littleEndian)
    const count = data.getUint32(entryOffset + 4, littleEndian)

    if (tag === 0x8769) {
      pointers.exif = data.getUint32(entryOffset + 8, littleEndian)
      continue
    }

    if (tag === 0x8825) {
      pointers.gps = data.getUint32(entryOffset + 8, littleEndian)
      continue
    }

    const tagName = tagMap[tag]
    if (!tagName) continue

    const rawValue = readTagValue(data, tiffStart, entryOffset, type, count, littleEndian)
    const value = formatExifValue(tag, rawValue)

    if (value !== null && value !== undefined && value !== '') {
      result[tagName] = String(value)
    }
  }

  return result
}

function parseGpsIfd(data, tiffStart, ifdOffset, littleEndian) {
  const raw = parseIfd(data, tiffStart, ifdOffset, littleEndian, getGpsTagMap())
  const result = { ...raw }

  if (raw['GPS Latitude'] && raw['GPS Latitude Ref']) {
    result['GPS Latitude'] = formatGpsCoordinate(raw['GPS Latitude'], raw['GPS Latitude Ref'])
  }

  if (raw['GPS Longitude'] && raw['GPS Longitude Ref']) {
    result['GPS Longitude'] = formatGpsCoordinate(raw['GPS Longitude'], raw['GPS Longitude Ref'])
  }

  return result
}

function readTagValue(data, tiffStart, entryOffset, type, count, littleEndian) {
  const typeSizes = {
    1: 1,
    2: 1,
    3: 2,
    4: 4,
    5: 8,
    7: 1,
    9: 4,
    10: 8,
  }
  const typeSize = typeSizes[type]
  if (!typeSize || count > 10000) return null

  const valueField = entryOffset + 8
  const totalSize = typeSize * count
  const valueOffset = totalSize <= 4
    ? valueField
    : tiffStart + data.getUint32(valueField, littleEndian)

  if (valueOffset < tiffStart || valueOffset + totalSize > data.byteLength) return null

  if (type === 2) {
    let str = ''
    for (let i = 0; i < count; i++) {
      const char = data.getUint8(valueOffset + i)
      if (char === 0) break
      str += String.fromCharCode(char)
    }
    return str.trim()
  }

  const values = []
  for (let i = 0; i < count; i++) {
    const currentOffset = valueOffset + i * typeSize
    if (type === 1 || type === 7) values.push(data.getUint8(currentOffset))
    else if (type === 3) values.push(data.getUint16(currentOffset, littleEndian))
    else if (type === 4) values.push(data.getUint32(currentOffset, littleEndian))
    else if (type === 5) {
      const num = data.getUint32(currentOffset, littleEndian)
      const den = data.getUint32(currentOffset + 4, littleEndian)
      values.push({ num, den, value: den ? num / den : null })
    } else if (type === 9) values.push(data.getInt32(currentOffset, littleEndian))
    else if (type === 10) {
      const num = data.getInt32(currentOffset, littleEndian)
      const den = data.getInt32(currentOffset + 4, littleEndian)
      values.push({ num, den, value: den ? num / den : null })
    }
  }

  return values.length === 1 ? values[0] : values
}

function formatExifValue(tag, value) {
  if (value === null || value === undefined) return null

  const first = Array.isArray(value) ? value[0] : value
  const rational = first && typeof first === 'object' ? first.value : null

  if (tag === 0x0112) {
    const orientations = {
      1: 'Normal',
      2: 'Mirrored',
      3: 'Rotated 180deg',
      4: 'Mirrored horizontal',
      5: 'Mirrored + rotated CW',
      6: 'Rotated 90deg CW',
      7: 'Mirrored + rotated CCW',
      8: 'Rotated 90deg CCW',
    }
    return orientations[first] || first
  }

  if (tag === 0x829A && rational) {
    return rational < 1 ? `1/${Math.round(1 / rational)}s` : `${rational.toFixed(2)}s`
  }

  if ((tag === 0x829D || tag === 0x9202) && rational) return `f/${rational.toFixed(1)}`
  if (tag === 0x920A && rational) return `${rational.toFixed(1)}mm`
  if ((tag === 0x011A || tag === 0x011B) && rational) return `${Math.round(rational)} dpi`

  if (tag === 0x9207) {
    const modes = { 0: 'Unknown', 1: 'Average', 2: 'Center-weighted', 3: 'Spot', 4: 'Multi-spot', 5: 'Pattern', 6: 'Partial' }
    return modes[first] || first
  }

  if (tag === 0x9209) {
    return first === 0 ? 'No Flash' : first === 1 ? 'Flash Fired' : `Flash (${first})`
  }

  if (tag === 0x8822) {
    const programs = { 0: 'Not defined', 1: 'Manual', 2: 'Normal program', 3: 'Aperture priority', 4: 'Shutter priority', 5: 'Creative program', 6: 'Action program', 7: 'Portrait mode', 8: 'Landscape mode' }
    return programs[first] || first
  }

  if (tag === 0xA001) {
    const spaces = { 1: 'sRGB', 65535: 'Uncalibrated' }
    return spaces[first] || first
  }

  if (Array.isArray(value)) {
    return value.map(item => {
      if (item && typeof item === 'object') {
        return item.den ? `${item.num}/${item.den}` : String(item.num)
      }
      return String(item)
    }).join(', ')
  }

  if (value && typeof value === 'object') {
    return value.den ? `${value.num}/${value.den}` : String(value.num)
  }

  return value
}

function formatGpsCoordinate(value, ref) {
  const parts = String(value).split(',').map(part => {
    const [num, den] = part.trim().split('/').map(Number)
    return den ? num / den : num
  })

  if (parts.length < 3 || parts.some(Number.isNaN)) return `${value} ${ref}`

  let decimal = parts[0] + parts[1] / 60 + parts[2] / 3600
  if (ref === 'S' || ref === 'W') decimal *= -1
  return `${decimal.toFixed(6)} (${ref})`
}

function getStandardTagMap() {
  return {
    0x010F: 'Camera Make',
    0x0110: 'Camera Model',
    0x0112: 'Orientation',
    0x011A: 'X Resolution',
    0x011B: 'Y Resolution',
    0x0128: 'Resolution Unit',
    0x0131: 'Software',
    0x0132: 'Date Modified',
    0x013B: 'Artist',
    0x8298: 'Copyright',
    0x829A: 'Exposure Time',
    0x829D: 'F-Number',
    0x8822: 'Exposure Program',
    0x8827: 'ISO Speed',
    0x9003: 'Date Taken',
    0x9004: 'Date Digitized',
    0x9010: 'Offset Time',
    0x9011: 'Offset Time Original',
    0x9202: 'Aperture',
    0x9207: 'Metering Mode',
    0x9209: 'Flash',
    0x920A: 'Focal Length',
    0x9286: 'User Comment',
    0xA001: 'Color Space',
    0xA002: 'Image Width',
    0xA003: 'Image Height',
    0xA405: 'Focal Length in 35mm Film',
    0xA420: 'Image Unique ID',
    0xA430: 'Camera Owner Name',
    0xA431: 'Camera Serial Number',
    0xA433: 'Lens Make',
    0xA434: 'Lens Model',
    0xA435: 'Lens Serial Number',
  }
}

function getGpsTagMap() {
  return {
    0x0001: 'GPS Latitude Ref',
    0x0002: 'GPS Latitude',
    0x0003: 'GPS Longitude Ref',
    0x0004: 'GPS Longitude',
    0x0005: 'GPS Altitude Ref',
    0x0006: 'GPS Altitude',
    0x0007: 'GPS Timestamp',
    0x0012: 'GPS Map Datum',
    0x001D: 'GPS Date Stamp',
  }
}

/**
 * Remove metadata by re-drawing image on canvas and exporting.
 */
export async function removeMetadata(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0)

        const outputType = file.type === 'image/png'
          ? 'image/png'
          : file.type === 'image/webp'
            ? 'image/webp'
            : 'image/jpeg'
        const quality = file.type === 'image/png' ? undefined : 0.95

        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url)
          if (blob) {
            resolve(blob)
          } else {
            reject(new Error('Canvas export failed'))
          }
        }, outputType, quality)
      } catch (err) {
        URL.revokeObjectURL(url)
        reject(err)
      }
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Failed to load image'))
    }

    img.src = url
  })
}
