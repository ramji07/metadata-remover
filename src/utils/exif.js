/**
 * Browser-based metadata extraction and removal utility.
 * Uses Canvas API to strip EXIF/metadata by re-encoding images.
 * No data is sent to any server.
 */

// EXIF marker constants
const EXIF_MARKER = 0xFFE1
const APP_MARKERS = [0xFFE0, 0xFFE1, 0xFFE2, 0xFFE3, 0xFFE4, 0xFFE5, 0xFFE6, 0xFFE7, 0xFFE8, 0xFFE9, 0xFFEA, 0xFFEB, 0xFFEC, 0xFFED, 0xFFEE, 0xFFEF]

/**
 * Parse basic EXIF tags from a JPEG ArrayBuffer
 */
export function parseExifData(arrayBuffer) {
  const metadata = {}
  const view = new DataView(arrayBuffer)

  // Check JPEG SOI marker
  if (view.getUint16(0) !== 0xFFD8) {
    return metadata
  }

  let offset = 2
  while (offset < view.byteLength - 2) {
    const marker = view.getUint16(offset)

    // End of image
    if (marker === 0xFFD9) break

    // Skip non-APP markers (start of scan — stop)
    if (marker === 0xFFDA) break

    if (marker === EXIF_MARKER) {
      const segmentLength = view.getUint16(offset + 2)
      try {
        const exif = parseExifSegment(view, offset + 4, segmentLength - 2)
        Object.assign(metadata, exif)
      } catch { /* silent */ }
    }

    if (APP_MARKERS.includes(marker)) {
      offset += 2 + view.getUint16(offset + 2)
    } else if ((marker & 0xFF00) === 0xFF00) {
      if (offset + 3 >= view.byteLength) break
      offset += 2 + view.getUint16(offset + 2)
    } else {
      break
    }
  }

  return metadata
}

function parseExifSegment(view, start, length) {
  const result = {}
  // Check for "Exif\0\0" header
  if (length < 6) return result
  const header = String.fromCharCode(
    view.getUint8(start), view.getUint8(start+1),
    view.getUint8(start+2), view.getUint8(start+3)
  )
  if (header !== 'Exif') return result

  const tiffStart = start + 6
  if (tiffStart + 8 > view.byteLength) return result

  // Byte order
  const byteOrderMark = view.getUint16(tiffStart)
  const littleEndian = byteOrderMark === 0x4949

  const getUint16 = (o) => view.getUint16(tiffStart + o, littleEndian)
  const getUint32 = (o) => view.getUint32(tiffStart + o, littleEndian)

  // IFD0 offset
  const ifdOffset = getUint32(4)
  if (ifdOffset + 2 > view.byteLength - tiffStart) return result

  const entryCount = getUint16(ifdOffset)
  const TAGS = getTagNames()

  for (let i = 0; i < entryCount; i++) {
    const entryOffset = ifdOffset + 2 + i * 12
    if (entryOffset + 12 > view.byteLength - tiffStart) break

    const tag = getUint16(entryOffset)
    const type = getUint16(entryOffset + 2)
    const count = getUint32(entryOffset + 4)
    const valueOffset = entryOffset + 8

    const tagName = TAGS[tag] || `Tag_0x${tag.toString(16).toUpperCase()}`

    try {
      const value = readTagValue(view, tiffStart, type, count, valueOffset, littleEndian)
      if (value !== null && value !== undefined && value !== '') {
        result[tagName] = value
      }
    } catch { /* skip bad tags */ }
  }

  return result
}

function readTagValue(view, tiffStart, type, count, valueOffset, littleEndian) {
  const getUint32 = (o) => view.getUint32(tiffStart + o, littleEndian)

  // For values larger than 4 bytes, valueOffset contains the actual offset
  let dataOffset = valueOffset
  const typeSize = [0, 1, 1, 2, 4, 8, 1, 1, 2, 4, 8, 4, 8]
  const totalSize = (typeSize[type] || 1) * count
  if (totalSize > 4) {
    dataOffset = getUint32(valueOffset) 
  }

  if (type === 2) {
    // ASCII string
    let str = ''
    for (let j = 0; j < count && (tiffStart + dataOffset + j) < view.byteLength; j++) {
      const c = view.getUint8(tiffStart + dataOffset + j)
      if (c === 0) break
      str += String.fromCharCode(c)
    }
    return str.trim()
  }

  if (type === 3) return view.getUint16(tiffStart + dataOffset, littleEndian)
  if (type === 4) return view.getUint32(tiffStart + dataOffset, littleEndian)
  if (type === 5) {
    // Rational
    const num = view.getUint32(tiffStart + dataOffset, littleEndian)
    const den = view.getUint32(tiffStart + dataOffset + 4, littleEndian)
    return den !== 0 ? `${num}/${den}` : `${num}/0`
  }
  if (type === 9) return view.getInt32(tiffStart + dataOffset, littleEndian)

  return null
}

