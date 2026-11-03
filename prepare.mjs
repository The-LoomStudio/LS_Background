import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = new URL('./', import.meta.url)
const manifestFile = new URL('manifest.json', root)
const manifest = JSON.parse(await readFile(manifestFile, 'utf8'))
const descriptions = new Map(manifest.contributes.backgrounds.map(background => [background.image, background]))
const assetRoot = fileURLToPath(new URL('Assets/', root))
const files = await readdir(new URL('Assets/', root), { recursive: true, withFileTypes: true })
const backgrounds = files.filter(file => file.isFile() && /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(file.name))
  .map(file => {
    const path = `Assets/${relative(assetRoot, join(file.parentPath, file.name)).split('\\').join('/')}`
    const name = file.name.replace(/\.[^.]+$/, '')
    const existing = descriptions.get(path)
    return {
      id: createHash('sha256').update(path).digest('hex'),
      name: existing?.name ?? name,
      description: existing?.description ?? name,
      image: path,
    }
  })
  .sort((a, b) => a.image.localeCompare(b.image))
manifest.contributes.backgrounds = backgrounds
await writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`已登记 ${backgrounds.length} 张背景`)
