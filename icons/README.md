# Icons

The extension requires PNG icons in the following sizes:
- icon16.png (16x16)
- icon48.png (48x48)
- icon128.png (128x128)

## Generate Icons

You can generate the PNG icons from the SVG using one of these methods:

### Method 1: Using ImageMagick
```bash
convert -background none -resize 16x16 icon.svg icon16.png
convert -background none -resize 48x48 icon.svg icon48.png
convert -background none -resize 128x128 icon.svg icon128.png
```

### Method 2: Using Inkscape
```bash
inkscape icon.svg -w 16 -h 16 -o icon16.png
inkscape icon.svg -w 48 -h 48 -o icon48.png
inkscape icon.svg -w 128 -h 128 -o icon128.png
```

### Method 3: Online Converter
1. Upload icon.svg to https://cloudconvert.com/svg-to-png
2. Convert to 16x16, 48x48, and 128x128 sizes
3. Download and rename accordingly

### Method 4: Design Tool
Open icon.svg in Figma, Sketch, or Adobe Illustrator and export as PNG at the required sizes.

## Temporary Solution

For development/testing, simple colored squares will work. The extension will load without proper icons, they just won't look nice.