function getTagNames() {
  return {
    0x010F: 'Camera Make',
    0x0110: 'Camera Model',
    0x0112: 'Orientation',
    0x011A: 'X Resolution',
    0x011B: 'Y Resolution',
    0x0128: 'Resolution Unit',
    0x0131: 'Software',
    0x0132: 'Date & Time Modified',
    0x013B: 'Artist',
    0x013E: 'White Point',
    0x013F: 'Primary Chromaticities',
    0x0211: 'YCbCr Coefficients',
    0x0213: 'YCbCr Positioning',
    0x0214: 'Reference Black/White',
    0x8298: 'Copyright',
    0x8769: 'EXIF IFD Pointer',
    0x8825: 'GPS IFD Pointer',
    0x9000: 'EXIF Version',
    0x9003: 'Date & Time Original',
    0x9004: 'Date & Time Digitized',
    0x9010: 'Offset Time',
    0x9011: 'Offset Time Original',
    0x9101: 'Components Configuration',
    0x9102: 'Compressed Bits Per Pixel',
    0x9201: 'Shutter Speed',
    0x9202: 'Aperture',
    0x9203: 'Brightness Value',
    0x9204: 'Exposure Bias',
    0x9205: 'Max Aperture Value',
    0x9206: 'Subject Distance',
    0x9207: 'Metering Mode',
    0x9208: 'Light Source',
    0x9209: 'Flash',
    0x920A: 'Focal Length',
    0x9214: 'Subject Area',
    0x927C: 'Maker Note',
    0x9286: 'User Comment',
    0x9290: 'Sub Sec Time',
    0x9291: 'Sub Sec Time Original',
    0x9292: 'Sub Sec Time Digitized',
    0xA000: 'FlashPix Version',
    0xA001: 'Color Space',
    0xA002: 'Pixel X Dimension',
    0xA003: 'Pixel Y Dimension',
    0xA004: 'Related Sound File',
    0xA005: 'Interoperability IFD',
    0xA20E: 'Focal Plane X Resolution',
    0xA20F: 'Focal Plane Y Resolution',
    0xA210: 'Focal Plane Resolution Unit',
    0xA214: 'Subject Location',
    0xA215: 'Exposure Index',
    0xA217: 'Sensing Method',
    0xA300: 'File Source',
    0xA301: 'Scene Type',
    0xA302: 'CFA Pattern',
    0xA401: 'Custom Rendered',
    0xA402: 'Exposure Mode',
    0xA403: 'White Balance',
    0xA404: 'Digital Zoom Ratio',
    0xA405: 'Focal Length in 35mm Film',
    0xA406: 'Scene Capture Type',
    0xA407: 'Gain Control',
    0xA408: 'Contrast',
    0xA409: 'Saturation',
    0xA40A: 'Sharpness',
    0xA40B: 'Device Setting Description',
    0xA40C: 'Subject Distance Range',
    0xA420: 'Image Unique ID',
    0xA430: 'Camera Owner Name',
    0xA431: 'Camera Serial Number',
    0xA432: 'Lens Specification',
    0xA433: 'Lens Make',
    0xA434: 'Lens Model',
    0xA435: 'Lens Serial Number',
    // GPS tags
    0x0000: 'GPS Version',
    0x0001: 'GPS Latitude Ref',
    0x0002: 'GPS Latitude',
    0x0003: 'GPS Longitude Ref',
    0x0004: 'GPS Longitude',
    0x0005: 'GPS Altitude Ref',
    0x0006: 'GPS Altitude',
    0x0007: 'GPS Timestamp',
    0x0008: 'GPS Satellites',
    0x0009: 'GPS Status',
    0x000A: 'GPS Measure Mode',
    0x000C: 'GPS Speed Ref',
    0x000D: 'GPS Speed',
    0x0012: 'GPS Map Datum',
    0x001B: 'GPS Processing Method',
    0x001D: 'GPS Date Stamp',
  }
}

/**
 * Remove ALL metadata from an image using Canvas API.
 * Draws image onto a canvas and exports as a new image blob (no EXIF).
 */
export async function removeMetadata(file, quality = 0.95) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight

      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)

      // Determine output type
      let outputType = 'image/jpeg'
      let outputQuality = quality
      if (file.type === 'image/png') {
        outputType = 'image/png'
        outputQuality = 1
      } else if (file.type === 'image/webp') {
        outputType = 'image/webp'
        outputQuality = quality
      }

      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url)
          if (blob) {
            resolve(blob)
          } else {
            reject(new Error('Canvas toBlob failed'))
          }
        },
        outputType,
        outputQuality
      )
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Failed to load image'))
    }

    img.src = url
  })
}

/**
 * Read file as ArrayBuffer for EXIF parsing
 */
export function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsArrayBuffer(file)
  })
}

/**
 * Read file as data URL for preview
 */
export function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

/**
 * Format file size in human-readable form
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

/**
 * Get friendly file type label
 */
export function getFileTypeLabel(mimeType) {
  const map = {
    'image/jpeg': 'JPEG Image',
    'image/jpg': 'JPEG Image',
    'image/png': 'PNG Image',
    'image/webp': 'WebP Image',
  }
  return map[mimeType] || mimeType
}

/**
 * Validate accepted file types
 */
export function isAcceptedFileType(file) {
  const accepted = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  return accepted.includes(file.type)
}
